export type RegionId =
  | 'china'
  | 'southeast_asia'
  | 'india'
  | 'arabia_persia'
  | 'east_africa';

export type WaterAvailability = 'abundant' | 'moderate' | 'scarce';

export type MonsoonType = 'NE_MONSOON' | 'SW_MONSOON' | 'TRANSITION';

export type WindAlignment = 'tailwind' | 'crosswind' | 'headwind' | 'calm';

export type ScholarId = 'navigator' | 'botanist' | 'diplomat';

export type ConceptId =
  | 'monsoon_calendar'
  | 'freshwater_tankers'
  | 'scholar_assignment'
  | 'weather_event'
  | 'diplomatic_parley'
  | 'monsoon_shift';

export type ScreenMode = 'title' | 'playing' | 'victory' | 'gameover';

export interface TradeOffer {
  id: string;
  label: string;
  giveResource: 'porcelain' | 'silk' | 'spices';
  giveAmount: number;
  receiveResource: 'spices' | 'rations' | 'porcelain' | 'silk';
  receiveAmount: number;
  bonusGoldScore: number;
  note: string;
}

export interface PortData {
  id: string;
  name: string;
  region: RegionId;
  regionLabel: string;
  x: number;
  y: number;
  water: WaterAvailability;
  waterCostRations?: number;
  isHome?: boolean;
  isMajorHub?: boolean;
  isEastAfricaGoal?: boolean;
  hasTributeSeal?: boolean;
  tributeCost?: { resource: 'porcelain' | 'silk'; amount: number };
  tributeRewardSpices?: number;
  specialty: string;
  historicalNote: string;
  trades: TradeOffer[];
}

export interface SeaLane {
  from: string;
  to: string;
  /** Optional control point offset for graceful nautical arcs */
  curveOffset?: number;
  /** Higher piracy risk along strait bottlenecks */
  piracyRisk?: number;
}

export interface ScholarData {
  id: ScholarId;
  name: string;
  title: string;
  summary: string;
  realWorldLink: string;
  perks: string[];
}

export interface GlossaryEntry {
  term: string;
  plainDefinition: string;
  inGameUse: string;
}

export interface ConceptModalData {
  id: ConceptId;
  kicker: string;
  title: string;
  body: string;
  realWorldConnection: string;
}

export interface TutorialStepData {
  step: number;
  title: string;
  body: string;
  actionHint: string;
}

export interface VoyagePlan {
  fromId: string;
  toId: string;
  distanceNm: number;
  estimatedDays: number;
  waterCost: number;
  alignment: WindAlignment;
  stormChance: number;
  boarderChance: number;
  canAffordWater: boolean;
}

export interface ActiveVoyage {
  fromId: string;
  toId: string;
  totalDays: number;
  elapsedDays: number;
  progress: number; // 0..1
  waterPerDay: number;
  alignment: WindAlignment;
  stormChance: number;
  boarderChance: number;
  eventTriggered: boolean;
  pausedForEvent: boolean;
  divertingBack: boolean;
}

export interface VoyageEventChoice {
  id: string;
  label: string;
  detail: string;
  disabled?: boolean;
}

export interface VoyageEvent {
  type: 'weather' | 'boarders';
  title: string;
  description: string;
  scholarTip?: string;
  choices: VoyageEventChoice[];
}

export interface FleetState {
  screen: ScreenMode;
  year: number;
  month: number; // 1..12
  day: number; // 1..30
  totalDays: number;
  currentPortId: string;
  selectedPortId: string;
  water: number;
  maxWater: number;
  tankerLevel: number;
  rations: number;
  maxRations: number;
  morale: number; // 0..100
  porcelain: number;
  silk: number;
  spices: number;
  tributeSeals: string[]; // port IDs where imperial seal was stamped
  visitedPorts: string[];
  reachedEastAfrica: boolean;
  activeScholar: ScholarId;
  score: number;
  tutorialStep: number; // 0..3 active, 4 = completed
  seenConcepts: ConceptId[];
  pendingConcept: ConceptModalData | null;
  activeVoyage: ActiveVoyage | null;
  activeEvent: VoyageEvent | null;
  lastToast: string;
  gameOverReason: string;
  muted: boolean;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    player: { x: number; y: number; portId: string };
    water: number;
    rations: number;
    morale: number;
    tributeSeals: number;
    reachedEastAfrica: boolean;
    month: number;
    year: number;
    tutorialStep: number;
    isSailing: boolean;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectPort(portId: string): void;
  sailTo(portId: string): boolean;
  getFleetState(): FleetState;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
