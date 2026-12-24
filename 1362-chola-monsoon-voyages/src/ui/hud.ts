import { GLOSSARY_ENTRIES, TUTORIAL_STEPS } from '../data/bayOfBengal';
import { EduPopupSpec, FleetState, VoyageContract, WeatherState } from '../types';

export interface HudCallbacks {
  onStartGame: () => void;
  onToggleRation: () => void;
  onToggleSpeed: () => void;
  onTogglePause: () => void;
  onToggleMute: () => boolean;
  onTutorialNext: () => void;
  onTutorialSkip: () => void;
  onModalClose: () => void;
  onRestartVoyage: () => void;
  onOpenGlossary: () => void;
}

export class HudController {
  private titleOverlay: HTMLElement;
  private uiLayer: HTMLElement;
  private btnStart: HTMLButtonElement;

  private windArrowSvg: SVGElement;
  private seasonText: HTMLElement;
  private windLabel: HTMLElement;
  private tideBadge: HTMLElement;
  private calmBadge: HTMLElement;

  private waterPct: HTMLElement;
  private waterBar: HTMLElement;
  private hullPct: HTMLElement;
  private hullBar: HTMLElement;
  private goldVal: HTMLElement;

  private voyageTag: HTMLElement;
  private voyageTitle: HTMLElement;
  private voyageHint: HTMLElement;

  private btnRation: HTMLButtonElement;
  private btnSpeed: HTMLButtonElement;
  private btnPause: HTMLButtonElement;
  private btnGlossary: HTMLButtonElement;
  private btnMute: HTMLButtonElement;

  private tutorialCard: HTMLElement;
  private tutStepLabel: HTMLElement;
  private tutTitle: HTMLElement;
  private tutBody: HTMLElement;
  private tutVocab: HTMLElement;
  private btnTutNext: HTMLButtonElement;
  private btnTutSkip: HTMLButtonElement;

  private modalBackdrop: HTMLElement;
  private modalKicker: HTMLElement;
  private modalTitle: HTMLElement;
  private modalBody: HTMLElement;
  private modalTermBox: HTMLElement;
  private modalGlossaryList: HTMLElement;
  private btnModalPrimary: HTMLButtonElement;

  private toastBanner: HTMLElement;
  private toastTimer: number | null = null;
  private modalMode: 'edu' | 'glossary' | 'gameover' | 'victory' = 'edu';
  private callbacks: HudCallbacks;

  constructor(callbacks: HudCallbacks) {
    this.callbacks = callbacks;

    this.titleOverlay = document.getElementById('title-overlay')!;
    this.uiLayer = document.getElementById('ui-layer')!;
    this.btnStart = document.getElementById('btn-start-game') as HTMLButtonElement;

    this.windArrowSvg = document.getElementById('wind-arrow-svg') as unknown as SVGElement;
    this.seasonText = document.getElementById('hud-season-text')!;
    this.windLabel = document.getElementById('hud-wind-label')!;
    this.tideBadge = document.getElementById('hud-tide-badge')!;
    this.calmBadge = document.getElementById('hud-calm-badge')!;

    this.waterPct = document.getElementById('hud-water-pct')!;
    this.waterBar = document.getElementById('hud-water-bar')!;
    this.hullPct = document.getElementById('hud-hull-pct')!;
    this.hullBar = document.getElementById('hud-hull-bar')!;
    this.goldVal = document.getElementById('hud-gold-val')!;

    this.voyageTag = document.getElementById('hud-voyage-tag')!;
    this.voyageTitle = document.getElementById('hud-voyage-title')!;
    this.voyageHint = document.getElementById('hud-voyage-hint')!;

    this.btnRation = document.getElementById('btn-ration') as HTMLButtonElement;
    this.btnSpeed = document.getElementById('btn-speed') as HTMLButtonElement;
    this.btnPause = document.getElementById('btn-pause') as HTMLButtonElement;
    this.btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
    this.btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

    this.tutorialCard = document.getElementById('tutorial-card')!;
    this.tutStepLabel = document.getElementById('tut-step-label')!;
    this.tutTitle = document.getElementById('tut-title')!;
    this.tutBody = document.getElementById('tut-body')!;
    this.tutVocab = document.getElementById('tut-vocab')!;
    this.btnTutNext = document.getElementById('btn-tut-next') as HTMLButtonElement;
    this.btnTutSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;

    this.modalBackdrop = document.getElementById('modal-backdrop')!;
    this.modalKicker = document.getElementById('modal-kicker')!;
    this.modalTitle = document.getElementById('modal-title')!;
    this.modalBody = document.getElementById('modal-body')!;
    this.modalTermBox = document.getElementById('modal-term-box')!;
    this.modalGlossaryList = document.getElementById('modal-glossary-list')!;
    this.btnModalPrimary = document.getElementById('btn-modal-primary') as HTMLButtonElement;

    this.toastBanner = document.getElementById('toast-banner')!;

    this.bindEvents();
  }

  private bindEvents(): void {
    const startHandler = () => {
      if (!this.btnStart.disabled) {
        this.callbacks.onStartGame();
      }
    };
    this.btnStart.addEventListener('click', (e) => {
      e.stopPropagation();
      startHandler();
    });
    this.titleOverlay.addEventListener('click', startHandler);

    this.btnRation.addEventListener('click', () => this.callbacks.onToggleRation());
    this.btnSpeed.addEventListener('click', () => this.callbacks.onToggleSpeed());
    this.btnPause.addEventListener('click', () => this.callbacks.onTogglePause());
    this.btnGlossary.addEventListener('click', () => this.callbacks.onOpenGlossary());
    this.btnMute.addEventListener('click', () => {
      const muted = this.callbacks.onToggleMute();
      this.setMuteLabel(muted);
    });

    this.btnTutNext.addEventListener('click', () => this.callbacks.onTutorialNext());
    this.btnTutSkip.addEventListener('click', () => this.callbacks.onTutorialSkip());

    this.btnModalPrimary.addEventListener('click', () => {
      if (this.modalMode === 'gameover') {
        this.hideModal();
        this.callbacks.onRestartVoyage();
      } else {
        this.hideModal();
        this.callbacks.onModalClose();
      }
    });
  }

  public setStartReady(ready: boolean): void {
    this.btnStart.disabled = !ready;
  }

  public showTitle(): void {
    this.titleOverlay.classList.remove('hidden');
    this.uiLayer.classList.add('hidden');
    this.hideTutorial();
    this.hideModal();
  }

  public showPlayingHud(): void {
    this.titleOverlay.classList.add('hidden');
    this.uiLayer.classList.remove('hidden');
  }

  public updateHud(
    weather: WeatherState,
    fleet: FleetState,
    contract: VoyageContract,
    gold: number,
    voyagesCompleted: number,
    paused: boolean,
    simSpeed: 1 | 2
  ): void {
    // Wind arrow rotation (SVG arrow points UP = -90deg in screen coords, so add 90deg)
    const angleDeg = (Math.atan2(weather.windDirY, weather.windDirX) * 180) / Math.PI + 90;
    this.windArrowSvg.style.transform = `rotate(${angleDeg.toFixed(1)}deg)`;
    this.windArrowSvg.style.opacity = weather.isCalm ? '0.32' : '1';

    this.seasonText.textContent = `${weather.monthName} \u2022 ${weather.phaseLabel}`;
    this.windLabel.textContent = weather.isCalm ? 'Wind: Calm' : `Wind: ${weather.windDirectionText}`;

    if (weather.isLowTide) {
      this.tideBadge.textContent = 'Low Tide';
      this.tideBadge.className = 'tide-badge low';
    } else {
      this.tideBadge.textContent = 'High Tide';
      this.tideBadge.className = 'tide-badge high';
    }

    if (weather.isCalm) {
      this.calmBadge.classList.remove('hidden');
    } else {
      this.calmBadge.classList.add('hidden');
    }

    const w = Math.max(0, Math.min(100, Math.round(fleet.water)));
    const h = Math.max(0, Math.min(100, Math.round(fleet.hull)));
    this.waterPct.textContent = `${w}%`;
    this.waterBar.style.width = `${w}%`;
    this.waterBar.className = w <= 25 ? 'gauge-fill low-warn' : 'gauge-fill water';

    this.hullPct.textContent = `${h}%`;
    this.hullBar.style.width = `${h}%`;
    this.hullBar.className = h <= 30 ? 'gauge-fill low-warn' : 'gauge-fill hull';

    this.goldVal.textContent = `${gold}`;

    const total = Math.max(3, voyagesCompleted + 1);
    this.voyageTag.textContent = `Voyage ${voyagesCompleted + 1} of ${total} \u2022 ${contract.cargo}`;
    this.voyageTitle.textContent = contract.title;
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches;
    if (fleet.refilling) {
      this.voyageHint.textContent = 'Refilling fresh water barrels at tropical river mouth...';
    } else if (fleet.inShallow) {
      this.voyageHint.textContent = 'Shallow reef! Steer away from pale bronze depth rings!';
    } else if (weather.isCalm) {
      this.voyageHint.textContent = 'Sudden Calm! Toggle Ration: On to save water while rowing.';
    } else {
      this.voyageHint.textContent = isCoarse
        ? 'Tap or drag sea to plot course. Ride tailwinds for speed!'
        : contract.hint;
    }

    this.btnRation.textContent = fleet.rationing ? 'Ration: On' : 'Ration: Off';
    this.btnRation.classList.toggle('ration-on', fleet.rationing);
    this.btnSpeed.textContent = `${simSpeed}x`;
    this.btnSpeed.classList.toggle('active', simSpeed === 2);
    this.btnPause.textContent = paused ? 'Resume' : 'Pause';
    this.btnPause.classList.toggle('active', paused);
  }

  public setMuteLabel(muted: boolean): void {
    this.btnMute.textContent = muted ? 'Muted' : 'Sound';
    this.btnMute.classList.toggle('active', muted);
  }

  public showTutorialStep(stepIndex: number): void {
    const step = TUTORIAL_STEPS[stepIndex];
    if (!step) {
      this.hideTutorial();
      return;
    }
    this.tutStepLabel.textContent = `Navigator Briefing ${stepIndex + 1} / ${TUTORIAL_STEPS.length}`;
    this.tutTitle.textContent = step.title;
    this.tutBody.textContent = step.body;
    this.tutVocab.textContent = step.vocab;
    this.btnTutNext.textContent =
      stepIndex === TUTORIAL_STEPS.length - 1 ? 'Start Sailing!' : 'Next';
    this.tutorialCard.classList.remove('hidden');
  }

  public hideTutorial(): void {
    this.tutorialCard.classList.add('hidden');
  }

  public showEduPopup(spec: EduPopupSpec): void {
    this.modalMode = 'edu';
    this.modalKicker.textContent = spec.kicker;
    this.modalTitle.textContent = spec.title;
    this.modalBody.textContent = spec.body;

    if (spec.termLabel && spec.termDef) {
      this.modalTermBox.innerHTML = `<strong>${spec.termLabel}:</strong> ${spec.termDef}`;
      this.modalTermBox.classList.remove('hidden');
    } else {
      this.modalTermBox.classList.add('hidden');
    }

    this.modalGlossaryList.classList.add('hidden');
    this.btnModalPrimary.textContent = spec.ctaLabel || 'Continue';
    this.modalBackdrop.classList.remove('hidden');
  }

  public showGlossary(): void {
    this.modalMode = 'glossary';
    this.modalKicker.textContent = 'Chola Navigator\'s Handbook';
    this.modalTitle.textContent = 'Maritime & Weather Glossary';
    this.modalBody.textContent =
      'Key geography and weather concepts used by medieval Indian Ocean navigators:';
    this.modalTermBox.classList.add('hidden');

    this.modalGlossaryList.innerHTML = GLOSSARY_ENTRIES.map(
      (g) => `<div class="glossary-item"><strong>${g.term}</strong>${g.definition}</div>`
    ).join('');
    this.modalGlossaryList.classList.remove('hidden');
    this.btnModalPrimary.textContent = 'Back to Chart';
    this.modalBackdrop.classList.remove('hidden');
  }

  public showGameOver(reason: 'water' | 'hull', gold: number, voyagesCompleted: number): void {
    this.modalMode = 'gameover';
    this.modalKicker.textContent = 'Voyage Lost at Sea';
    this.modalTitle.textContent =
      reason === 'water' ? 'Fresh Water Exhausted' : 'Hull Damaged by Shallow Reefs';
    this.modalBody.textContent =
      reason === 'water'
        ? 'Your fleet ran out of drinking water in the Bay of Bengal. Next time, stop at emerald Tropical River Mouths along the Andaman & Nicobar Islands and use Water Rationing during Sudden Calms!'
        : 'Shallow reefs scraped through your wooden keel during Low Tide. Watch the bronze depth rings—when they brighten to pale gold, steer wider around coastlines!';
    this.modalTermBox.innerHTML = `<strong>Voyage Summary:</strong> ${voyagesCompleted} trade route${voyagesCompleted === 1 ? '' : 's'} completed &bull; ${gold} Guild Gold earned.`;
    this.modalTermBox.classList.remove('hidden');
    this.modalGlossaryList.classList.add('hidden');
    this.btnModalPrimary.textContent = 'Sail Again';
    this.modalBackdrop.classList.remove('hidden');
  }

  public showVictory(gold: number, voyagesCompleted: number): void {
    this.modalMode = 'victory';
    this.modalKicker.textContent = 'Master Navigator Rank Earned!';
    this.modalTitle.textContent = 'Coromandel & Srivijaya Linked!';
    this.modalBody.textContent =
      'You mastered the seasonal monsoon wind reversals, managed fresh water across the island chains, and navigated tidal shallows to unite India\'s Coromandel ports with Southeast Asian trade guilds!';
    this.modalTermBox.innerHTML = `<strong>Expedition Record:</strong> ${voyagesCompleted} trade voyages completed &bull; ${gold} Guild Gold earned. You can continue sailing open trade routes across the Bay of Bengal!`;
    this.modalTermBox.classList.remove('hidden');
    this.modalGlossaryList.classList.add('hidden');
    this.btnModalPrimary.textContent = 'Continue Free Sailing';
    this.modalBackdrop.classList.remove('hidden');
  }

  public hideModal(): void {
    this.modalBackdrop.classList.add('hidden');
  }

  public isModalOpen(): boolean {
    return !this.modalBackdrop.classList.contains('hidden');
  }

  public showToast(message: string, durationMs = 3400): void {
    this.toastBanner.textContent = message;
    this.toastBanner.classList.remove('hidden');
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
    }
    this.toastTimer = window.setTimeout(() => {
      this.toastBanner.classList.add('hidden');
      this.toastTimer = null;
    }, durationMs);
  }
}
