export type PortId = 'caffa' | 'constantinople' | 'alexandria' | 'genoa' | 'venice' | 'ragusa';

export type CargoType = 'Grain' | 'Spices' | 'Silk & Cloth' | 'Salt & Timber';

export type BillOfHealth = 'Clean' | 'Unverified' | 'Suspect' | 'Plague Reported';

export type ShipStatus = 'sailing' | 'arrived' | 'quarantine' | 'cleared' | 'turned_away';

export type InfectionState = 'healthy' | 'incubating' | 'symptomatic';

export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';

export type WorkflowId = 'origin_alerts' | 'symptom_screening' | 'cargo_separation';

export type ConceptId =
  | 'bill_of_health'
  | 'incubation_period'
  | 'trentino'
  | 'quarantine'
  | 'trade_disruption'
  | 'asymptomatic'
  | 'origin_alerts'
  | 'symptom_screening'
  | 'cargo_separation';

export interface MapPoint {
  u: number;
  v: number;
}

export interface PortInfo {
  id: PortId;
  name: string;
  region: string;
  pos: MapPoint;
  routeToRagusa: MapPoint[];
  voyageDays: number;
  baseRisk: number;
  peakDay: number;
  preferredCargos: CargoType[];
}

export interface Ship {
  id: number;
  name: string;
  origin: PortId;
  cargo: CargoType;
  cargoValue: number;
  foodBonus: number;
  crewCount: number;
  billOfHealth: BillOfHealth;
  status: ShipStatus;
  /** 0..1 along routeToRagusa */
  voyageProgress: number;
  voyageDurationDays: number;
  /** True biological state (hidden from player unless revealed) */
  trueState: InfectionState;
  /** Days until incubating crew/rat-flea chain shows unmistakable symptoms */
  daysUntilSymptoms: number;
  /** Total days held in Ragusa quarantine anchorage */
  daysHeld: number;
  /** Assigned target hold days for this ship */
  targetHoldDays: number;
  /** Whether Magistrate inspected manifest/crew */
  inspected: boolean;
  /** Whether symptoms have been spotted by port physicians */
  symptomsDetected: boolean;
  /** Whether cargo was already separated & unloaded while crew stayed in hold */
  cargoUnloaded: boolean;
  /** Harbor slot index for visual anchoring */
  anchorSlot: number;
  /** Timer for fading out after cleared/turned away */
  departTimer: number;
}

export interface DailySnapshot {
  day: number;
  cityIncubating: number;
  citySymptomatic: number;
  cityDeaths: number;
  foodSupply: number;
  tradeVolume: number;
  treasury: number;
  policyDays: number;
}

export interface ForecastResult {
  policyDays: number;
  outbreakRiskPct: number;
  tradeDisruptionPct: number;
  summary: string;
  projectedIncubating: number[];
  projectedSymptomatic: number[];
  projectedFood: number[];
  projectedTrade: number[];
}

export interface GlossaryEntry {
  id: ConceptId;
  kicker: string;
  title: string;
  plain: string;
  history: string;
  modern: string;
}

export interface TutorialStep {
  title: string;
  body: string;
  highlightSelector?: string;
}

export interface FloatingCallout {
  id: number;
  u: number;
  v: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface SimState {
  screen: GameScreen;
  day: number;
  dayFraction: number;
  speed: 1 | 2 | 4;
  paused: boolean;
  endlessMode: boolean;
  campaignTargetDays: number;

  // Policy
  policyDays: number;
  autoApplyPolicy: boolean;
  policyHistorySum: number;
  policyHistoryCount: number;

  // City metrics
  cityPopulation: number;
  cityIncubating: number;
  citySymptomatic: number;
  cityRecovered: number;
  cityDeaths: number;
  peakSymptomatic: number;
  foodSupply: number; // 0..100
  treasury: number; // Ducats
  tradeVolume: number; // 0..100 rolling index
  reputation: number; // 0..100

  // Counts
  shipsCleared: number;
  shipsQuarantined: number;
  shipsTurnedAway: number;
  outbreaksCaughtInHold: number;
  outbreaksLeaked: number;

  // Entities
  nextShipId: number;
  ships: Ship[];
  selectedShipId: number | null;
  spawnCooldownDays: number;
  history: DailySnapshot[];
  callouts: FloatingCallout[];

  // Progression & Education
  unlockedWorkflows: WorkflowId[];
  unlockedConcepts: ConceptId[];
  pendingConceptQueue: ConceptId[];
  activeConcept: ConceptId | null;
  tutorialActive: boolean;
  tutorialStep: number;
  endReason: string;
  score: number;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    day: number;
    policyDays: number;
    citySymptomatic: number;
    cityIncubating: number;
    foodSupply: number;
    treasury: number;
    shipsCount: number;
    paused: boolean;
    tutorialActive: boolean;
    activeConcept: ConceptId | null;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  setPolicy(days: number): void;
  dismissOverlays(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
