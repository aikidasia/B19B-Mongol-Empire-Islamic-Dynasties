import { EDUCATIONAL_LESSONS, TUTORIAL_STEPS } from './education';
import { CEREMONIES, type ValleySimulation } from './simulation';
import type { ValleyAudio } from './audio';
import type { LessonId, SimulationState } from './types';

function byId<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing DOM element #${id}`);
  return el as T;
}

export class ValleyUI {
  private sim: ValleySimulation;
  private audio: ValleyAudio;

  private titleOverlay = byId<HTMLDivElement>('title-overlay');
  private hudRoot = byId<HTMLDivElement>('hud-root');
  private modalRoot = byId<HTMLDivElement>('modal-root');
  private modalKicker = byId<HTMLDivElement>('modal-kicker');
  private modalTitle = byId<HTMLHeadingElement>('modal-title');
  private modalBody = byId<HTMLDivElement>('modal-body');
  private modalFooter = byId<HTMLDivElement>('modal-footer');

  private tutorialStrip = byId<HTMLDivElement>('tutorial-strip');
  private tutStepTitle = byId<HTMLElement>('tut-step-title');
  private tutStepBody = byId<HTMLElement>('tut-step-body');
  private tutNextBtn = byId<HTMLButtonElement>('btn-tut-next');

  private sandbarBanner = byId<HTMLDivElement>('sandbar-banner');
  private toastBox = byId<HTMLDivElement>('toast-box');
  private toastTimer: number | null = null;
  private activeModalType: 'none' | 'lesson' | 'guide' | 'end' = 'none';

  constructor(sim: ValleySimulation, audio: ValleyAudio) {
    this.sim = sim;
    this.audio = audio;
    this.bindControls();
    this.bindKeyboard();
    this.bindSimulationEvents();
    this.updateHintCopy();
  }

  private updateHintCopy(): void {
    const isCoarse = window.matchMedia?.('(pointer: coarse)')?.matches;
    const hint = document.getElementById('title-hint');
    if (hint) {
      hint.textContent = isCoarse
        ? 'Tap landmarks, trapped barges, and the bottom steward bar to guide the valley'
        : 'Click landmarks, trapped barges, or the bottom steward bar to guide the valley';
    }
  }

  private bindControls(): void {
    byId<HTMLButtonElement>('btn-start').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.audio.play('chime', 0.55);
      this.titleOverlay.classList.add('hidden');
      this.hudRoot.classList.remove('hidden');
      this.sim.startNewGame(true);
    });

    byId<HTMLButtonElement>('btn-tut-skip').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.skipTutorial();
    });

    byId<HTMLButtonElement>('btn-tut-next').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.advanceTutorial();
    });

    byId<HTMLButtonElement>('act-weir').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.maintainWeir();
    });
    byId<HTMLButtonElement>('act-fuel').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.gatherFuel();
    });
    byId<HTMLButtonElement>('act-stone').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.craftSandstone();
    });
    byId<HTMLButtonElement>('act-gold').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.patronizeArtisans();
    });
    byId<HTMLButtonElement>('act-barge').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.launchBarge();
    });
    byId<HTMLButtonElement>('act-wagon').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.dispatchWagon();
    });
    byId<HTMLButtonElement>('act-hydrate').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.toggleHydrateOxen();
    });
    byId<HTMLButtonElement>('act-nextday').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.advanceDawn();
    });
    byId<HTMLButtonElement>('btn-dredge-quick').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.sim.dredgeSandbar();
    });

    byId<HTMLButtonElement>('btn-guide').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.audio.play('click', 0.5);
      this.showFieldGuide();
    });

    byId<HTMLButtonElement>('btn-pause').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.audio.play('click', 0.5);
      this.sim.setPaused(!this.sim.state.paused);
    });

    byId<HTMLButtonElement>('btn-mute').addEventListener('click', () => {
      void this.audio.unlockAndStart();
      const muted = this.audio.toggleMute();
      byId<HTMLButtonElement>('btn-mute').textContent = muted ? '🔇' : '🔊';
    });
  }

  private bindKeyboard(): void {
    window.addEventListener('keydown', (e) => {
      if (this.sim.state.screen !== 'playing' || this.activeModalType !== 'none') return;
      const key = e.key.toLowerCase();
      if (key === '1') this.sim.maintainWeir();
      else if (key === '2') this.sim.gatherFuel();
      else if (key === '3') this.sim.craftSandstone();
      else if (key === '4') this.sim.patronizeArtisans();
      else if (key === '5' || key === ' ') {
        e.preventDefault();
        this.sim.launchBarge();
      } else if (key === '6') this.sim.dispatchWagon();
      else if (key === 'd') this.sim.dredgeSandbar();
      else if (key === 'n') this.sim.advanceDawn();
    });
  }

  private bindSimulationEvents(): void {
    this.sim.on('stateChanged', (state) => this.render(state));
    this.sim.on('sfx', (key) => this.audio.play(key));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.sim.on('lessonTriggered', (lessonId) => this.showLessonModal(lessonId));
  }

  private showToast(msg: string): void {
    this.toastBox.textContent = msg;
    this.toastBox.classList.remove('hidden');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastBox.classList.add('hidden');
    }, 3200);
  }

  public render(state: SimulationState): void {
    if (state.screen === 'title') {
      this.titleOverlay.classList.remove('hidden');
      this.hudRoot.classList.add('hidden');
      this.closeModal();
      return;
    }

    this.titleOverlay.classList.add('hidden');

    // Keep HUD cleanly hidden while any full-screen educational/end modal is active
    if (this.activeModalType === 'none' && state.screen === 'playing') {
      this.hudRoot.classList.remove('hidden');
    } else {
      this.hudRoot.classList.add('hidden');
    }

    // Season & Water Level pills
    const seasonEl = byId<HTMLDivElement>('hud-season');
    const seasonText =
      state.season === 'wet'
        ? 'Wet Season'
        : state.season === 'transition'
        ? 'Receding River'
        : 'Dry Drought';
    byId<HTMLElement>('val-season').textContent = seasonText;
    seasonEl.className = `pill pill-season ${state.season === 'dry' ? 'season-dry' : 'season-wet'}`;

    const waterEl = byId<HTMLDivElement>('hud-water');
    byId<HTMLElement>('val-water').textContent = state.waterLevel;
    waterEl.className = `pill pill-water ${
      state.waterLevel === 'HIGH'
        ? 'water-high'
        : state.waterLevel === 'MODERATE'
        ? 'water-mod'
        : 'water-low'
    }`;

    byId<HTMLElement>('val-day').textContent = String(state.day);
    byId<HTMLElement>('val-hours').textContent = `${Math.ceil(state.hoursLeft)}h left`;

    // Ceremony status
    const ceremony = CEREMONIES[Math.min(state.ceremonyIndex, CEREMONIES.length - 1)];
    const daysLeft = Math.max(0, ceremony.deadlineDay - state.day);
    byId<HTMLElement>('val-ceremony-name').textContent = ceremony.name;
    byId<HTMLElement>('val-ceremony-days').textContent =
      daysLeft === 0 ? 'Monks Today!' : `${daysLeft}d left`;

    const stoneChip = byId<HTMLElement>('val-quota-stone');
    stoneChip.textContent = `🪨 ${state.deliveredStone}/${ceremony.stoneRequired}`;
    stoneChip.classList.toggle('done', state.deliveredStone >= ceremony.stoneRequired);

    const goldChip = byId<HTMLElement>('val-quota-gold');
    goldChip.textContent = `✨ ${state.deliveredGold}/${ceremony.goldRequired}`;
    goldChip.classList.toggle('done', state.deliveredGold >= ceremony.goldRequired);

    byId<HTMLElement>('val-score').textContent = `★ ${state.score}`;

    // Resources
    byId<HTMLElement>('res-grain').textContent = String(state.resources.grain);
    byId<HTMLElement>('res-water').textContent = String(state.resources.water);
    byId<HTMLElement>('res-fuel').textContent = String(state.resources.fuel);
    byId<HTMLElement>('res-stone').textContent = String(state.resources.stoneDepot);
    byId<HTMLElement>('res-gold').textContent = String(state.resources.goldDepot);
    byId<HTMLElement>('res-weir').textContent = `${Math.round(state.weirIntegrity)}%`;

    // Pause button icon
    byId<HTMLButtonElement>('btn-pause').textContent = state.paused ? '▶' : '⏸';

    // Action button availability & dynamic labels
    const depotTotal = state.resources.stoneDepot + state.resources.goldDepot;
    byId<HTMLButtonElement>('act-weir').disabled = state.hoursLeft < 2 || state.resources.grain < 1;
    byId<HTMLButtonElement>('act-fuel').disabled = state.hoursLeft < 2;
    byId<HTMLButtonElement>('act-stone').disabled =
      state.hoursLeft < 2 || state.resources.grain < 2 || state.resources.fuel < 2;
    byId<HTMLButtonElement>('act-gold').disabled =
      state.hoursLeft < 2 || state.resources.grain < 2 || state.resources.fuel < 1;
    byId<HTMLButtonElement>('act-barge').disabled = state.hoursLeft < 1 || depotTotal <= 0;
    byId<HTMLButtonElement>('act-wagon').disabled = state.hoursLeft < 1 || depotTotal <= 0;

    byId<HTMLElement>('cost-barge').textContent =
      state.waterLevel === 'LOW' ? '1h • Shallow (Max 2)' : '1h • Fast (Max 3)';

    const hydrateBtn = byId<HTMLButtonElement>('act-hydrate');
    hydrateBtn.setAttribute('aria-pressed', state.hydrateOxen ? 'true' : 'false');
    byId<HTMLElement>('cost-hydrate').textContent = state.hydrateOxen
      ? 'ON (-2💧 • 2× Speed)'
      : 'OFF (0💧 • Slow)';

    // Sandbar urgent banner
    const trapped = state.convoys.filter((c) => c.trappedBySandbar);
    if (trapped.length > 0 && state.screen === 'playing') {
      this.sandbarBanner.classList.remove('hidden');
      byId<HTMLElement>('sandbar-text').textContent = `⚠ ${trapped.length} river barge trapped on a sandbar!`;
    } else {
      this.sandbarBanner.classList.add('hidden');
    }

    // Non-blocking Interactive Tutorial Strip
    if (state.tutorialActive && state.screen === 'playing' && trapped.length === 0) {
      const step = TUTORIAL_STEPS[state.tutorialStep] ?? TUTORIAL_STEPS[0];
      this.tutStepTitle.textContent = `${step.kicker}: ${step.title}`;
      this.tutStepBody.textContent = `${step.vocabTerm} — ${step.vocabDef} (${step.tip})`;
      this.tutNextBtn.textContent =
        state.tutorialStep >= TUTORIAL_STEPS.length - 1 ? 'Done ✓' : 'Next →';
      this.tutorialStrip.classList.remove('hidden');
    } else {
      this.tutorialStrip.classList.add('hidden');
    }

    // End modal check
    if (state.screen === 'victory' || state.screen === 'gameover') {
      if (this.activeModalType !== 'end') {
        this.showEndModal(state);
      }
    }
  }

  private openModal(): void {
    this.hudRoot.classList.add('hidden');
    this.modalRoot.classList.remove('hidden');
  }

  private showLessonModal(lessonId: LessonId): void {
    const lesson = EDUCATIONAL_LESSONS[lessonId];
    if (!lesson) return;
    this.activeModalType = 'lesson';
    this.modalKicker.textContent = lesson.kicker;
    this.modalTitle.textContent = lesson.title;
    this.modalBody.innerHTML = `
      <p>${lesson.body}</p>
      <div class="edu-vocab"><strong>Plain-Language Definition — ${lesson.vocabTerm}:</strong> ${lesson.vocabDef}</div>
      <div class="edu-realworld">${lesson.realWorld}</div>
    `;
    this.modalFooter.innerHTML = '';

    const okBtn = document.createElement('button');
    okBtn.className = 'btn-primary';
    okBtn.type = 'button';
    okBtn.textContent = 'Got It — Continue';
    okBtn.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      this.closeModal();
      this.sim.setPaused(false);
    });

    this.modalFooter.append(okBtn);
    this.openModal();
  }

  private showFieldGuide(): void {
    this.sim.setPaused(true);
    this.activeModalType = 'guide';
    this.modalKicker.textContent = 'K–12 STEWARD FIELD GUIDE';
    this.modalTitle.textContent = 'Irrawaddy Logistics Glossary';

    const items = Object.values(EDUCATIONAL_LESSONS)
      .map(
        (l) => `
        <div class="glossary-item">
          <strong>${l.vocabTerm}:</strong> ${l.vocabDef}
          <br /><span style="color:#2c788a;font-size:13px;">${l.realWorld}</span>
        </div>`
      )
      .join('');

    this.modalBody.innerHTML = `
      <p>Plain-language definitions connecting Bagan’s ancient dry-zone engineering to modern supply chains and water budgeting:</p>
      <div class="glossary-list">${items}</div>
    `;

    this.modalFooter.innerHTML = '';
    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn-primary';
    closeBtn.type = 'button';
    closeBtn.textContent = 'Resume Valley';
    closeBtn.addEventListener('click', () => {
      this.audio.play('click', 0.5);
      this.closeModal();
      this.sim.setPaused(false);
    });

    this.modalFooter.append(closeBtn);
    this.openModal();
  }

  private showEndModal(state: SimulationState): void {
    this.activeModalType = 'end';
    const isWin = state.screen === 'victory';
    this.modalKicker.textContent = isWin ? 'ROYAL COMMENDATION' : 'CEREMONY DELAYED';
    this.modalTitle.textContent = isWin
      ? 'Bagan’s Golden Spire Shines!'
      : 'The Monks Arrived Too Soon';

    this.modalBody.innerHTML = `
      <p>${state.endReason}</p>
      <div class="report-grid">
        <div class="report-stat"><span>Steward Score</span><strong>${state.score}</strong></div>
        <div class="report-stat"><span>Days Managed</span><strong>Day ${state.day}</strong></div>
        <div class="report-stat"><span>Barges / Wagons</span><strong>${state.bargesDelivered} ⛵ / ${state.wagonsDelivered} 🐂</strong></div>
        <div class="report-stat"><span>Sandbars Dredged</span><strong>${state.sandbarsDredged} 🎋</strong></div>
      </div>
      <div class="edu-realworld">
        <strong>Real-World Reflection:</strong> Just like ancient Bagan’s stewards, modern engineers balance seasonal water budgets, canal maintenance, and backup land transport so communities thrive through both floods and droughts.
      </div>
    `;

    this.modalFooter.innerHTML = '';
    const retryBtn = document.createElement('button');
    retryBtn.className = 'btn-primary';
    retryBtn.type = 'button';
    retryBtn.textContent = isWin ? 'Play Again' : 'Try Again';
    retryBtn.addEventListener('click', () => {
      this.audio.play('chime', 0.55);
      this.closeModal();
      this.sim.startNewGame(false);
    });

    this.modalFooter.append(retryBtn);
    this.openModal();
  }

  private closeModal(): void {
    this.activeModalType = 'none';
    this.modalRoot.classList.add('hidden');
    if (this.sim.state.screen === 'playing') {
      this.hudRoot.classList.remove('hidden');
    }
  }
}
