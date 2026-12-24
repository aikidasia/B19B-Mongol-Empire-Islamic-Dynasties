export type ShipHullType = 'river_craft' | 'seagoing';

export type ShipOrder = 'shelter' | 'anchor' | 'channel';

export type OrderScope = 'selected' | 'class' | 'all';

export type ShipStatus = 'afloat' | 'grounded' | 'capsized';

export type ScreenState = 'title' | 'playing' | 'gameover';

export type ConceptId =
  | 'isobars'
  | 'wind_shelter'
  | 'draft_shoals'
  | 'ocean_currents'
  | 'magnetic_compass';

export interface ConceptCard {
  id: ConceptId;
  eyebrow: string;
  title: string;
  body: string;
  tip: string;
}

export interface TutorialStep {
  title: string;
  body: string;
  hint: string;
  actionLabel: string;
}

export interface StormPhaseConfig {
  index: number;
  name: string;
  startTime: number;
  endTime: number;
  centralPressureHpa: number;
  maxWindKnots: number;
  currentStrength: number;
  cloudObscuration: number;
  description: string;
}

export interface ShipEntity {
  id: string;
  name: string;
  hullType: ShipHullType;
  x: number;
  y: number;
  vx: number;
  vy: number;
  heading: number;
  targetX: number;
  targetY: number;
  order: ShipOrder;
  status: ShipStatus;
  /** Hull draft in meters (depth below waterline). */
  draftMeters: number;
  /** Relative wind surface area / catch factor. */
  windage: number;
  /** Resistance to rolling/capsizing (higher = more stable). */
  keelStability: number;
  /** 0..100 hull stability / integrity before capsizing. */
  stability: number;
  /** Current water depth under ship in meters. */
  waterDepth: number;
  /** 0..1 how sheltered the ship is by Takashima Island. */
  shelterFactor: number;
  /** Computed drift vector for visual indicator. */
  driftVx: number;
  driftVy: number;
  /** Warning state for pulsing icon. */
  warningText: string;
}

export interface SimSnapshot {
  screen: ScreenState;
  time: number;
  duration: number;
  phaseIndex: number;
  phaseName: string;
  speedMultiplier: number;
  paused: boolean;
  centralPressureHpa: number;
  displayedPressureHpa: number;
  barometerDriftHpa: number;
  barometerNeedsCalibration: boolean;
  currentsUnlocked: boolean;
  currentsOverlayOn: boolean;
  compassUnlocked: boolean;
  compassErrorDeg: number;
  compassNeedsAlignment: boolean;
  cloudObscuration: number;
  eyeX: number;
  eyeY: number;
  windKnots: number;
  fleetSurvivalPct: number;
  shipsAfloat: number;
  shipsTotal: number;
  riverAfloat: number;
  riverTotal: number;
  seagoingAfloat: number;
  seagoingTotal: number;
  shoalGroundings: number;
  capsizes: number;
  forecastAccuracy: number;
  selectedShipId: string;
  orderScope: OrderScope;
  tutorialActive: boolean;
  tutorialStep: number;
  activeConcept: ConceptId | null;
  score: number;
}

export interface SavedRecord {
  bestSurvivalPct: number;
  bestAccuracy: number;
  bestScore: number;
  runsCompleted: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    phase: number;
    shipsAfloat: number;
    forecastAccuracy: number;
    paused: boolean;
    player: { x: number; y: number; selectedShipId: string };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(skipTutorial?: boolean): void;
  restart(): void;
  issueOrder(order: ShipOrder, scope?: OrderScope): void;
  calibrateBarometer(): void;
  alignCompass(): void;
  toggleCurrents(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
