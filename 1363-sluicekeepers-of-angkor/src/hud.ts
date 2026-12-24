import { AngkorAudio } from './audio';
import { EDUCATIONAL_POPUPS, GLOSSARY_TERMS, TUTORIAL_STEPS } from './education';
import { HydraulicSimulation } from './simulation';
import { PopupEventId, SimulationSnapshot } from './types';

export class HudController {
  private sim: HydraulicSimulation;
  private audio: AngkorAudio;
  private toastTimeout: number | null = null;
  private wasPausedBeforeGlossary = false;

  // DOM elements
  private hudTop = document.getElementById('hud-top')!;
  private alertBanner = document.getElementById('alert-banner')!;
  private tutorialDock = document.getElementById('tutorial-dock')!;
  private modalTitle = document.getElementById('modal-title')!;
  private modalPopup = document.getElementById('modal-popup')!;
  private modalGlossary = document.getElementById('modal-glossary')!;
  private modalSummary = document.getElementById('modal-summary')!;

  private hudSeasonDot = document.getElementById('hud-season-dot')!;
  private hudDayLabel = document.getElementById('hud-day-label')!;
  private hudSeasonName = document.getElementById('hud-season-name')!;
  private hudForecast = document.getElementById('hud-forecast')!;
  private hudInflow = document.getElementById('hud-inflow')!;
  private hudOutflow = document.getElementById('hud-outflow')!;
  private hudNet = document.getElementById('hud-net')!;
  private hudHarvests = document.getElementById('hud-harvests')!;
  private hudLevee = document.getElementById('hud-levee')!;
  private hudScore = document.getElementById('hud-score')!;

  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
  private btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private tutStepTag = document.getElementById('tut-step-tag')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutText = document.getElementById('tut-text')!;
  private btnTutNext = document.getElementById('btn-tut-next') as HTMLButtonElement;
  private btnTutSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;

  private popupKicker = document.getElementById('popup-kicker')!;
  private popupTitle = document.getElementById('popup-title')!;
  private popupBody = document.getElementById('popup-body')!;
  private popupRealworld = document.getElementById('popup-realworld')!;
  private btnPopupOk = document.getElementById('btn-popup-ok') as HTMLButtonElement;

  private glossaryList = document.getElementById('glossary-list')!;
  private btnGlossaryClose = document.getElementById('btn-glossary-close') as HTMLButtonElement;

  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnTitleGlossary = document.getElementById('btn-title-glossary') as HTMLButtonElement;
  private titleBestScore = document.getElementById('title-best-score')!;

  private summaryKicker = document.getElementById('summary-kicker')!;
  private summaryTitle = document.getElementById('summary-title')!;
  private summaryBody = document.getElementById('summary-body')!;
  private sumHarvests = document.getElementById('sum-harvests')!;
  private sumScore = document.getElementById('sum-score')!;
  private sumBest = document.getElementById('sum-best')!;
  private summaryLesson = document.getElementById('summary-lesson')!;
  private btnRestart = document.getElementById('btn-restart') as HTMLButtonElement;

  constructor(sim: HydraulicSimulation, audio: AngkorAudio, onSaveBest: (score: number) => void) {
    this.sim = sim;
    this.audio = audio;

    this.populateGlossary();
    this.bindEvents(onSaveBest);
    this.syncMuteLabel();
    this.render(sim.getSnapshot());
  }

  private populateGlossary(): void {
    this.glossaryList.innerHTML = GLOSSARY_TERMS.map(
      (entry) => `
      <div class="glossary-item">
        <div class="glossary-term">${entry.term}</div>
        <div class="glossary-def">${entry.plainDefinition}</div>
        <div class="glossary-def" style="color:#79f2db;margin-top:3px;font-size:12.5px;">${entry.realWorldNote}</div>
      </div>
    `,
    ).join('');
  }

  private bindEvents(onSaveBest: (score: number) => void): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.sim.startNewGame(false);
    });

    this.btnTitleGlossary.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.openGlossary();
    });

    this.btnRestart.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.modalSummary.classList.add('hidden');
      this.sim.startNewGame(true);
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.sim.setPaused(!this.sim.paused);
    });

    this.btnSpeed.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.sim.toggleSpeed();
    });

    this.btnGlossary.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.openGlossary();
    });

    this.btnGlossaryClose.addEventListener('click', () => {
      this.audio.playClick();
      this.closeGlossary();
    });

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.toggleMute();
      this.syncMuteLabel();
    });

    this.btnTutNext.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.sim.advanceTutorial();
    });

    this.btnTutSkip.addEventListener('click', () => {
      this.audio.unlockAndStartBgm();
      this.audio.playClick();
      this.sim.skipTutorial();
    });

    this.btnPopupOk.addEventListener('click', () => {
      this.audio.playClick();
      this.modalPopup.classList.add('hidden');
      this.sim.setPaused(false);
    });

    // Keyboard shortcuts: Space pause, 1-6 sluice toggle, G glossary
    window.addEventListener('keydown', (e) => {
      if (this.sim.screen !== 'playing') return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (!this.modalPopup.classList.contains('hidden')) {
          this.modalPopup.classList.add('hidden');
          this.sim.setPaused(false);
        } else if (!this.modalGlossary.classList.contains('hidden')) {
          this.closeGlossary();
        } else {
          this.sim.setPaused(!this.sim.paused);
        }
      } else if (e.key >= '1' && e.key <= '6') {
        if (this.modalPopup.classList.contains('hidden') && this.modalGlossary.classList.contains('hidden')) {
          this.audio.unlockAndStartBgm();
          this.sim.toggleSluice(`S${e.key}` as 'S1');
        }
      } else if (e.key.toLowerCase() === 'g') {
        if (this.modalGlossary.classList.contains('hidden')) {
          this.openGlossary();
        } else {
          this.closeGlossary();
        }
      }
    });

    this.sim.on('stateChanged', (snap) => {
      this.render(snap);
      if (snap.screen === 'gameover') {
        onSaveBest(snap.bestScore);
      }
    });

    this.sim.on('popupTriggered', (id) => {
      this.showPopup(id);
    });

    this.sim.on('toast', (msg, kind) => {
      this.showToast(msg, kind);
    });
  }

  private openGlossary(): void {
    this.wasPausedBeforeGlossary = this.sim.paused;
    if (this.sim.screen === 'playing') {
      this.sim.setPaused(true);
    }
    this.modalGlossary.classList.remove('hidden');
  }

  private closeGlossary(): void {
    this.modalGlossary.classList.add('hidden');
    if (this.sim.screen === 'playing' && !this.wasPausedBeforeGlossary && this.modalPopup.classList.contains('hidden')) {
      this.sim.setPaused(false);
    }
  }

  private showPopup(id: PopupEventId): void {
    const def = EDUCATIONAL_POPUPS[id];
    if (!def) return;
    this.popupKicker.textContent = def.kicker;
    this.popupTitle.textContent = def.title;
    this.popupBody.textContent = def.body;
    this.popupRealworld.innerHTML = `<strong>${def.realWorld.split(':')[0]}:</strong>${def.realWorld.slice(def.realWorld.indexOf(':') + 1)}`;
    this.modalPopup.classList.remove('hidden');
  }

  private showToast(message: string, kind: 'warn' | 'good'): void {
    this.alertBanner.textContent = message;
    this.alertBanner.classList.remove('hidden', 'good');
    if (kind === 'good') {
      this.alertBanner.classList.add('good');
    }
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.alertBanner.classList.add('hidden');
    }, 3600);
  }

  private syncMuteLabel(): void {
    const muted = this.audio.isMuted();
    this.btnMute.textContent = muted ? 'Muted' : 'Sound';
    this.btnMute.classList.toggle('active', !muted);
  }

  public render(snap: SimulationSnapshot): void {
    // Title screen visibility
    this.modalTitle.classList.toggle('hidden', snap.screen !== 'title');
    this.hudTop.classList.toggle('hidden', snap.screen === 'title');

    if (snap.bestScore > 0) {
      this.titleBestScore.textContent = `Royal Chronicle Best Score: ${snap.bestScore}`;
    } else {
      this.titleBestScore.textContent = '';
    }

    // Season & Forecast
    this.hudDayLabel.textContent = `DAY ${snap.day} / ${snap.maxDays}`;
    this.hudSeasonName.textContent = snap.season.name;
    this.hudForecast.textContent = snap.season.forecast;

    this.hudSeasonDot.className = 'season-dot';
    if (snap.season.id === 'cloudburst') this.hudSeasonDot.classList.add('cloudburst');
    else if (snap.season.id === 'early_dry' || snap.season.id === 'deep_dry') this.hudSeasonDot.classList.add('dry');
    else if (snap.season.id === 'water_festival') this.hudSeasonDot.classList.add('festival');

    // Water Budget
    this.hudInflow.textContent = `+${snap.inflowRate}`;
    this.hudOutflow.textContent = `-${snap.outflowRate}`;
    const netSign = snap.netFlowRate >= 0 ? '+' : '';
    const netState = snap.netFlowRate > 2 ? 'Filling' : snap.netFlowRate < -2 ? 'Draining' : 'Balanced';
    this.hudNet.textContent = `Net: ${netSign}${snap.netFlowRate} L/s (${netState})`;
    this.hudNet.className = `hud-sub ${snap.netFlowRate >= 0 ? 'budget-net-pos' : 'budget-net-neg'}`;

    // Harvests & Levee Integrity
    const sheaves = this.hudHarvests.querySelectorAll('.sheaf');
    sheaves.forEach((el, idx) => {
      el.classList.toggle('earned', idx < snap.harvests);
    });
    const stones = this.hudLevee.querySelectorAll('.stone-pip');
    stones.forEach((el, idx) => {
      el.classList.toggle('broken', idx >= snap.leveeIntegrity);
    });
    this.hudScore.textContent = String(snap.score);

    // Controls
    this.btnPause.textContent = snap.paused ? 'Play' : 'Pause';
    this.btnPause.classList.toggle('active', snap.paused);
    this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
    this.btnSpeed.classList.toggle('active', snap.speedMultiplier === 2);

    // Tutorial Dock
    if (snap.screen === 'playing' && snap.tutorialActive) {
      const def = TUTORIAL_STEPS[snap.tutorialStep] ?? TUTORIAL_STEPS[0];
      this.tutorialDock.classList.remove('hidden');
      this.tutStepTag.textContent = `ROYAL ENGINEER TRAINING • STEP ${snap.tutorialStep + 1} OF ${TUTORIAL_STEPS.length}`;
      this.tutTitle.textContent = def.title;
      this.tutText.textContent = def.text;
      this.btnTutNext.textContent = def.nextLabel;
      const waiting = Boolean(def.waitForSluiceOpen && !snap.sluices[def.waitForSluiceOpen].open);
      this.btnTutNext.disabled = waiting;
      this.btnTutNext.style.opacity = waiting ? '0.55' : '1';
    } else {
      this.tutorialDock.classList.add('hidden');
    }

    // Summary Modal
    if (snap.screen === 'gameover') {
      this.modalPopup.classList.add('hidden');
      this.modalSummary.classList.remove('hidden');
      this.summaryKicker.textContent = snap.victory ? 'Bon Om Touk • Royal Triumph' : 'Annual Engineering Review';
      this.summaryTitle.textContent =
        snap.victory && snap.harvests >= 3
          ? 'Water Festival Regatta!'
          : snap.victory
            ? 'Angkor Sustained!'
            : 'Hydraulic Challenge Unfinished';
      this.summaryBody.textContent = snap.endReason;
      this.sumHarvests.textContent = `${snap.harvests} / ${snap.targetHarvests}`;
      this.sumScore.textContent = String(snap.score);
      this.sumBest.textContent = String(snap.bestScore);
      this.summaryLesson.innerHTML =
        '<strong>Hydraulic Takeaway:</strong> Ancient Khmer engineers mastered seasonal water budgeting—capturing peak monsoon inflow in Barays, venting storm surges down spillways, and rationing stored water across dry months.';
    } else {
      this.modalSummary.classList.add('hidden');
    }
  }
}
