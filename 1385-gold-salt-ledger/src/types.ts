export type ScreenMode = 'title' | 'playing' | 'gameover';

export type ExchangePolicy = 'conserve_gold' | 'balanced' | 'subsidize_salt';

export type InflationZone = 'safe' | 'warning' | 'danger' | 'critical';

export type HubId = 'taghaza' | 'timbuktu' | 'gao' | 'bambuk' | 'niani';

export type RouteId =
  | 'taghaza_timbuktu'
  | 'timbuktu_gao'
  | 'timbuktu_niani'
  | 'bambuk_niani'
  | 'niani_gao';

export interface HubConfig {
  id: HubId;
  name: string;
  subtitle: string;
  role: 'salt_mine' | 'gold_field' | 'oasis_hub' | 'capital';
  /** Normalized position [0..1] on the 16:9 Saharan map canvas */
  nx: number;
  ny: number;
  isTollStation: boolean;
  description: string;
  historicalFact: string;
}

export interface RouteConfig {
  id: RouteId;
  from: HubId;
  to: HubId;
  label: string;
  cargo: 'salt' | 'gold' | 'mixed';
  /** Curve control point offset in normalized map coordinates */
  curveDx: number;
  curveDy: number;
}

export interface HubState {
  id: HubId;
  goldStock: number;
  saltStock: number;
  caravansThisCycle: number;
}

export interface SandstormState {
  active: boolean;
  routeId: RouteId | null;
  routeLabel: string;
  cyclesRemaining: number;
  mitigated: boolean;
}

export interface HajjState {
  nextCycle: number;
  requiredGold: number;
  fundedGold: number;
  completedCount: number;
  lastResult: 'none' | 'gradual_success' | 'partial_spike' | 'lump_sum_spike';
}

export interface HistoryPoint {
  cycle: number;
  inflation: number;
  ratio: number;
  bullion: number;
  caravanVolume: number;
}

export interface EducationalPopup {
  id: string;
  badge: string;
  title: string;
  body: string;
  tip: string;
  realWorld: string;
  actionLabel?: string;
  actionType?: 'enable_gradual' | 'deploy_emergency' | 'acknowledge';
}

export interface GlossaryTerm {
  id: string;
  term: string;
  shortDef: string;
  explanation: string;
  realWorld: string;
}

export interface TutorialStep {
  id: string;
  targetSelector: string | null;
  title: string;
  body: string;
  hint: string;
}

export interface CycleReport {
  cycle: number;
  seasonName: string;
  tollRevenue: number;
  exchangeNetGold: number;
  gradualReleased: number;
  emergencySpent: number;
  inflationDelta: number;
  summary: string;
}

export interface GameState {
  screen: ScreenMode;
  paused: boolean;
  autoAdvance: boolean;
  cycle: number;
  maxCycles: number;
  year: number;
  seasonIndex: number;
  seasonName: string;

  // Core economic metrics
  bullion: number;
  inflation: number; // percentage, e.g., 4.5 means 4.5%
  goldSaltRatio: number; // 1.00 means 1.00 gold per 1 salt (balanced)
  diplomacy: number; // 0..100
  caravanVolume: number; // caravans completing routes per cycle
  score: number;
  bestScore: number;

  // Player policies
  tariffRate: number; // 2..25 (%)
  exchangePolicy: ExchangePolicy;
  gradualReleaseEnabled: boolean;
  gradualReleaseRate: number; // 60 | 90 | 120 Mithqals per cycle

  // World state
  hubs: Record<HubId, HubState>;
  selectedHubId: HubId | null;
  sandstorm: SandstormState;
  hajj: HajjState;
  history: HistoryPoint[];
  lastReport: CycleReport;

  // Educational & UI state
  tutorialActive: boolean;
  tutorialStepIndex: number;
  seenPopups: string[];
  activePopup: EducationalPopup | null;
  glossaryOpen: boolean;

  // End state
  outcome: 'none' | 'victory' | 'hyperinflation' | 'bankruptcy';
  outcomeTitle: string;
  outcomeSummary: string;
  lives: number;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    cycle: number;
    bullion: number;
    inflation: number;
    goldSaltRatio: number;
    diplomacy: number;
    tariffRate: number;
    gradualReleaseEnabled: boolean;
    sandstormActive: boolean;
    tutorialActive: boolean;
    outcome: GameState['outcome'];
    player: { role: string; hub: HubId | null };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  advanceCycle(): void;
  skipTutorial(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
