import { loadState, saveState, registerAutoSave } from '@pillowfort/web-kit/platform';
import { HISTORICAL_CASES } from '../data/cases';
import { CaseData, CaseResult, GameSaveData, ScreenState, SealVerdict, ToolTab } from '../types';

const SAVE_KEY = 'chroniclers_ledger_save_v1';

const DEFAULT_SAVE: GameSaveData = {
  schemaVersion: 1,
  unlockedCaseIndex: 0,
  completedCases: {},
  seenConcepts: [],
  tutorialDone: false,
  totalScore: 0,
  muted: false
};

export class GameState {
  public save: GameSaveData = structuredClone(DEFAULT_SAVE);
  public screen: ScreenState = 'title';
  public currentCaseIndex = 0;
  public activeTab: ToolTab = 'rations';
  public mobileView: 'manuscripts' | 'tools' | 'verdict' = 'manuscripts';

  // Active case working state
  public selectedClaimId: string | null = null;
  public seals: Record<string, SealVerdict> = {};
  public rationSoldiers = 60000;
  public rationHorses = 0;
  public rationDays = 5;
  public estimateValue = 10000;
  public testedRations = false;
  public lastResult: CaseResult | null = null;

  // Tutorial (Case 1 step-by-step: 0=read/select claim, 1=test rations, 2=stamp seals, 3=submit verdict, 4=done)
  public tutorialStep = 0;

  // Pending concept wizard modal queue
  public wizardQueue: string[] = [];

  private unsubAutoSave: (() => void) | null = null;

  public async hydrate(): Promise<void> {
    const raw = await loadState<Partial<GameSaveData>>(SAVE_KEY, DEFAULT_SAVE);
    if (raw && typeof raw === 'object') {
      this.save = {
        ...structuredClone(DEFAULT_SAVE),
        ...raw,
        unlockedCaseIndex: Number.isFinite(raw.unlockedCaseIndex)
          ? Math.max(0, Math.min(HISTORICAL_CASES.length - 1, raw.unlockedCaseIndex as number))
          : 0,
        totalScore: Number.isFinite(raw.totalScore) ? (raw.totalScore as number) : 0,
        completedCases:
          raw.completedCases && typeof raw.completedCases === 'object' ? raw.completedCases : {},
        seenConcepts: Array.isArray(raw.seenConcepts) ? raw.seenConcepts : [],
        tutorialDone: Boolean(raw.tutorialDone),
        muted: Boolean(raw.muted)
      };
    }

    this.unsubAutoSave = registerAutoSave(() => this.save, {
      intervalMs: 12000,
      key: SAVE_KEY
    });
  }

  public async persist(): Promise<void> {
    await saveState(SAVE_KEY, this.save);
  }

  public getCurrentCase(): CaseData {
    return HISTORICAL_CASES[this.currentCaseIndex] ?? HISTORICAL_CASES[0];
  }

  public getAllClaims(c: CaseData = this.getCurrentCase()) {
    return c.sources.flatMap((s) => s.claims);
  }

  public startCase(index: number): void {
    const safeIndex = Math.max(0, Math.min(HISTORICAL_CASES.length - 1, index));
    this.currentCaseIndex = safeIndex;
    const c = this.getCurrentCase();
    this.screen = 'playing';
    this.activeTab = 'rations';
    this.mobileView = 'manuscripts';
    this.seals = {};
    this.lastResult = null;
    this.testedRations = false;

    const allClaims = this.getAllClaims(c);
    this.selectedClaimId = allClaims[0]?.id ?? null;

    // Seed calculator with the first preset (usually the exaggerated chronicler claim!)
    const firstPreset = c.rationConfig.presets[0];
    this.rationSoldiers = firstPreset ? firstPreset.soldiers : 10000;
    this.rationHorses = firstPreset ? firstPreset.horses : c.rationConfig.defaultHorses;
    this.rationDays = firstPreset ? firstPreset.days : c.rationConfig.campaignDays;
    this.estimateValue = c.verdictConfig.defaultSlider;

    // Interactive tutorial on Case 1 if not completed yet
    this.tutorialStep = safeIndex === 0 && !this.save.tutorialDone ? 0 : 4;

    // On Case 1, open directly onto the live desk (tutorial banner guides Step 1;
    // Grain-Ration wizard triggers automatically when player tests logistics).
    // On Cases 2-4, automatically pop up the new concept wizard when entering the case.
    this.wizardQueue =
      safeIndex === 0
        ? []
        : c.conceptIdsOnStart.filter((id) => !this.save.seenConcepts.includes(id));
  }

  public triggerConceptIfUnseen(conceptId: string): boolean {
    if (!this.save.seenConcepts.includes(conceptId) && !this.wizardQueue.includes(conceptId)) {
      this.wizardQueue.push(conceptId);
      return true;
    }
    return false;
  }

  public dismissCurrentWizard(): void {
    const id = this.wizardQueue.shift();
    if (id && !this.save.seenConcepts.includes(id)) {
      this.save.seenConcepts.push(id);
      void this.persist();
    }
  }

  public markClaimInspected(claimId: string): void {
    this.selectedClaimId = claimId;
    if (this.tutorialStep === 0) {
      this.tutorialStep = 1;
    }
  }

  public markRationsTested(): void {
    this.testedRations = true;
    if (this.tutorialStep === 1) {
      this.tutorialStep = 2;
    }
  }

  public applySeal(claimId: string, verdict: SealVerdict): { allSealed: boolean; isCorrect: boolean } {
    this.seals[claimId] = verdict;
    const allClaims = this.getAllClaims();
    const claim = allClaims.find((cl) => cl.id === claimId);
    const isCorrect = claim ? claim.correctSeal === verdict : false;
    const sealedCount = Object.keys(this.seals).length;
    const allSealed = sealedCount >= allClaims.length;

    if (this.tutorialStep === 2 && sealedCount >= 2) {
      this.tutorialStep = 3;
    }
    return { allSealed, isCorrect };
  }

  public submitVerdict(): CaseResult {
    const c = this.getCurrentCase();
    const allClaims = this.getAllClaims(c);
    let sealScore = 0;
    for (const cl of allClaims) {
      if (this.seals[cl.id] === cl.correctSeal) {
        sealScore++;
      }
    }

    const est = this.estimateValue;
    const { trueEstimate, closeRange, acceptableRange } = c.verdictConfig;
    let estPoints = 0;
    let estimateAccuracyPct = 0;
    if (est >= closeRange[0] && est <= closeRange[1]) {
      estPoints = 500;
      estimateAccuracyPct = Math.max(
        90,
        Math.round(100 - (Math.abs(est - trueEstimate) / trueEstimate) * 25)
      );
    } else if (est >= acceptableRange[0] && est <= acceptableRange[1]) {
      estPoints = 350;
      estimateAccuracyPct = Math.max(
        75,
        Math.round(100 - (Math.abs(est - trueEstimate) / trueEstimate) * 45)
      );
    } else {
      const relErr = Math.min(1, Math.abs(est - trueEstimate) / Math.max(1, trueEstimate));
      estimateAccuracyPct = Math.max(15, Math.round((1 - relErr) * 70));
      estPoints = Math.round(estimateAccuracyPct * 3);
    }

    const sealPoints = Math.round((sealScore / Math.max(1, allClaims.length)) * 500);
    const totalPoints = sealPoints + estPoints;

    let rankTitle = 'Apprentice Scribe';
    if (totalPoints >= 900) rankTitle = 'Master Historian';
    else if (totalPoints >= 750) rankTitle = 'Senior Chronicler';
    else if (totalPoints >= 550) rankTitle = 'Field Archivist';

    const result: CaseResult = {
      caseId: c.id,
      sealScore,
      sealTotal: allClaims.length,
      estimateSubmitted: est,
      estimateAccuracyPct,
      totalPoints,
      rankTitle,
      passed: totalPoints >= 500
    };

    this.lastResult = result;
    this.screen = 'verdict';

    if (this.currentCaseIndex === 0) {
      this.save.tutorialDone = true;
      this.tutorialStep = 4;
    }

    const prev = this.save.completedCases[c.id];
    if (!prev || result.totalPoints >= prev.totalPoints) {
      this.save.completedCases[c.id] = result;
    }

    if (this.currentCaseIndex + 1 > this.save.unlockedCaseIndex && this.currentCaseIndex + 1 < HISTORICAL_CASES.length) {
      this.save.unlockedCaseIndex = this.currentCaseIndex + 1;
    }

    this.save.totalScore = Object.values(this.save.completedCases).reduce(
      (sum, r) => sum + r.totalPoints,
      0
    );

    void this.persist();
    return result;
  }

  public getOverallRank(): string {
    const completedCount = Object.keys(this.save.completedCases).length;
    if (completedCount === 0) return 'Lead Historian';
    const avg = this.save.totalScore / completedCount;
    if (completedCount >= HISTORICAL_CASES.length && avg >= 850) return 'Royal Archivist';
    if (avg >= 800) return 'Master Historian';
    if (avg >= 650) return 'Senior Chronicler';
    return 'Field Archivist';
  }

  public dispose(): void {
    this.unsubAutoSave?.();
  }
}
