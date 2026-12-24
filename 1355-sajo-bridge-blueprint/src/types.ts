export type GameScreen = 'title' | 'playing' | 'gameover';

export type TerrainType = 'bank_west' | 'bank_east' | 'water' | 'rock' | 'ford';

export type ToolType = 'pontoon' | 'truss' | 'cable' | 'prefab' | 'erase';

export type CrossingStrategy = 'main_direct' | 'main_angled' | 'split_ford';

export type ConceptId =
  | 'truss_pontoon'
  | 'anchor_drift'
  | 'flood_surge'
  | 'prefab_ford';

export interface GridCoord {
  c: number;
  r: number;
}

export interface CellData {
  c: number;
  r: number;
  terrain: TerrainType;
  /** Downstream water speed in m/s (0 on banks) */
  currentSpeed: number;
  /** Depth in meters */
  depth: number;
  /** Whether this cell is a bank abutment entry/exit */
  isAbutment?: 'west' | 'east';
}

export interface BridgePiece {
  c: number;
  r: number;
  hasPontoon: boolean;
  spanType: 'none' | 'truss' | 'prefab';
  hasCable: boolean;
  /** Upstream anchor angle in degrees (15 to 75, optimal ~45) */
  cableAngle: number;
}

export interface ElementStress {
  key: string;
  c: number;
  r: number;
  loadStress: number; // 0..1.5+
  driftStress: number; // 0..1.5+
  combined: number; // max(loadStress, driftStress)
  zone: 'safe' | 'moderate' | 'critical';
  reason: string;
}

export interface BridgeMetrics {
  connected: boolean;
  loadCapacityTons: number;
  requiredLoadTons: number;
  currentDriftPct: number;
  maxDriftPct: number;
  approachAngleDeg: number;
  safetyFactor: number;
  requiredSafetyFactor: number;
  budgetUsed: number;
  budgetLimit: number;
  crossingTimeMin: number;
  fordBonusPct: number;
  stresses: Map<string, ElementStress>;
  weakestElement: ElementStress | null;
  passed: boolean;
  summaryDiagnosis: string;
}

export interface ScenarioConfig {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  yearLabel: string;
  briefing: string;
  cols: number;
  rows: number;
  budget: number;
  requiredLoadTons: number;
  maxDriftPct: number;
  requiredSafetyFactor: number;
  baseCurrentSpeed: number;
  floodMultiplier: number;
  supportsFloodSurge: boolean;
  supportsStrategy: boolean;
  unlockedTools: ToolType[];
  westAbutment: GridCoord;
  eastAbutment: GridCoord;
  cells: CellData[];
  fordPath?: GridCoord[];
  historicalNote: string;
  realWorldConnection: string;
  introConcept: ConceptId;
}

export interface ConvoyUnit {
  id: number;
  kind: 'wagon' | 'scout';
  progress: number; // 0..1 along path
  speed: number;
  weightTons: number;
  path: GridCoord[];
  x: number;
  y: number;
  angle: number;
  stalled: boolean;
}

export interface StressTestState {
  active: boolean;
  elapsed: number;
  duration: number;
  floodActive: boolean;
  floodWaveProgress: number; // 0..1 down the river
  convoys: ConvoyUnit[];
  finished: boolean;
  passed: boolean;
  failureMessage: string;
  failedCoord: GridCoord | null;
  stars: number;
}

export interface SaveData {
  schemaVersion: number;
  completedScenarios: number[];
  bestStars: Record<number, number>;
  seenConcepts: ConceptId[];
  tutorialCompleted: boolean;
  highScore: number;
}

export interface TutorialStep {
  id: number;
  title: string;
  body: string;
  hint: string;
  targetTool?: ToolType;
  highlightCells?: GridCoord[];
  highlightAction?: 'test';
}

export interface ConceptWizard {
  id: ConceptId;
  badge: string;
  title: string;
  plainDefinition: string;
  howToApply: string;
  realWorldLink: string;
  keyFormula: string;
}

export interface GlossaryEntry {
  term: string;
  category: 'Structure' | 'Hydrology' | 'Geometry' | 'Strategy';
  plainMeaning: string;
  inGameTip: string;
  realWorldExample: string;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    scenarioIndex: number;
    tutorialActive: boolean;
    tutorialStep: number;
    activeTool: ToolType;
    testing: boolean;
    floodSurgeEnabled: boolean;
    strategy: CrossingStrategy;
    connected: boolean;
    safetyFactor: number;
    budgetUsed: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  loadScenario(index: number): void;
  runStressTest(): void;
  autoBuildSolution(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
