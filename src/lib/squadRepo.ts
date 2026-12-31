import {
  arrayUnion,
  collection,
  doc,
  documentId,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  startAfter,
  type Timestamp,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, isOfflineError, OperationType } from './firebase';
import type { LangId } from './i18n';
import type { ThemeId } from './theme';
import {
  type DeviceConfig,
  GAME_BY_ID,
  type GameId,
  type SquadLobby,
  type SquadMember,
} from './types';

// Validation constants synced verbatim with firebase-blueprint.json & firestore.rules
export const ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;
export const MAX_ID_LENGTH = 128;
export const MAX_NICK_LENGTH = 12;
export const MAX_RANK_LENGTH = 24;
export const MAX_ROLE_LENGTH = 24;
export const MAX_REASON_LENGTH = 60;
export const MAX_NEEDED_ROLES = 5;
export const MAX_SAVED_KEYS = 250;
export const MAX_BLOCKED_UIDS = 100;
export const MAX_BRAND_LENGTH = 40;

export const OPEN_LOBBIES_PAGE_SIZE = 12;
export const MY_LOBBIES_LIMIT = 4;

export interface RemoteUserProfile {
  uid: string;
  savedKeys: string[];
  brand: string;
  fps: 60 | 90 | 120;
  gyro: boolean;
  blockedUids: string[];
  theme: ThemeId;
  lang: LangId;
}

export interface LobbyPageCursor {
  createdAt: Timestamp;
  id: string;
}

export interface LobbyPageResult {
  items: SquadLobby[];
  cursor: LobbyPageCursor | null;
  hasMore: boolean;
}

export type ProfilePatch = Partial<{
  savedKeys: string[];
  brand: string;
  fps: 60 | 90 | 120;
  gyro: boolean;
  blockedUids: string[];
  theme: ThemeId;
  lang: LangId;
}>;

export function sanitizeNick(raw: string): string {
  const cleaned = raw.trim().split(/\s+/)[0] ?? 'Player';
  return cleaned.slice(0, MAX_NICK_LENGTH) || 'Player';
}

function sanitizeRole(raw: string): string {
  return raw.trim().slice(0, MAX_ROLE_LENGTH) || 'Flex';
}

function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, MAX_ID_LENGTH);
  return cleaned || `id_${Date.now().toString(36)}`;
}

function dedupeCapped(items: string[], max: number): string[] {
  return Array.from(new Set(items.filter((x) => typeof x === 'string'))).slice(0, max);
}

function toMillis(val: unknown): number {
  if (val && typeof val === 'object' && 'toMillis' in val) {
    return (val as Timestamp).toMillis();
  }
  return typeof val === 'number' ? val : Date.now();
}

function mapLobbyDoc(id: string, data: Record<string, unknown>): SquadLobby | null {
  const game = data.game;
  if (game !== 'MLBB' && game !== 'BGMI' && game !== 'PUBG' && game !== 'FREE_FIRE') {
    return null;
  }
  const membersRaw = Array.isArray(data.members) ? data.members : [];
  const members: SquadMember[] = [];
  for (const item of membersRaw) {
    if (!item || typeof item !== 'object') continue;
    const m = item as Record<string, unknown>;
    if (typeof m.uid !== 'string' || typeof m.nick !== 'string') continue;
    const entry: SquadMember = {
      uid: m.uid,
      nick: m.nick,
      ...(typeof m.role === 'string' ? { role: m.role } : {}),
    };
    members.push(entry);
  }

  const neededRoles = Array.isArray(data.neededRoles)
    ? data.neededRoles.filter((r): r is string => typeof r === 'string')
    : [];

  return {
    id,
    game,
    rank: typeof data.rank === 'string' ? data.rank : GAME_BY_ID[game].ranks[0],
    creatorUid: typeof data.creatorUid === 'string' ? data.creatorUid : '',
    creatorNick: typeof data.creatorNick === 'string' ? data.creatorNick : 'Player',
    members,
    neededRoles,
    createdAt: toMillis(data.createdAt),
  };
}

function extractCursor(
  docs: { id: string; data: () => Record<string, unknown> }[],
  pageSize: number
): { cursor: LobbyPageCursor | null; hasMore: boolean } {
  const hasMore = docs.length >= pageSize;
  const last = docs[docs.length - 1];
  const ts = last?.data().createdAt;
  const cursor =
    last && ts && typeof ts === 'object' && 'toMillis' in ts
      ? { createdAt: ts as Timestamp, id: last.id }
      : null;
  return { cursor, hasMore: hasMore && cursor !== null };
}

/**
 * Live listener for the first page of open lobbies (ordered newest-first with deterministic
 * documentId tie-breaker for cursor pagination). Older pages are fetched on demand via getDocs.
 */
export function subscribeOpenLobbies(
  game: GameId,
  rank: string,
  onData: (page: LobbyPageResult) => void,
  onError: (err: unknown) => void
): () => void {
  const path = 'lobbies';
  const q = query(
    collection(db, path),
    where('game', '==', game),
    where('rank', '==', rank.slice(0, MAX_RANK_LENGTH)),
    where('status', '==', 'open'),
    orderBy('createdAt', 'desc'),
    orderBy(documentId(), 'desc'),
    limit(OPEN_LOBBIES_PAGE_SIZE)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => mapLobbyDoc(d.id, d.data()))
        .filter((item): item is SquadLobby => item !== null);
      const { cursor, hasMore } = extractCursor(snapshot.docs, OPEN_LOBBIES_PAGE_SIZE);
      onData({ items, cursor, hasMore });
    },
    (error) => {
      onError(error);
      if (!isOfflineError(error)) {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

/**
 * One-time paginated fetch for older open lobbies after the given cursor.
 */
export async function fetchMoreOpenLobbies(
  game: GameId,
  rank: string,
  after: LobbyPageCursor
): Promise<LobbyPageResult> {
  const path = 'lobbies';
  try {
    const q = query(
      collection(db, path),
      where('game', '==', game),
      where('rank', '==', rank.slice(0, MAX_RANK_LENGTH)),
      where('status', '==', 'open'),
      orderBy('createdAt', 'desc'),
      orderBy(documentId(), 'desc'),
      startAfter(after.createdAt, after.id),
      limit(OPEN_LOBBIES_PAGE_SIZE)
    );
    const snapshot = await getDocs(q);
    const items = snapshot.docs
      .map((d) => mapLobbyDoc(d.id, d.data()))
      .filter((item): item is SquadLobby => item !== null);
    const { cursor, hasMore } = extractCursor(snapshot.docs, OPEN_LOBBIES_PAGE_SIZE);
    return { items, cursor, hasMore };
  } catch (error) {
    if (isOfflineError(error)) {
      return { items: [], cursor: after, hasMore: true };
    }
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

/**
 * Live listener for the signed-in user's own active lobbies (bounded to 1 per game = 4 max).
 */
export function subscribeMyLobbies(
  uid: string,
  onData: (lobbies: SquadLobby[]) => void,
  onError: (err: unknown) => void
): () => void {
  const path = 'lobbies';
  const q = query(
    collection(db, path),
    where('memberIds', 'array-contains', uid),
    limit(MY_LOBBIES_LIMIT)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => mapLobbyDoc(d.id, d.data()))
        .filter((item): item is SquadLobby => item !== null);
      onData(items);
    },
    (error) => {
      onError(error);
      if (!isOfflineError(error)) {
        handleFirestoreError(error, OperationType.LIST, path);
      }
    }
  );
}

export async function createLobbyRemote(params: {
  game: GameId;
  rank: string;
  creatorUid: string;
  creatorNick: string;
  role: string;
  neededRoles: string[];
}): Promise<string> {
  const maxSize = GAME_BY_ID[params.game].lobbySize;
  const lobbyId = sanitizeId(`l_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`);
  const creatorNick = sanitizeNick(params.creatorNick);
  const role = sanitizeRole(params.role);
  const rank = params.rank.trim().slice(0, MAX_RANK_LENGTH) || GAME_BY_ID[params.game].ranks[0];
  const neededRoles = dedupeCapped(
    params.neededRoles.map((r) => sanitizeRole(r)),
    MAX_NEEDED_ROLES
  );

  const path = `lobbies/${lobbyId}`;
  try {
    await setDoc(doc(db, 'lobbies', lobbyId), {
      game: params.game,
      rank,
      status: 'open',
      creatorUid: params.creatorUid,
      creatorNick,
      members: [{ uid: params.creatorUid, nick: creatorNick, role }],
      memberIds: [params.creatorUid],
      neededRoles,
      maxSize,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return lobbyId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function joinLobbyRemote(params: {
  lobbyId: string;
  uid: string;
  nick: string;
  role: string;
}): Promise<'joined' | 'full' | 'already_member' | 'missing'> {
  const lobbyId = sanitizeId(params.lobbyId);
  const lobbyRef = doc(db, 'lobbies', lobbyId);
  const nick = sanitizeNick(params.nick);
  const role = sanitizeRole(params.role);
  const path = `lobbies/${lobbyId}`;

  try {
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(lobbyRef);
      if (!snap.exists()) return 'missing';
      const data = snap.data();
      const memberIds = Array.isArray(data.memberIds)
        ? data.memberIds.filter((x): x is string => typeof x === 'string')
        : [];
      const members = Array.isArray(data.members) ? data.members : [];
      const maxSize = typeof data.maxSize === 'number' ? data.maxSize : 4;

      if (memberIds.includes(params.uid)) return 'already_member';
      if (data.status !== 'open' || memberIds.length >= maxSize) return 'full';

      const nextMembers = [...members, { uid: params.uid, nick, role }];
      const nextMemberIds = [...memberIds, params.uid];
      const currentNeeded = Array.isArray(data.neededRoles)
        ? data.neededRoles.filter((x): x is string => typeof x === 'string')
        : [];
      const nextNeeded = dedupeCapped(
        currentNeeded.filter((r) => r !== role),
        MAX_NEEDED_ROLES
      );
      const nextStatus = nextMemberIds.length >= maxSize ? 'full' : 'open';

      tx.update(lobbyRef, {
        members: nextMembers,
        memberIds: nextMemberIds,
        neededRoles: nextNeeded,
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      return 'joined';
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function leaveLobbyRemote(params: {
  lobbyId: string;
  uid: string;
}): Promise<'left' | 'deleted' | 'missing'> {
  const lobbyId = sanitizeId(params.lobbyId);
  const lobbyRef = doc(db, 'lobbies', lobbyId);
  const path = `lobbies/${lobbyId}`;

  try {
    return await runTransaction(db, async (tx) => {
      const snap = await tx.get(lobbyRef);
      if (!snap.exists()) return 'missing';
      const data = snap.data();
      const memberIds = Array.isArray(data.memberIds)
        ? data.memberIds.filter((x): x is string => typeof x === 'string')
        : [];
      const members = Array.isArray(data.members) ? data.members : [];
      const maxSize = typeof data.maxSize === 'number' ? data.maxSize : 4;

      if (!memberIds.includes(params.uid)) return 'missing';

      if (memberIds.length <= 1) {
        tx.delete(lobbyRef);
        return 'deleted';
      }

      const leaving = members.find(
        (m) => m && typeof m === 'object' && (m as Record<string, unknown>).uid === params.uid
      ) as Record<string, unknown> | undefined;
      const leavingRole = typeof leaving?.role === 'string' ? leaving.role : null;

      const nextMembers = members.filter(
        (m) => !(m && typeof m === 'object' && (m as Record<string, unknown>).uid === params.uid)
      );
      const nextMemberIds = memberIds.filter((id) => id !== params.uid);
      const currentNeeded = Array.isArray(data.neededRoles)
        ? data.neededRoles.filter((x): x is string => typeof x === 'string')
        : [];
      const nextNeeded =
        leavingRole && !currentNeeded.includes(leavingRole) && currentNeeded.length < MAX_NEEDED_ROLES
          ? dedupeCapped([...currentNeeded, sanitizeRole(leavingRole)], MAX_NEEDED_ROLES)
          : dedupeCapped(currentNeeded, MAX_NEEDED_ROLES);
      const nextStatus = nextMemberIds.length >= maxSize ? 'full' : 'open';

      tx.update(lobbyRef, {
        members: nextMembers,
        memberIds: nextMemberIds,
        neededRoles: nextNeeded,
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      return 'left';
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function sendReportRemote(params: {
  reporterUid: string;
  reportedUid: string;
  reportedNick: string;
  lobbyId: string;
  reason: string;
  alsoBlock?: boolean;
  canUpdateUserDoc?: boolean;
}): Promise<void> {
  const reportId = sanitizeId(`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`);
  const reportedUid = sanitizeId(params.reportedUid);
  const path = `reports/${reportId}`;
  const reportPayload = {
    reporterUid: params.reporterUid,
    reportedUid,
    reportedNick: sanitizeNick(params.reportedNick),
    lobbyId: sanitizeId(params.lobbyId),
    reason: params.reason.trim().slice(0, MAX_REASON_LENGTH) || 'Something else',
    sentAt: serverTimestamp(),
  };

  try {
    if (params.alsoBlock && params.canUpdateUserDoc) {
      // Atomic batch: create the report AND add the reported UID to the caller's block list together.
      const batch = writeBatch(db);
      batch.set(doc(db, 'reports', reportId), reportPayload);
      batch.update(doc(db, 'users', params.reporterUid), {
        blockedUids: arrayUnion(reportedUid),
        updatedAt: serverTimestamp(),
      });
      await batch.commit();
      return;
    }
    await setDoc(doc(db, 'reports', reportId), reportPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchUserProfile(uid: string): Promise<RemoteUserProfile | null | undefined> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const data = snap.data();
    const fps = data.fps === 60 || data.fps === 90 || data.fps === 120 ? data.fps : 90;
    const theme: ThemeId =
      data.theme === 'dark-red' || data.theme === 'white' ? data.theme : 'dark-grey';
    const lang: LangId = data.lang === 'hi' || data.lang === 'id' ? data.lang : 'en';
    return {
      uid,
      savedKeys: Array.isArray(data.savedKeys)
        ? dedupeCapped(data.savedKeys, MAX_SAVED_KEYS)
        : [],
      brand: typeof data.brand === 'string' ? data.brand.slice(0, MAX_BRAND_LENGTH) : '',
      fps,
      gyro: typeof data.gyro === 'boolean' ? data.gyro : true,
      blockedUids: Array.isArray(data.blockedUids)
        ? dedupeCapped(data.blockedUids, MAX_BLOCKED_UIDS)
        : [],
      theme,
      lang,
    };
  } catch (error) {
    if (isOfflineError(error)) {
      return undefined;
    }
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function buildProfileSnapshot(params: {
  savedKeys: string[];
  device: DeviceConfig;
  blockedUids: string[];
  theme: ThemeId;
  lang: LangId;
}): Omit<RemoteUserProfile, 'uid'> {
  const fps: 60 | 90 | 120 =
    params.device.fps === 60 || params.device.fps === 120 ? params.device.fps : 90;
  return {
    savedKeys: dedupeCapped(params.savedKeys, MAX_SAVED_KEYS),
    brand: (params.device.brand ?? '').slice(0, MAX_BRAND_LENGTH),
    fps,
    gyro: Boolean(params.device.gyro),
    blockedUids: dedupeCapped(params.blockedUids, MAX_BLOCKED_UIDS),
    theme: params.theme,
    lang: params.lang,
  };
}

export async function saveUserProfileRemote(params: {
  uid: string;
  savedKeys: string[];
  device: DeviceConfig;
  blockedUids: string[];
  theme: ThemeId;
  lang: LangId;
  exists: boolean;
  patch?: ProfilePatch;
}): Promise<boolean> {
  const path = `users/${params.uid}`;
  const full = buildProfileSnapshot(params);

  try {
    if (params.exists) {
      const updates: Record<string, unknown> = { updatedAt: serverTimestamp() };
      const source = params.patch ?? full;
      if (source.savedKeys !== undefined) updates.savedKeys = dedupeCapped(source.savedKeys, MAX_SAVED_KEYS);
      if (source.brand !== undefined) updates.brand = source.brand.slice(0, MAX_BRAND_LENGTH);
      if (source.fps !== undefined) updates.fps = source.fps;
      if (source.gyro !== undefined) updates.gyro = Boolean(source.gyro);
      if (source.blockedUids !== undefined) updates.blockedUids = dedupeCapped(source.blockedUids, MAX_BLOCKED_UIDS);
      if (source.theme !== undefined) updates.theme = source.theme;
      if (source.lang !== undefined) updates.lang = source.lang;
      if (Object.keys(updates).length === 1) return true;
      await updateDoc(doc(db, 'users', params.uid), updates);
    } else {
      await setDoc(doc(db, 'users', params.uid), {
        uid: params.uid,
        ...full,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return true;
  } catch (error) {
    if (isOfflineError(error)) {
      return false;
    }
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
