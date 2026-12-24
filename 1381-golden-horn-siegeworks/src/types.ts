export type ScenarioId = 'chain' | 'slipway' | 'pontoon';

export interface MathBlockDef {
  id: string;
  label: string;
  termKey?: string;
}

export interface FormulaSlotDef {
  id: string;
  expectedBlockId: string;
  prefix?: string;
  suffix?: string;
}

export interface SliderDef {
  id: string;
  label: string;
  termKey: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  format?: (val: number) => string;
}

export interface TelemetryMetric {
  label: string;
  value: string;
  status: 'safe' | 'warn' | 'danger';
}

export interface SimulationEval {
  strainRatio: number; // 0.0 to 1.5+ (>1.0 means structural failure)
  isSafe: boolean;
  failureReason: string | null;
  metrics: TelemetryMetric[];
  // Visual parameters consumed by HarborScene
  visuals: Record<string, number>;
}

export interface MentorSlide {
  role: string;
  title: string;
  body: string;
  tip: string;
}

export interface ScenarioDef {
  id: ScenarioId;
  index: number;
  shortTitle: string;
  title: string;
  kicker: string;
  equationLHS: string;
  slots: FormulaSlotDef[];
  blocks: MathBlockDef[];
  sliders: SliderDef[];
  introSlides: MentorSlide[];
  successSummary: string;
  evaluate: (values: Record<string, number>) => SimulationEval;
}

export interface GlossaryEntry {
  title: string;
  definition: string;
  analogy: string;
}

export interface SaveData {
  schemaVersion: number;
  completedScenarios: ScenarioId[];
  tutorialSeen: boolean;
  score: number;
}

export interface GameRuntimeState {
  screen: 'title' | 'playing' | 'gameover';
  score: number;
  lives: number;
  scenarioId: ScenarioId;
  formulaComplete: boolean;
  isSafeDesign: boolean;
  testRunning: boolean;
  completedScenarios: ScenarioId[];
  player: { x: number; y: number };
}

export interface GameHandle {
  state: GameRuntimeState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  selectScenario(id: ScenarioId): void;
  runTest(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
