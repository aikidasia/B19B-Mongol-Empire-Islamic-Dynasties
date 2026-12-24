export type ArmorClass = 'light' | 'medium' | 'heavy';
export type MarchPace = 'cautious' | 'steady' | 'forced';
export type GameScreen = 'title' | 'playing' | 'gameover';

export type ConceptId =
  | 'viscosity'
  | 'furrows'
  | 'bottleneck'
  | 'fatigue'
  | 'rain_cycle'
  | 'armor_load';

export interface SimConfig {
  armorClass: ArmorClass;
  armorWeightKg: number;
  rainfallMmHr: number;
  dynamicRainCycle: boolean;
  corridorWidthM: number; // Narrowest northern bottleneck width in meters (40..150)
  marchPace: MarchPace;
}

export interface FurrowBand {
  yCenterM: number;
  depthM: number;
  extraMoisture: number;
  dragBonus: number;
}

export interface UnitState {
  id: number;
  xM: number; // Centered around 0 (-halfWidth .. +halfWidth)
  yM: number; // 0 (South start) .. 300 (North objective)
  vx: number;
  vy: number;
  speedMs: number;
  fatigue: number; // 0 .. 100
  resting: boolean;
  restStops: number;
  inFurrow: boolean;
  miredIntensity: number; // 0 .. 1
  stepAccum: number;
  finished: boolean;
  finishTimeSec: number;
}

export interface SimTelemetry {
  elapsedSec: number;
  progressPct: number;
  avgSpeedMs: number;
  mudDragCoeff: number;
  soilMoisturePct: number;
  soilViscosityPaS: number;
  rainfallMmHr: number;
  rainPhaseLabel: string;
  soilStateLabel: string;
  avgFatiguePct: number;
  peakFatiguePct: number;
  restingCount: number;
  totalRestStops: number;
  trappedCount: number;
  corridorWidthAtFrontM: number;
  bottleneckCompressionPct: number;
  running: boolean;
  forcedRestActive: boolean;
  completed: boolean;
}

export interface TrialRecord {
  id: number;
  armorLabel: string;
  armorWeightKg: number;
  avgMoisturePct: number;
  corridorWidthM: number;
  paceLabel: string;
  transitTimeSec: number;
  peakFatiguePct: number;
  restStops: number;
}

export interface SimTickEvents {
  triggeredConcepts: ConceptId[];
  stepSound: boolean;
  armorClank: boolean;
  restTriggered: boolean;
  trialCompleted: boolean;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    player: { x: number; y: number; progressPct: number; fatigue: number };
    telemetry: SimTelemetry;
    config: SimConfig;
    activeModal: string | null;
    tutorialStep: number;
    trialsCompleted: number;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  runTrial(): void;
  resetTrial(): void;
  setConfig(partial: Partial<SimConfig>): void;
  dismissModals(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
