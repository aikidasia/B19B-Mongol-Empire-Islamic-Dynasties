export type GameScreen = 'title' | 'playing' | 'paused' | 'shift_complete' | 'gameover';

export type StationIndex = 0 | 1 | 2 | 3;

export type EduTipId =
  | 'standardization'
  | 'lateen_sail'
  | 'sea_biscuit'
  | 'prestage_cart'
  | 'quality_gate';

export interface ShiftConfig {
  id: number;
  name: string;
  subtitle: string;
  quota: number;
  baseSpeed: number; // world px/sec along canal
  spawnInterval: number; // seconds between hulls
  allowRefitOrders: boolean; // hulls that arrive with stage 1 already fitted
  hasPreStageCart: boolean; // workflow upgrade: pre-stage supply cart
  hasQualityGate: boolean; // 4th gate: inspect & approve quality seal
  introTip?: EduTipId;
  summaryLesson: string;
}

export interface GalleyState {
  id: number;
  x: number;
  y: number;
  stage: number; // 0 = bare keel, 1 = ribbed hull, 2 = rigged & sailed, 3 = oars & rations complete
  requiredStages: boolean[]; // [needsTimber, needsRigging, needsRations]
  fittedStages: boolean[]; // [hasTimber, hasRigging, hasRations]
  isRefit: boolean;
  isExpress: boolean;
  speedMultiplier: number;
  qualityApproved: boolean;
  hasDefect: boolean;
  missedStations: number;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  realWorld: string;
}

export interface TutorialStep {
  eyebrow: string;
  title: string;
  body: string;
  callout: string;
  calloutTouch?: string;
}

export interface EduTip {
  id: EduTipId;
  eyebrow: string;
  title: string;
  body: string;
  realWorld: string;
}

export interface HudSnapshot {
  screen: GameScreen;
  shiftIndex: number;
  shiftName: string;
  completed: number;
  quota: number;
  elapsedSeconds: number;
  score: number;
  streak: number;
  bestStreak: number;
  lives: number;
  maxLives: number;
  accuracy: number;
  speedFast: boolean;
  hasPreStageCart: boolean;
  cartCooldown: number; // 0 = ready
  hasQualityGate: boolean;
  stationReady: [boolean, boolean, boolean, boolean];
  stationStaged: [boolean, boolean, boolean];
  statusText: string;
}

export interface PersistentRecords {
  bestScore: number;
  fastestShift1: number | null;
  highestShiftCleared: number;
  tutorialSeen: boolean;
  autoTips: boolean;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    shift: number;
    completed: number;
    quota: number;
    streak: number;
    activeGalleys: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startShift(shiftIndex?: number): void;
  dispatchStation(stationIdx: StationIndex): boolean;
  triggerPreStageCart(): boolean;
  toggleSpeed(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
