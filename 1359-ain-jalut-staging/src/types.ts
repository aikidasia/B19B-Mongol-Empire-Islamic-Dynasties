export type ScreenState = 'title' | 'playing' | 'gameover';

export type NodeId = 'cairo' | 'sinai' | 'gaza' | 'coast' | 'ain_jalut';

export type ActionId =
  | 'march'
  | 'rapid_march'
  | 'negotiate'
  | 'trade'
  | 'garrison'
  | 'rest'
  | 'ambush';

export interface RouteNode {
  id: NodeId;
  index: number;
  name: string;
  shortName: string;
  regionLabel: string;
  /** Normalized coordinates (0..1) on levant_map.png */
  u: number;
  v: number;
  /** Pasture capacity (0..100). Low pasture depletes forage if army lingers. */
  pastureCapacity: number;
  pastureLabel: string;
  hasTreatyCheckpoint: boolean;
  crusaderEnclaveName?: string;
  historicalNote: string;
  realWorldConcept: string;
}

export interface TimelinePhaseInfo {
  phase: number;
  dateLabel: string;
  title: string;
  summary: string;
}

export interface VocabEntry {
  id: string;
  term: string;
  plainDefinition: string;
  realWorldLink: string;
}

export interface TutorialStep {
  eyebrow: string;
  title: string;
  body: string;
  realWorldTitle: string;
  realWorldBody: string;
}

export interface ConceptWizard {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  realWorldTitle: string;
  realWorldBody: string;
}

export interface PhaseLogEntry {
  phase: number;
  nodeId: NodeId;
  actionSummary: string;
}

export interface CampaignSnapshot {
  screen: ScreenState;
  phase: number;
  maxPhases: number;
  currentNodeIndex: number;
  selectedNodeIndex: number;
  inspectedPhase: number;
  forage: number;
  readiness: number;
  neutrality: number;
  mongolPhasesAway: number;
  garrisonsRemaining: number;
  garrisonedNodes: NodeId[];
  actionsTakenThisPhase: number;
  maxActionsPerPhase: number;
  score: number;
  outcome: 'none' | 'victory' | 'defeat';
  outcomeTitle: string;
  outcomeReason: string;
  outcomeGrade: string;
  ambushBonus: number;
  lastEventBanner: string;
  phaseLogs: PhaseLogEntry[];
  tutorialActive: boolean;
  tutorialStep: number;
  activeWizardId: string | null;
  ambushModalOpen: boolean;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    phase: number;
    node: NodeId;
    forage: number;
    readiness: number;
    neutrality: number;
    mongolPhasesAway: number;
    player: { x: number; y: number; nodeIndex: number };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCampaign(): void;
  restartCampaign(): void;
  performAction(action: ActionId): boolean;
  resolveAmbush(accuracy: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
