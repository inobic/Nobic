import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  type Timestamp,
  updateDoc,
  where,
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

export function subscribeOpenLobbies(
  game: GameId,
  rank: string,
  onData: (lobbies: SquadLobby[]) => void,
  onError: (err: unknown) => void
): () => void {
  const path = 'lobbies';
  const q = query(
    collection(db, path),
    where('game', '==', game),
    where('rank', '==', rank.slice(0, MAX_RANK_LENGTH)),
    where('status', '==', 'open'),
    limit(30)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((d) => mapLobbyDoc(d.id, d.data()))
        .filter((item): item is SquadLobby => item !== null)
        .sort((a, b) => b.createdAt - a.createdAt);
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

export function subscribeMyLobbies(
  uid: string,
  onData: (lobbies: SquadLobby[]) => void,
  onError: (err: unknown) => void
): () => void {
  const path = 'lobbies';
  const q = query(
    collection(db, path),
    where('memberIds', 'array-contains', uid),
    limit(10)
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
  const neededRoles = Array.from(
    new Set(params.neededRoles.map((r) => sanitizeRole(r)))
  ).slice(0, MAX_NEEDED_ROLES);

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
      const nextNeeded = currentNeeded.filter((r) => r !== role).slice(0, MAX_NEEDED_ROLES);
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
          ? [...currentNeeded, sanitizeRole(leavingRole)]
          : currentNeeded.slice(0, MAX_NEEDED_ROLES);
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
}): Promise<void> {
  const reportId = sanitizeId(`r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`);
  const path = `reports/${reportId}`;
  try {
    await setDoc(doc(db, 'reports', reportId), {
      reporterUid: params.reporterUid,
      reportedUid: sanitizeId(params.reportedUid),
      reportedNick: sanitizeNick(params.reportedNick),
      lobbyId: sanitizeId(params.lobbyId),
      reason: params.reason.trim().slice(0, MAX_REASON_LENGTH) || 'Something else',
      sentAt: serverTimestamp(),
    });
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
        ? data.savedKeys.filter((x): x is string => typeof x === 'string').slice(0, MAX_SAVED_KEYS)
        : [],
      brand: typeof data.brand === 'string' ? data.brand.slice(0, MAX_BRAND_LENGTH) : '',
      fps,
      gyro: typeof data.gyro === 'boolean' ? data.gyro : true,
      blockedUids: Array.isArray(data.blockedUids)
        ? data.blockedUids.filter((x): x is string => typeof x === 'string').slice(0, MAX_BLOCKED_UIDS)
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

export async function saveUserProfileRemote(params: {
  uid: string;
  savedKeys: string[];
  device: DeviceConfig;
  blockedUids: string[];
  theme: ThemeId;
  lang: LangId;
  exists: boolean;
}): Promise<boolean> {
  const path = `users/${params.uid}`;
  const fps = params.device.fps === 60 || params.device.fps === 120 ? params.device.fps : 90;
  const payload = {
    savedKeys: params.savedKeys.slice(0, MAX_SAVED_KEYS),
    brand: (params.device.brand ?? '').slice(0, MAX_BRAND_LENGTH),
    fps,
    gyro: Boolean(params.device.gyro),
    blockedUids: params.blockedUids.slice(0, MAX_BLOCKED_UIDS),
    theme: params.theme,
    lang: params.lang,
    updatedAt: serverTimestamp(),
  };

  try {
    if (params.exists) {
      await updateDoc(doc(db, 'users', params.uid), payload);
    } else {
      await setDoc(doc(db, 'users', params.uid), {
        uid: params.uid,
        ...payload,
        createdAt: serverTimestamp(),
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
