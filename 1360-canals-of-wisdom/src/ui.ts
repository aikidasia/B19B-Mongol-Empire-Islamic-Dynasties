import type { AudioManager } from '@pillowfort/web-kit/audio';
import { TUTORIAL_STEPS } from './levelData';
import { BaghdadSimulation } from './simulation';
import { EduPopupData, InstitutionKey, SimSnapshot, ToolMode } from './types';

export class UIController {
  private sim: BaghdadSimulation;
  private audio: AudioManager;
  private toastTimeout: number | null = null;
  private bgmStarted = false;

  // Cached DOM refs
  private titleOverlay = document.getElementById('title-overlay')!;
  private hudTop = document.getElementById('hud-top')!;
  private hudBottom = document.getElementById('hud-bottom')!;
  private tutorialBanner = document.getElementById('tutorial-banner')!;
  private toastArea = document.getElementById('toast-area')!;
  private eduModal = document.getElementById('edu-modal')!;
  private endModal = document.getElementById('end-modal')!;

  private valTreasury = document.getElementById('val-treasury')!;
  private valIncome = document.getElementById('val-income')!;
  private valPop = document.getElementById('val-pop')!;
  private valPopDelta = document.getElementById('val-pop-delta')!;
  private valWisdomPct = document.getElementById('val-wisdom-pct')!;
  private wisdomBarFill = document.getElementById('wisdom-bar-fill')!;
  private statWeather = document.getElementById('stat-weather')!;
  private iconWeather = document.getElementById('icon-weather')!;
  private lblWeather = document.getElementById('lbl-weather')!;
  private valFlow = document.getElementById('val-flow')!;

  private tutStepLabel = document.getElementById('tut-step-label')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutDesc = document.getElementById('tut-desc')!;
  private btnTutNext = document.getElementById('btn-tut-next')!;

  private costDredge = document.getElementById('cost-dredge')!;
  private valShips = document.getElementById('val-ships')!;
  private costShip = document.getElementById('cost-ship')!;
  private btnBuyShip = document.getElementById('btn-buy-ship') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute')!;

  private eduKicker = document.getElementById('edu-kicker')!;
  private eduTitle = document.getElementById('edu-title')!;
  private eduBody = document.getElementById('edu-body')!;
  private eduVocab = document.getElementById('edu-vocab')!;

  private endKicker = document.getElementById('end-kicker')!;
  private endTitle = document.getElementById('end-title')!;
  private endBody = document.getElementById('end-body')!;
  private endPop = document.getElementById('end-pop')!;
  private endWisdom = document.getElementById('end-wisdom')!;
  private endDredged = document.getElementById('end-dredged')!;
  private endRank = document.getElementById('end-rank')!;
  private btnEndless = document.getElementById('btn-endless')!;

  constructor(sim: BaghdadSimulation, audio: AudioManager) {
    this.sim = sim;
    this.audio = audio;

    this.bindDOMEvents();
    this.bindSimEvents();
    this.syncMuteIcon();
    this.render(this.sim.getSnapshot());
  }

  private ensureAudioStarted(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 600 });
    }
  }

  private bindDOMEvents(): void {
    document.getElementById('btn-start')?.addEventListener('click', () => {
      this.ensureAudioStarted();
      this.audio.playSfx('ui');
      this.sim.startGame(false);
    });

    document.getElementById('btn-start-skip')?.addEventListener('click', () => {
      this.ensureAudioStarted();
      this.audio.playSfx('ui');
      this.sim.startGame(true);
    });

    document.getElementById('btn-tut-skip')?.addEventListener('click', () => {
      this.sim.skipTutorial();
    });

    document.getElementById('btn-tut-next')?.addEventListener('click', () => {
      this.sim.advanceTutorialContinue();
    });

    document.getElementById('btn-help')?.addEventListener('click', () => {
      this.ensureAudioStarted();
      this.sim.triggerEduPopup('guide');
    });

    this.btnMute.addEventListener('click', () => {
      this.ensureAudioStarted();
      this.audio.toggleMute();
      this.syncMuteIcon();
    });

    document.getElementById('btn-edu-close')?.addEventListener('click', () => {
      this.eduModal.classList.add('hidden');
      this.sim.closeEduPopup();
    });

    document.getElementById('btn-endless')?.addEventListener('click', () => {
      this.endModal.classList.add('hidden');
      this.sim.continueEndless();
    });

    document.getElementById('btn-restart')?.addEventListener('click', () => {
      this.endModal.classList.add('hidden');
      this.sim.startGame(true);
    });

    // Tool buttons
    document.querySelectorAll<HTMLButtonElement>('[data-tool]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.ensureAudioStarted();
        const tool = btn.dataset.tool as ToolMode;
        this.sim.setTool(tool);
      });
    });

    this.btnBuyShip.addEventListener('click', () => {
      this.ensureAudioStarted();
      this.sim.buyDredgeShip();
    });

    // Institution endowment buttons
    document.querySelectorAll<HTMLButtonElement>('[data-inst]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.ensureAudioStarted();
        const key = btn.dataset.inst as InstitutionKey;
        this.sim.fundInstitution(key);
      });
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') return;
      if (e.key === '1') this.sim.setTool('route');
      else if (e.key === '2') this.sim.setTool('dredge');
      else if (e.key === '3') this.sim.setTool('reinforce');
      else if (e.key.toLowerCase() === 'm') {
        this.audio.toggleMute();
        this.syncMuteIcon();
      } else if (e.key.toLowerCase() === 'h') {
        this.sim.triggerEduPopup('guide');
      } else if (e.key === 'Escape' && this.sim.pausedByModal) {
        this.eduModal.classList.add('hidden');
        this.sim.closeEduPopup();
      }
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', (snap) => this.render(snap));
    this.sim.on('sfx', (key) => {
      this.audio.playSfx(key, { jitter: 0.05 });
    });
    this.sim.on('toast', (msg, warn) => this.showToast(msg, !!warn));
    this.sim.on('eduPopup', (popup) => this.showEduModal(popup));
  }

  private syncMuteIcon(): void {
    this.btnMute.textContent = this.audio.isMuted() ? '🔇' : '🔊';
  }

  private showToast(msg: string, warn = false): void {
    this.toastArea.innerHTML = '';
    const pill = document.createElement('div');
    pill.className = `toast-pill${warn ? ' warn' : ''}`;
    pill.textContent = msg;
    this.toastArea.appendChild(pill);
    if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
    this.toastTimeout = window.setTimeout(() => {
      this.toastArea.innerHTML = '';
    }, 3400);
  }

  private showEduModal(popup: EduPopupData): void {
    this.eduKicker.textContent = popup.kicker;
    this.eduTitle.textContent = popup.title;
    this.eduBody.textContent = popup.body;
    this.eduVocab.innerHTML = popup.vocab;
    this.eduModal.classList.remove('hidden');
  }

  private render(snap: SimSnapshot): void {
    const isTitle = snap.screen === 'title';
    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.hudTop.classList.toggle('hidden', isTitle);
    this.hudBottom.classList.toggle('hidden', isTitle);

    // Top stats
    this.valTreasury.textContent = String(snap.treasury);
    this.valIncome.textContent = `+${snap.incomePerSec}/s`;
    this.valPop.textContent = snap.population.toLocaleString('en-US');
    this.valPopDelta.textContent =
      snap.popDeltaPerSec >= 0 ? `+${snap.popDeltaPerSec}` : `${snap.popDeltaPerSec}`;
    this.valPopDelta.className = `stat-sub ${snap.popDeltaPerSec >= 0 ? 'pos' : 'neg'}`;

    this.valWisdomPct.textContent = `${snap.wisdom}%`;
    this.wisdomBarFill.style.width = `${snap.wisdom}%`;

    const isDrought = snap.weather === 'drought';
    this.statWeather.classList.toggle('drought-active', isDrought);
    this.iconWeather.textContent = isDrought ? '☀️' : '🌊';
    this.lblWeather.textContent = isDrought
      ? `Drought (${snap.weatherTimer}s)`
      : 'Tigris Normal';
    this.valFlow.textContent = `${snap.flowUsed}/${snap.flowCapacity}`;

    // Tutorial Banner
    if (snap.screen === 'playing' && snap.tutorialActive && snap.tutorialStep < TUTORIAL_STEPS.length) {
      const step = TUTORIAL_STEPS[snap.tutorialStep];
      this.tutorialBanner.classList.remove('hidden');
      this.tutStepLabel.textContent = `Guided Tutorial • Step ${step.index + 1} of ${TUTORIAL_STEPS.length}`;
      this.tutTitle.textContent = step.title;
      this.tutDesc.textContent = step.desc;
      this.btnTutNext.classList.toggle('hidden', !step.requiresContinue);
    } else {
      this.tutorialBanner.classList.add('hidden');
    }

    // Tool selection
    document.querySelectorAll<HTMLButtonElement>('[data-tool]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tool === snap.tool);
    });

    this.costDredge.textContent = `${this.sim.getDredgeCost()}g`;
    this.valShips.textContent = String(snap.dredgeShips);
    const nextShipCost = this.sim.getNextShipCost();
    if (nextShipCost === null) {
      this.costShip.textContent = 'Max Fleet';
      this.btnBuyShip.disabled = true;
    } else {
      this.costShip.textContent = `${nextShipCost}g Auto`;
      this.btnBuyShip.disabled = snap.treasury < nextShipCost;
    }

    // Institution endowment buttons
    const activeTutBtn =
      snap.tutorialActive && snap.tutorialStep < TUTORIAL_STEPS.length
        ? TUTORIAL_STEPS[snap.tutorialStep].highlightButtonId
        : undefined;

    for (const key of ['library', 'observatory', 'hospital'] as InstitutionKey[]) {
      const inst = this.sim.institutions[key];
      const btn = document.getElementById(`endow-${key}`) as HTMLButtonElement | null;
      const lvEl = document.getElementById(`lv-${key}`);
      const costEl = document.getElementById(`cost-${key}`);
      if (!btn || !lvEl || !costEl) continue;

      lvEl.textContent = String(inst.level);
      btn.classList.toggle('watered', inst.watered);
      btn.classList.toggle('grace', inst.inGrace);
      btn.classList.toggle('highlight-pulse', activeTutBtn === `endow-${key}`);

      const cost = this.sim.getEndowCost(key);
      if (cost === null) {
        costEl.textContent = 'Max Tier ★';
        btn.disabled = true;
      } else if (!inst.watered) {
        costEl.textContent = inst.inGrace ? `Grace ${Math.ceil(inst.graceRemaining)}s` : 'Needs Water';
        btn.disabled = true;
      } else {
        costEl.textContent = `Fund ${cost}g`;
        btn.disabled = snap.treasury < cost;
      }
    }

    // Victory / Gameover Modal
    if (snap.screen === 'victory' || snap.screen === 'gameover') {
      const isWin = snap.screen === 'victory';
      this.endKicker.textContent = isWin ? 'Golden Age Achieved' : 'Irrigation Crisis';
      this.endTitle.textContent = isWin
        ? 'The House of Wisdom Flourishes!'
        : 'Baghdad Needs Stronger Canals';
      this.endBody.textContent = isWin
        ? 'Through wise sluice rationing, diligent silt dredging, and generous scholarly endowments, your canals sustained Baghdad\'s crops, citizens, and the legendary House of Wisdom!'
        : 'Extended droughts and blocked canals caused Baghdad\'s population to decline below sustainable levels. Try reinforcing busy canals with stone and closing Sluice Gates during droughts!';
      this.endPop.textContent = snap.peakPopulation.toLocaleString('en-US');
      this.endWisdom.textContent = `${snap.wisdom}%`;
      this.endDredged.textContent = String(snap.canalsDredged);
      this.endRank.textContent = isWin
        ? snap.peakPopulation >= 2200
          ? 'Grand Vizier'
          : 'Master Engineer'
        : 'Apprentice';
      this.btnEndless.classList.toggle('hidden', !isWin);
      this.endModal.classList.remove('hidden');
    } else {
      this.endModal.classList.add('hidden');
    }
  }
}
