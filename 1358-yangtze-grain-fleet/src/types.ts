export type ScreenMode = 'title' | 'playing' | 'gameover';

export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export type LockMode = 'open' | 'timed' | 'closed';

export type BargeType = 'light' | 'heavy';

export type NodeId =
  | 'suzhou'
  | 'hangzhou'
  | 'zhenjiang'
  | 'yangzhou'
  | 'huaiyin'
  | 'jiankang'
  | 'chuzhou'
  | 'runzhou';

export type EdgeId =
  | 'suzhou_zhenjiang'
  | 'hangzhou_yangzhou'
  | 'zhenjiang_huaiyin'
  | 'yangzhou_huaiyin'
  | 'zhenjiang_jiankang'
  | 'huaiyin_chuzhou'
  | 'yangzhou_runzhou'
  | 'huaiyin_jiankang'
  | 'huaiyin_runzhou';

export type LockId = 'lock_west' | 'lock_east' | 'lock_north';

export type ConceptId =
  | 'barge_tonnage'
  | 'lock_gates'
  | 'flood_surge'
  | 'emergency_dredging'
  | 'low_water_bottlenecks';

export interface Vec2 {
  x: number;
  y: number;
}

export interface CanalNode {
  id: NodeId;
  name: string;
  role: 'paddy' | 'junction' | 'city';
  x: number;
  y: number;
  granary?: number; // 0..100 for cities
  maxGranary?: number;
  depletionRate?: number; // % per second base
  dispatchCooldown?: number; // seconds remaining for paddies
  deliveriesReceived?: number;
}

export interface CanalEdge {
  id: EdgeId;
  from: NodeId;
  to: NodeId;
  name: string;
  waypoints: Vec2[];
  length: number;
  lockId?: LockId;
  blocked: boolean;
  dredgingProgress: number; // 0 when not dredging, >0..1 while clearing
  canSilt: boolean;
}

export interface LockGateEntity {
  id: LockId;
  name: string;
  edgeId: EdgeId;
  t: number; // 0..1 along edge
  x: number;
  y: number;
  angle: number; // radians tangent of edge
  mode: LockMode;
  cycleTimer: number; // 0..cyclePeriod
  cyclePeriod: number;
  isPassable: boolean;
}

export interface BargeEntity {
  id: number;
  type: BargeType;
  origin: NodeId;
  destination: NodeId;
  routeEdges: EdgeId[];
  edgeIndex: number;
  edgeProgress: number; // 0..1
  x: number;
  y: number;
  angle: number;
  grainAmount: number;
  silverReward: number;
  waitingAtLock: LockId | null;
  floodDamaged: boolean;
  floodWarningTimer: number;
}

export interface BargeSpec {
  type: BargeType;
  label: string;
  cost: number;
  grainAmount: number;
  silverReward: number;
  baseSpeed: number; // world px/s
  lowWaterFactor: number;
  floodRiskOpenLock: boolean;
}

export interface SeasonConfig {
  id: SeasonId;
  name: string;
  subtitle: string;
  startDay: number;
  endDay: number;
  flowLabel: string;
  flowClass: 'flow-normal' | 'flow-flood' | 'flow-low';
  waterSpeedMult: number;
  consumptionMult: number;
  tintHex: number;
  tintAlpha: number;
  waterColor: number;
  foamAlpha: number;
}

export interface ConceptCard {
  id: ConceptId;
  kicker: string;
  title: string;
  definition: string;
  body: string;
  realWorld: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface SavedProfile {
  schemaVersion: number;
  bestScore: number;
  campaignsWon: number;
}

export interface SimulationSnapshot {
  screen: ScreenMode;
  victory: boolean;
  failedCity: string | null;
  score: number;
  lives: number;
  day: number;
  maxDays: number;
  season: SeasonId;
  silver: number;
  totalSilverEarned: number;
  deliveries: number;
  selectedBarge: BargeType;
  selectedPaddy: NodeId | null;
  paused: boolean;
  speedMultiplier: number;
  tutorialActive: boolean;
  tutorialStep: number; // 0, 1, 2, 3 (done)
  activeConcept: ConceptId | null;
  player: {
    activeBarges: number;
    blockedCanals: number;
    lowestGranary: number;
  };
}

export interface GameHandle {
  state: SimulationSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCampaign(withTutorial?: boolean): void;
  dispatchToCity(cityId: NodeId, bargeType?: BargeType): boolean;
  cycleLock(lockId: LockId): LockMode | null;
  dredgeCanal(edgeId: EdgeId): boolean;
  dismissConcept(): void;
  skipTutorial(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
