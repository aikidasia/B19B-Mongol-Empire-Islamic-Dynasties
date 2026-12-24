export type TileKind =
  | 'shore'
  | 'spring'
  | 'shallow'
  | 'saltwater'
  | 'city'
  | 'chinampa'
  | 'canal'
  | 'aqueduct'
  | 'dike'
  | 'causeway';

export type ToolId =
  | 'chinampa'
  | 'canal'
  | 'aqueduct'
  | 'dike'
  | 'causeway'
  | 'clear';

export type SeasonType = 'dry' | 'rainy' | 'major_flood';

export type ConceptId =
  | 'chinampa'
  | 'canal'
  | 'aqueduct'
  | 'dike'
  | 'causeway'
  | 'flood_surge'
  | 'salinization';

export interface GridCell {
  col: number;
  row: number;
  baseKind: 'shore' | 'spring' | 'shallow' | 'saltwater' | 'city';
  kind: TileKind;
  isDikeLine: boolean;
  salinized: boolean;
  freshwaterReach: boolean;
  connectedCanal: boolean;
  foodYield: number;
  drawbridgeOpen: boolean;
}

export interface GameMetrics {
  foodYield: number;
  freshwaterPct: number;
  floodProtectionPct: number;
  population: number;
  jade: number;
  jadeIncome: number;
  seasonNumber: number;
  seasonType: SeasonType;
  survivedFloodSurge: boolean;
  floodDamage: number;
  causewayConnected: boolean;
  aqueductConnected: boolean;
  dikeCoveragePct: number;
  salinizedCount: number;
  connectedChinampas: number;
  totalChinampas: number;
  score: number;
}

export interface SeasonReport {
  seasonNumber: number;
  seasonType: SeasonType;
  title: string;
  summary: string;
  foodProduced: number;
  jadeEarned: number;
  popDelta: number;
  floodSurged: boolean;
  floodBlocked: boolean;
  salinizedNow: number;
}

export interface CanoePath {
  id: number;
  waypoints: Array<{ col: number; row: number }>;
}

export interface TutorialStepDef {
  id: number;
  title: string;
  body: string;
  hint: string;
  highlightTool?: ToolId;
  highlightSeasonBtn?: boolean;
  manualContinue?: boolean;
}

export interface GameStateSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  outcome: 'none' | 'victory' | 'defeat';
  score: number;
  lives: number;
  player: {
    selectedTool: ToolId;
    tutorialStep: number;
    tutorialActive: boolean;
  };
  metrics: GameMetrics;
  unlockedConcepts: ConceptId[];
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectTool(tool: ToolId): void;
  placeTile(col: number, row: number): boolean;
  advanceSeason(): SeasonReport | null;
  skipTutorial(): void;
  resetGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
