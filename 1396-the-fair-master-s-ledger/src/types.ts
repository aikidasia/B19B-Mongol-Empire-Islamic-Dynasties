export type CurrencyCode = 'LT' | 'GR' | 'VG' | 'PD';

export type TabId = 'bills' | 'contracts' | 'settlement';

export type ScreenMode = 'title' | 'playing' | 'fair_summary' | 'gameover';

export type ConceptKey =
  | 'bills_of_exchange'
  | 'exchange_rates'
  | 'merchant_court'
  | 'netting_balances'
  | 'guild_credit';

export interface CurrencyInfo {
  code: CurrencyCode;
  name: string;
  shortName: string;
  region: string;
  symbol: string;
  accentColor: string;
}

export interface ExchangeRates {
  /** Units of foreign currency equal to 1 Livre Tournois (LT) */
  GR: number; // Flemish Groot per 1 LT
  VG: number; // Venetian Grosso per 1 LT
  PD: number; // Provins Denier per 1 LT
}

export interface BillOfExchange {
  id: string;
  drawer: string;
  originCity: string;
  drawee: string;
  foreignCurrency: Exclude<CurrencyCode, 'LT'>;
  foreignAmount: number;
  claimedLivres: number;
  actualLivres: number;
  sealIntact: boolean;
  /** True if the bill has a math error or forged/broken seal and must be flagged */
  shouldFlag: boolean;
  issueSummary: string;
  note: string;
  status: 'pending' | 'cleared' | 'flagged';
  outcomeCorrect?: boolean;
  feedbackText?: string;
}

export interface GuildContract {
  id: string;
  commodity: 'wool' | 'spice';
  title: string;
  merchantGuild: string;
  originCity: string;
  buyerCity: string;
  quantityLabel: string;
  valueLivres: number;
  promisedDay: number;
  arrivedDay: number;
  requiredGrade: 'First-Grade' | 'Standard';
  deliveredGrade: 'First-Grade' | 'Standard' | 'Damaged';
  sealIntact: boolean;
  /** True if contract breached deadline, quality, or guild seal */
  hasBreach: boolean;
  breachReason: string;
  courtRemedy: string;
  status: 'pending' | 'approved' | 'enforced';
  outcomeCorrect?: boolean;
  feedbackText?: string;
}

export interface DebtEdge {
  id: string;
  fromCity: string;
  toCity: string;
  amountLT: number;
  originalAmountLT: number;
  goodsNote: string;
}

export interface NettingOpportunity {
  id: string;
  title: string;
  description: string;
  edgeIds: string[];
  offsetAmountLT: number;
  chestsSaved: number;
  applied: boolean;
}

export interface FairDefinition {
  index: number; // 0..5
  name: string;
  season: string;
  month: string;
  locationNote: string;
  twistTitle: string;
  twistDescription: string;
  conceptTrigger?: ConceptKey;
  rates: ExchangeRates;
  bills: Omit<BillOfExchange, 'status' | 'outcomeCorrect' | 'feedbackText'>[];
  contracts: Omit<GuildContract, 'status' | 'outcomeCorrect' | 'feedbackText'>[];
  debts: Omit<DebtEdge, 'originalAmountLT'>[];
  nettingOpportunities: Omit<NettingOpportunity, 'applied'>[];
  guildCreditBonusLT?: number;
}

export interface FairSummary {
  fairIndex: number;
  fairName: string;
  billsCorrect: number;
  billsTotal: number;
  contractsCorrect: number;
  contractsTotal: number;
  nettingDone: number;
  nettingTotal: number;
  chestsSavedThisFair: number;
  treasuryEarnedThisFair: number;
  trustDelta: number;
  grade: 'Masterful' | 'Commendable' | 'Passable' | 'Needs Review';
}

export interface SavedProgress {
  schemaVersion: number;
  bestScore: number;
  bestChestsSaved: number;
  fairsCompletedEver: number;
  tutorialCompleted: boolean;
  seenConcepts: ConceptKey[];
}

export interface GameState {
  screen: ScreenMode;
  activeTab: TabId;
  fairIndex: number; // 0..5
  treasuryLT: number;
  trust: number; // 0..100
  coinChestsSaved: number;
  score: number;
  totalCorrect: number;
  totalDecisions: number;
  selectedBillId: string | null;
  dialCurrency: Exclude<CurrencyCode, 'LT'>;
  dialAmount: number;
  bills: BillOfExchange[];
  contracts: GuildContract[];
  debts: DebtEdge[];
  nettingOpportunities: NettingOpportunity[];
  settlementFinalized: boolean;
  tutorialActive: boolean;
  tutorialStep: number;
  seenConcepts: ConceptKey[];
  activeConcept: ConceptKey | null;
  glossaryOpen: boolean;
  lastSummary: FairSummary | null;
  bestScore: number;
  paused: boolean;
  elapsedSeconds: number;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    fairIndex: number;
    activeTab: TabId;
    treasuryLT: number;
    trust: number;
    coinChestsSaved: number;
    tutorialActive: boolean;
    player: { role: string; fairName: string; tab: TabId };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
  skipTutorial(): void;
  setTab(tab: TabId): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
