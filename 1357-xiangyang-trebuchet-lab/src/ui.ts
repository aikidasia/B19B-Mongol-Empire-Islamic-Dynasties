import {
  ARM_TIERS,
  ASTROLABE_TIERS,
  GLOSSARY_TERMS,
  SLING_TIERS,
  STAGES,
  TUTORIAL_STEPS,
  WIZARD_CARDS,
} from './data';
import { computeLaunchSpeed, getArmMaxKg, isOverloaded, predictTrajectory } from './physics';
import { GameScreen, SaveData, ShotOutcome, StageConfig, TrebuchetParams, UpgradeState } from './types';

export interface UICallbacks {
  onStartNew(): void;
  onContinue(): void;
  onParamsChange(params: TrebuchetParams): void;
  onLaunch(): void;
  onBuyUpgrade(kind: 'arm' | 'astrolabe' | 'sling'): void;
  onNextStage(): void;
  onRetryStage(): void;
  onOpenWorkshop(): void;
  onCloseWorkshop(): void;
  onToggleMute(): boolean;
  onWizardDismiss(wizardId: string): void;
  onTutorialComplete(): void;
  onUiClick(): void;
}

export class UIController {
  private cb: UICallbacks;
  private screen: GameScreen = 'title';
  private params: TrebuchetParams = { massKg: 420, slingM: 3.6, angleDeg: 44 };
  private upgrades: UpgradeState = { armTier: 0, astrolabeTier: 0, slingTier: 0 };
  private windMs = 0;
  private dragFactor = 0.0004;
  private tutorialStep = -1; // -1 = inactive
  private activeWizardId: string | null = null;
  private isTouch = false;

  // DOM refs
  private titleOverlay = document.getElementById('title-overlay')!;
  private btnStart = document.getElementById('btn-start') as HTMLButtonElement;
  private btnContinue = document.getElementById('btn-continue') as HTMLButtonElement;
  private topHud = document.getElementById('top-hud')!;
  private workbench = document.getElementById('workbench')!;
  private tutorialBanner = document.getElementById('tutorial-banner')!;
  private tutStepLabel = document.getElementById('tut-step-label')!;
  private tutStepText = document.getElementById('tut-step-text')!;
  private btnTutSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;

  private hudStageVal = document.getElementById('hud-stage-val')!;
  private hudTargetsVal = document.getElementById('hud-targets-val')!;
  private hudWindVal = document.getElementById('hud-wind-val')!;
  private hudShotsVal = document.getElementById('hud-shots-val')!;
  private hudEpVal = document.getElementById('hud-ep-val')!;
  private btnWorkshopHud = document.getElementById('btn-workshop-hud') as HTMLButtonElement;
  private btnGlossary = document.getElementById('btn-glossary') as HTMLButtonElement;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  private sliderMass = document.getElementById('slider-mass') as HTMLInputElement;
  private sliderSling = document.getElementById('slider-sling') as HTMLInputElement;
  private sliderAngle = document.getElementById('slider-angle') as HTMLInputElement;
  private valMass = document.getElementById('val-mass')!;
  private valSling = document.getElementById('val-sling')!;
  private valAngle = document.getElementById('val-angle')!;
  private subArmLimit = document.getElementById('sub-arm-limit')!;
  private subArmStatus = document.getElementById('sub-arm-status')!;
  private subSpeed = document.getElementById('sub-speed')!;
  private subRange = document.getElementById('sub-range')!;
  private btnLaunch = document.getElementById('btn-launch') as HTMLButtonElement;
  private launchHint = document.getElementById('launch-hint')!;

  private wizardModal = document.getElementById('wizard-modal')!;
  private wizardTag = document.getElementById('wizard-tag')!;
  private wizardTitle = document.getElementById('wizard-title')!;
  private wizardBody = document.getElementById('wizard-body')!;
  private wizardTip = document.getElementById('wizard-tip')!;
  private btnWizardOk = document.getElementById('btn-wizard-ok') as HTMLButtonElement;
  private btnWizardGlossary = document.getElementById('btn-wizard-glossary') as HTMLButtonElement;

  private workshopModal = document.getElementById('workshop-modal')!;
  private workshopTag = document.getElementById('workshop-tag')!;
  private workshopTitle = document.getElementById('workshop-title')!;
  private workshopEpVal = document.getElementById('workshop-ep-val')!;
  private workshopDebrief = document.getElementById('workshop-debrief')!;
  private upgradeGrid = document.getElementById('upgrade-grid')!;
  private btnWorkshopRetry = document.getElementById('btn-workshop-retry') as HTMLButtonElement;
  private btnWorkshopNext = document.getElementById('btn-workshop-next') as HTMLButtonElement;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryList = document.getElementById('glossary-list')!;
  private btnGlossaryClose = document.getElementById('btn-glossary-close') as HTMLButtonElement;

  constructor(callbacks: UICallbacks) {
    this.cb = callbacks;
    this.isTouch = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    this.launchHint.textContent = this.isTouch ? 'Tap to release' : 'Space / Click to fire';

    this.populateGlossary();
    this.bindEvents();
  }

  private populateGlossary(): void {
    this.glossaryList.innerHTML = '';
    for (const item of GLOSSARY_TERMS) {
      const div = document.createElement('div');
      div.className = 'glossary-item';
      div.dataset.termId = item.id;
      div.innerHTML = `<h4>${item.term}</h4><p>${item.definition}</p>`;
      this.glossaryList.appendChild(div);
    }
  }

  private bindEvents(): void {
    this.btnStart.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onStartNew();
    });

    this.btnContinue.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onContinue();
    });

    this.sliderMass.addEventListener('input', () => {
      this.params.massKg = Number(this.sliderMass.value);
      this.onSliderEdited('mass');
    });

    this.sliderSling.addEventListener('input', () => {
      this.params.slingM = Number(this.sliderSling.value);
      this.onSliderEdited('sling');
    });

    this.sliderAngle.addEventListener('input', () => {
      this.params.angleDeg = Number(this.sliderAngle.value);
      this.onSliderEdited('angle');
    });

    document.querySelectorAll<HTMLButtonElement>('.step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.step;
        const delta = Number(btn.dataset.delta || 0);
        if (key === 'mass') {
          this.params.massKg = Math.max(150, Math.min(2200, Math.round((this.params.massKg + delta) / 10) * 10));
          this.onSliderEdited('mass');
        } else if (key === 'sling') {
          this.params.slingM = Math.max(2.0, Math.min(6.0, Math.round((this.params.slingM + delta) * 10) / 10));
          this.onSliderEdited('sling');
        } else if (key === 'angle') {
          this.params.angleDeg = Math.max(22, Math.min(64, Math.round(this.params.angleDeg + delta)));
          this.onSliderEdited('angle');
        }
      });
    });

    // Clicking any control label opens the glossary highlighted to that term
    document.querySelectorAll<HTMLElement>('.control-name[data-term]').forEach((el) => {
      el.addEventListener('click', () => {
        this.cb.onUiClick();
        this.openGlossary(el.dataset.term);
      });
    });

    this.btnLaunch.addEventListener('click', () => {
      if (this.tutorialStep === 3) {
        this.finishTutorial();
      }
      this.cb.onLaunch();
    });

    this.btnTutSkip.addEventListener('click', () => {
      this.cb.onUiClick();
      this.finishTutorial();
    });

    this.btnWorkshopHud.addEventListener('click', () => {
      this.cb.onUiClick();
      this.cb.onOpenWorkshop();
    });

    this.btnGlossary.addEventListener('click', () => {
      this.cb.onUiClick();
      this.openGlossary();
    });

    this.btnGlossaryClose.addEventListener('click', () => {
      this.cb.onUiClick();
      this.glossaryModal.classList.add('hidden');
    });

    this.btnMute.addEventListener('click', () => {
      const muted = this.cb.onToggleMute();
      this.updateMuteLabel(muted);
    });

    this.btnWizardOk.addEventListener('click', () => {
      this.cb.onUiClick();
      const id = this.activeWizardId;
      this.activeWizardId = null;
      this.wizardModal.classList.add('hidden');
      if (id) this.cb.onWizardDismiss(id);
    });

    this.btnWizardGlossary.addEventListener('click', () => {
      this.cb.onUiClick();
      this.openGlossary();
    });

    this.btnWorkshopRetry.addEventListener('click', () => {
      this.cb.onUiClick();
      this.workshopModal.classList.add('hidden');
      this.cb.onRetryStage();
    });

    this.btnWorkshopNext.addEventListener('click', () => {
      this.cb.onUiClick();
      this.workshopModal.classList.add('hidden');
      if (this.btnWorkshopNext.dataset.mode === 'close') {
        this.cb.onCloseWorkshop();
      } else {
        this.cb.onNextStage();
      }
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (this.screen !== 'playing') return;
      if (!this.wizardModal.classList.contains('hidden')) {
        if (e.code === 'Enter' || e.code === 'Space' || e.code === 'Escape') {
          e.preventDefault();
          this.btnWizardOk.click();
        }
        return;
      }
      if (!this.glossaryModal.classList.contains('hidden')) {
        if (e.code === 'Escape' || e.code === 'KeyG') {
          e.preventDefault();
          this.glossaryModal.classList.add('hidden');
        }
        return;
      }
      if (e.code === 'Space' || e.code === 'Enter') {
        if (document.activeElement?.tagName !== 'BUTTON') {
          e.preventDefault();
          this.btnLaunch.click();
        }
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        this.params.angleDeg = Math.min(64, this.params.angleDeg + 1);
        this.onSliderEdited('angle');
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault();
        this.params.angleDeg = Math.max(22, this.params.angleDeg - 1);
        this.onSliderEdited('angle');
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        this.params.massKg = Math.min(2200, this.params.massKg + 20);
        this.onSliderEdited('mass');
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        this.params.massKg = Math.max(150, this.params.massKg - 20);
        this.onSliderEdited('mass');
      } else if (e.code === 'KeyG') {
        e.preventDefault();
        this.openGlossary();
      } else if (e.code === 'KeyM') {
        e.preventDefault();
        this.updateMuteLabel(this.cb.onToggleMute());
      }
    });
  }

  private onSliderEdited(kind: 'mass' | 'sling' | 'angle'): void {
    this.syncWorkbenchDisplays();
    this.cb.onParamsChange({ ...this.params });

    if (this.tutorialStep === 0 && kind === 'mass') {
      this.setTutorialStep(1);
    } else if (this.tutorialStep === 1 && kind === 'sling') {
      this.setTutorialStep(2);
    } else if (this.tutorialStep === 2 && kind === 'angle') {
      this.setTutorialStep(3);
    }
  }

  public setContinueAvailable(hasProgress: boolean, stageNumber: number): void {
    if (hasProgress) {
      this.btnContinue.textContent = `Continue Stage ${stageNumber}`;
      this.btnContinue.classList.remove('hidden');
    } else {
      this.btnContinue.classList.add('hidden');
    }
  }

  public setScreen(screen: GameScreen): void {
    this.screen = screen;
    const isTitle = screen === 'title';
    this.titleOverlay.classList.toggle('hidden', !isTitle);
    this.topHud.classList.toggle('hidden', isTitle);
    this.workbench.classList.toggle('hidden', screen !== 'playing');
    if (screen !== 'playing') {
      this.clearHighlights();
    }
  }

  public updateMuteLabel(muted: boolean): void {
    this.btnMute.textContent = muted ? 'Sound: Off' : 'Sound: On';
  }

  public setParamsFromExternal(params: TrebuchetParams): void {
    this.params = { ...params };
    this.syncWorkbenchDisplays();
  }

  public setUpgrades(upgrades: UpgradeState): void {
    this.upgrades = { ...upgrades };
    this.syncWorkbenchDisplays();
  }

  public setLaunchingDisabled(disabled: boolean): void {
    this.btnLaunch.disabled = disabled;
    this.btnLaunch.textContent = disabled ? 'In Flight…' : 'Launch';
  }

  public updateHud(data: {
    stageIndex: number;
    stage: StageConfig;
    targetsRemaining: number;
    targetsTotal: number;
    shotsLeft: number;
    windMs: number;
    engineeringPoints: number;
  }): void {
    this.windMs = data.windMs;
    this.dragFactor = data.stage.dragFactor;
    this.hudStageVal.textContent = `${data.stageIndex + 1}/${STAGES.length}`;
    this.hudTargetsVal.textContent = `${data.targetsTotal - data.targetsRemaining}/${data.targetsTotal}`;
    this.hudShotsVal.textContent = `${data.shotsLeft}`;
    this.hudEpVal.textContent = `${data.engineeringPoints}`;

    if (Math.abs(data.windMs) < 0.2) {
      this.hudWindVal.textContent = 'Calm 0.0 m/s';
    } else if (data.windMs > 0) {
      this.hudWindVal.textContent = `Tail → +${data.windMs.toFixed(1)} m/s`;
    } else {
      this.hudWindVal.textContent = `Head ← ${data.windMs.toFixed(1)} m/s`;
    }

    this.syncWorkbenchDisplays();
  }

  public syncWorkbenchDisplays(): void {
    this.sliderMass.value = String(this.params.massKg);
    this.sliderSling.value = String(this.params.slingM);
    this.sliderAngle.value = String(this.params.angleDeg);

    this.valMass.textContent = `${this.params.massKg} kg`;
    this.valSling.textContent = `${this.params.slingM.toFixed(1)} m`;
    this.valAngle.textContent = `${this.params.angleDeg}°`;

    const maxKg = getArmMaxKg(this.upgrades);
    const overloaded = isOverloaded(this.params, this.upgrades);
    const nearLimit = this.params.massKg > maxKg * 0.88 && !overloaded;

    this.subArmLimit.textContent = `Safe limit: ${maxKg.toLocaleString()} kg`;
    this.valMass.classList.toggle('danger', overloaded);
    this.valMass.classList.toggle('warn', nearLimit);

    if (overloaded) {
      this.subArmStatus.textContent = 'OVERLOAD! Upgrade Arm';
      this.subArmStatus.style.color = 'var(--danger)';
    } else if (nearLimit) {
      this.subArmStatus.textContent = 'High Stress';
      this.subArmStatus.style.color = 'var(--warn)';
    } else {
      this.subArmStatus.textContent = 'Timber OK';
      this.subArmStatus.style.color = 'var(--jade)';
    }

    const speed = computeLaunchSpeed(this.params, this.upgrades);
    const pred = predictTrajectory(this.params, this.upgrades, this.windMs, this.dragFactor, 0.12);
    this.subSpeed.textContent = `Launch: ${Math.round(speed)} m/s`;
    this.subRange.textContent = `Est: ~${Math.round(pred.landingX)} m`;
  }

  public startTutorial(): void {
    this.setTutorialStep(0);
  }

  private setTutorialStep(step: number): void {
    this.tutorialStep = step;
    this.clearHighlights();
    if (step < 0 || step >= TUTORIAL_STEPS.length) {
      this.tutorialBanner.classList.add('hidden');
      return;
    }
    const info = TUTORIAL_STEPS[step];
    this.tutStepLabel.textContent = info.label;
    this.tutStepText.textContent = info.text;
    this.tutorialBanner.classList.remove('hidden');
    const targetEl = document.getElementById(info.highlightId);
    if (targetEl) targetEl.classList.add('highlight-pulse');
  }

  private finishTutorial(): void {
    this.tutorialStep = -1;
    this.clearHighlights();
    this.tutorialBanner.classList.add('hidden');
    this.cb.onTutorialComplete();
  }

  private clearHighlights(): void {
    document.querySelectorAll('.highlight-pulse').forEach((el) => el.classList.remove('highlight-pulse'));
  }

  public showWizard(wizardId: string): void {
    const card = WIZARD_CARDS[wizardId];
    if (!card) return;
    this.activeWizardId = wizardId;
    this.wizardTag.textContent = card.tag;
    this.wizardTitle.textContent = card.title;
    this.wizardBody.textContent = card.body;
    this.wizardTip.textContent = card.tip;
    this.wizardModal.classList.remove('hidden');
  }

  public openGlossary(focusTermId?: string): void {
    this.glossaryModal.classList.remove('hidden');
    if (focusTermId) {
      const target = this.glossaryList.querySelector<HTMLElement>(`[data-term-id="${focusTermId}"]`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        target.style.borderColor = 'var(--vermilion)';
        setTimeout(() => {
          target.style.borderColor = '';
        }, 1600);
      }
    }
  }

  public openWorkshopModal(opts: {
    mode: 'stage_clear' | 'out_of_stones' | 'browse' | 'victory';
    stage: StageConfig;
    save: SaveData;
    lastOutcome?: ShotOutcome;
  }): void {
    this.workshopEpVal.textContent = `${opts.save.engineeringPoints} EP`;
    this.btnWorkshopRetry.classList.remove('hidden');

    if (opts.mode === 'stage_clear') {
      this.workshopTag.textContent = `STAGE ${opts.stage.id} COMPLETE`;
      this.workshopTitle.textContent = `${opts.stage.name} — Cleared!`;
      this.workshopDebrief.textContent = opts.stage.debrief;
      this.btnWorkshopNext.textContent = 'Next Stage →';
      this.btnWorkshopNext.dataset.mode = 'next';
    } else if (opts.mode === 'victory') {
      this.workshopTag.textContent = 'CAMPAIGN COMPLETE · MASTER ENGINEER';
      this.workshopTitle.textContent = 'Xiangyang Siege Deadlock Broken!';
      this.workshopDebrief.textContent = `${opts.stage.debrief} Total Score: ${opts.save.totalScore} EP.`;
      this.btnWorkshopNext.textContent = 'Play Again (Stage 1)';
      this.btnWorkshopNext.dataset.mode = 'next';
    } else if (opts.mode === 'out_of_stones') {
      this.workshopTag.textContent = 'OUT OF STONES · RECALIBRATE';
      this.workshopTitle.textContent = `${opts.stage.name} — Try Again`;
      this.workshopDebrief.textContent =
        'Your quarry cart ran dry for this volley! You kept all Engineering Points earned—reinforce your trebuchet below and recalibrate your arc.';
      this.btnWorkshopNext.textContent = 'Retry Stage';
      this.btnWorkshopNext.dataset.mode = 'close';
      this.btnWorkshopRetry.classList.add('hidden');
    } else {
      this.workshopTag.textContent = 'ENGINEERING WORKSHOP';
      this.workshopTitle.textContent = 'Trebuchet Reinforcements & Tools';
      this.workshopDebrief.textContent =
        'Invest Engineering Points earned from accurate hits into stronger pivoting arms, finer sighting astrolabes, and high-tensile slings.';
      this.btnWorkshopNext.textContent = 'Return to Riverbank';
      this.btnWorkshopNext.dataset.mode = 'close';
      this.btnWorkshopRetry.classList.add('hidden');
    }

    this.renderUpgradeCards(opts.save);
    this.workshopModal.classList.remove('hidden');
  }

  public renderUpgradeCards(save: SaveData): void {
    this.workshopEpVal.textContent = `${save.engineeringPoints} EP`;
    this.upgradeGrid.innerHTML = '';

    const specs: Array<{
      kind: 'arm' | 'astrolabe' | 'sling';
      title: string;
      tier: number;
      tiers: Array<{ name: string; cost: number; summary: string; valueLabel: string }>;
    }> = [
      { kind: 'arm', title: 'Pivoting Arm', tier: save.upgrades.armTier, tiers: ARM_TIERS },
      { kind: 'astrolabe', title: 'Sighting Astrolabe', tier: save.upgrades.astrolabeTier, tiers: ASTROLABE_TIERS },
      { kind: 'sling', title: 'Throwing Sling', tier: save.upgrades.slingTier, tiers: SLING_TIERS },
    ];

    for (const s of specs) {
      const cur = s.tiers[s.tier];
      const next = s.tiers[s.tier + 1];
      const card = document.createElement('div');
      card.className = 'upgrade-card';

      const canAfford = next ? save.engineeringPoints >= next.cost : false;
      const btnHtml = next
        ? `<button class="hud-btn ${canAfford ? 'primary' : ''}" data-buy="${s.kind}" ${canAfford ? '' : 'disabled'}>
             Upgrade (${next.cost} EP)
           </button>`
        : `<button class="hud-btn" disabled>Max Tier Reached</button>`;

      card.innerHTML = `
        <div>
          <div class="upgrade-tier">${s.title} · Tier ${s.tier + 1}/${s.tiers.length}</div>
          <h3>${cur.name}</h3>
          <p class="upgrade-desc">${next ? next.summary : cur.summary}</p>
        </div>
        <div>
          <div class="upgrade-effect">${next ? `Next: ${next.valueLabel}` : cur.valueLabel}</div>
          <div style="margin-top: 8px; display: flex;">${btnHtml}</div>
        </div>
      `;

      const buyBtn = card.querySelector<HTMLButtonElement>('[data-buy]');
      if (buyBtn) {
        buyBtn.style.width = '100%';
        buyBtn.addEventListener('click', () => {
          this.cb.onBuyUpgrade(s.kind);
        });
      }

      this.upgradeGrid.appendChild(card);
    }
  }
}
