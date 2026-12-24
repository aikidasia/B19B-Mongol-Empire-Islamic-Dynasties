import { BattlefieldScene } from '../scenes/BattlefieldScene';
import { STAGES, getStageById } from '../data/stages';
import { EDU_TOPICS, EDU_TOPIC_ORDER } from '../data/education';
import { EduTopicId, HudSnapshot, LogisticsLoad, SaveData, StageConfig } from '../types';
import { siegeAudio } from '../audio';
import { persistCampaignSave } from '../storage';

const TUTORIAL_STEPS: Record<number, { tag: string; text: string }> = {
  1: {
    tag: 'Interactive Tutorial • Step 1/4',
    text: 'Raise the Barrel Elevation Angle to between 32° and 48° using the slider, +/- buttons, or dragging on the cannon.',
  },
  2: {
    tag: 'Interactive Tutorial • Step 2/4',
    text: 'Set Corned Powder Charge to 60%–80%. Watch the dotted blueprint arc reach toward the timber palisade!',
  },
  3: {
    tag: 'Interactive Tutorial • Step 3/4',
    text: 'Press FIRE (or Spacebar) to launch a cast-iron cannonball. Avoid weak shots that fall short into the mud!',
  },
  4: {
    tag: 'Interactive Tutorial • Step 4/4',
    text: 'Observe the impact! Breach all 3 ramparts to 100% before your Siege Tempo or shot supply runs out.',
  },
};

export class HudController {
  private scene: BattlefieldScene;
  private saveData: SaveData;
  private selectedStageId = 1;
  private toastTimeout: number | null = null;
  private eduQueue: EduTopicId[] = [];
  private isEduOpen = false;
  private isManualMode = false;

  // Ox-Team logistics draft state
  private logLoad: LogisticsLoad = { shots: 11, powderKegs: 9, gabions: 2 };
  private logStage: StageConfig = STAGES[1];

  // Hardware gamepad polling
  private gamepadRafId: number | null = null;
  private prevGamepadFire = false;

  // DOM elements
  private titleOverlay = document.getElementById('title-overlay')!;
  private titleStageList = document.getElementById('title-stage-list')!;
  private btnStartGame = document.getElementById('btn-start-game') as HTMLButtonElement;
  private titleControlHint = document.getElementById('title-control-hint')!;

  private uiLayer = document.getElementById('ui-layer')!;
  private hudStageName = document.getElementById('hud-stage-name')!;
  private meterBreach = document.getElementById('meter-breach')!;
  private valBreach = document.getElementById('val-breach')!;
  private meterTempo = document.getElementById('meter-tempo')!;
  private valTempo = document.getElementById('val-tempo')!;
  private meterHp = document.getElementById('meter-hp')!;
  private valHp = document.getElementById('val-hp')!;
  private valAmmo = document.getElementById('val-ammo')!;
  private valWind = document.getElementById('val-wind')!;

  private tutorialBanner = document.getElementById('tutorial-banner')!;
  private tutStepTag = document.getElementById('tut-step-tag')!;
  private tutStepText = document.getElementById('tut-step-text')!;
  private statusBanner = document.getElementById('status-banner')!;

  private sliderAngle = document.getElementById('slider-angle') as HTMLInputElement;
  private valAngle = document.getElementById('val-angle')!;
  private sliderPowder = document.getElementById('slider-powder') as HTMLInputElement;
  private valPowder = document.getElementById('val-powder')!;

  private btnFire = document.getElementById('btn-fire') as HTMLButtonElement;
  private btnGabion = document.getElementById('btn-gabion') as HTMLButtonElement;
  private subGabion = document.getElementById('sub-gabion')!;
  private btnReposition = document.getElementById('btn-reposition') as HTMLButtonElement;
  private subReposition = document.getElementById('sub-reposition')!;
  private btnSmoke = document.getElementById('btn-smoke') as HTMLButtonElement;
  private subSmoke = document.getElementById('sub-smoke')!;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;

  // Logistics modal
  private logisticsModal = document.getElementById('logistics-modal')!;
  private logShotVal = document.getElementById('log-shot-val')!;
  private logPowderVal = document.getElementById('log-powder-val')!;
  private logGabionVal = document.getElementById('log-gabion-val')!;
  private logWeightVal = document.getElementById('log-weight-val')!;
  private logTractionVal = document.getElementById('log-traction-val')!;
  private logTempoVal = document.getElementById('log-tempo-val')!;

  // Edu / Manual modal
  private eduModal = document.getElementById('edu-modal')!;
  private eduKicker = document.getElementById('edu-kicker')!;
  private manualTabs = document.getElementById('manual-tabs')!;
  private eduTitle = document.getElementById('edu-title')!;
  private eduBody = document.getElementById('edu-body')!;
  private eduRealworld = document.getElementById('edu-realworld')!;

  // Result modal
  private resultModal = document.getElementById('result-modal')!;
  private resKicker = document.getElementById('res-kicker')!;
  private resTitle = document.getElementById('res-title')!;
  private resSeals = document.getElementById('res-seals')!;
  private resDesc = document.getElementById('res-desc')!;
  private resTempo = document.getElementById('res-tempo')!;
  private resShots = document.getElementById('res-shots')!;
  private resScore = document.getElementById('res-score')!;
  private resDebrief = document.getElementById('res-debrief')!;
  private btnResNext = document.getElementById('btn-res-next') as HTMLButtonElement;

  constructor(scene: BattlefieldScene, saveData: SaveData) {
    this.scene = scene;
    this.saveData = saveData;
    this.selectedStageId = 1;

    this.adaptControlHints();
    this.renderStagePills();
    this.bindDomEvents();
    this.bindSceneEvents();
    this.bindKeyboardAndGamepad();
    this.updateMuteButton();
  }

  public onSceneReady(): void {
    this.btnStartGame.disabled = false;
    this.btnStartGame.textContent = 'Begin Siege';
  }

  private adaptControlHints(): void {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) {
      this.titleControlHint.textContent =
        'Tap sliders or drag on the bombard to aim. Tap FIRE to launch.';
    } else {
      this.titleControlHint.textContent =
        'Use sliders, drag on the bombard, or W/S (angle), A/D (powder), SPACE (fire).';
    }
  }

  private renderStagePills(): void {
    this.titleStageList.innerHTML = '';
    for (const st of STAGES) {
      const btn = document.createElement('button');
      btn.className = `stage-pill${st.id === this.selectedStageId ? ' selected' : ''}`;
      // Allow all 3 stages selectable so players & parents/teachers can explore or play sequentially
      const seals = this.saveData.bestSeals[st.id] ?? 0;
      const sealStr = seals > 0 ? '★'.repeat(seals) + '☆'.repeat(3 - seals) : 'Unbreached';
      btn.innerHTML = `
        <span class="stage-pill-num">STAGE ${st.id}</span>
        <span class="stage-pill-name">${st.shortName}</span>
        <span class="stage-pill-seals">${sealStr}</span>
      `;
      btn.addEventListener('click', () => {
        siegeAudio.unlockAndStartBgm();
        siegeAudio.playSfx('ui_click');
        this.selectedStageId = st.id;
        this.renderStagePills();
      });
      this.titleStageList.appendChild(btn);
    }
  }

  private bindDomEvents(): void {
    this.btnStartGame.addEventListener('click', () => {
      siegeAudio.unlockAndStartBgm();
      siegeAudio.playSfx('ui_click');
      this.launchStage(this.selectedStageId);
    });

    // Angle & Powder controls
    this.sliderAngle.addEventListener('input', () => {
      this.scene.setAngle(Number(this.sliderAngle.value));
    });
    document.getElementById('btn-angle-minus')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click', { volume: 0.45 });
      this.scene.setAngle(Number(this.sliderAngle.value) - 2);
    });
    document.getElementById('btn-angle-plus')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click', { volume: 0.45 });
      this.scene.setAngle(Number(this.sliderAngle.value) + 2);
    });

    this.sliderPowder.addEventListener('input', () => {
      this.scene.setPowder(Number(this.sliderPowder.value));
    });
    document.getElementById('btn-powder-minus')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click', { volume: 0.45 });
      this.scene.setPowder(Number(this.sliderPowder.value) - 3);
    });
    document.getElementById('btn-powder-plus')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click', { volume: 0.45 });
      this.scene.setPowder(Number(this.sliderPowder.value) + 3);
    });

    // Fire & Tactical Buttons
    this.btnFire.addEventListener('click', () => {
      siegeAudio.unlockAndStartBgm();
      this.scene.fireBombard();
    });
    this.btnGabion.addEventListener('click', () => {
      this.scene.deployGabion();
    });
    this.btnReposition.addEventListener('click', () => {
      this.scene.repositionBattery();
    });
    this.btnSmoke.addEventListener('click', () => {
      this.scene.deploySmokeScreen();
    });

    // Top bar actions
    document.getElementById('btn-manual')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click');
      this.openFieldManual('trajectory');
    });
    this.btnMute.addEventListener('click', () => {
      siegeAudio.toggleMute();
      this.updateMuteButton();
    });
    document.getElementById('btn-menu')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click');
      this.showTitle();
    });
    document.getElementById('btn-skip-tut')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click');
      this.saveData.tutorialCompleted = true;
      void persistCampaignSave(this.saveData);
      this.scene.skipTutorial();
    });

    // Logistics modal steppers
    document.getElementById('log-shot-minus')!.addEventListener('click', () => this.adjustLog('shots', -1, 6, 15));
    document.getElementById('log-shot-plus')!.addEventListener('click', () => this.adjustLog('shots', 1, 6, 15));
    document.getElementById('log-powder-minus')!.addEventListener('click', () => this.adjustLog('powderKegs', -1, 4, 15));
    document.getElementById('log-powder-plus')!.addEventListener('click', () => this.adjustLog('powderKegs', 1, 4, 15));
    document.getElementById('log-gabion-minus')!.addEventListener('click', () => this.adjustLog('gabions', -1, 0, 4));
    document.getElementById('log-gabion-plus')!.addEventListener('click', () => this.adjustLog('gabions', 1, 0, 4));

    document.getElementById('btn-launch-march')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click');
      this.logisticsModal.classList.add('hidden');
      this.uiLayer.classList.remove('hidden');
      this.scene.setModalPaused(false);
      this.scene.beginOxMarch(this.logLoad);
    });

    // Edu modal close
    document.getElementById('btn-edu-close')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click');
      this.closeEduModal();
    });

    // Result modal actions
    document.getElementById('btn-res-retry')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click');
      this.resultModal.classList.add('hidden');
      this.launchStage(this.selectedStageId);
    });
    document.getElementById('btn-res-menu')!.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click');
      this.resultModal.classList.add('hidden');
      this.showTitle();
    });
    this.btnResNext.addEventListener('click', () => {
      siegeAudio.playSfx('ui_click');
      this.resultModal.classList.add('hidden');
      const nextId = Math.min(3, this.selectedStageId + 1);
      this.selectedStageId = nextId;
      this.launchStage(nextId);
    });
  }

  private adjustLog(field: keyof LogisticsLoad, delta: number, min: number, max: number): void {
    siegeAudio.playSfx('ui_click', { volume: 0.45 });
    this.logLoad[field] = Math.max(min, Math.min(max, this.logLoad[field] + delta));
    this.renderLogisticsSummary();
  }

  private renderLogisticsSummary(): void {
    this.logShotVal.textContent = String(this.logLoad.shots);
    this.logPowderVal.textContent = String(this.logLoad.powderKegs);
    this.logGabionVal.textContent = String(this.logLoad.gabions);

    const totalWeight =
      this.logLoad.shots * 45 + this.logLoad.powderKegs * 22 + this.logLoad.gabions * 60;
    const mudPenalty = Math.max(0, (totalWeight - 520) / 100) * (3.5 * this.logStage.mudDepth);
    const marchTimeCost = Math.round(4 + mudPenalty);

    this.logWeightVal.textContent = `${totalWeight} kg`;
    this.logTempoVal.textContent = `-${marchTimeCost}s march`;

    if (totalWeight <= 640) {
      this.logTractionVal.textContent = 'Swift';
      this.logTractionVal.style.color = '#4d623b';
    } else if (totalWeight <= 820) {
      this.logTractionVal.textContent = 'Balanced';
      this.logTractionVal.style.color = '#b5762e';
    } else {
      this.logTractionVal.textContent = 'Bogged Down';
      this.logTractionVal.style.color = '#992e25';
    }
  }

  public launchStage(stageId: number): void {
    this.selectedStageId = stageId;
    this.titleOverlay.classList.add('hidden');
    this.resultModal.classList.add('hidden');
    this.uiLayer.classList.remove('hidden');
    this.scene.setModalPaused(false);
    this.scene.startStage(stageId, !this.saveData.tutorialCompleted);
  }

  public showTitle(): void {
    this.logisticsModal.classList.add('hidden');
    this.eduModal.classList.add('hidden');
    this.resultModal.classList.add('hidden');
    this.uiLayer.classList.add('hidden');
    this.titleOverlay.classList.remove('hidden');
    this.scene.returnToTitle();
    this.renderStagePills();
  }

  private bindSceneEvents(): void {
    this.scene.eventsBus.on('scene-ready', () => this.onSceneReady());
    this.scene.eventsBus.on('hud-update', (snap: HudSnapshot) => this.renderHud(snap));
    this.scene.eventsBus.on('status-toast', (msg: string) => this.showToast(msg));

    this.scene.eventsBus.on('open-logistics', (stage: StageConfig) => {
      this.logStage = stage;
      this.logLoad = {
        shots: stage.defaultShots,
        powderKegs: stage.defaultPowderKegs,
        gabions: stage.defaultGabions,
      };
      this.renderLogisticsSummary();
      this.uiLayer.classList.add('hidden');
      this.logisticsModal.classList.remove('hidden');
      this.scene.setModalPaused(true);
      this.queueEduIfNew('mud_logistics');
    });

    this.scene.eventsBus.on('stage-playing', (payload: { stage: StageConfig; tutorialStep: number }) => {
      this.uiLayer.classList.remove('hidden');
      this.updateTutorialBanner(payload.tutorialStep);
      if (payload.stage.id === 2) {
        this.queueEduIfNew('gabions');
        this.queueEduIfNew('reposition');
      } else if (payload.stage.id === 3) {
        this.queueEduIfNew('smoke');
      }
    });

    this.scene.eventsBus.on('tutorial-step', (step: number) => {
      this.updateTutorialBanner(step);
    });

    this.scene.eventsBus.on('tutorial-completed', () => {
      this.saveData.tutorialCompleted = true;
      void persistCampaignSave(this.saveData);
      this.updateTutorialBanner(0);
      this.queueEduIfNew('corning');
      this.showToast('Tutorial complete! Keep firing to breach all fortifications.');
    });

    this.scene.eventsBus.on(
      'stage-victory',
      (data: { stage: StageConfig; seals: number; score: number; tempoRemaining: number; shotsFired: number }) => {
        const prevSeals = this.saveData.bestSeals[data.stage.id] ?? 0;
        this.saveData.bestSeals[data.stage.id] = Math.max(prevSeals, data.seals);
        this.saveData.unlockedStage = Math.max(this.saveData.unlockedStage, Math.min(3, data.stage.id + 1));
        this.saveData.bestScore = Math.max(this.saveData.bestScore, data.score);
        void persistCampaignSave(this.saveData);

        this.resKicker.textContent = `Victory • ${data.stage.name}`;
        this.resTitle.textContent = 'Fortification Breached!';
        this.resSeals.textContent = '★'.repeat(data.seals) + '☆'.repeat(3 - data.seals);
        this.resDesc.textContent =
          data.stage.id < 3
            ? 'Your bombard battery shattered the ramparts while preserving siege tempo. Advance the artillery train!'
            : 'Master of Artillery! You have breached all three fortifications and completed the 1453 siege campaign!';
        this.resTempo.textContent = `${data.tempoRemaining}s`;
        this.resShots.textContent = String(data.shotsFired);
        this.resScore.textContent = String(data.score);
        this.resDebrief.textContent = data.stage.debrief;
        this.btnResNext.classList.toggle('hidden', data.stage.id >= 3);
        this.uiLayer.classList.add('hidden');
        this.resultModal.classList.remove('hidden');
      }
    );

    this.scene.eventsBus.on(
      'stage-defeat',
      (data: { stage: StageConfig; reason: string; score: number; tempoRemaining: number; shotsFired: number }) => {
        this.resKicker.textContent = `Siege Halted • ${data.stage.name}`;
        this.resTitle.textContent = 'Assault Stalled';
        this.resSeals.textContent = '☆☆☆';
        this.resDesc.textContent = data.reason;
        this.resTempo.textContent = `${data.tempoRemaining}s`;
        this.resShots.textContent = String(data.shotsFired);
        this.resScore.textContent = String(data.score);
        this.resDebrief.textContent =
          'Tip: Watch the dotted trajectory arc and wind arrow. Keep shots out of the mud, and deploy gabions or reposition before enemy fire lands!';
        this.btnResNext.classList.add('hidden');
        this.uiLayer.classList.add('hidden');
        this.resultModal.classList.remove('hidden');
      }
    );
  }

  private queueEduIfNew(id: EduTopicId): void {
    if (this.saveData.seenTopics.includes(id)) return;
    this.saveData.seenTopics.push(id);
    void persistCampaignSave(this.saveData);
    this.eduQueue.push(id);
    if (!this.isEduOpen && this.logisticsModal.classList.contains('hidden')) {
      this.popNextEdu();
    }
  }

  private popNextEdu(): void {
    const next = this.eduQueue.shift();
    if (!next) return;
    this.isManualMode = false;
    this.isEduOpen = true;
    this.manualTabs.classList.add('hidden');
    this.eduKicker.textContent = "Master's Field Manual • New Concept";
    this.renderEduTopic(next);
    this.uiLayer.classList.add('hidden');
    this.eduModal.classList.remove('hidden');
    this.scene.setModalPaused(true);
  }

  private openFieldManual(initialTopic: EduTopicId): void {
    this.isManualMode = true;
    this.isEduOpen = true;
    this.eduKicker.textContent = "Master's Field Manual • Reference Guide";
    this.manualTabs.classList.remove('hidden');
    this.manualTabs.innerHTML = '';

    for (const tid of EDU_TOPIC_ORDER) {
      const t = EDU_TOPICS[tid];
      const tab = document.createElement('button');
      tab.className = `manual-tab${tid === initialTopic ? ' active' : ''}`;
      tab.textContent = t.shortLabel;
      tab.addEventListener('click', () => {
        siegeAudio.playSfx('ui_click', { volume: 0.45 });
        this.manualTabs.querySelectorAll('.manual-tab').forEach((el) => el.classList.remove('active'));
        tab.classList.add('active');
        this.renderEduTopic(tid);
      });
      this.manualTabs.appendChild(tab);
    }

    this.renderEduTopic(initialTopic);
    this.uiLayer.classList.add('hidden');
    this.eduModal.classList.remove('hidden');
    this.scene.setModalPaused(true);
  }

  private renderEduTopic(id: EduTopicId): void {
    const t = EDU_TOPICS[id];
    this.eduTitle.textContent = t.title;
    this.eduBody.textContent = t.body;
    this.eduRealworld.textContent = t.realWorld;
  }

  private closeEduModal(): void {
    this.eduModal.classList.add('hidden');
    this.isEduOpen = false;
    if (!this.isManualMode && this.eduQueue.length > 0 && this.logisticsModal.classList.contains('hidden')) {
      this.popNextEdu();
    } else if (this.logisticsModal.classList.contains('hidden')) {
      this.uiLayer.classList.remove('hidden');
      this.scene.setModalPaused(false);
    }
  }

  private updateTutorialBanner(step: number): void {
    const info = TUTORIAL_STEPS[step];
    if (!info) {
      this.tutorialBanner.classList.add('hidden');
      return;
    }
    this.tutStepTag.textContent = info.tag;
    this.tutStepText.textContent = info.text;
    this.tutorialBanner.classList.remove('hidden');
  }

  private showToast(msg: string): void {
    this.statusBanner.textContent = msg;
    this.statusBanner.classList.remove('hidden');
    if (this.toastTimeout !== null) {
      window.clearTimeout(this.toastTimeout);
    }
    this.toastTimeout = window.setTimeout(() => {
      this.statusBanner.classList.add('hidden');
    }, 3400);
  }

  private renderHud(s: HudSnapshot): void {
    this.hudStageName.textContent = getStageById(s.stageId).shortName;
    this.meterBreach.style.width = `${s.breachPct}%`;
    this.valBreach.textContent = `${s.breachPct}%`;

    const tempoPct = Math.max(0, Math.min(100, (s.tempoRemaining / s.tempoMax) * 100));
    this.meterTempo.style.width = `${tempoPct}%`;
    this.valTempo.textContent = `${Math.ceil(s.tempoRemaining)}s`;

    const hpPct = Math.max(0, Math.min(100, (s.batteryHp / s.batteryMaxHp) * 100));
    this.meterHp.style.width = `${hpPct}%`;
    this.valHp.textContent = `${Math.round(hpPct)}%`;

    this.valAmmo.textContent = String(s.ammo);
    this.valWind.textContent = s.windAcc < 0 ? `←${Math.abs(s.windAcc)}` : `→${s.windAcc}`;

    this.sliderAngle.value = String(s.angleDeg);
    this.valAngle.textContent = `${s.angleDeg}°`;
    this.sliderPowder.value = String(s.powderPct);
    this.valPowder.textContent = `${s.powderPct}%`;

    const canAct = s.screen === 'playing' && !this.isEduOpen;
    this.btnFire.disabled = !canAct || s.isFiring || s.ammo <= 0;

    this.btnGabion.disabled = !canAct || !s.unlocksGabions || s.gabions <= 0;
    this.subGabion.textContent = s.unlocksGabions ? `x${s.gabions}` : 'Stage 2';

    this.btnReposition.disabled = !canAct || !s.unlocksReposition || s.repositionCooldown > 0;
    this.subReposition.textContent = !s.unlocksReposition
      ? 'Stage 2'
      : s.repositionCooldown > 0
      ? `${Math.ceil(s.repositionCooldown)}s`
      : 'Ready';

    this.btnSmoke.disabled = !canAct || !s.unlocksSmoke || s.smokeCharges <= 0;
    this.subSmoke.textContent = !s.unlocksSmoke
      ? 'Stage 3'
      : s.smokeActiveTurns > 0
      ? `Active (${s.smokeActiveTurns})`
      : `x${s.smokeCharges}`;

    if (s.screen === 'playing' && this.eduQueue.length > 0 && !this.isEduOpen && this.logisticsModal.classList.contains('hidden')) {
      this.popNextEdu();
    }
  }

  private updateMuteButton(): void {
    this.btnMute.textContent = siegeAudio.isMuted() ? 'Muted' : 'SFX';
  }

  private bindKeyboardAndGamepad(): void {
    window.addEventListener('keydown', (e) => {
      if (this.isEduOpen && (e.key === 'Enter' || e.key === 'Escape')) {
        this.closeEduModal();
        return;
      }
      const snap = this.scene.getHudSnapshot();
      if (snap.screen !== 'playing' || this.isEduOpen) return;

      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        this.scene.setAngle(snap.angleDeg + 1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        this.scene.setAngle(snap.angleDeg - 1);
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        this.scene.setPowder(snap.powderPct + 2);
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        this.scene.setPowder(snap.powderPct - 2);
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        siegeAudio.unlockAndStartBgm();
        this.scene.fireBombard();
      } else if (e.key === 'g' || e.key === 'G') {
        this.scene.deployGabion();
      } else if (e.key === 'r' || e.key === 'R') {
        this.scene.repositionBattery();
      } else if (e.key === 'q' || e.key === 'Q') {
        this.scene.deploySmokeScreen();
      } else if (e.key === 'm' || e.key === 'M') {
        siegeAudio.toggleMute();
        this.updateMuteButton();
      }
    });

    // Hardware gamepad support via navigator.getGamepads()
    const pollGamepad = () => {
      const pads = navigator.getGamepads?.();
      const pad = pads?.[0];
      if (pad) {
        const snap = this.scene.getHudSnapshot();
        if (snap.screen === 'playing' && !this.isEduOpen) {
          const ly = pad.axes[1] ?? 0;
          const lx = pad.axes[0] ?? 0;
          if (Math.abs(ly) > 0.35) {
            this.scene.setAngle(snap.angleDeg - Math.sign(ly) * 0.6);
          }
          if (Math.abs(lx) > 0.35) {
            this.scene.setPowder(snap.powderPct + Math.sign(lx) * 0.8);
          }
          const firePressed = Boolean(pad.buttons[0]?.pressed || pad.buttons[7]?.pressed);
          if (firePressed && !this.prevGamepadFire) {
            siegeAudio.unlockAndStartBgm();
            this.scene.fireBombard();
          }
          this.prevGamepadFire = firePressed;
        }
      }
      this.gamepadRafId = window.requestAnimationFrame(pollGamepad);
    };
    this.gamepadRafId = window.requestAnimationFrame(pollGamepad);
  }

  public dispose(): void {
    if (this.gamepadRafId !== null) {
      window.cancelAnimationFrame(this.gamepadRafId);
    }
  }
}
