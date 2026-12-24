export type ScreenState = 'title' | 'playing' | 'gameover';

export type SluiceId = 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6';
export type BarayId = 'west' | 'east';
export type PaddyId = 'west' | 'center' | 'east';

export type SeasonPhaseId =
  | 'early_monsoon'
  | 'peak_monsoon'
  | 'cloudburst'
  | 'early_dry'
  | 'deep_dry'
  | 'water_festival';

export type PopupEventId =
  | 'cloudburst'
  | 'levee_warning'
  | 'breach_recovery'
  | 'dry_season'
  | 'harvest_1'
  | 'water_festival';

export interface SluiceState {
  id: SluiceId;
  name: string;
  shortLabel: string;
  open: boolean;
  flowRate: number; // L/s currently passing through
}

export interface BarayState {
  id: BarayId;
  name: string;
  volume: number; // 0..1000 m^3
  capacity: number; // 1000 m^3
  percent: number; // 0..100
  depthMeters: number; // 0..4.5m
  overflowing: boolean;
  warning: boolean; // > 85%
  breachStress: number; // 0..100
  breachCooldown: number; // seconds after a breach
}

export interface PaddyState {
  id: PaddyId;
  name: string;
  moisture: number; // 0..100
  growth: number; // 0..100 within current harvest cycle
  status: 'parched' | 'healthy' | 'ripe' | 'flooded';
}

export interface SeasonInfo {
  id: SeasonPhaseId;
  name: string;
  forecast: string;
  inflowBase: number; // L/s
  evapMultiplier: number;
  rainIntensity: number; // 0..1
}

export interface SimulationSnapshot {
  screen: ScreenState;
  day: number; // 0..100
  maxDays: number;
  season: SeasonInfo;
  inflowRate: number;
  outflowRate: number;
  netFlowRate: number;
  harvests: number;
  targetHarvests: number;
  harvestProgress: number; // 0..100
  leveeIntegrity: number; // 0..3
  maxLeveeIntegrity: number;
  score: number;
  bestScore: number;
  paused: boolean;
  speedMultiplier: 1 | 2;
  tutorialActive: boolean;
  tutorialStep: number;
  festivalActive: boolean;
  victory: boolean;
  endReason: string;
  sluices: Record<SluiceId, SluiceState>;
  barays: Record<BarayId, BarayState>;
  paddies: Record<PaddyId, PaddyState>;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    day: number;
    harvests: number;
    season: SeasonPhaseId;
    tutorialStep: number;
    player: {
      role: string;
      openSluices: SluiceId[];
    };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  toggleSluice(id: SluiceId): void;
  startGame(): void;
  restartGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
