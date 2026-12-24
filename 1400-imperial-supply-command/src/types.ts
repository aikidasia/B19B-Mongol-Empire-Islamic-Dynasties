export type ScreenState = 'title' | 'playing' | 'gameover';
export type PanelId = 'map' | 'ledger' | 'diplomacy';
export type SeasonId = 'dry' | 'monsoon' | 'winter';
export type TerrainType = 'plains' | 'mountain' | 'river' | 'coastal';
export type TreatyType = 'trade_pact' | 'non_aggression' | 'mutual_defense' | 'grain_aid';

export interface Region {
  id: string;
  name: string;
  title: string;
  terrain: TerrainType;
  /** Normalized map position [0..1] */
  x: number;
  y: number;
  grain: number;
  maxGrain: number;
  grainProd: number;
  grainDemand: number;
  goldIncome: number;
  upkeep: number;
  granaryLevel: number;
  garrisonLevel: number;
  stability: number; // 0..100
  description: string;
}

export interface SupplyRoute {
  id: string;
  from: string;
  to: string;
  name: string;
  terrain: TerrainType;
  baseCapacity: number;
  upgradeLevel: number; // 0..2
  /** Computed each tick/turn */
  effectiveCapacity: number;
  currentLoad: number;
  attritionRate: number; // 0..0.5
  status: 'ok' | 'warn' | 'crit';
}

export interface ActiveTreaty {
  type: TreatyType;
  turnsRemaining: number;
}

export interface Faction {
  id: string;
  name: string;
  borderRegionId: string;
  routeId: string;
  trust: number; // 0..100
  description: string;
  activeTreaty: ActiveTreaty | null;
}

export interface EraConfig {
  index: number; // 1..5
  roman: string;
  name: string;
  shortName: string;
  startTurn: number;
  endTurn: number;
  summary: string;
  realWorldTitle: string;
  realWorldText: string;
  demandMultiplier: number;
}

export interface ConceptPopupData {
  id: string;
  ribbon: string;
  title: string;
  bodyHtml: string;
  realWorldHtml?: string;
}

export interface VocabEntry {
  term: string;
  definition: string;
  example: string;
}

export interface TutorialStep {
  step: number;
  title: string;
  body: string;
  targetPanel: PanelId;
}

export interface SimulationState {
  screen: ScreenState;
  activePanel: PanelId;
  turn: number; // 1..15
  maxTurns: number;
  era: number; // 1..5
  season: SeasonId;
  cohesion: number; // 0..100
  gold: number;
  score: number;
  victory: boolean;
  selectedRegionId: string | null;
  selectedRouteId: string | null;
  regions: Region[];
  routes: SupplyRoute[];
  factions: Faction[];
  seenConcepts: string[];
  pendingPopups: ConceptPopupData[];
  tutorialActive: boolean;
  tutorialStep: number; // 0..2
  lastTurnSummary: string;
  shipmentsSent: number;
  upgradesBuilt: number;
  treatiesSigned: number;
}

export interface SavedRecords {
  bestScore: number;
  victories: number;
  bestCohesion: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    cohesion: number;
    era: number;
    turn: number;
    season: SeasonId;
    activePanel: PanelId;
    gold: number;
    totalGrain: number;
    victory: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  switchPanel(panel: PanelId): void;
  advanceSeason(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
