export type ScreenState = 'title' | 'playing' | 'gameover';

export type SignalCode = 1 | 2 | 3;

export type NodeKind = 'pass' | 'tower' | 'garrison';

export type WindDir = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';

export type WindStrength = 'calm' | 'breeze' | 'gust';

export type DayPhase = 'day' | 'night';

export type EduTopicId =
  | 'welcome_network'
  | 'wind_drift'
  | 'mountain_mist'
  | 'harvest_caravan'
  | 'night_fire';

export interface TowerNode {
  id: string;
  name: string;
  kind: NodeKind;
  gx: number; // grid column 0..6
  gy: number; // grid row 0..4
  fuel: number; // 0..100 (passes & garrison have infinite 100)
  maxFuel: number;
  lit: boolean;
  inMist: boolean;
}

export interface RelayLink {
  id: string;
  fromId: string;
  toId: string;
  blockedByMist: boolean;
  blockedByWind: boolean;
  active: boolean;
}

export interface ThreatEvent {
  id: string;
  passId: string;
  code: SignalCode;
  label: string;
  timeRemaining: number;
  maxTime: number;
  delivering: boolean;
  deliveryProgress: number; // 0..1 along path
  deliveryPath: string[];
}

export interface MistZone {
  id: string;
  gx: number;
  gy: number;
  radius: number; // in grid units
  timeRemaining: number;
  maxTime: number;
  alpha: number;
}

export interface CaravanEntity {
  id: string;
  waypoints: Array<{ gx: number; gy: number }>;
  segmentIndex: number;
  segmentT: number;
  gx: number;
  gy: number;
  collected: boolean;
  fuelBonus: number;
}

export interface EduDialogContent {
  id: EduTopicId;
  kicker: string;
  title: string;
  body: string;
  vocabTerm: string;
  vocabDef: string;
  realWorld: string;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  score: number;
  highScore: number;
  lives: number;
  garrisonHp: number;
  wave: number;
  phase: DayPhase;
  selectedCode: SignalCode;
  windDir: WindDir;
  windStrength: WindStrength;
  activeThreats: number;
  signalsDelivered: number;
  caravansCollected: number;
  tutorialStep: number;
  paused: boolean;
  player: { x: number; y: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
