import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { CanalSimulation } from '../simulation';
import { GameAudio } from '../audio';
import { getSeasonConfig } from '../data/mapData';
import {
  CONCEPT_CARDS,
  GLOSSARY_ENTRIES,
  TUTORIAL_STEPS,
} from '../data/educationData';
import { ConceptId, SavedProfile } from '../types';

const PROFILE_KEY = 'yangtze_grain_fleet_profile';
const DEFAULT_PROFILE: SavedProfile = {
  schemaVersion: 1,
  bestScore: 0,
  campaignsWon: 0,
};

export class HudController {
  private readonly sim: CanalSimulation;
  private readonly audio: GameAudio;
  private profile: SavedProfile = { ...DEFAULT_PROFILE };
  private toastTimeout: number | null = null;
  private isTouchDevice: boolean;

  // DOM elements
  private titleOverlay: HTMLElement;
  private uiLayer: HTMLElement;
  private btnStart: HTMLButtonElement;
  private chkTutorial: HTMLInputElement;
  private titleBestRecord: HTMLElement;

  private hudSeason: HTMLElement;
  private hudFlow: HTMLElement;
  private hudSilver: HTMLElement;
  private hudDeliveries: HTMLElement;
  private btnSpeed: HTMLButtonElement;
  private btnPause: HTMLButtonElement;
  private btnGlossary: HTMLButtonElement;
  private btnMute: HTMLButtonElement;

  private tutorialBanner: HTMLElement;
  private tutorialStepLabel: HTMLElement;
  private tutorialStepText: HTMLElement;
  private btnSkipTutorial: HTMLButtonElement;

  private statusToast: HTMLElement;
  private btnBargeLight: HTMLButtonElement;
  private btnBargeHeavy: HTMLButtonElement;
  private dispatchHint: HTMLElement;

  private conceptModal: HTMLElement;
  private conceptKicker: HTMLElement;
  private conceptTitle: HTMLElement;
  private conceptDefinition: HTMLElement;
  private conceptBody: HTMLElement;
  private conceptRealworld: HTMLElement;
  private btnConceptOk: HTMLButtonElement;

  private glossaryModal: HTMLElement;
  private glossaryList: HTMLElement;
  private btnGlossaryClose: HTMLButtonElement;
  private btnGlossaryResume: HTMLButtonElement;

  private gameoverModal: HTMLElement;
  private gameoverKicker: HTMLElement;
  private gameoverTitle: HTMLElement;
  private gameoverBody: HTMLElement;
  private summaryScore: HTMLElement;
  private summaryDeliveries: HTMLElement;
  private summarySilver: HTMLElement;
  private summaryDays: HTMLElement;
  private gameoverReflection: HTMLElement;
  private btnPlayAgain: HTMLButtonElement;

  private wasPausedBeforeGlossary = false;

  constructor(sim: CanalSimulation, audio: GameAudio) {
    this.sim = sim;
    this.audio = audio;
    this.isTouchDevice =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(pointer: coarse)').matches;

    this.titleOverlay = document.getElementById('title-overlay')!;
    this.uiLayer = document.getElementById('ui-layer')!;
    this.btnStart = document.getElementById('btn-start-campaign') as HTMLButtonElement;
    this.chkTutorial = document.getElementById('chk-tutorial') as HTMLInputElement;
    this.titleBestRecord = document.getElementById('title-best-record')!;

    this.hudSeason = document.getElementById('hud-season')!;
    this.hudFlow = document.getElementById('hud-flow')!;
    this.hudSilver = document.getElementById('hud-silver')!;
    this.hudDeliveries = document.getElementById('hud-deliveries')!;
    this.btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
    this.btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
    this.btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

    this.tutorialBanner = document.getElementById('tutorial-banner')!;
    this.tutorialStepLabel = document.getElementById('tutorial-step-label')!;
    this.tutorialStepText = document.getElementById('tutorial-step-text')!;
    this.btnSkipTutorial = document.getElementById('btn-skip-tutorial') as HTMLButtonElement;

    this.statusToast = document.getElementById('status-toast')!;
    this.btnBargeLight = document.getElementById('btn-barge-light') as HTMLButtonElement;
    this.btnBargeHeavy = document.getElementById('btn-barge-heavy') as HTMLButtonElement;
    this.dispatchHint = document.getElementById('dispatch-hint')!;

    this.conceptModal = document.getElementById('concept-modal')!;
    this.conceptKicker = document.getElementById('concept-kicker')!;
    this.conceptTitle = document.getElementById('concept-title')!;
    this.conceptDefinition = document.getElementById('concept-definition')!;
    this.conceptBody = document.getElementById('concept-body')!;
    this.conceptRealworld = document.getElementById('concept-realworld')!;
    this.btnConceptOk = document.getElementById('btn-concept-ok') as HTMLButtonElement;

    this.glossaryModal = document.getElementById('glossary-modal')!;
    this.glossaryList = document.getElementById('glossary-list')!;
    this.btnGlossaryClose = document.getElementById('btn-glossary-close') as HTMLButtonElement;
    this.btnGlossaryResume = document.getElementById('btn-glossary-resume') as HTMLButtonElement;

    this.gameoverModal = document.getElementById('gameover-modal')!;
    this.gameoverKicker = document.getElementById('gameover-kicker')!;
    this.gameoverTitle = document.getElementById('gameover-title')!;
    this.gameoverBody = document.getElementById('gameover-body')!;
    this.summaryScore = document.getElementById('summary-score')!;
    this.summaryDeliveries = document.getElementById('summary-deliveries')!;
    this.summarySilver = document.getElementById('summary-silver')!;
    this.summaryDays = document.getElementById('summary-days')!;
    this.gameoverReflection = document.getElementById('gameover-reflection')!;
    this.btnPlayAgain = document.getElementById('btn-play-again') as HTMLButtonElement;

    this.populateGlossary();
    this.updateDeviceCopy();
    this.bindDomEvents();
    this.bindSimEvents();
    this.hydrateProfile();
    this.render();
  }

  private async hydrateProfile(): Promise<void> {
    try {
      const saved = await loadState<SavedProfile>(PROFILE_KEY, DEFAULT_PROFILE);
      if (saved && typeof saved === 'object') {
        this.profile = {
          schemaVersion: 1,
          bestScore: Number.isFinite(saved.bestScore) ? saved.bestScore : 0,
          campaignsWon: Number.isFinite(saved.campaignsWon) ? saved.campaignsWon : 0,
        };
      }
    } catch {
      this.profile = { ...DEFAULT_PROFILE };
    }
    this.titleBestRecord.textContent = `Best Score: ${this.profile.bestScore}`;
  }

  private populateGlossary(): void {
    this.glossaryList.innerHTML = '';
    for (const item of GLOSSARY_ENTRIES) {
      const wrapper = document.createElement('div');
      wrapper.className = 'glossary-item';
      const dt = document.createElement('dt');
      dt.textContent = item.term;
      const dd = document.createElement('dd');
      dd.textContent = item.definition;
      wrapper.appendChild(dt);
      wrapper.appendChild(dd);
      this.glossaryList.appendChild(wrapper);
    }
  }

  private updateDeviceCopy(): void {
    this.dispatchHint.textContent = this.isTouchDevice
      ? 'Tap any northern fortress to dispatch a grain barge. Tap lock gates to schedule flow.'
      : 'Click any northern fortress to dispatch a grain barge. Click lock gates to schedule flow.';
  }

  private bindDomEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.playSfx('ui', { volume: 0.65 });
      this.sim.startCampaign(this.chkTutorial.checked);
    });

    this.btnSpeed.addEventListener('click', () => {
      this.audio.playSfx('ui', { volume: 0.55 });
      this.sim.toggleSpeed();
    });

    this.btnPause.addEventListener('click', () => {
      this.audio.playSfx('ui', { volume: 0.55 });
      this.sim.togglePause();
    });

    this.btnGlossary.addEventListener('click', () => {
      this.audio.playSfx('ui', { volume: 0.55 });
      this.openGlossary();
    });

    const closeGlossary = () => {
      this.audio.playSfx('ui', { volume: 0.55 });
      this.glossaryModal.classList.add('hidden');
      if (!this.wasPausedBeforeGlossary && !this.sim.activeConcept) {
        this.sim.setPaused(false);
      }
      this.render();
    };
    this.btnGlossaryClose.addEventListener('click', closeGlossary);
    this.btnGlossaryResume.addEventListener('click', closeGlossary);

    this.btnMute.addEventListener('click', () => {
      this.audio.unlockAndStart();
      const muted = this.audio.toggleMute();
      this.btnMute.textContent = muted ? 'Muted' : 'Sound';
      this.btnMute.classList.toggle('active', muted);
    });

    this.btnSkipTutorial.addEventListener('click', () => {
      this.audio.playSfx('ui', { volume: 0.55 });
      this.sim.skipTutorial();
    });

    this.btnBargeLight.addEventListener('click', () => {
      this.audio.playSfx('ui', { volume: 0.55 });
      this.sim.setSelectedBarge('light');
    });

    this.btnBargeHeavy.addEventListener('click', () => {
      this.audio.playSfx('ui', { volume: 0.55 });
      this.sim.setSelectedBarge('heavy');
    });

    this.btnConceptOk.addEventListener('click', () => {
      this.audio.playSfx('ui', { volume: 0.6 });
      this.sim.dismissConcept();
    });

    this.btnPlayAgain.addEventListener('click', () => {
      this.audio.unlockAndStart();
      this.audio.playSfx('ui', { volume: 0.65 });
      this.gameoverModal.classList.add('hidden');
      this.sim.startCampaign(false);
    });
  }

  private bindSimEvents(): void {
    this.sim.on('stateChanged', () => this.render());

    this.sim.on('toast', (msg: string) => {
      this.showToast(msg);
    });

    this.sim.on('conceptTriggered', (conceptId: ConceptId) => {
      this.showConceptModal(conceptId);
    });

    this.sim.on('campaignEnded', ({ victory, failedCity }) => {
      this.showGameOverModal(victory, failedCity);
    });
  }

  private openGlossary(): void {
    if (this.sim.screen !== 'playing') return;
    this.wasPausedBeforeGlossary = this.sim.paused;
    this.sim.setPaused(true);
    this.glossaryModal.classList.remove('hidden');
  }

  private showToast(msg: string): void {
    this.statusToast.textContent = msg;
    this.statusToast.classList.remove('hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.statusToast.classList.add('hidden');
    }, 3800);
  }

  private showConceptModal(conceptId: ConceptId): void {
    const card = CONCEPT_CARDS[conceptId];
    if (!card) return;
    this.conceptKicker.textContent = card.kicker;
    this.conceptTitle.textContent = card.title;
    this.conceptDefinition.textContent = card.definition;
    this.conceptBody.textContent = card.body;
    this.conceptRealworld.textContent = card.realWorld;
    this.conceptModal.classList.remove('hidden');
  }

  private showGameOverModal(victory: boolean, failedCity: string | null): void {
    const snap = this.sim.getSnapshot();
    if (snap.score > this.profile.bestScore) {
      this.profile.bestScore = snap.score;
    }
    if (victory) {
      this.profile.campaignsWon += 1;
    }
    void saveState(PROFILE_KEY, this.profile);
    this.titleBestRecord.textContent = `Best Score: ${this.profile.bestScore}`;

    this.gameoverKicker.textContent = victory
      ? 'Four Seasons Sustained'
      : 'Supply Line Broken';
    this.gameoverTitle.textContent = victory
      ? 'Imperial Logistics Commendation!'
      : `${failedCity ?? 'A Fortress'} Granary Depleted`;
    this.gameoverBody.textContent = victory
      ? 'Outstanding work, Transport Commissioner! Your Grand Canal fleet sustained all three fortified Yangtze cities through Spring rains, Summer floods, Autumn low water, and the Winter push.'
      : `${failedCity ?? 'A northern city'} ran out of rice reserves on Day ${snap.day}. Try balancing swift Light Skiffs for emergencies with Timed Cycle lock gates during floods.`;

    this.summaryScore.textContent = String(snap.score);
    this.summaryDeliveries.textContent = String(snap.deliveries);
    this.summarySilver.textContent = `${snap.totalSilverEarned} Ag`;
    this.summaryDays.textContent = `${snap.day} / ${snap.maxDays}`;
    this.gameoverReflection.textContent = victory
      ? 'Just like real-world supply chain managers, you adapted vessel capacity, hydraulic lock timing, and emergency dredging budgets to changing seasonal conditions.'
      : 'Real supply chains rely on watching bottlenecks early and keeping a contingency fund ready for sudden river blockages.';

    this.gameoverModal.classList.remove('hidden');
  }

  public render(): void {
    const snap = this.sim.getSnapshot();
    const seasonCfg = getSeasonConfig(snap.season);

    this.titleOverlay.classList.toggle('hidden', snap.screen !== 'title');
    this.uiLayer.classList.toggle('hidden', snap.screen === 'title');

    if (snap.screen !== 'playing' || !snap.activeConcept) {
      this.conceptModal.classList.add('hidden');
    }
    if (snap.screen !== 'gameover') {
      this.gameoverModal.classList.add('hidden');
    }

    // Update top HUD
    this.hudSeason.textContent = `${seasonCfg.name} · Day ${snap.day}/${snap.maxDays}`;
    this.hudFlow.textContent = seasonCfg.flowLabel;
    this.hudFlow.className = `hud-value ${seasonCfg.flowClass}`;
    this.hudSilver.textContent = `${snap.silver} Ag`;
    this.hudDeliveries.textContent = String(snap.deliveries);

    this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
    this.btnSpeed.classList.toggle('active', snap.speedMultiplier > 1);
    this.btnPause.textContent = snap.paused ? 'Resume' : 'Pause';
    this.btnPause.classList.toggle('active', snap.paused);

    // Update barge selector buttons
    this.btnBargeLight.classList.toggle('selected', snap.selectedBarge === 'light');
    this.btnBargeHeavy.classList.toggle('selected', snap.selectedBarge === 'heavy');

    // Update tutorial banner
    if (snap.screen === 'playing' && snap.tutorialActive && snap.tutorialStep < TUTORIAL_STEPS.length) {
      const step = TUTORIAL_STEPS[snap.tutorialStep];
      this.tutorialStepLabel.textContent = step.title;
      this.tutorialStepText.textContent = this.isTouchDevice
        ? step.touchText
        : step.desktopText;
      this.tutorialBanner.classList.remove('hidden');
    } else {
      this.tutorialBanner.classList.add('hidden');
    }
  }
}
