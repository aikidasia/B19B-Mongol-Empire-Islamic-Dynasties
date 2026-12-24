export type SealVerdict = 'credible' | 'exaggerated' | 'disputed';

export type ToolTab = 'rations' | 'terrain' | 'matrix' | 'verdict';

export type ScreenState = 'title' | 'playing' | 'verdict' | 'complete';

export interface GlossaryTerm {
  id: string;
  term: string;
  shortDef: string;
  whyItMatters: string;
  realLifeConnection: string;
}

export interface ConceptWizard {
  id: string;
  title: string;
  badge: string;
  intro: string;
  keyRule: string;
  example: string;
  realWorldLink: string;
}

export interface Claim {
  id: string;
  sourceId: string;
  quote: string;
  metricLabel: string;
  claimedValue: string;
  correctSeal: SealVerdict;
  hint: string;
  explanation: string;
}

export interface ManuscriptSource {
  id: string;
  author: string;
  role: string;
  origin: string;
  perspectiveNote: string;
  /** Text with [[term_id|Display Text]] markup for clickable glossary terms */
  excerpt: string;
  claims: Claim[];
}

export interface RationPreset {
  label: string;
  soldiers: number;
  horses: number;
  days: number;
  supplyLbs: number;
  cartsNote: string;
}

export interface TerrainConfig {
  enabled: boolean;
  mapImage: string;
  mapTitle: string;
  terrainType: 'gorge' | 'siege_camp' | 'valley_plain';
  /** For marching pass / gorge */
  passWidthYards?: number;
  marchHours?: number;
  maxDeploymentEstimate?: number;
  /** For archaeological camp survey */
  archaeologyEnabled?: boolean;
  campAcres?: number;
  soldiersPerAcreMin?: number;
  soldiersPerAcreMax?: number;
  archaeologyFindings?: string[];
  terrainSummary: string;
}

export interface CrossRefRow {
  topic: string;
  sourceValues: Record<string, string>;
  physicalEvidence: string;
  status: 'conflict' | 'corroborated' | 'caution';
}

export interface CaseData {
  id: number;
  roman: string;
  title: string;
  year: number;
  subtitle: string;
  briefing: string;
  targetQuestion: string;
  mapImage: string;
  unlockedTools: ToolTab[];
  conceptIdsOnStart: string[];
  sources: ManuscriptSource[];
  rationConfig: {
    availableSupplyLbs: number;
    supplySourceDesc: string;
    campaignDays: number;
    defaultHorses: number;
    lbsPerSoldierDay: number;
    lbsPerHorseDay: number;
    presets: RationPreset[];
  };
  terrainConfig: TerrainConfig;
  crossRefRows: CrossRefRow[];
  verdictConfig: {
    minEstimate: number;
    maxEstimate: number;
    step: number;
    defaultSlider: number;
    trueEstimate: number;
    closeRange: [number, number];
    acceptableRange: [number, number];
    unitLabel: string;
  };
  historianNoteTitle: string;
  historianNoteBody: string;
  realWorldSkill: string;
}

export interface CaseResult {
  caseId: number;
  sealScore: number;
  sealTotal: number;
  estimateSubmitted: number;
  estimateAccuracyPct: number;
  totalPoints: number;
  rankTitle: string;
  passed: boolean;
}

export interface GameSaveData {
  schemaVersion: number;
  unlockedCaseIndex: number;
  completedCases: Record<number, CaseResult>;
  seenConcepts: string[];
  tutorialDone: boolean;
  totalScore: number;
  muted: boolean;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    caseIndex: number;
    caseTitle: string;
    activeTab: ToolTab;
    tutorialStep: number;
    sealsPlaced: number;
    sealsTotal: number;
    player: { x: number; y: number; rank: string };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCase?(index: number): void;
  selectTab?(tab: ToolTab): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
