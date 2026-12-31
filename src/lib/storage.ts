import {
  type DeviceConfig,
  GAME_BY_ID,
  type GameId,
  type SquadLobby,
  type SquadMember,
  type SquadReport,
} from './types';

const KEYS = {
  saved: 'nobic_saved_keys',
  device: 'nobic_device_config',
  squadUser: 'nobic_squad_user',
  squadLobbies: 'nobic_squad_lobbies',
  squadBlocks: 'nobic_squad_blocks',
  squadReports: 'nobic_squad_reports',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
}

export function loadSavedKeys(): string[] {
  const list = readJson<unknown>(KEYS.saved, []);
  return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
}

export function saveSavedKeys(keys: string[]): void {
  writeJson(KEYS.saved, keys);
}

export function detectDefaultDevice(): DeviceConfig {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent.toLowerCase() : '';
  const brandMatchers: [string, string][] = [
    ['iphone', 'apple'],
    ['ipad', 'apple'],
    ['poco', 'poco'],
    ['iqoo', 'iqoo'],
    ['redmi', 'xiaomi'],
    ['xiaomi', 'xiaomi'],
    ['vivo', 'vivo'],
    ['oneplus', 'oneplus'],
    ['realme', 'realme'],
    ['samsung', 'samsung'],
    ['sm-', 'samsung'],
    ['moto', 'moto'],
    ['nothing', 'nothing'],
    ['infinix', 'infinix'],
    ['rog', 'rog'],
    ['pixel', 'pixel'],
    ['tecno', 'tecnolava'],
    ['lava', 'tecnolava'],
    ['oppo', 'oppo'],
    ['honor', 'honor'],
    ['huawei', 'huawei'],
    ['nokia', 'nokia'],
    ['xperia', 'sony'],
    ['sony', 'sony'],
    ['lg-', 'lg'],
    ['htc', 'htc'],
    ['redmagic', 'redmagic'],
    ['nubia', 'redmagic'],
    ['black shark', 'blackshark'],
    ['lenovo', 'lenovo'],
    ['zte', 'lenovo'],
  ];

  let brand: string | null = null;
  for (const [needle, id] of brandMatchers) {
    if (ua.includes(needle)) {
      brand = id;
      break;
    }
  }
  return { brand, fps: 90, gyro: true };
}

export function loadDeviceConfig(): DeviceConfig {
  const stored = readJson<DeviceConfig | null>(KEYS.device, null);
  if (
    stored &&
    (stored.fps === 60 || stored.fps === 90 || stored.fps === 120) &&
    typeof stored.gyro === 'boolean' &&
    (stored.brand === null || typeof stored.brand === 'string')
  ) {
    return stored;
  }
  return detectDefaultDevice();
}

export function saveDeviceConfig(device: DeviceConfig): void {
  writeJson(KEYS.device, device);
}

export function loadSquadUser(): SquadMember | null {
  const stored = readJson<SquadMember | null>(KEYS.squadUser, null);
  if (stored && typeof stored.uid === 'string' && typeof stored.nick === 'string') {
    return stored;
  }
  return null;
}

export function saveSquadUser(user: SquadMember | null): void {
  if (!user) {
    try {
      window.localStorage.removeItem(KEYS.squadUser);
    } catch {
      // ignore
    }
    return;
  }
  writeJson(KEYS.squadUser, user);
}

export function createSquadUser(rawName: string): SquadMember {
  const nick = rawName.trim().split(/\s+/)[0]?.slice(0, 12) || 'Player';
  const uid = `u_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const user = { uid, nick };
  saveSquadUser(user);
  return user;
}

function isValidMember(val: unknown): val is SquadMember {
  if (!val || typeof val !== 'object') return false;
  const m = val as Record<string, unknown>;
  return (
    typeof m.uid === 'string' &&
    m.uid.length > 0 &&
    typeof m.nick === 'string' &&
    m.nick.length > 0 &&
    (m.role === undefined || typeof m.role === 'string')
  );
}

function isValidLobby(val: unknown): val is SquadLobby {
  if (!val || typeof val !== 'object') return false;
  const l = val as Record<string, unknown>;
  const validGame =
    l.game === 'MLBB' || l.game === 'BGMI' || l.game === 'PUBG' || l.game === 'FREE_FIRE';
  return (
    typeof l.id === 'string' &&
    validGame &&
    typeof l.rank === 'string' &&
    typeof l.creatorUid === 'string' &&
    typeof l.creatorNick === 'string' &&
    Array.isArray(l.members) &&
    l.members.every(isValidMember) &&
    (l.neededRoles === undefined ||
      (Array.isArray(l.neededRoles) && l.neededRoles.every((r) => typeof r === 'string'))) &&
    typeof l.createdAt === 'number'
  );
}

export function loadSquadLobbies(): SquadLobby[] {
  const list = readJson<unknown>(KEYS.squadLobbies, []);
  return Array.isArray(list) ? list.filter(isValidLobby) : [];
}

export function saveSquadLobbies(lobbies: SquadLobby[]): void {
  writeJson(KEYS.squadLobbies, lobbies);
}

export function loadBlockedUids(): string[] {
  const list = readJson<unknown>(KEYS.squadBlocks, []);
  return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : [];
}

export function saveBlockedUids(uids: string[]): void {
  writeJson(KEYS.squadBlocks, uids);
}

function isValidReport(val: unknown): val is SquadReport {
  if (!val || typeof val !== 'object') return false;
  const r = val as Record<string, unknown>;
  return (
    typeof r.id === 'string' &&
    typeof r.reporterUid === 'string' &&
    typeof r.reportedUid === 'string' &&
    typeof r.reportedNick === 'string' &&
    typeof r.lobbyId === 'string' &&
    typeof r.reason === 'string' &&
    typeof r.sentAt === 'number'
  );
}

export function loadSquadReports(): SquadReport[] {
  const list = readJson<unknown>(KEYS.squadReports, []);
  return Array.isArray(list) ? list.filter(isValidReport) : [];
}

export function saveSquadReports(reports: SquadReport[]): void {
  writeJson(KEYS.squadReports, reports);
}

export function isLobbyFull(lobby: SquadLobby): boolean {
  return lobby.members.length >= GAME_BY_ID[lobby.game].lobbySize;
}

export function isMemberOfLobby(lobby: SquadLobby, uid: string | undefined): boolean {
  return Boolean(uid && lobby.members.some((m) => m.uid === uid));
}

export function hasBlockedMember(lobby: SquadLobby, blocked: Set<string>): boolean {
  return lobby.members.some((m) => blocked.has(m.uid));
}

export function canJoinLobby(lobby: SquadLobby, uid: string): boolean {
  return !isLobbyFull(lobby) && !isMemberOfLobby(lobby, uid);
}

export function clearAllLocalData(): void {
  try {
    Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // ignore
  }
}

export function sanitizeGameId(val: string): GameId {
  if (val === 'MLBB' || val === 'BGMI' || val === 'PUBG' || val === 'FREE_FIRE') return val;
  return 'MLBB';
}
