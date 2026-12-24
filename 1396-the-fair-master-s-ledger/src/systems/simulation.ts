import EventEmitter from 'eventemitter3';
import { loadState, saveState, registerAutoSave } from '@pillowfort/web-kit/platform';
import { FAIRS } from '../data/fairs';
import { TUTORIAL_STEPS } from '../data/education';
import type {
  BillOfExchange,
  ConceptKey,
  CurrencyCode,
  FairDefinition,
  FairSummary,
  GameState,
  GuildContract,
  SavedProgress,
  TabId,
} from '../types';

const SAVE_KEY = 'fair_masters_ledger_progress_v1';

const DEFAULT_SAVED: SavedProgress = {
  schemaVersion: 1,
  bestScore: 0,
  bestChestsSaved: 0,
  fairsCompletedEver: 0,
  tutorialCompleted: false,
  seenConcepts: [],
};

export interface FeedbackToast {
  tone: 'good' | 'warn' | 'info';
  title: string;
  detail: string;
}

export class FairSimulation extends EventEmitter {
  public state: GameState;
  private savedProgress: SavedProgress = structuredClone(DEFAULT_SAVED);
  private fairStartTreasury = 200;
  private fairStartTrust = 80;
  private fairStartChests = 0;
  private unsubscribeAutoSave: (() => void) | null = null;

  constructor() {
    super();
    this.state = this.createFreshState();
  }

  private createFreshState(): GameState {
    const firstFair = FAIRS[0];
    return {
      screen: 'title',
      activeTab: 'bills',
      fairIndex: 0,
      treasuryLT: 200,
      trust: 80,
      coinChestsSaved: 0,
      score: 0,
      totalCorrect: 0,
      totalDecisions: 0,
      selectedBillId: firstFair.bills[0]?.id ?? null,
      dialCurrency: firstFair.bills[0]?.foreignCurrency ?? 'GR',
      dialAmount: firstFair.bills[0]?.foreignAmount ?? 120,
      bills: [],
      contracts: [],
      debts: [],
      nettingOpportunities: [],
      settlementFinalized: false,
      tutorialActive: false,
      tutorialStep: 0,
      seenConcepts: [],
      activeConcept: null,
      glossaryOpen: false,
      lastSummary: null,
      bestScore: this.savedProgress.bestScore,
      paused: false,
      elapsedSeconds: 0,
    };
  }

  async hydrate(): Promise<void> {
    try {
      const loaded = await loadState<SavedProgress>(SAVE_KEY, DEFAULT_SAVED);
      if (loaded && typeof loaded === 'object') {
        this.savedProgress = {
          ...structuredClone(DEFAULT_SAVED),
          ...loaded,
          bestScore: Number.isFinite(loaded.bestScore) ? loaded.bestScore : 0,
          bestChestsSaved: Number.isFinite(loaded.bestChestsSaved) ? loaded.bestChestsSaved : 0,
          fairsCompletedEver: Number.isFinite(loaded.fairsCompletedEver) ? loaded.fairsCompletedEver : 0,
          seenConcepts: Array.isArray(loaded.seenConcepts) ? loaded.seenConcepts : [],
        };
        this.state.bestScore = this.savedProgress.bestScore;
      }
    } catch {
      // Fallback safely
    }

    this.unsubscribeAutoSave = registerAutoSave(
      () => this.buildProgressPayload(),
      { intervalMs: 15000, key: SAVE_KEY },
    );
    this.emit('change');
  }

  private buildProgressPayload(): SavedProgress {
    return {
      schemaVersion: 1,
      bestScore: Math.max(this.savedProgress.bestScore, this.state.score),
      bestChestsSaved: Math.max(this.savedProgress.bestChestsSaved, this.state.coinChestsSaved),
      fairsCompletedEver: this.savedProgress.fairsCompletedEver,
      tutorialCompleted: this.savedProgress.tutorialCompleted,
      seenConcepts: Array.from(new Set([...this.savedProgress.seenConcepts, ...this.state.seenConcepts])),
    };
  }

  private persist(): void {
    this.savedProgress = this.buildProgressPayload();
    this.state.bestScore = this.savedProgress.bestScore;
    void saveState(SAVE_KEY, this.savedProgress);
  }

  getCurrentFair(): FairDefinition {
    return FAIRS[Math.max(0, Math.min(FAIRS.length - 1, this.state.fairIndex))];
  }

  convertToLivres(currency: Exclude<CurrencyCode, 'LT'>, amount: number): number {
    const rate = this.getCurrentFair().rates[currency];
    const raw = amount / rate;
    return Math.round(raw * 10) / 10;
  }

  startNewGame(withTutorial?: boolean): void {
    this.state = this.createFreshState();
    this.state.screen = 'playing';
    this.state.bestScore = this.savedProgress.bestScore;
    // Always show tutorial on first-ever launch, or if requested
    const showTutorial = withTutorial ?? !this.savedProgress.tutorialCompleted;
    this.state.tutorialActive = showTutorial;
    this.state.tutorialStep = 0;
    this.loadFair(0, !showTutorial);
    this.emit('change');
  }

  loadFair(index: number, triggerConcept = true): void {
    const fair = FAIRS[index];
    if (!fair) return;

    this.state.fairIndex = index;
    this.state.activeTab = 'bills';
    this.state.bills = fair.bills.map((b) => ({ ...b, status: 'pending' }));
    this.state.contracts = fair.contracts.map((c) => ({ ...c, status: 'pending' }));
    this.state.debts = fair.debts.map((d) => ({ ...d, originalAmountLT: d.amountLT }));
    this.state.nettingOpportunities = fair.nettingOpportunities.map((n) => ({ ...n, applied: false }));
    this.state.settlementFinalized = false;
    this.state.lastSummary = null;

    const firstBill = this.state.bills[0];
    if (firstBill) {
      this.state.selectedBillId = firstBill.id;
      this.state.dialCurrency = firstBill.foreignCurrency;
      this.state.dialAmount = firstBill.foreignAmount;
    } else {
      this.state.selectedBillId = null;
    }

    this.fairStartTreasury = this.state.treasuryLT;
    this.fairStartTrust = this.state.trust;
    this.fairStartChests = this.state.coinChestsSaved;

    if (triggerConcept && fair.conceptTrigger) {
      this.maybeTriggerConcept(fair.conceptTrigger);
    }

    this.emit('change');
  }

  maybeTriggerConcept(concept: ConceptKey): void {
    if (this.state.tutorialActive) return;
    if (this.state.seenConcepts.includes(concept)) return;
    this.state.seenConcepts.push(concept);
    this.state.activeConcept = concept;
    this.persist();
    this.emit('change');
  }

  dismissConcept(): void {
    this.state.activeConcept = null;
    this.emit('change');
  }

  setTab(tab: TabId): void {
    if (this.state.activeTab === tab) return;
    this.state.activeTab = tab;
    if (tab === 'contracts') {
      this.maybeTriggerConcept('merchant_court');
    } else if (tab === 'settlement') {
      this.maybeTriggerConcept('netting_balances');
    }
    this.emit('sfx', 'parchment');
    this.emit('change');
  }

  selectBill(billId: string): void {
    const bill = this.state.bills.find((b) => b.id === billId);
    if (!bill) return;
    this.state.selectedBillId = bill.id;
    this.state.dialCurrency = bill.foreignCurrency;
    this.state.dialAmount = bill.foreignAmount;
    this.emit('sfx', 'dial');
    this.emit('change');
  }

  setDialCurrency(currency: Exclude<CurrencyCode, 'LT'>): void {
    this.state.dialCurrency = currency;
    this.emit('sfx', 'dial');
    this.emit('change');
  }

  setDialAmount(amount: number): void {
    const clamped = Math.max(0, Math.min(1200, Math.round(amount)));
    if (clamped === this.state.dialAmount) return;
    this.state.dialAmount = clamped;
    this.emit('sfx', 'dial');
    this.emit('change');
  }

  decideBill(billId: string, action: 'clear' | 'flag'): void {
    const bill = this.state.bills.find((b) => b.id === billId);
    if (!bill || bill.status !== 'pending') return;

    const correct = action === 'flag' ? bill.shouldFlag : !bill.shouldFlag;
    bill.status = action === 'clear' ? 'cleared' : 'flagged';
    bill.outcomeCorrect = correct;
    this.state.totalDecisions += 1;

    if (correct) {
      this.state.totalCorrect += 1;
      const reward = action === 'clear' ? 20 : 25;
      this.state.treasuryLT += reward;
      this.state.trust = Math.min(100, this.state.trust + 4);
      this.state.score += 120;
      bill.feedbackText =
        action === 'clear'
          ? `Cleared accurately (+${reward} LT fee). ${bill.issueSummary}`
          : `Caught error & flagged (+${reward} LT audit reward). ${bill.issueSummary}`;
      this.emit('sfx', action === 'clear' ? 'seal' : 'quill');
      this.emit('toast', {
        tone: 'good',
        title: action === 'clear' ? 'Bill Cleared!' : 'Discrepancy Flagged!',
        detail: bill.feedbackText,
      } satisfies FeedbackToast);
    } else {
      this.state.treasuryLT = Math.max(0, this.state.treasuryLT - 15);
      this.state.trust = Math.max(15, this.state.trust - 9);
      bill.feedbackText =
        action === 'clear'
          ? `Audit slip (-15 LT): ${bill.issueSummary}`
          : `False alarm (-15 LT): ${bill.issueSummary}`;
      this.emit('sfx', 'dispute');
      this.emit('toast', {
        tone: 'warn',
        title: 'Ledger Discrepancy',
        detail: bill.feedbackText,
      } satisfies FeedbackToast);
    }

    // Auto-select next pending bill if available
    const nextPending = this.state.bills.find((b) => b.status === 'pending');
    if (nextPending) {
      this.state.selectedBillId = nextPending.id;
      this.state.dialCurrency = nextPending.foreignCurrency;
      this.state.dialAmount = nextPending.foreignAmount;
    }

    this.emit('change');
  }

  decideContract(contractId: string, action: 'approve' | 'enforce'): void {
    const contract = this.state.contracts.find((c) => c.id === contractId);
    if (!contract || contract.status !== 'pending') return;

    const correct = action === 'enforce' ? contract.hasBreach : !contract.hasBreach;
    contract.status = action === 'approve' ? 'approved' : 'enforced';
    contract.outcomeCorrect = correct;
    this.state.totalDecisions += 1;

    if (correct) {
      this.state.totalCorrect += 1;
      const reward = action === 'enforce' ? 30 : 25;
      this.state.treasuryLT += reward;
      this.state.trust = Math.min(100, this.state.trust + 5);
      this.state.score += 140;
      contract.feedbackText =
        action === 'approve'
          ? `Contract honored (+${reward} LT). ${contract.breachReason}`
          : `Merchant Court ruled justly (+${reward} LT). ${contract.courtRemedy}`;
      this.emit('sfx', action === 'approve' ? 'seal' : 'chime');
      this.emit('toast', {
        tone: 'good',
        title: action === 'approve' ? 'Shipment Approved!' : 'Merchant Court Enforced!',
        detail: contract.feedbackText,
      } satisfies FeedbackToast);
    } else {
      this.state.treasuryLT = Math.max(0, this.state.treasuryLT - 20);
      this.state.trust = Math.max(15, this.state.trust - 10);
      contract.feedbackText =
        action === 'approve'
          ? `Missed breach (-20 LT): ${contract.breachReason}`
          : `Unfair court ruling (-20 LT): ${contract.breachReason}`;
      this.emit('sfx', 'dispute');
      this.emit('toast', {
        tone: 'warn',
        title: 'Guild Complaint',
        detail: contract.feedbackText,
      } satisfies FeedbackToast);
    }

    this.emit('change');
  }

  applyNetting(opportunityId: string): void {
    const opp = this.state.nettingOpportunities.find((n) => n.id === opportunityId);
    if (!opp || opp.applied) return;

    opp.applied = true;
    for (const edgeId of opp.edgeIds) {
      const edge = this.state.debts.find((d) => d.id === edgeId);
      if (edge) {
        edge.amountLT = Math.max(0, edge.amountLT - opp.offsetAmountLT);
      }
    }

    this.state.coinChestsSaved += opp.chestsSaved;
    const feeEarned = opp.chestsSaved * 12;
    this.state.treasuryLT += feeEarned;
    this.state.trust = Math.min(100, this.state.trust + 4);
    this.state.score += opp.chestsSaved * 85;

    this.emit('sfx', 'coin');
    this.emit('toast', {
      tone: 'good',
      title: `Netted ${opp.offsetAmountLT} LT!`,
      detail: `Saved ${opp.chestsSaved} heavy silver chests from the roads (+${feeEarned} LT clearing fee).`,
    } satisfies FeedbackToast);
    this.emit('change');
  }

  getPendingCounts(): { bills: number; contracts: number; netting: number } {
    return {
      bills: this.state.bills.filter((b) => b.status === 'pending').length,
      contracts: this.state.contracts.filter((c) => c.status === 'pending').length,
      netting: this.state.nettingOpportunities.filter((n) => !n.applied).length,
    };
  }

  canCloseFair(): boolean {
    const pending = this.getPendingCounts();
    return pending.bills === 0 && pending.contracts === 0;
  }

  closeCurrentFair(): void {
    if (!this.canCloseFair()) {
      this.emit('sfx', 'dispute');
      this.emit('toast', {
        tone: 'warn',
        title: 'Pending Ledger Items',
        detail: 'Please finish all Bills of Exchange and Guild Contracts before closing this Fair.',
      } satisfies FeedbackToast);
      return;
    }

    const fair = this.getCurrentFair();
    let creditBonus = 0;
    if (fair.guildCreditBonusLT && this.state.trust >= 75) {
      creditBonus = fair.guildCreditBonusLT;
      this.state.treasuryLT += creditBonus;
      this.state.score += creditBonus * 3;
    }

    const billsCorrect = this.state.bills.filter((b) => b.outcomeCorrect).length;
    const contractsCorrect = this.state.contracts.filter((c) => c.outcomeCorrect).length;
    const nettingDone = this.state.nettingOpportunities.filter((n) => n.applied).length;
    const totalTasks =
      this.state.bills.length + this.state.contracts.length + this.state.nettingOpportunities.length;
    const doneWell = billsCorrect + contractsCorrect + nettingDone;
    const ratio = totalTasks > 0 ? doneWell / totalTasks : 1;

    let grade: FairSummary['grade'] = 'Needs Review';
    if (ratio >= 0.92) grade = 'Masterful';
    else if (ratio >= 0.72) grade = 'Commendable';
    else if (ratio >= 0.5) grade = 'Passable';

    this.state.settlementFinalized = true;
    this.state.lastSummary = {
      fairIndex: fair.index,
      fairName: fair.name,
      billsCorrect,
      billsTotal: this.state.bills.length,
      contractsCorrect,
      contractsTotal: this.state.contracts.length,
      nettingDone,
      nettingTotal: this.state.nettingOpportunities.length,
      chestsSavedThisFair: this.state.coinChestsSaved - this.fairStartChests,
      treasuryEarnedThisFair: this.state.treasuryLT - this.fairStartTreasury,
      trustDelta: this.state.trust - this.fairStartTrust,
      grade,
    };

    this.savedProgress.fairsCompletedEver += 1;
    this.persist();

    this.state.screen = fair.index >= FAIRS.length - 1 ? 'gameover' : 'fair_summary';
    this.emit('sfx', 'chime');
    this.emit('change');
  }

  advanceToNextFair(): void {
    if (this.state.fairIndex + 1 >= FAIRS.length) {
      this.state.screen = 'gameover';
      this.emit('change');
      return;
    }
    this.state.screen = 'playing';
    this.loadFair(this.state.fairIndex + 1, true);
    this.emit('sfx', 'parchment');
    this.emit('change');
  }

  nextTutorialStep(): void {
    if (!this.state.tutorialActive) return;
    if (this.state.tutorialStep + 1 >= TUTORIAL_STEPS.length) {
      this.finishTutorial();
      return;
    }
    this.state.tutorialStep += 1;
    const step = TUTORIAL_STEPS[this.state.tutorialStep];
    if (step?.tab) {
      this.state.activeTab = step.tab;
    }
    this.emit('sfx', 'parchment');
    this.emit('change');
  }

  prevTutorialStep(): void {
    if (!this.state.tutorialActive || this.state.tutorialStep <= 0) return;
    this.state.tutorialStep -= 1;
    const step = TUTORIAL_STEPS[this.state.tutorialStep];
    if (step?.tab) {
      this.state.activeTab = step.tab;
    }
    this.emit('sfx', 'parchment');
    this.emit('change');
  }

  finishTutorial(): void {
    this.state.tutorialActive = false;
    this.state.activeTab = 'bills';
    this.savedProgress.tutorialCompleted = true;
    this.persist();
    // Trigger the opening concept card if not yet seen
    const fair = this.getCurrentFair();
    if (fair.conceptTrigger) {
      this.maybeTriggerConcept(fair.conceptTrigger);
    }
    this.emit('sfx', 'chime');
    this.emit('change');
  }

  toggleGlossary(open?: boolean): void {
    this.state.glossaryOpen = open ?? !this.state.glossaryOpen;
    this.emit('sfx', 'parchment');
    this.emit('change');
  }

  stepTime(seconds: number): void {
    if (!this.state.paused && this.state.screen === 'playing') {
      this.state.elapsedSeconds += seconds;
    }
  }

  dispose(): void {
    this.unsubscribeAutoSave?.();
  }
}
