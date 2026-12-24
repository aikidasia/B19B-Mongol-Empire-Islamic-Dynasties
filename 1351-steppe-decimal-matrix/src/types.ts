export type ClanId = 'falcon' | 'wolf' | 'stag' | 'sun';
export type RoleId = 'rider' | 'archer' | 'supply';
export type ScreenMode = 'title' | 'playing' | 'gameover';

export type ConceptKey =
  | 'factionalism'
  | 'tribute'
  | 'jagun'
  | 'mingghan'
  | 'tumen';

export interface RecruitTile {
  id: number;
  clan: ClanId;
  role: RoleId;
  hasHorse: boolean;
  /** 0.0 (entry) -> 1.0 (bin arrival) */
  progress: number;
  /** Locked once passing Gate 1 (0.38) and Gate 2 (0.68) */
  decidedGate1: boolean;
  decidedGate2: boolean;
  targetBin: 0 | 1 | 2;
  /** Visual wobble/speed variation */
  speed: number;
}

export interface UnitBinState {
  index: 0 | 1 | 2;
  name: string;
  shortLabel: string;
  kind: 'arban' | 'reserve';
  capacity: number;
  recruits: Array<{ clan: ClanId; role: RoleId; hasHorse: boolean }>;
  clanCounts: Record<ClanId, number>;
  /** 0..1 tension level when one clan dominates or reserve nears overflow */
  tension: number;
  warningActive: boolean;
}

export interface TributeOrder {
  id: number;
  title: string;
  requiredRole: RoleId | null;
  requiredRoleCount: number;
  requiredHorses: number;
  timeRemaining: number;
  duration: number;
  rewardFavor: number;
  fulfilled: boolean;
}

export interface TutorialState {
  active: boolean;
  stepIndex: number;
  completed: boolean;
  waitingForAction: boolean;
}

export interface GameStats {
  arbansCompleted: number;
  harmoniousArbans: number;
  jagunsFormed: number;
  mingghansFormed: number;
  tumensFormed: number;
  tributesCompleted: number;
  tributesMissed: number;
  factionalismPenalties: number;
  overflowPenalties: number;
  recruitsSorted: number;
}

export interface GameStateSnapshot {
  screen: ScreenMode;
  score: number;
  lives: number;
  maxLives: number;
  targetArbans: number;
  endlessMode: boolean;
  victory: boolean;
  paused: boolean;
  activeBin: 0 | 1 | 2;
  gate1ToBin0: boolean;
  gate2ToBin1: boolean;
  recruitsOnTrack: number;
  bins: Array<{ count: number; capacity: number; tension: number }>;
  activeTribute: TributeOrder | null;
  tutorialStep: number;
  tutorialActive: boolean;
  stats: GameStats;
  player: { x: number; y: number; activeBin: number };
}

export interface SaveData {
  schemaVersion: number;
  highScore: number;
  tutorialSeen: boolean;
  bestArbans: number;
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  selectBin(binIndex: 0 | 1 | 2): void;
  toggleGate(gateIndex: 1 | 2): void;
  startShift(skipTutorial?: boolean): void;
  skipTutorial(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
