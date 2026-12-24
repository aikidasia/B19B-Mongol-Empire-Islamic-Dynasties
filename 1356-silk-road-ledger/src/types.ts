export type ScreenState = 'title' | 'playing' | 'gameover';

export type GradeLetter = 'S' | 'A' | 'B' | 'C' | 'D';

export interface PolicySettings {
  /** 0 to 20 (%) — funds escort guards against bandit raids */
  protectionFee: number;
  /** 0 to 25 (%) — customs duty & relay station toll */
  relayToll: number;
  /** 0 to 120 (silver taels) — merchant partnership loans issued this month */
  ortoqLoans: number;
}

export interface GoodsVolume {
  silk: number;
  spice: number;
  porcelain: number;
  total: number;
}

export interface MonthlyRecord {
  month: number;
  monthLabel: string;
  volume: GoodsVolume;
  silverReserves: number;
  chaoCirculation: number;
  inflationRate: number;
  reputation: number;
  tollRevenueSilver: number;
  tollRevenueChao: number;
  ortoqIssued: number;
  ortoqRepaid: number;
  raidOccurred: boolean;
  raidRepelled: boolean;
  redemptionOccurred: boolean;
  redemptionHonored: boolean;
  redemptionAmount: number;
  summary: string;
}

export interface CityHub {
  id: string;
  name: string;
  region: string;
  /** Normalized map coordinates [0..1] matched to assets/backgrounds/silk_road_map.png */
  nx: number;
  ny: number;
  specialty: 'Silk' | 'Spices' | 'Porcelain' | 'Silver & Wool';
  description: string;
}

export interface TradeRoute {
  id: string;
  from: string;
  to: string;
  good: 'Silk' | 'Spices' | 'Porcelain';
  color: string;
  /** Control point offset for gentle cartographic arc */
  curveY: number;
}

export interface ActiveCaravan {
  id: number;
  routeId: string;
  good: 'Silk' | 'Spices' | 'Porcelain';
  progress: number; // 0..1
  speed: number;
  direction: 1 | -1;
  bobPhase: number;
  raided: boolean;
}

export interface FloatingPopup {
  id: number;
  nx: number;
  ny: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface ForecastSummary {
  estVolume: number;
  estSilverNet: number;
  escortLevel: 'Vulnerable' | 'Moderate' | 'Strong';
  tollBalance: 'Stimulating' | 'Balanced' | 'Heavy';
  estOrtoqReturn: number;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  shortTag: string;
  definition: string;
  realWorldLink: string;
}

export interface ConceptModalData {
  tag: string;
  isAlert?: boolean;
  title: string;
  paragraphs: string[];
  callout: string;
  primaryLabel: string;
  secondaryLabel?: string;
}

export interface AuditPillar {
  name: string;
  grade: GradeLetter;
  metric: string;
  detail: string;
}

export interface AuditReport {
  overallGrade: GradeLetter;
  score: number;
  pillars: AuditPillar[];
  lessons: string[];
}

export interface SavedProfile {
  bestScore: number;
  bestGrade: GradeLetter | null;
  yearsCompleted: number;
  tutorialCompleted: boolean;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  month: number;
  maxMonths: number;
  silver: number;
  chao: number;
  inflation: number;
  reputation: number;
  score: number;
  lives: number;
  totalVolume: number;
  policy: PolicySettings;
  lastGoods: GoodsVolume;
  raidsRepelled: number;
  raidsSuffered: number;
  redemptionsHonored: number;
  redemptionsMissed: number;
  history: MonthlyRecord[];
  seenConcepts: string[];
  paused: boolean;
  player: { role: string; month: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  advanceMonth(): MonthlyRecord | null;
  setPolicy(partial: Partial<PolicySettings>): void;
  start(): void;
  restart(): void;
  pause(): void;
  resume(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
