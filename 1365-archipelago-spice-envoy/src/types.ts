export type ScreenState = 'title' | 'playing' | 'gameover';

export type TributeLevel = 'light' | 'balanced' | 'heavy';
export type TariffLevel = 'standard' | 'protective' | 'embargo';
export type SpecialtyType = 'rice' | 'cloves' | 'nutmeg' | 'pepper' | 'gold';

export interface PortConfig {
  id: string;
  name: string;
  region: string;
  rulerTitle: string;
  isCapital: boolean;
  specialty: SpecialtyType;
  /** Normalized position [0..1] on the 2048x1024 archipelago_chart.png */
  mapX: number;
  mapY: number;
  baseLoyalty: number;
  baseAutonomy: number;
  description: string;
}

export interface PortState {
  id: string;
  name: string;
  region: string;
  rulerTitle: string;
  isCapital: boolean;
  specialty: SpecialtyType;
  mapX: number;
  mapY: number;
  description: string;
  loyalty: number; // 0..100
  autonomy: number; // 0..100
  tributeRate: TributeLevel;
  riceShipment: number; // 0, 10, 20, 30
  tariffLevel: TariffLevel;
  hasRivalPost: boolean;
  rivalEmbargoTurns: number; // tracks how long embargoed
  compromiseActive: boolean; // Royal Diplomat negotiated local merchant rate
  festivalDemand: boolean; // Active Regional Festival Crisis demand
  festivalSpiceType: 'cloves' | 'nutmeg';
  festivalSpiceCost: number;
  treatySignedThisSeason: boolean;
  rebelled: boolean;
}

export interface SeasonLogEntry {
  season: number;
  yearLabel: string;
  riceNet: number;
  clovesNet: number;
  nutmegNet: number;
  goldNet: number;
  stabilityEnd: number;
  summary: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  example: string;
}

export interface ExplanationDialog {
  id: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  vocabKey?: string;
}

export interface TutorialStep {
  title: string;
  subtitle: string;
  paragraphs: string[];
  vocabKey?: string;
}

export interface SimulationState {
  screen: ScreenState;
  season: number;
  maxSeasons: number;
  rice: number;
  cloves: number;
  nutmeg: number;
  gold: number;
  diplomats: number;
  maxDiplomats: number;
  stability: number; // 0..100
  score: number;
  highScore: number;
  selectedPortId: string | null;
  crisisActive: boolean;
  crisisResolvedCount: number;
  crisisTotalDemands: number;
  rivalsExpelledCount: number;
  compromisesNegotiatedCount: number;
  ports: Record<string, PortState>;
  ledger: SeasonLogEntry[];
  seenExplanations: string[];
  tutorialCompleted: boolean;
  victory: boolean;
  endReason: string;
}

export interface SavedRunData {
  schemaVersion: number;
  state: SimulationState;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    season: number;
    stability: number;
    rice: number;
    cloves: number;
    nutmeg: number;
    gold: number;
    diplomats: number;
    crisisActive: boolean;
    selectedPortId: string | null;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
  selectPort(portId: string | null): void;
  advanceSeason(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
