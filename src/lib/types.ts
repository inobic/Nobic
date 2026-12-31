export type GameId = 'MLBB' | 'BGMI' | 'PUBG' | 'FREE_FIRE';

export interface GameMeta {
  id: GameId;
  label: string;
  full: string;
  searchHint: string;
  lobbySize: number;
  ranks: string[];
  filters: string[];
  roles: string[];
}

export const GAMES: GameMeta[] = [
  {
    id: 'MLBB',
    label: 'MLBB',
    full: 'Mobile Legends',
    searchHint: 'Search a hero, role or spell',
    lobbySize: 5,
    ranks: ['Epic', 'Glory', 'Honor', 'Immortal'],
    filters: [
      'Buff',
      'Nerf',
      'Adjust',
      'All Hero',
      'Jungle',
      'EXP Lane',
      'Fighter',
      'Assassin',
      'Marksman',
      'Mage',
      'Tank',
      'Support',
    ],
    roles: ['EXP', 'Jungle', 'Mid', 'Gold', 'Roam'],
  },
  {
    id: 'BGMI',
    label: 'BGMI',
    full: 'BGMI',
    searchHint: 'Search your phone',
    lobbySize: 4,
    ranks: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Crown', 'Ace', 'Conqueror'],
    filters: ['60 FPS', '90 FPS', '120 FPS'],
    roles: ['IGL', 'Assaulter', 'Sniper', 'Support'],
  },
  {
    id: 'PUBG',
    label: 'PUBG',
    full: 'PUBG Mobile',
    searchHint: 'Search your phone',
    lobbySize: 4,
    ranks: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Crown', 'Ace', 'Conqueror'],
    filters: ['60 FPS', '90 FPS', '120 FPS'],
    roles: ['IGL', 'Assaulter', 'Sniper', 'Support'],
  },
  {
    id: 'FREE_FIRE',
    label: 'FREE FIRE',
    full: 'Free Fire',
    searchHint: 'Search your phone',
    lobbySize: 4,
    ranks: ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Heroic', 'Grandmaster'],
    filters: ['Budget', 'Mid-range', 'Flagship'],
    roles: ['Rusher', 'Sniper', 'Support', 'Grenadier'],
  },
];

export const GAME_BY_ID: Record<GameId, GameMeta> = Object.fromEntries(
  GAMES.map((g) => [g.id, g])
) as Record<GameId, GameMeta>;

export const SCOPES = ['TPP', 'FPP', 'Red dot', '2x', '3x', '4x', '6x', '8x'] as const;
export const FF_SCOPES = ['General', 'Red dot', '2x', '4x', 'Sniper', 'Free look'] as const;
export const FRAME_RATES = [60, 90, 120] as const;

export const REPORT_REASONS = [
  'Abusive or rude',
  'Cheating or hacking',
  'Spam or scam',
  'Something else',
] as const;

export interface RawHero {
  id: number;
  name: string;
  role: string;
  role2: string;
  lane: string;
  spell: string;
  tip: string;
  items: string[];
  settings: [string, string][];
}

export interface RawPhone {
  id: string;
  brand: string;
  tier: string;
  models: string;
  camera: number[];
  ads: number[];
  gyro: number[];
  controls: [string, string][];
}

export interface RawFreeFirePhone {
  id: string;
  brand: string;
  tier: string;
  hz: string;
  models: string;
  sens: number[];
  tip: string;
  controls: [string, string][];
}

export interface RawDataJson {
  heroes: RawHero[];
  phones: RawPhone[];
  freeFire: RawFreeFirePhone[];
}

export type PatchChangeType = 'buff' | 'nerf' | 'adjust';
export type BuildStyle = 'sustain' | 'damage';

export interface HeroLaneBuild {
  lane: string;
  category: 'side' | 'jungle';
  style?: BuildStyle;
  spell: string;
  items: string[];
  tip: string;
  settings?: [string, string][];
}

export interface HeroPatchUpdate {
  heroId: number;
  type: PatchChangeType;
  patch: string;
  headline: string;
  details: string;
}

export interface HeroCombo {
  title: string;
  steps: string;
  note: string;
}

export interface HeroEntry {
  kind: 'hero';
  key: string;
  game: 'MLBB';
  id: number;
  name: string;
  role: string;
  role2: string;
  lane: string;
  spell: string;
  tip: string;
  items: string[];
  settings: [string, string][];
  portrait: string;
  title: string;
  subtitle: string;
  note: string;
  filters: string[];
  primaryStyle?: BuildStyle;
  altBuild?: HeroLaneBuild;
  patchUpdate?: HeroPatchUpdate;
  combos?: HeroCombo[];
}

export interface PhoneEntry {
  kind: 'phone';
  key: string;
  game: 'BGMI' | 'PUBG';
  id: string;
  brandId: string;
  brand: string;
  model: string;
  tier: string;
  models: string;
  camera: number[];
  ads: number[];
  gyro: number[];
  controls: [string, string][];
  title: string;
  subtitle: string;
  note: string;
  filters: string[];
}

export interface FreeFirePhoneEntry {
  kind: 'freeFire';
  key: string;
  game: 'FREE_FIRE';
  id: string;
  brandId: string;
  brand: string;
  model: string;
  tier: string;
  hz: string;
  models: string;
  sens: number[];
  tip: string;
  controls: [string, string][];
  title: string;
  subtitle: string;
  note: string;
  filters: string[];
}

export type CatalogEntry = HeroEntry | PhoneEntry | FreeFirePhoneEntry;

export interface DeviceConfig {
  brand: string | null;
  fps: number;
  gyro: boolean;
}

export interface SquadMember {
  uid: string;
  nick: string;
  role?: string;
}

export interface SquadLobby {
  id: string;
  game: GameId;
  rank: string;
  creatorUid: string;
  creatorNick: string;
  members: SquadMember[];
  neededRoles?: string[];
  createdAt: number;
}

export interface SquadReport {
  id: string;
  reporterUid: string;
  reportedUid: string;
  reportedNick: string;
  lobbyId: string;
  reason: string;
  sentAt: number;
}
