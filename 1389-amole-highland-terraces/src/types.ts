export type ElevationZone = 'valley' | 'terrace' | 'plateau';
export type CropType = 'coffee' | 'teff' | 'barley';
export type SeasonId = 'bega' | 'belg' | 'kiremt' | 'tseday';
export type TollLevel = 'low' | 'fair' | 'high';
export type ActiveEventType = 'none' | 'monsoon' | 'disruption' | 'jubilee' | 'shortage';
export type ScreenState = 'title' | 'playing' | 'gameover' | 'victory';

export interface PlotState {
  id: number;
  name: string;
  zone: ElevationZone;
  x: number;
  y: number;
  crop: CropType | null;
  progress: number; // 0 to 1
  ready: boolean;
  waterStress: boolean;
}

export interface CaravanState {
  id: number;
  t: number; // 0..1 along road spline
  speed: number;
  tollPaid: boolean;
  carriesGrain: boolean;
  name: string;
}

export interface LedgerEntry {
  id: number;
  year: number;
  season: SeasonId;
  label: string;
  amount: number; // positive = income, negative = expense
  category: 'toll' | 'trade' | 'farm' | 'archive' | 'relief' | 'jubilee';
}

export interface CropStockpile {
  coffee: number;
  teff: number;
  barley: number;
}

export interface ConceptWizard {
  id: string;
  title: string;
  eyebrow: string;
  body: string;
  vocabTerm: string;
  vocabDef: string;
  realWorldTip: string;
}

export interface GlossaryEntry {
  term: string;
  plainDefinition: string;
  realWorldLink: string;
}

export interface TutorialStep {
  index: number;
  title: string;
  body: string;
  actionHint: string;
  highlightTarget: 'plot' | 'granary' | 'pass' | 'archive';
}

export interface SimulationState {
  screen: ScreenState;
  paused: boolean;
  speedMultiplier: 1 | 2;
  year: number;
  maxYears: number;
  seasonIndex: number; // 0..3
  season: SeasonId;
  seasonTimer: number; // 0..SEASON_DURATION
  seasonDuration: number;

  amole: number;
  granary: number;
  granaryCapacity: number;
  reserveRatioTarget: number; // 0.30 default
  stability: number; // 0..100
  score: number;
  archiveTier: number; // 0..3
  tollLevel: TollLevel;
  starvationTicks: number;

  stockpile: CropStockpile;
  plots: PlotState[];
  caravans: CaravanState[];
  ledger: LedgerEntry[];
  totalIncome: number;
  totalExpense: number;

  activeEvent: ActiveEventType;
  eventTimer: number;
  eventLabel: string;
  passBlocked: boolean;

  tutorialActive: boolean;
  tutorialStep: number;
  seenConcepts: string[];
  harvestCount: number;
  caravansPassed: number;
  totalTollsCollected: number;
}

export interface SaveSnapshot {
  schemaVersion: number;
  year: number;
  seasonIndex: number;
  seasonTimer: number;
  amole: number;
  granary: number;
  granaryCapacity: number;
  stability: number;
  score: number;
  archiveTier: number;
  tollLevel: TollLevel;
  stockpile: CropStockpile;
  plots: Array<{ id: number; crop: CropType | null; progress: number; ready: boolean }>;
  tutorialActive: boolean;
  tutorialStep: number;
  seenConcepts: string[];
  harvestCount: number;
  caravansPassed: number;
  totalTollsCollected: number;
  totalIncome: number;
  totalExpense: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    player: { x: number; y: number };
    amole: number;
    granary: number;
    year: number;
    season: SeasonId;
    archiveTier: number;
    stability: number;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(skipTutorial?: boolean): void;
  plantPlot(plotId: number, crop: CropType): boolean;
  harvestAll(): number;
  upgradeArchive(): boolean;
  triggerEvent?(ev: ActiveEventType): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
