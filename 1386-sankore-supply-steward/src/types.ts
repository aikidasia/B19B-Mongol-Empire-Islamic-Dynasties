export type ScreenState = 'title' | 'playing' | 'gameover';

export type SeasonType = 'flood' | 'trade_peak' | 'sandstorm';

export type HubId =
  | 'river_port'
  | 'caravan_gate'
  | 'sankore'
  | 'oasis_wells'
  | 'festival_plaza';

export interface Resources {
  grain: number;
  paper: number;
  water: number;
  manuscripts: number;
  renown: number;
  cowries: number;
}

export interface ForecastDelta {
  grain: number;
  paper: number;
  water: number;
  manuscripts: number;
  cowries: number;
  renown: number;
  nextSeasonType: SeasonType;
  nextSeasonName: string;
  warnings: string[];
}

export interface HubActionDef {
  id: string;
  hub: HubId;
  label: string;
  summary: string;
  costText: string;
  effectText: string;
  canAfford: boolean;
  disabledReason?: string;
  highlight?: boolean;
}

export interface ConceptEntry {
  id: string;
  term: string;
  subtitle: string;
  plainDefinition: string;
  inGameTip: string;
  realWorldLink: string;
}

export interface TutorialStep {
  id: string;
  title: string;
  body: string;
  tip: string;
  focusHub?: HubId;
  focusUi?: 'resources' | 'ledger' | 'next_season';
}

export interface SeasonLogEntry {
  season: number;
  seasonType: SeasonType;
  headline: string;
  details: string;
}

export interface SimSnapshot {
  screen: ScreenState;
  season: number;
  maxSeasons: number;
  year: number;
  seasonType: SeasonType;
  seasonName: string;
  actionsLeft: number;
  maxActions: number;
  resources: Resources;
  scribes: number;
  maxScribes: number;
  archiveTier: number;
  maxArchiveTier: number;
  archiveCapacity: number;
  wellIntegrity: number;
  irrigationLevel: number;
  maxIrrigationLevel: number;
  duneBlocked: boolean;
  crisisStrikes: number;
  selectedHub: HubId | null;
  targetRenown: number;
  targetArchiveTier: number;
  outcome: 'none' | 'victory' | 'defeat';
  outcomeTitle: string;
  outcomeReason: string;
  festivalsHosted: number;
  manuscriptsCreatedTotal: number;
  forecast: ForecastDelta;
  lastEventBanner: string;
  unlockedConcepts: string[];
  tutorialActive: boolean;
  tutorialStepIndex: number;
  paused: boolean;
  bestRenown: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    season: number;
    seasonType: SeasonType;
    renown: number;
    archiveTier: number;
    actionsLeft: number;
    resources: Resources;
    outcome: 'none' | 'victory' | 'defeat';
    tutorialActive: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectHub(hub: HubId | null): void;
  performAction(actionId: string): boolean;
  advanceSeason(): void;
  skipTutorial(): void;
  dismissConcept(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
