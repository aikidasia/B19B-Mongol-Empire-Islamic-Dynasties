import {
  deleteState,
  loadState,
  registerAutoSave,
  saveState
} from '@pillowfort/web-kit/platform';
import { treatyAudio } from './audio';
import { TableCanvasFx } from './canvasBg';
import { annotateGlossaryHtml, findGlossaryEntry, GLOSSARY_ENTRIES } from './data/glossary';
import { ROUNDS, TUTORIAL_STEPS } from './data/rounds';
import type {
  ActiveModal,
  ClauseCard,
  FactionDeltas,
  FactionId,
  FactionMeters,
  RatifiedClauseRecord,
  RoundConfig,
  SavedRunState,
  ScreenState
} from './types';

const INITIAL_METERS: FactionMeters = {
  empire: 56,
  papacy: 56,
  communes: 54
};

const SAVE_KEY = 'crown_crosier_run_v1';
const BEST_KEY = 'crown_crosier_best_score';

const FACTION_META: Record<
  FactionId,
  { name: string; short: string; crest: string; seal: string; fillClass: string }
> = {
  empire: {
    name: 'Holy Roman Empire',
    short: 'Empire',
    crest: 'assets/sprites/crest_empire.png',
    seal: 'assets/sprites/seal_crimson.png',
    fillClass: 'fill-empire'
  },
  papacy: {
    name: 'The Papacy',
    short: 'Papacy',
    crest: 'assets/sprites/crest_papacy.png',
    seal: 'assets/sprites/seal_gold.png',
    fillClass: 'fill-papacy'
  },
  communes: {
    name: 'Italian Communes',
    short: 'Communes',
    crest: 'assets/sprites/crest_communes.png',
    seal: 'assets/sprites/seal_teal.png',
    fillClass: 'fill-communes'
  }
};

function clampMeter(v: number): number {
  return Math.max(0, Math.min(100, Math.round(v)));
}

/**
 * Coalition Legitimacy combines average trust across all three parties with
 * a harmony penalty if one faction lags far behind the others.
 */
function computeCoalitionLegitimacy(m: FactionMeters): number {
  const avg = (m.empire + m.papacy + m.communes) / 3;
  const minVal = Math.min(m.empire, m.papacy, m.communes);
  const maxVal = Math.max(m.empire, m.papacy, m.communes);
  const spreadPenalty = Math.max(0, maxVal - minVal - 18) * 0.28;
  const lowPenalty = minVal < 25 ? (25 - minVal) * 0.45 : 0;
  return clampMeter(avg - spreadPenalty - lowPenalty);
}

function formatDelta(n: number): string {
  if (n > 0) return `+${n}`;
  return `${n}`;
}

class CrownAndCrosierApp {
  private uiRoot: HTMLElement;
  private modalRoot: HTMLElement;
  private canvasFx: TableCanvasFx;

  private screen: ScreenState = 'title';
  private roundIndex = 0;
  private meters: FactionMeters = { ...INITIAL_METERS };
  private selectedCardId: string | null = null;
  private selectedRedlineId: string | null = null;
  private mediatedThisRound = false;
  private ratified: RatifiedClauseRecord[] = [];
  private crisisAppliedRounds = new Set<number>();

  private tutorialStepIndex = 0;
  private tutorialDone = false;
  private seenWizards = new Set<string>();
  private activeWizard: { eyebrow: string; title: string; body: string; tip: string } | null = null;
  private modal: ActiveModal | null = null;

  private outcome: 'none' | 'ratified' | 'collapsed' = 'none';
  private collapseReason = '';
  private bestScore = 0;
  private savedRun: SavedRunState | null = null;
  private isCoarsePointer = false;
  private stampFlash = false;

  constructor() {
    const ui = document.getElementById('ui-root');
    const modal = document.getElementById('modal-root');
    const canvas = document.getElementById('table-canvas') as HTMLCanvasElement | null;
    if (!ui || !modal || !canvas) {
      throw new Error('Missing core DOM mounts (#ui-root, #modal-root, #table-canvas)');
    }
    this.uiRoot = ui;
    this.modalRoot = modal;
    this.canvasFx = new TableCanvasFx(canvas);
    this.isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches ?? false;

    this.bindEvents();
    this.registerWindowHandle();
    this.render();
    void this.hydrateStorage();
  }

  private async hydrateStorage(): Promise<void> {
    try {
      const best = await loadState<number>(BEST_KEY, 0);
      if (Number.isFinite(best) && best > 0) {
        this.bestScore = Math.round(best);
      }
      const saved = await loadState<SavedRunState | null>(SAVE_KEY, null);
      if (
        saved &&
        typeof saved === 'object' &&
        Number.isFinite(saved.roundIndex) &&
        saved.roundIndex >= 0 &&
        saved.roundIndex < ROUNDS.length &&
        saved.meters
      ) {
        this.savedRun = saved;
      }
      registerAutoSave(
        () => {
          const payload: Record<string, unknown> = { [BEST_KEY]: this.bestScore };
          if (this.screen === 'playing') {
            payload[SAVE_KEY] = this.buildSaveSnapshot();
          }
          return payload;
        },
        { intervalMs: 12000 }
      );
      if (this.screen === 'title') {
        this.render();
      }
    } catch {
      // Storage unavailable; continue cleanly
    }
  }

  private buildSaveSnapshot(): SavedRunState {
    return {
      schemaVersion: 1,
      roundIndex: this.roundIndex,
      meters: { ...this.meters },
      ratified: [...this.ratified],
      tutorialDone: this.tutorialDone,
      seenWizards: Array.from(this.seenWizards)
    };
  }

  private persistProgress(): void {
    if (this.screen === 'playing') {
      void saveState(SAVE_KEY, this.buildSaveSnapshot());
    }
  }

  private currentRound(): RoundConfig {
    return ROUNDS[Math.min(this.roundIndex, ROUNDS.length - 1)];
  }

  private selectedCard(): ClauseCard | null {
    if (!this.selectedCardId) return null;
    return this.currentRound().cards.find((c) => c.id === this.selectedCardId) ?? null;
  }

  private computeEffectiveDeltas(card: ClauseCard): FactionDeltas {
    let empire = card.baseDeltas.empire;
    let papacy = card.baseDeltas.papacy;
    let communes = card.baseDeltas.communes;

    if (card.redlines && card.redlines.length > 0) {
      const rl =
        card.redlines.find((r) => r.id === this.selectedRedlineId) ?? card.redlines[0];
      empire += rl.deltas.empire;
      papacy += rl.deltas.papacy;
      communes += rl.deltas.communes;
    }

    if (this.mediatedThisRound) {
      // Shuttle diplomacy softens the most negative impact (or boosts the lowest faction if none are negative)
      const entries: Array<[FactionId, number]> = [
        ['empire', empire],
        ['papacy', papacy],
        ['communes', communes]
      ];
      entries.sort((a, b) => a[1] - b[1]);
      const target = entries[0][0];
      if (target === 'empire') empire += 6;
      if (target === 'papacy') papacy += 6;
      if (target === 'communes') communes += 6;
    }

    return { empire, papacy, communes };
  }

  private computePreviewMeters(): FactionMeters | null {
    const card = this.selectedCard();
    if (!card) return null;
    const d = this.computeEffectiveDeltas(card);
    return {
      empire: clampMeter(this.meters.empire + d.empire),
      papacy: clampMeter(this.meters.papacy + d.papacy),
      communes: clampMeter(this.meters.communes + d.communes)
    };
  }

  public startNewGame(skipTutorial = false): void {
    treatyAudio.unlockAndStart();
    treatyAudio.play('parchment');
    this.screen = 'playing';
    this.roundIndex = 0;
    this.meters = { ...INITIAL_METERS };
    this.selectedCardId = null;
    this.selectedRedlineId = null;
    this.mediatedThisRound = false;
    this.ratified = [];
    this.crisisAppliedRounds.clear();
    this.outcome = 'none';
    this.collapseReason = '';
    this.seenWizards.clear();
    this.activeWizard = null;
    this.savedRun = null;
    void deleteState(SAVE_KEY);

    if (skipTutorial) {
      this.tutorialDone = true;
      this.modal = null;
    } else {
      this.tutorialDone = false;
      this.tutorialStepIndex = 0;
      this.modal = null;
    }

    this.syncWindowState();
    this.render();
  }

  public resumeSavedRun(): void {
    if (!this.savedRun) {
      this.startNewGame(false);
      return;
    }
    treatyAudio.unlockAndStart();
    treatyAudio.play('parchment');
    this.screen = 'playing';
    this.roundIndex = Math.max(0, Math.min(ROUNDS.length - 1, this.savedRun.roundIndex));
    this.meters = {
      empire: clampMeter(this.savedRun.meters.empire),
      papacy: clampMeter(this.savedRun.meters.papacy),
      communes: clampMeter(this.savedRun.meters.communes)
    };
    this.ratified = Array.isArray(this.savedRun.ratified) ? [...this.savedRun.ratified] : [];
    this.tutorialDone = Boolean(this.savedRun.tutorialDone);
    this.seenWizards = new Set(this.savedRun.seenWizards ?? []);
    this.activeWizard = null;
    this.selectedCardId = null;
    this.selectedRedlineId = null;
    this.mediatedThisRound = false;
    this.modal = null;
    this.outcome = 'none';
    this.syncWindowState();
    this.render();
  }

  public selectCard(cardId: string): void {
    if (this.screen !== 'playing') return;
    const card = this.currentRound().cards.find((c) => c.id === cardId);
    if (!card) return;
    treatyAudio.play('parchment');
    this.selectedCardId = card.id;
    this.selectedRedlineId = card.redlines?.[0]?.id ?? null;
    this.syncWindowState();
    this.render();
  }

  private selectRedline(redlineId: string): void {
    const card = this.selectedCard();
    if (!card?.redlines) return;
    if (!card.redlines.some((r) => r.id === redlineId)) return;
    treatyAudio.play('quill');
    this.selectedRedlineId = redlineId;
    this.render();
  }

  private toggleMediate(): void {
    if (!this.selectedCard()) return;
    const round = this.currentRound();
    const mediateUnlocked = round.roundNumber >= 2;
    if (!mediateUnlocked) return;
    treatyAudio.play('quill');
    this.mediatedThisRound = !this.mediatedThisRound;
    this.render();
  }

  public ratifyCurrentClause(): boolean {
    if (this.screen !== 'playing') return false;
    const card = this.selectedCard();
    if (!card) return false;

    const round = this.currentRound();
    const deltas = this.computeEffectiveDeltas(card);
    this.meters = {
      empire: clampMeter(this.meters.empire + deltas.empire),
      papacy: clampMeter(this.meters.papacy + deltas.papacy),
      communes: clampMeter(this.meters.communes + deltas.communes)
    };

    const redlineLabel = card.redlines?.find((r) => r.id === this.selectedRedlineId)?.label;
    this.ratified.push({
      roundNumber: round.roundNumber,
      year: round.year,
      clauseTitle: card.title,
      redlineLabel,
      mediated: this.mediatedThisRound,
      appliedDeltas: deltas,
      precedentNote: card.precedentNote
    });

    treatyAudio.play('seal');
    this.canvasFx.triggerSealBurst();
    if (navigator.vibrate) {
      try {
        navigator.vibrate(18);
      } catch {
        // Ignore on unsupported devices
      }
    }

    const coalition = computeCoalitionLegitimacy(this.meters);

    // Check collapse conditions
    if (this.meters.empire <= 0 || this.meters.papacy <= 0 || this.meters.communes <= 0) {
      const collapsedFaction =
        this.meters.empire <= 0
          ? 'Holy Roman Empire'
          : this.meters.papacy <= 0
            ? 'The Papacy'
            : 'Italian Communes';
      this.collapseReason = `${collapsedFaction} lost all trust in the treaty table and withdrew its envoys.`;
      this.finishGame('collapsed');
      return true;
    }

    if (coalition < 25) {
      this.collapseReason =
        'Overall Coalition Legitimacy fell below 25, causing the diplomatic assembly to dissolve.';
      this.finishGame('collapsed');
      return true;
    }

    // Check victory (completed Round 5)
    if (this.roundIndex >= ROUNDS.length - 1) {
      treatyAudio.play('chime');
      this.finishGame('ratified');
      return true;
    }

    // Advance to next round
    this.roundIndex += 1;
    this.selectedCardId = null;
    this.selectedRedlineId = null;
    this.mediatedThisRound = false;
    this.activeWizard = null;
    this.stampFlash = true;
    window.setTimeout(() => {
      this.stampFlash = false;
    }, 320);

    const nextRound = this.currentRound();
    if (nextRound.crisis && !this.crisisAppliedRounds.has(nextRound.roundNumber)) {
      this.crisisAppliedRounds.add(nextRound.roundNumber);
      this.meters = {
        empire: clampMeter(this.meters.empire + nextRound.crisis.immediateDeltas.empire),
        papacy: clampMeter(this.meters.papacy + nextRound.crisis.immediateDeltas.papacy),
        communes: clampMeter(this.meters.communes + nextRound.crisis.immediateDeltas.communes)
      };
      treatyAudio.play('warning');
      this.canvasFx.triggerWarningPulse();
    } else if (
      this.meters.empire < 30 ||
      this.meters.papacy < 30 ||
      this.meters.communes < 30
    ) {
      treatyAudio.play('warning');
      this.canvasFx.triggerWarningPulse();
    } else {
      treatyAudio.play('chime');
    }

    // Trigger automatic in-game explanation wizard when a new mechanic/concept appears
    const wizardKey = `round_${nextRound.roundNumber}`;
    if (nextRound.introWizard && !this.seenWizards.has(wizardKey)) {
      this.seenWizards.add(wizardKey);
      this.activeWizard = { ...nextRound.introWizard };
    }

    this.persistProgress();
    this.syncWindowState();
    this.render();
    return true;
  }

  private finishGame(result: 'ratified' | 'collapsed'): void {
    this.screen = 'gameover';
    this.outcome = result;
    this.modal = null;
    this.activeWizard = null;
    const finalScore = computeCoalitionLegitimacy(this.meters);
    if (result === 'ratified' && finalScore > this.bestScore) {
      this.bestScore = finalScore;
      void saveState(BEST_KEY, this.bestScore);
    }
    if (result === 'collapsed') {
      treatyAudio.play('warning');
      this.canvasFx.triggerWarningPulse();
    }
    void deleteState(SAVE_KEY);
    this.savedRun = null;
    this.syncWindowState();
    this.render();
  }

  private bindEvents(): void {
    const handleAction = (target: HTMLElement | null) => {
      if (!target) return;

      const termBtn = target.closest<HTMLElement>('[data-term]');
      if (termBtn) {
        const termId = termBtn.dataset.term;
        if (termId) {
          treatyAudio.play('click');
          this.modal = { type: 'term', termId };
          this.renderModal();
        }
        return;
      }

      const actionEl = target.closest<HTMLElement>('[data-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.action;

      switch (action) {
        case 'start-new':
          this.startNewGame(false);
          break;
        case 'start-skip-tutorial':
          this.startNewGame(true);
          break;
        case 'resume-run':
          this.resumeSavedRun();
          break;
        case 'select-card':
          if (actionEl.dataset.cardId) this.selectCard(actionEl.dataset.cardId);
          break;
        case 'select-redline':
          if (actionEl.dataset.redlineId) this.selectRedline(actionEl.dataset.redlineId);
          break;
        case 'toggle-mediate':
          this.toggleMediate();
          break;
        case 'ratify':
          this.ratifyCurrentClause();
          break;
        case 'open-glossary':
          treatyAudio.play('parchment');
          this.modal = { type: 'glossary' };
          this.renderModal();
          break;
        case 'open-precedents':
          treatyAudio.play('parchment');
          this.modal = { type: 'precedents' };
          this.renderModal();
          break;
        case 'toggle-mute':
          treatyAudio.toggleMute();
          this.render();
          break;
        case 'tutorial-next':
          treatyAudio.play('click');
          this.tutorialStepIndex += 1;
          if (this.tutorialStepIndex >= TUTORIAL_STEPS.length) {
            this.tutorialDone = true;
          }
          this.render();
          break;
        case 'tutorial-skip':
          treatyAudio.play('click');
          this.tutorialDone = true;
          this.render();
          break;
        case 'dismiss-wizard':
          treatyAudio.play('click');
          this.activeWizard = null;
          this.render();
          break;
        case 'close-modal':
          treatyAudio.play('click');
          this.modal = null;
          this.renderModal();
          break;
      }
    };

    this.uiRoot.addEventListener('click', (e) => {
      handleAction(e.target as HTMLElement | null);
    });

    this.modalRoot.addEventListener('click', (e) => {
      const target = e.target as HTMLElement | null;
      if (target?.classList.contains('modal-backdrop')) {
        treatyAudio.play('click');
        this.modal = null;
        this.renderModal();
        return;
      }
      handleAction(target);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal) {
        this.modal = null;
        this.renderModal();
        return;
      }
      if (this.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.startNewGame(false);
        return;
      }
      if (this.screen !== 'playing' || this.modal) return;
      const cards = this.currentRound().cards;
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        const card = cards[idx];
        if (card) this.selectCard(card.id);
      } else if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowDown' ||
        e.key.toLowerCase() === 'd'
      ) {
        e.preventDefault();
        const curIdx = cards.findIndex((c) => c.id === this.selectedCardId);
        const nextIdx = (curIdx + 1) % cards.length;
        this.selectCard(cards[nextIdx].id);
      } else if (
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowUp' ||
        e.key.toLowerCase() === 'a'
      ) {
        e.preventDefault();
        const curIdx = cards.findIndex((c) => c.id === this.selectedCardId);
        const prevIdx = curIdx <= 0 ? cards.length - 1 : curIdx - 1;
        this.selectCard(cards[prevIdx].id);
      } else if ((e.key === 'Enter' || e.key === ' ') && this.selectedCardId) {
        e.preventDefault();
        this.ratifyCurrentClause();
      } else if (e.key.toLowerCase() === 'g') {
        this.modal = { type: 'glossary' };
        this.renderModal();
      } else if (e.key.toLowerCase() === 'm') {
        treatyAudio.toggleMute();
        this.render();
      }
    });
  }

  private registerWindowHandle(): void {
    window.game = {
      state: {
        screen: this.screen,
        score: computeCoalitionLegitimacy(this.meters),
        lives: 3,
        round: this.roundIndex + 1,
        year: this.currentRound().year,
        coalitionLegitimacy: computeCoalitionLegitimacy(this.meters),
        meters: { ...this.meters },
        selectedCardId: this.selectedCardId,
        ratifiedCount: this.ratified.length,
        outcome: this.outcome,
        player: { role: 'Imperial-Papal Legal Mediator' }
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.canvasFx.step(dt);
        }
        this.syncWindowState();
      },
      pause: () => this.canvasFx.setPaused(true),
      resume: () => this.canvasFx.setPaused(false),
      startNewGame: (skipTutorial = true) => this.startNewGame(skipTutorial),
      selectCard: (cardId: string) => this.selectCard(cardId),
      ratifyCurrentClause: () => this.ratifyCurrentClause()
    };
  }

  private syncWindowState(): void {
    if (!window.game) return;
    const coalition = computeCoalitionLegitimacy(this.meters);
    const activeFactions = [this.meters.empire, this.meters.papacy, this.meters.communes].filter(
      (v) => v > 0
    ).length;
    window.game.state = {
      screen: this.screen,
      score: coalition,
      lives: activeFactions,
      round: this.roundIndex + 1,
      year: this.currentRound().year,
      coalitionLegitimacy: coalition,
      meters: { ...this.meters },
      selectedCardId: this.selectedCardId,
      ratifiedCount: this.ratified.length,
      outcome: this.outcome,
      player: { role: 'Imperial-Papal Legal Mediator' }
    };
  }

  private render(): void {
    if (this.screen === 'title') {
      this.uiRoot.innerHTML = this.renderTitleHtml();
    } else if (this.screen === 'playing') {
      this.uiRoot.innerHTML = this.renderPlayingHtml();
    } else {
      this.uiRoot.innerHTML = this.renderSummaryHtml();
    }
    this.renderModal();
  }

  private renderTitleHtml(): string {
    const bestMarkup =
      this.bestScore > 0
        ? `<div class="best-badge">Best Coalition Legitimacy: ${this.bestScore} / 100</div>`
        : '';

    const continueBtn = this.savedRun
      ? `<button type="button" class="btn btn-gold" data-action="resume-run">Continue Session (Year ${ROUNDS[this.savedRun.roundIndex]?.year ?? 1111})</button>`
      : '';

    return `
      <section class="title-screen" aria-label="Crown and Crosier Title">
        <div class="title-crests">
          <img src="${FACTION_META.empire.crest}" alt="Holy Roman Empire Crest" />
          <img src="${FACTION_META.papacy.crest}" alt="Papacy Crest" />
          <img src="${FACTION_META.communes.crest}" alt="Italian Communes Crest" />
        </div>
        <div class="title-eyebrow">Medieval Constitutional Diplomacy · 1111–1122</div>
        <h1 class="title-heading">Crown &amp; Crosier</h1>
        <p class="title-subtitle">
          Step to the parchment treaty table as the <strong>Imperial-Papal Legal Mediator</strong> and forge the historic <strong>1122 Concordat of Worms</strong>.
        </p>

        <div class="title-factions">
          <div class="title-faction-card">
            <strong style="color: var(--crimson);">Holy Roman Empire</strong>
            <p>Values temporal authority, feudal loyalty of bishops, and imperial coronation rights.</p>
          </div>
          <div class="title-faction-card">
            <strong style="color: #8a6212;">The Papacy</strong>
            <p>Values spiritual independence, free canonical elections, and ending simony.</p>
          </div>
          <div class="title-faction-card">
            <strong style="color: var(--commune-teal);">Italian Communes</strong>
            <p>Value self-governance, trade charters, and protection from arbitrary taxes.</p>
          </div>
        </div>

        <div class="title-actions">
          <button type="button" class="btn btn-primary" data-action="start-new">Begin Mediation (With Guide)</button>
          ${continueBtn}
          <button type="button" class="btn btn-parchment" data-action="open-glossary">Plain-Language Glossary</button>
        </div>
        ${bestMarkup}
      </section>
    `;
  }

  private renderPlayingHtml(): string {
    const round = this.currentRound();
    const selected = this.selectedCard();
    const preview = this.computePreviewMeters();
    const deltas = selected ? this.computeEffectiveDeltas(selected) : null;
    const coalition = computeCoalitionLegitimacy(this.meters);
    const previewCoalition = preview ? computeCoalitionLegitimacy(preview) : null;
    const coalitionDelta = previewCoalition !== null ? previewCoalition - coalition : 0;

    const renderMeter = (id: FactionId) => {
      const meta = FACTION_META[id];
      const val = this.meters[id];
      const d = deltas ? deltas[id] : 0;
      const shownVal = preview ? preview[id] : val;
      const isLow = shownVal < 30;
      const deltaBadge =
        deltas && d !== 0
          ? `<span class="meter-delta ${d > 0 ? 'delta-pos' : 'delta-neg'}">${formatDelta(d)}</span>`
          : '';
      return `
        <div class="meter-box ${isLow ? 'meter-low' : ''}">
          <div class="meter-head">
            <img class="meter-crest" src="${meta.crest}" alt="${meta.short}" />
            <span class="meter-label">${meta.short}</span>
            <span class="meter-val">${val}${deltaBadge}</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill ${meta.fillClass}" style="width: ${shownVal}%;"></div>
          </div>
        </div>
      `;
    };

    const coalitionDeltaBadge =
      preview && coalitionDelta !== 0
        ? `<span class="meter-delta ${coalitionDelta > 0 ? 'delta-pos' : 'delta-neg'}">${formatDelta(coalitionDelta)}</span>`
        : '';

    const crisisHtml = round.crisis
      ? `<div class="crisis-banner"><strong>${round.crisis.title}</strong> ${annotateGlossaryHtml(round.crisis.description)}</div>`
      : '';

    const verb = this.isCoarsePointer ? 'Tap' : 'Click';
    const mediateUnlocked = round.roundNumber >= 2;
    const redlineUnlocked = Boolean(round.unlocksRedline && selected?.redlines?.length);

    let draftHtml = `
      <div class="draft-empty">
        <strong>Treaty Draft Scroll Awaiting Clause</strong>
        <p>${verb} any Clause Card below to preview its wording, inspect legal terms, and see how all three factions respond before stamping the wax seals.</p>
      </div>
    `;

    if (selected && deltas) {
      const activeRedline =
        redlineUnlocked && selected.redlines
          ? selected.redlines.find((r) => r.id === this.selectedRedlineId) ?? selected.redlines[0]
          : null;

      const redlineMarkup = redlineUnlocked && selected.redlines
        ? `
          <div class="redline-box">
            <div class="redline-title">
              <span>Redline / Amend Sub-Clause</span>
              <span>Edit before sealing</span>
            </div>
            <div class="redline-options">
              ${selected.redlines
                .map((rl) => {
                  const active = activeRedline?.id === rl.id;
                  return `
                    <button type="button" class="redline-chip ${active ? 'active' : ''}" data-action="select-redline" data-redline-id="${rl.id}">
                      ${rl.label}
                    </button>
                  `;
                })
                .join('')}
            </div>
            ${activeRedline ? `<div class="redline-note">${activeRedline.shortDesc}</div>` : ''}
          </div>
        `
        : '';

      const mediateMarkup = mediateUnlocked
        ? `
          <div class="mediate-row">
            <button type="button" class="mediate-btn ${this.mediatedThisRound ? 'active' : ''}" data-action="toggle-mediate">
              ${this.mediatedThisRound ? '✓ Shuttle Mediation Active (+6 to harshest penalty)' : '✦ Mediate Compromise (+6 to harshest penalty)'}
            </button>
          </div>
        `
        : '';

      draftHtml = `
        <div class="draft-clause-head">
          <h3 class="draft-clause-name">${selected.title}</h3>
          <span class="draft-clause-tag">${selected.category}</span>
        </div>
        <p class="draft-clause-text">${annotateGlossaryHtml(selected.draftText)}</p>
        ${redlineMarkup}
        ${mediateMarkup}
        <div class="draft-precedent-preview">
          <strong>Constitutional Precedent:</strong> ${selected.precedentNote}
        </div>
      `;
    }

    const renderSealSlot = (id: FactionId) => {
      const meta = FACTION_META[id];
      const nextVal = preview ? preview[id] : this.meters[id];
      const d = deltas ? deltas[id] : 0;
      const statusClass = nextVal <= 0 ? 'danger' : d >= 0 ? 'ok' : nextVal < 30 ? 'danger' : 'tense';
      const statusLabel = !selected
        ? 'Awaiting'
        : nextVal <= 0
          ? 'Walkout!'
          : d >= 4
            ? 'Endorses'
            : d >= 0
              ? 'Accepts'
              : nextVal < 30
                ? 'Protests!'
                : 'Reluctant';

      return `
        <div class="seal-slot">
          <div class="seal-ring ${selected ? (nextVal <= 0 ? 'warn' : 'preview') : ''} ${this.stampFlash ? 'stamped' : ''}">
            ${selected && nextVal > 0 ? `<img src="${meta.seal}" alt="${meta.short} Wax Seal" />` : ''}
          </div>
          <span class="seal-name">${meta.short}</span>
          <span class="seal-status ${statusClass}">${statusLabel}</span>
        </div>
      `;
    };

    const cardsHtml = round.cards
      .map((card) => {
        const isSel = card.id === this.selectedCardId;
        const d = card.baseDeltas;
        return `
          <button type="button" class="clause-card ${isSel ? 'selected' : ''}" data-action="select-card" data-card-id="${card.id}">
            <div class="card-top">
              <span class="card-title">${card.title}</span>
              <span class="card-badge">${card.category}</span>
            </div>
            <p class="card-desc">${card.summary}</p>
            <div class="card-impacts">
              <span class="impact-pill impact-empire">Empire ${formatDelta(d.empire)}</span>
              <span class="impact-pill impact-papacy">Papacy ${formatDelta(d.papacy)}</span>
              <span class="impact-pill impact-communes">Communes ${formatDelta(d.communes)}</span>
            </div>
          </button>
        `;
      })
      .join('');

    const muteLabel = treatyAudio.isMuted() ? '🔇 Sound Off' : '♪ Sound On';

    const tutorialStep =
      !this.tutorialDone && this.roundIndex === 0
        ? TUTORIAL_STEPS[this.tutorialStepIndex]
        : null;

    const tutorialBannerHtml = tutorialStep
      ? `
        <aside class="tutorial-banner" aria-label="Interactive Mediator Guide">
          <div class="tutorial-banner-copy">
            <div class="tutorial-banner-eyebrow">${tutorialStep.eyebrow}</div>
            <div class="tutorial-banner-title">${tutorialStep.title}</div>
            <div class="tutorial-banner-body">${annotateGlossaryHtml(tutorialStep.body)}</div>
            <div class="tutorial-banner-tip">${tutorialStep.tip}</div>
          </div>
          <div class="tutorial-banner-actions">
            <button type="button" class="btn btn-parchment btn-sm" data-action="tutorial-skip">Skip Guide</button>
            <button type="button" class="btn btn-primary btn-sm" data-action="tutorial-next">${tutorialStep.ctaLabel}</button>
          </div>
        </aside>
      `
      : this.activeWizard
        ? `
          <aside class="tutorial-banner" aria-label="Diplomatic Concept Guide">
            <div class="tutorial-banner-copy">
              <div class="tutorial-banner-eyebrow">${this.activeWizard.eyebrow}</div>
              <div class="tutorial-banner-title">${this.activeWizard.title}</div>
              <div class="tutorial-banner-body">${annotateGlossaryHtml(this.activeWizard.body)}</div>
              <div class="tutorial-banner-tip">${this.activeWizard.tip}</div>
            </div>
            <div class="tutorial-banner-actions">
              <button type="button" class="btn btn-primary btn-sm" data-action="dismiss-wizard">Got It</button>
            </div>
          </aside>
        `
        : '';

    return `
      <header class="hud-bar">
        <div class="hud-era">
          <span class="hud-year">Year ${round.year}</span>
          <span class="hud-round">Round ${round.roundNumber} of ${ROUNDS.length}</span>
        </div>

        <div class="hud-meters">
          ${renderMeter('empire')}
          ${renderMeter('papacy')}
          ${renderMeter('communes')}
          <div class="meter-box ${(previewCoalition ?? coalition) < 35 ? 'meter-low' : ''}">
            <div class="meter-head">
              <span class="meter-label">Coalition Stability</span>
              <span class="meter-val">${coalition}${coalitionDeltaBadge}</span>
            </div>
            <div class="meter-track">
              <div class="meter-fill fill-coalition" style="width: ${previewCoalition ?? coalition}%;"></div>
            </div>
          </div>
        </div>

        <div class="hud-tools">
          <button type="button" class="hud-tool-btn" data-action="open-glossary" title="Plain-Language Glossary">Glossary</button>
          <button type="button" class="hud-tool-btn" data-action="open-precedents" title="Ratified Precedents">Ledger (${this.ratified.length})</button>
          <button type="button" class="hud-tool-btn" data-action="toggle-mute" title="Toggle Audio">${muteLabel}</button>
        </div>
      </header>

      ${tutorialBannerHtml}

      <main class="table-workspace">
        <section class="treaty-scroll" aria-label="Treaty Draft Scroll">
          <div class="scroll-header">
            <h2 class="scroll-title">${round.title}</h2>
            <span class="scroll-year-tag">${round.location} · ${round.year}</span>
          </div>
          <p class="scroll-context">${annotateGlossaryHtml(round.context)}</p>
          ${crisisHtml}

          <div class="draft-grid">
            <div class="draft-clause-panel ${selected ? 'has-clause' : ''}">
              ${draftHtml}
            </div>

            <div class="seal-panel">
              <div class="seal-panel-title">Tri-Faction Wax Seals</div>
              <div class="seal-slots">
                ${renderSealSlot('empire')}
                ${renderSealSlot('papacy')}
                ${renderSealSlot('communes')}
              </div>
              <button
                type="button"
                class="btn btn-primary"
                data-action="ratify"
                ${selected ? '' : 'disabled'}
              >
                ${round.roundNumber === ROUNDS.length ? 'Stamp Final Concordat Seals' : 'Stamp Wax Seals & Ratify'}
              </button>
            </div>
          </div>
        </section>

        <section class="cards-hand" aria-label="Clause Cards">
          ${cardsHtml}
        </section>
      </main>
    `;
  }

  private renderSummaryHtml(): string {
    const coalition = computeCoalitionLegitimacy(this.meters);
    const isVictory = this.outcome === 'ratified';
    const grade =
      coalition >= 80
        ? 'Master Constitutional Mediator'
        : coalition >= 65
          ? 'Skilled Concordat Envoy'
          : coalition >= 45
            ? 'Fragile Peace Broker'
            : 'Strained Settlement';

    const precedentItems =
      this.ratified.length > 0
        ? this.ratified
            .map(
              (r) => `
              <div class="precedent-item">
                <strong>Year ${r.year} · ${r.clauseTitle}</strong>
                ${r.redlineLabel ? ` <em>(${r.redlineLabel})</em>` : ''}
                ${r.mediated ? ' · <strong>Shuttle Mediated</strong>' : ''}
                <div>${r.precedentNote}</div>
              </div>
            `
            )
            .join('')
        : '<div class="precedent-item">No clauses were ratified before negotiations collapsed.</div>';

    return `
      <section class="summary-screen" aria-label="Treaty Summary and Precedent Ledger">
        <div class="summary-header">
          <div class="summary-seals">
            <img src="${FACTION_META.empire.seal}" alt="Imperial Crimson Seal" />
            <img src="${FACTION_META.papacy.seal}" alt="Papal Gold Seal" />
            <img src="${FACTION_META.communes.seal}" alt="Commune Teal Seal" />
          </div>
          <div class="title-eyebrow">${isVictory ? '1122 Concordat of Worms Ratified' : 'Treaty Assembly Collapsed'}</div>
          <h1 class="title-heading">${isVictory ? grade : 'Negotiations Dissolved'}</h1>
          <p class="title-subtitle">
            ${
              isVictory
                ? 'All three parties have affixed their wax seals to the parchment, establishing a constitutional balance across Europe.'
                : this.collapseReason
            }
          </p>
        </div>

        <div class="summary-scores">
          <div class="summary-score-tile">
            <span>Imperial Crown</span>
            <strong style="color: var(--crimson);">${this.meters.empire}</strong>
          </div>
          <div class="summary-score-tile">
            <span>Papal Crosier</span>
            <strong style="color: #8a6212;">${this.meters.papacy}</strong>
          </div>
          <div class="summary-score-tile">
            <span>Italian Communes</span>
            <strong style="color: var(--commune-teal);">${this.meters.communes}</strong>
          </div>
          <div class="summary-score-tile">
            <span>Coalition Legitimacy</span>
            <strong style="color: var(--coalition-royal);">${coalition}</strong>
          </div>
        </div>

        <div>
          <h3 style="font-family: var(--font-display); font-size: 20px; margin-bottom: 6px;">Precedent Ledger</h3>
          <div class="precedent-list">${precedentItems}</div>
        </div>

        <div class="history-compare">
          <h3>Historical Comparison: The Real 1122 Concordat of Worms</h3>
          <p>
            In September 1122, real medieval diplomats ended the 50-year Investiture Controversy using the exact legal distinction you practiced:
            <strong>separating spiritual office (ring &amp; crosier) from earthly lands (Imperial scepter)</strong>.
            Bishops were elected freely by clergy, while the Emperor kept a distinct civic homage ceremony—faster in Germany and after consecration in Italy.
            Meanwhile, northern Italian city-states leveraged the compromise to expand their self-governing <strong>commune charters</strong>, laying early roots for modern separation of church and state, contract redlining, and municipal democracy!
          </p>
        </div>

        <div class="title-actions">
          <button type="button" class="btn btn-primary" data-action="start-skip-tutorial">Negotiate Again</button>
          <button type="button" class="btn btn-parchment" data-action="open-glossary">Review Glossary</button>
        </div>
      </section>
    `;
  }

  private renderModal(): void {
    if (!this.modal) {
      this.uiRoot.classList.remove('modal-open-inert');
      this.uiRoot.removeAttribute('aria-hidden');
      this.modalRoot.innerHTML = '';
      return;
    }

    this.uiRoot.classList.add('modal-open-inert');
    this.uiRoot.setAttribute('aria-hidden', 'true');

    if (this.modal.type === 'tutorial') {
      const step = TUTORIAL_STEPS[this.tutorialStepIndex];
      this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">${step.eyebrow}</div>
            <h2 class="modal-title">${step.title}</h2>
            <p class="modal-body">${annotateGlossaryHtml(step.body)}</p>
            <div class="modal-tip">${step.tip}</div>
            <div class="modal-actions">
              <button type="button" class="btn btn-parchment btn-sm" data-action="tutorial-skip">Skip Guide</button>
              <button type="button" class="btn btn-primary" data-action="tutorial-next">${step.ctaLabel}</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (this.modal.type === 'wizard') {
      this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">${this.modal.eyebrow ?? 'New Concept'}</div>
            <h2 class="modal-title">${this.modal.title ?? ''}</h2>
            <p class="modal-body">${annotateGlossaryHtml(this.modal.body ?? '')}</p>
            ${this.modal.tip ? `<div class="modal-tip">${this.modal.tip}</div>` : ''}
            <div class="modal-actions">
              <button type="button" class="btn btn-primary" data-action="close-modal">Got It — Continue</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (this.modal.type === 'term' && this.modal.termId) {
      const entry = findGlossaryEntry(this.modal.termId);
      if (!entry) {
        this.modal = null;
        this.modalRoot.innerHTML = '';
        return;
      }
      this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">Plain-Language Vocabulary</div>
            <h2 class="modal-title">${entry.term}</h2>
            <p class="modal-body">${entry.plainDefinition}</p>
            <div class="modal-tip"><strong>Real-World Connection:</strong> ${entry.realWorldAnalogy}</div>
            <p style="font-size: 13.5px; color: var(--ink-muted);"><strong>History Note:</strong> ${entry.historicalNote}</p>
            <div class="modal-actions">
              <button type="button" class="btn btn-parchment btn-sm" data-action="open-glossary">Open Full Glossary</button>
              <button type="button" class="btn btn-primary" data-action="close-modal">Close</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (this.modal.type === 'glossary') {
      this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">K–12 &amp; Family Reference</div>
            <h2 class="modal-title">Plain-Language Diplomatic Glossary</h2>
            <div class="glossary-list">
              ${GLOSSARY_ENTRIES.map(
                (g) => `
                  <div class="glossary-entry">
                    <h4>${g.term}</h4>
                    <p>${g.plainDefinition}</p>
                    <div class="glossary-analogy">Everyday Analogy: ${g.realWorldAnalogy}</div>
                  </div>
                `
              ).join('')}
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-primary" data-action="close-modal">Back to Table</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (this.modal.type === 'precedents') {
      const items =
        this.ratified.length > 0
          ? this.ratified
              .map(
                (r) => `
                  <div class="precedent-item">
                    <strong>Round ${r.roundNumber} (${r.year}) · ${r.clauseTitle}</strong>
                    ${r.redlineLabel ? ` <em>— ${r.redlineLabel}</em>` : ''}
                    <div>${r.precedentNote}</div>
                  </div>
                `
              )
              .join('')
          : '<p class="modal-body">No clauses have been sealed yet. Ratify your first clause to begin the Precedent Ledger!</p>';

      this.modalRoot.innerHTML = `
        <div class="modal-backdrop">
          <div class="modal-card" role="dialog" aria-modal="true">
            <div class="modal-eyebrow">Active Treaty Record</div>
            <h2 class="modal-title">Precedent Ledger (${this.ratified.length} Sealed)</h2>
            <div class="precedent-list">${items}</div>
            <div class="modal-actions">
              <button type="button" class="btn btn-primary" data-action="close-modal">Return to Draft</button>
            </div>
          </div>
        </div>
      `;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new CrownAndCrosierApp();
});
