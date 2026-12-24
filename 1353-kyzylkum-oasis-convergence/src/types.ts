export type ColumnId = 'north' | 'center' | 'south';
export type PaceMode = 'hold' | 'normal' | 'forced';
export type GameScreen = 'title' | 'playing' | 'victory' | 'defeat';

export type ConceptPopupId =
  | 'river_boom'
  | 'water_rationing'
  | 'scout_dispatch'
  | 'sandstorm'
  | 'border_patrol'
  | 'logistics_ledger';

export interface Vec2 {
  x: number; // Normalized 0..1 on map canvas
  y: number; // Normalized 0..1 on map canvas
}

export interface OasisNode {
  id: string;
  name: string;
  columnId: ColumnId;
  routeProgress: number; // 0..1 along the column's route
  pos: Vec2;
  maxCapacity: number;
  remainingWater: number;
  scouted: boolean;
  bonusUnlocked: boolean;
  visited: boolean;
}

export interface ColumnState {
  id: ColumnId;
  name: string;
  shortName: string;
  color: string;
  colorHex: number;
  waypoints: Vec2[];
  totalDistance: number; // Abstract march units
  distanceTraveled: number;
  progress: number; // 0..1
  water: number; // 0..100
  maxWater: number;
  morale: number; // 0..100
  pace: PaceMode;
  rationing: boolean;
  arrivedDay: number | null;
  projectedArrivalDay: number;
  dailyWaterUse: number;
  dailySpeed: number;
  inSandstorm: boolean;
  delayedByPatrol: boolean;
  syncBonusDays: number; // Remaining days of relay coordination boost
}

export interface ScoutDispatch {
  id: string;
  fromColumnId: ColumnId;
  kind: 'scout_oasis' | 'sync_relay';
  targetId: string; // Oasis id or target ColumnId
  fromPos: Vec2;
  toPos: Vec2;
  daysTotal: number;
  daysElapsed: number;
  status: 'en_route' | 'completed' | 'intercepted';
  interceptRisk: 'low' | 'moderate' | 'high';
}

export interface SandstormZone {
  id: string;
  name: string;
  center: Vec2;
  radius: number; // Normalized map width fraction
  affectedColumns: ColumnId[];
  startDay: number;
  endDay: number;
  warningDay: number;
}

export interface BorderPatrol {
  id: string;
  name: string;
  route: Vec2[];
  phase: number; // 0..1 along loop
  pos: Vec2;
  dangerRadius: number;
}

export interface CampaignEventLog {
  day: number;
  title: string;
  detail: string;
  severity: 'info' | 'good' | 'warn' | 'danger';
}

export interface ConceptPopupData {
  id: ConceptPopupId;
  kicker: string;
  title: string;
  body: string;
  realWorld: string;
}

export interface TutorialStepData {
  step: number;
  total: number;
  title: string;
  body: string;
  tip: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface CampaignSnapshot {
  screen: GameScreen;
  day: number;
  maxDays: number;
  targetWindowStart: number;
  targetWindowEnd: number;
  selectedColumnId: ColumnId;
  columns: ColumnState[];
  oases: OasisNode[];
  dispatches: ScoutDispatch[];
  sandstorms: SandstormZone[];
  patrols: BorderPatrol[];
  activePopup: ConceptPopupData | null;
  tutorialStep: number | null; // 0..3 when active, null when finished
  ledgerOpen: boolean;
  score: number;
  syncSpread: number;
  syncStatus: 'aligned' | 'drifting' | 'critical';
  endReason: string;
  endSummary: string;
  recentLog: CampaignEventLog[];
  dispatchesAvailableToday: number;
}

export interface GameHandle {
  state: {
    screen: string;
    score: number;
    lives: number;
    day: number;
    player: { x: number; y: number; selectedColumn: ColumnId };
    syncStatus: string;
    columns: Array<{
      id: ColumnId;
      progress: number;
      water: number;
      projectedArrivalDay: number;
      arrivedDay: number | null;
    }>;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  advanceDay(): void;
  startCampaign(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
