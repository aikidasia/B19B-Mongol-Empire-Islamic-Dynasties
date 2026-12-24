import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { shipyardAudio } from './audio';
import { EDU_TIPS, GLOSSARY_ENTRIES, SHIFTS, TUTORIAL_STEPS } from './content';
import { gameEvents } from './events';
import { ArsenalScene } from './scenes/ArsenalScene';
import { EduTipId, HudSnapshot, PersistentRecords, StationIndex } from './types';

const STORAGE_KEY = 'arsenal_galley_line_records_v1';

const DEFAULT_RECORDS: PersistentRecords = {
  bestScore: 0,
  fastestShift1: null,
  highestShiftCleared: 0,
  tutorialSeen: false,
  autoTips: true
};

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${r.toString().padStart(2, '0')}`;
}

export class UIController {
  private scene: ArsenalScene;
  private records: PersistentRecords = { ...DEFAULT_RECORDS };
  private tutorialStep = 0;
  private isCoarsePointer = false;
  private tipQueue: EduTipId[] = [];
  private activeModal: 'none' | 'tutorial' | 'edu' | 'glossary' | 'pause' | 'summary' = 'none';
  private glossaryReturnTo: 'title' | 'playing' | 'pause' = 'title';
  private nextShiftAction: () => void = () => {};

  // Cached DOM references
  private hudLayer = document.getElementById('hud-layer')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private tutorialOverlay = document.getElementById('tutorial-overlay')!;
  private eduOverlay = document.getElementById('edu-overlay')!;
  private glossaryOverlay = document.getElementById('glossary-overlay')!;
  private pauseOverlay = document.getElementById('pause-overlay')!;
  private summaryOverlay = document.getElementById('summary-overlay')!;

  private hudShiftLabel = document.getElementById('hud-shift-label')!;
  private hudQuota = document.getElementById('hud-quota')!;
  private hudTimer = document.getElementById('hud-timer')!;
  private hudScore = document.getElementById('hud-score')!;
  private hudStreak = document.getElementById('hud-streak')!;
  private hudSeals = document.getElementById('hud-seals')!;
  private statusBanner = document.getElementById('status-banner')!;
  private titleRecordStrip = document.getElementById('title-record-strip')!;

  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnCart = document.getElementById('btn-stage-cart') as HTMLButtonElement;
  private cartSub = document.getElementById('cart-sub')!;
  private stationBtns: HTMLButtonElement[] = [
    document.getElementById('btn-station-0') as HTMLButtonElement,
    document.getElementById('btn-station-1') as HTMLButtonElement,
    document.getElementById('btn-station-2') as HTMLButtonElement,
    document.getElementById('btn-station-3') as HTMLButtonElement
  ];

  constructor(scene: ArsenalScene) {
    this.scene = scene;
    this.isCoarsePointer =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;

    this.populateGlossary();
    this.bindDomEvents();
    this.bindGameEvents();
    void this.hydrateRecords();
  }

  private async hydrateRecords(): Promise<void> {
    try {
      const saved = await loadState<PersistentRecords>(STORAGE_KEY, DEFAULT_RECORDS);
      if (saved && typeof saved === 'object') {
        this.records = { ...DEFAULT_RECORDS, ...saved };
      }
    } catch {
      this.records = { ...DEFAULT_RECORDS };
    }
    const chk = document.getElementById('chk-auto-tips') as HTMLInputElement | null;
    if (chk) chk.checked = this.records.autoTips;
    this.updateTitleRecordStrip();
  }

  private persistRecords(): void {
    this.updateTitleRecordStrip();
    void saveState(STORAGE_KEY, this.records);
  }

  private updateTitleRecordStrip(): void {
    const fastest =
      this.records.fastestShift1 !== null ? formatTime(this.records.fastestShift1) : '—';
    this.titleRecordStrip.textContent = `Best Fleet Score: ${this.records.bestScore.toLocaleString()} · Fastest Shift 1: ${fastest}`;
  }

  private populateGlossary(): void {
    const list = document.getElementById('glossary-list')!;
    list.innerHTML = '';
    for (const entry of GLOSSARY_ENTRIES) {
      const div = document.createElement('div');
      div.className = 'glossary-item';
      div.innerHTML = `
        <h3 class="glossary-term">${entry.term}</h3>
        <p class="glossary-def">${entry.definition}</p>
        <p class="glossary-real"><strong>Real-World Link:</strong> ${entry.realWorld}</p>
      `;
      list.appendChild(div);
    }
  }

  private bindDomEvents(): void {
    // Title screen
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      shipyardAudio.unlockAndStartBgm();
      shipyardAudio.playSfx('click');
      this.startNewGame();
    });
    document.getElementById('btn-title-glossary')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.openGlossary('title');
    });

    // Top HUD controls
    this.btnSpeed.addEventListener('click', () => {
      this.scene.toggleSpeed();
    });
    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.openGlossary('playing');
    });
    document.getElementById('btn-pause')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.openPause();
    });
    this.btnMute.addEventListener('click', () => {
      const muted = shipyardAudio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Audio';
      this.btnMute.classList.toggle('active', muted);
    });

    // Bottom Station Dispatch buttons
    this.stationBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        this.scene.dispatchStation(idx as StationIndex);
      });
    });

    this.btnCart.addEventListener('click', () => {
      this.scene.triggerPreStageCart();
    });

    // Tutorial Wizard buttons
    document.getElementById('btn-tutorial-next')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.advanceTutorial();
    });
    document.getElementById('btn-tutorial-skip')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.finishTutorial();
    });

    // Contextual Edu Tip modal
    const chkTips = document.getElementById('chk-auto-tips') as HTMLInputElement;
    chkTips.addEventListener('change', () => {
      this.records.autoTips = chkTips.checked;
      this.persistRecords();
    });
    document.getElementById('btn-edu-ok')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.dismissEduTip();
    });

    // Glossary close
    document.getElementById('btn-glossary-close')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.closeGlossary();
    });

    // Pause modal
    document.getElementById('btn-resume')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.closePause();
    });
    document.getElementById('btn-pause-glossary')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.openGlossary('pause');
    });
    document.getElementById('btn-restart-shift')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.closeAllModals();
      this.scene.setExternalPause(false);
      this.scene.startShift(this.scene.shiftIndex);
    });

    // Summary modal
    document.getElementById('btn-summary-primary')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.closeAllModals();
      this.nextShiftAction();
    });
    document.getElementById('btn-summary-secondary')!.addEventListener('click', () => {
      shipyardAudio.playSfx('click');
      this.closeAllModals();
      this.showTitle();
    });

    // Global keyboard shortcuts for Pause (P/Esc), Glossary (G), Mute (M), and modal dismissal (Enter/Space)
    window.addEventListener('keydown', (e) => {
      if (e.key === 'm' || e.key === 'M') {
        const muted = shipyardAudio.toggleMute();
        this.btnMute.textContent = muted ? 'Muted' : 'Audio';
        this.btnMute.classList.toggle('active', muted);
        return;
      }

      if (this.activeModal === 'edu' && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) {
        e.preventDefault();
        this.dismissEduTip();
        return;
      }

      if (this.activeModal === 'tutorial' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.advanceTutorial();
        return;
      }

      if (this.activeModal === 'glossary' && (e.key === 'Escape' || e.key === 'g' || e.key === 'G')) {
        e.preventDefault();
        this.closeGlossary();
        return;
      }

      if (this.activeModal === 'pause' && (e.key === 'Escape' || e.key === 'p' || e.key === 'P')) {
        e.preventDefault();
        this.closePause();
        return;
      }

      if (this.activeModal === 'none' && this.scene.screen === 'playing') {
        if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
          this.openPause();
        } else if (e.key === 'g' || e.key === 'G') {
          this.openGlossary('playing');
        }
      }
    });
  }

  private bindGameEvents(): void {
    const startBtn = document.getElementById('btn-start-game') as HTMLButtonElement | null;
    if (startBtn) {
      startBtn.disabled = true;
      startBtn.textContent = 'Preparing Canal...';
    }
    gameEvents.on('sceneReady', () => {
      if (startBtn) {
        startBtn.disabled = false;
        startBtn.textContent = 'Start Canal Line';
      }
    });

    gameEvents.on('hudUpdate', (snap) => this.renderHud(snap));

    gameEvents.on('showEduTip', (tipId) => {
      if (!this.records.autoTips) return;
      this.tipQueue.push(tipId);
      if (this.activeModal === 'none') {
        this.showNextQueuedTip();
      }
    });

    gameEvents.on('shiftComplete', (summary) => {
      this.records.bestScore = Math.max(this.records.bestScore, summary.score);
      this.records.highestShiftCleared = Math.max(
        this.records.highestShiftCleared,
        summary.shiftIndex + 1
      );
      if (
        summary.shiftIndex === 0 &&
        (this.records.fastestShift1 === null || summary.elapsedSeconds < this.records.fastestShift1)
      ) {
        this.records.fastestShift1 = summary.elapsedSeconds;
      }
      this.persistRecords();
      this.showShiftSummary(summary, false);
    });

    gameEvents.on('gameOver', (summary) => {
      this.records.bestScore = Math.max(this.records.bestScore, summary.score);
      this.persistRecords();
      this.showShiftSummary({ ...summary, isFinalVictory: false }, true);
    });
  }

  private startNewGame(): void {
    this.titleOverlay.classList.add('hidden');
    this.hudLayer.classList.remove('hidden');
    this.scene.startShift(0);

    // Show interactive introductory tutorial on first run
    if (!this.records.tutorialSeen) {
      this.openTutorial();
    }
  }

  private showTitle(): void {
    this.closeAllModals();
    this.hudLayer.classList.add('hidden');
    this.titleOverlay.classList.remove('hidden');
    this.scene.returnToTitle();
  }

  // --- Tutorial Wizard ---

  private openTutorial(): void {
    this.activeModal = 'tutorial';
    this.tutorialStep = 0;
    this.scene.setExternalPause(true);
    this.renderTutorialStep();
    this.tutorialOverlay.classList.remove('hidden');
  }

  private renderTutorialStep(): void {
    const step = TUTORIAL_STEPS[this.tutorialStep];
    document.getElementById('tutorial-eyebrow')!.textContent = step.eyebrow;
    document.getElementById('tutorial-title')!.textContent = step.title;
    document.getElementById('tutorial-body')!.innerHTML = step.body;
    document.getElementById('tutorial-callout')!.innerHTML =
      this.isCoarsePointer && step.calloutTouch ? step.calloutTouch : step.callout;

    const pills = document.querySelectorAll('#tutorial-steps .step-pill');
    pills.forEach((pill, i) => {
      pill.classList.toggle('done', i <= this.tutorialStep);
    });

    const nextBtn = document.getElementById('btn-tutorial-next')!;
    nextBtn.textContent =
      this.tutorialStep >= TUTORIAL_STEPS.length - 1 ? 'Start Assembling!' : 'Next Step';
  }

  private advanceTutorial(): void {
    if (this.tutorialStep < TUTORIAL_STEPS.length - 1) {
      this.tutorialStep++;
      this.renderTutorialStep();
    } else {
      this.finishTutorial();
    }
  }

  private finishTutorial(): void {
    this.records.tutorialSeen = true;
    this.persistRecords();
    this.tutorialOverlay.classList.add('hidden');
    this.activeModal = 'none';
    this.scene.setExternalPause(false);
    if (this.tipQueue.length > 0) {
      this.showNextQueuedTip();
    }
  }

  // --- Contextual Educational Tips ---

  private showNextQueuedTip(): void {
    const nextId = this.tipQueue.shift();
    if (!nextId) return;
    const tip = EDU_TIPS[nextId];
    if (!tip) return;

    this.activeModal = 'edu';
    this.scene.setExternalPause(true);

    document.getElementById('edu-eyebrow')!.textContent = tip.eyebrow;
    document.getElementById('edu-title')!.textContent = tip.title;
    document.getElementById('edu-body')!.innerHTML = tip.body;
    document.getElementById('edu-realworld')!.innerHTML = tip.realWorld;
    this.eduOverlay.classList.remove('hidden');
  }

  private dismissEduTip(): void {
    this.eduOverlay.classList.add('hidden');
    this.activeModal = 'none';
    if (this.tipQueue.length > 0 && this.records.autoTips) {
      this.showNextQueuedTip();
    } else {
      this.scene.setExternalPause(false);
    }
  }

  // --- Glossary & Pause ---

  private openGlossary(returnTo: 'title' | 'playing' | 'pause'): void {
    this.glossaryReturnTo = returnTo;
    this.activeModal = 'glossary';
    if (returnTo === 'playing') {
      this.scene.setExternalPause(true);
    }
    this.glossaryOverlay.classList.remove('hidden');
  }

  private closeGlossary(): void {
    this.glossaryOverlay.classList.add('hidden');
    if (this.glossaryReturnTo === 'pause') {
      this.activeModal = 'pause';
      return;
    }
    this.activeModal = 'none';
    if (this.glossaryReturnTo === 'playing') {
      this.scene.setExternalPause(false);
    }
  }

  private openPause(): void {
    if (this.scene.screen !== 'playing') return;
    this.activeModal = 'pause';
    this.scene.pauseGame();
    this.pauseOverlay.classList.remove('hidden');
  }

  private closePause(): void {
    this.pauseOverlay.classList.add('hidden');
    this.activeModal = 'none';
    this.scene.resumeGame();
  }

  // --- Shift Summary / Game Over ---

  private showShiftSummary(
    summary: {
      shiftIndex: number;
      completed: number;
      quota: number;
      elapsedSeconds: number;
      score: number;
      accuracy: number;
      isFinalVictory: boolean;
    },
    isGameOver: boolean
  ): void {
    this.closeAllModals();
    this.activeModal = 'summary';

    const shift = SHIFTS[summary.shiftIndex] ?? SHIFTS[0];
    const eyebrow = document.getElementById('summary-eyebrow')!;
    const title = document.getElementById('summary-title')!;
    const body = document.getElementById('summary-body')!;
    const primaryBtn = document.getElementById('btn-summary-primary')!;

    document.getElementById('sum-completed')!.textContent = `${summary.completed} / ${summary.quota}`;
    document.getElementById('sum-time')!.textContent = formatTime(summary.elapsedSeconds);
    document.getElementById('sum-score')!.textContent = summary.score.toLocaleString();
    document.getElementById('sum-accuracy')!.textContent = `${summary.accuracy}%`;
    document.getElementById('summary-lesson')!.textContent = shift.summaryLesson;

    if (isGameOver) {
      eyebrow.textContent = `${shift.name} · Rework Dock Full`;
      title.textContent = 'Canal Line Halted';
      body.textContent =
        'Too many incomplete hulls drifted into the lagoon. Review the station sequence (1 → 2 → 3) and try this shift again!';
      primaryBtn.textContent = `Retry Shift ${shift.id}`;
      this.nextShiftAction = () => this.scene.startShift(summary.shiftIndex);
    } else if (summary.isFinalVictory) {
      eyebrow.textContent = '1395 Venetian Fleet Ready!';
      title.textContent = "Master Patron dell'Arsenale!";
      body.textContent =
        'Magnificent work! You mastered modular hull ribs, lateen rigging, provisioning logistics, pre-staged supply carts, and quality control gates in record time.';
      primaryBtn.textContent = 'Play Again (Shift 1)';
      this.nextShiftAction = () => this.scene.startShift(0);
    } else {
      const nextShift = SHIFTS[summary.shiftIndex + 1];
      eyebrow.textContent = `${shift.name} Complete`;
      title.textContent = 'Fleet Quota Met!';
      body.textContent = `Splendid standardization! Up next: ${nextShift.name} (${nextShift.subtitle}).`;
      primaryBtn.textContent = `Start Shift ${nextShift.id}`;
      this.nextShiftAction = () => this.scene.startShift(summary.shiftIndex + 1);
    }

    this.summaryOverlay.classList.remove('hidden');
  }

  private closeAllModals(): void {
    this.tutorialOverlay.classList.add('hidden');
    this.eduOverlay.classList.add('hidden');
    this.glossaryOverlay.classList.add('hidden');
    this.pauseOverlay.classList.add('hidden');
    this.summaryOverlay.classList.add('hidden');
    this.activeModal = 'none';
  }

  // --- HUD Synchronization ---

  private renderHud(snap: HudSnapshot): void {
    this.hudShiftLabel.textContent = snap.shiftName;
    this.hudQuota.textContent = `${snap.completed} / ${snap.quota}`;
    this.hudTimer.textContent = formatTime(snap.elapsedSeconds);
    this.hudScore.textContent = snap.score.toLocaleString();
    this.hudStreak.textContent = `${snap.streak}×`;
    this.statusBanner.textContent = snap.statusText;

    // Reputation Seals
    const dots = this.hudSeals.querySelectorAll('.seal-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('lost', i >= snap.lives);
    });

    // Canal Speed button
    this.btnSpeed.textContent = snap.speedFast ? '1.5× Flow' : '1× Flow';
    this.btnSpeed.classList.toggle('active', snap.speedFast);

    // Station buttons visibility & live readiness glow
    this.stationBtns.forEach((btn, i) => {
      if (i === 3) {
        btn.classList.toggle('hidden', !snap.hasQualityGate);
      }
      btn.classList.toggle('ready', snap.stationReady[i]);
      if (i < 3) {
        btn.classList.toggle('staged', snap.stationStaged[i]);
      }
    });

    // Pre-Stage Cart button (Shift 2+)
    this.btnCart.classList.toggle('hidden', !snap.hasPreStageCart);
    if (snap.hasPreStageCart) {
      const cooling = snap.cartCooldown > 0;
      this.btnCart.disabled = cooling;
      this.cartSub.textContent = cooling
        ? `Ready in ${Math.ceil(snap.cartCooldown)}s`
        : 'Auto-fit next gate';
    }
  }
}
