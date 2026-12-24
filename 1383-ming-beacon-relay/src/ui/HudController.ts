import { Simulation } from '../systems/Simulation';
import { AudioSystem } from '../systems/AudioSystem';
import { EDU_DIALOGS, TUTORIAL_STEPS } from '../data/education';
import { WIND_VECTORS } from '../data/mapConfig';
import { EduTopicId, GameStateSnapshot, SignalCode } from '../types';

export class HudController {
  private sim: Simulation;
  private audio: AudioSystem;
  private toastTimeout: number | null = null;
  private isTouch = false;

  // DOM elements
  private hudTop: HTMLElement;
  private hudBottom: HTMLElement;
  private titleOverlay: HTMLElement;
  private titleHighScore: HTMLElement;
  private eduModal: HTMLElement;
  private legendModal: HTMLElement;
  private gameoverModal: HTMLElement;

  private hpFill: HTMLElement;
  private hudScore: HTMLElement;
  private hudWave: HTMLElement;
  private phasePill: HTMLElement;
  private phaseIcon: HTMLElement;
  private phaseText: HTMLElement;
  private windArrow: HTMLElement;
  private windText: HTMLElement;
  private btnMute: HTMLElement;

  private tutorialBanner: HTMLElement;
  private tutStep: HTMLElement;
  private tutText: HTMLElement;
  private eventToast: HTMLElement;

  private codeButtons: NodeListOf<HTMLButtonElement>;
  private codeSubs: [HTMLElement, HTMLElement, HTMLElement];

  constructor(
    sim: Simulation,
    audio: AudioSystem,
    private onStartRequested: () => void,
    private onRestartRequested: () => void
  ) {
    this.sim = sim;
    this.audio = audio;
    this.isTouch = window.matchMedia?.('(pointer: coarse)').matches ?? false;

    this.hudTop = document.getElementById('hud-top')!;
    this.hudBottom = document.getElementById('hud-bottom')!;
    this.titleOverlay = document.getElementById('title-overlay')!;
    this.titleHighScore = document.getElementById('title-highscore')!;
    this.eduModal = document.getElementById('edu-modal')!;
    this.legendModal = document.getElementById('legend-modal')!;
    this.gameoverModal = document.getElementById('gameover-modal')!;

    this.hpFill = document.getElementById('hp-fill')!;
    this.hudScore = document.getElementById('hud-score')!;
    this.hudWave = document.getElementById('hud-wave')!;
    this.phasePill = document.getElementById('phase-pill')!;
    this.phaseIcon = document.getElementById('phase-icon')!;
    this.phaseText = document.getElementById('phase-text')!;
    this.windArrow = document.getElementById('wind-arrow')!;
    this.windText = document.getElementById('wind-text')!;
    this.btnMute = document.getElementById('btn-mute')!;

    this.tutorialBanner = document.getElementById('tutorial-banner')!;
    this.tutStep = document.getElementById('tut-step')!;
    this.tutText = document.getElementById('tut-text')!;
    this.eventToast = document.getElementById('event-toast')!;

    this.codeButtons = document.querySelectorAll<HTMLButtonElement>('.code-btn');
    this.codeSubs = [
      document.getElementById('code-sub-1')!,
      document.getElementById('code-sub-2')!,
      document.getElementById('code-sub-3')!,
    ];

    this.bindControls();
    this.bindSimEvents();
    this.updateLegendCopy();
    this.renderState(this.sim.getSnapshot());
  }

  private updateLegendCopy(): void {
    const el = document.getElementById('legend-controls-copy');
    if (!el) return;
    el.textContent = this.isTouch
      ? 'Tap two adjacent watchtowers (or drag between them) to wire or remove a relay link. Tap a Harvest Caravan to restock firewood!'
      : 'Click & drag (or click two adjacent watchtowers) to wire or remove a relay link. Click a Harvest Caravan to restock firewood! Keys 1/2/3 switch signal codes.';
  }

  private bindControls(): void {
    document.getElementById('btn-start')?.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.audio.playSfx('click');
      this.onStartRequested();
    });

    document.getElementById('btn-restart')?.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      this.audio.playSfx('click');
      this.onRestartRequested();
    });

    document.getElementById('btn-edu-continue')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.eduModal.classList.remove('visible');
      this.sim.resume();
    });

    document.getElementById('btn-legend')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.legendModal.classList.add('visible');
      if (this.sim.screen === 'playing') this.sim.pause();
    });

    document.getElementById('btn-legend-close')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.legendModal.classList.remove('visible');
      if (this.sim.screen === 'playing' && !this.eduModal.classList.contains('visible')) {
        this.sim.resume();
      }
    });

    document.getElementById('btn-clear-links')?.addEventListener('click', () => {
      this.sim.clearAllLinks();
    });

    document.getElementById('btn-skip-tut')?.addEventListener('click', () => {
      this.audio.playSfx('click');
      this.sim.skipTutorial();
    });

    this.btnMute.addEventListener('click', () => {
      void this.audio.unlockAndStart();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Sound: On';
    });

    this.codeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = Number(btn.dataset.code) as SignalCode;
        this.sim.setSignalCode(code);
      });
    });

    // Keyboard shortcuts 1/2/3 for desktop signal code switching, C to clear
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing' || this.sim.paused) return;
      if (e.key === '1') this.sim.setSignalCode(1);
      else if (e.key === '2') this.sim.setSignalCode(2);
      else if (e.key === '3') this.sim.setSignalCode(3);
      else if (e.key === 'c' || e.key === 'C') this.sim.clearAllLinks();
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChange', (snap) => this.renderState(snap));
    this.sim.on('toast', (msg) => this.showToast(msg));
    this.sim.on('eduDialog', (topic) => this.showEduDialog(topic));
    this.sim.on('sfx', (name, rate) => this.audio.playSfx(name, rate));
  }

  private showToast(msg: string): void {
    this.eventToast.textContent = msg;
    this.eventToast.classList.add('visible');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.eventToast.classList.remove('visible');
      this.toastTimeout = null;
    }, 3400);
  }

  private showEduDialog(topic: EduTopicId): void {
    const data = EDU_DIALOGS[topic];
    if (!data) return;
    document.getElementById('edu-kicker')!.textContent = data.kicker;
    document.getElementById('edu-title')!.textContent = data.title;
    document.getElementById('edu-body')!.textContent = data.body;
    document.getElementById('edu-vocab-term')!.textContent = data.vocabTerm;
    document.getElementById('edu-vocab-def')!.textContent = ` ${data.vocabDef}`;
    document.getElementById('edu-realworld')!.textContent = data.realWorld;
    this.eduModal.classList.add('visible');
  }

  public renderState(snap: GameStateSnapshot): void {
    this.titleHighScore.textContent = `Best Record: ${snap.highScore} pts`;
    this.btnMute.textContent = this.audio.isMuted() ? 'Muted' : 'Sound: On';

    const playing = snap.screen === 'playing';
    this.titleOverlay.classList.toggle('visible', snap.screen === 'title');
    this.hudTop.classList.toggle('visible', playing);
    this.hudBottom.classList.toggle('visible', playing);
    this.gameoverModal.classList.toggle('visible', snap.screen === 'gameover');

    if (snap.screen === 'gameover') {
      document.getElementById('go-score')!.textContent = String(snap.score);
      document.getElementById('go-best')!.textContent = String(snap.highScore);
      document.getElementById('go-delivered')!.textContent = String(snap.signalsDelivered);
      document.getElementById('go-caravans')!.textContent = String(snap.caravansCollected);
      const rank =
        snap.score >= 1500
          ? 'Grand Frontier Marshall — Beijing stands secure!'
          : snap.score >= 700
          ? 'Seasoned Pass Commander — Strong relay discipline.'
          : 'Apprentice Signal Officer — Keep watching wind & firewood!';
      document.getElementById('gameover-rank')!.textContent = rank;
    }

    // Top stats
    this.hpFill.style.width = `${Math.max(0, Math.min(100, snap.garrisonHp))}%`;
    this.hudScore.textContent = String(snap.score);
    this.hudWave.textContent = String(snap.wave);

    // Day / Night pill
    const isNight = snap.phase === 'night';
    this.phasePill.classList.toggle('night', isNight);
    this.phaseIcon.textContent = isNight ? '☾' : '☀';
    this.phaseText.textContent = isNight ? 'Night · Fire' : 'Day · Smoke';

    // Wind compass
    const vec = WIND_VECTORS[snap.windDir];
    this.windArrow.style.transform = `rotate(${vec.angleDeg}deg)`;
    const strengthLabel =
      snap.windStrength === 'gust' ? 'Gust!' : snap.windStrength === 'breeze' ? 'Breeze' : 'Calm';
    this.windText.textContent = `${snap.windDir} · ${strengthLabel}`;
    this.windText.classList.toggle('wind-strong', snap.windStrength === 'gust' && !isNight);

    // Code buttons & Day/Night subtitles
    this.codeButtons.forEach((btn) => {
      const code = Number(btn.dataset.code) as SignalCode;
      btn.classList.toggle('active', code === snap.selectedCode);
    });
    this.codeSubs[0].textContent = isNight ? '1 Torch' : '1 Plume';
    this.codeSubs[1].textContent = isNight ? '2 Torches' : '2 Plumes';
    this.codeSubs[2].textContent = isNight ? '3 Torches' : '3 Plumes';

    // Tutorial banner
    if (playing && snap.tutorialStep < 3 && !snap.paused) {
      const step = TUTORIAL_STEPS[snap.tutorialStep];
      this.tutStep.textContent = step.stepLabel;
      this.tutText.textContent = this.isTouch ? step.touch : step.desktop;
      this.tutorialBanner.classList.add('visible');
    } else {
      this.tutorialBanner.classList.remove('visible');
    }
  }
}
