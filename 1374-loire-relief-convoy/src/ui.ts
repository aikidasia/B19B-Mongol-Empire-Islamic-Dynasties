import {
  UPGRADE_CONFIGS,
  type CargoType,
  type HudSnapshot,
  type PersistentRecord,
  type UpgradeState,
} from './types';
import {
  CONTEXT_PROMPTS,
  GLOSSARY_ITEMS,
  TUTORIAL_STEPS,
  type ContextTopic,
  type EduPrompt,
} from './education';
import { gameAudio } from './audio';

export interface UICallbacks {
  onStartGame: (skipTutorial?: boolean) => void;
  onDispatchBarge: (type: CargoType) => void;
  onSelectLane: (lane: number) => void;
  onToggleOverload: () => void;
  onSendEscort: () => void;
  onBuyUpgrade: (id: keyof UpgradeState) => void;
  onSetPaused: (paused: boolean) => void;
  onPlayAgain: () => void;
}

export class UIController {
  private callbacks: UICallbacks;
  private tutorialIndex = -1;
  private modalPausedGame = false;
  private lastSnapshot: HudSnapshot | null = null;

  // DOM elements
  private uiLayer = document.getElementById('ui-layer')!;
  private titleOverlay = document.getElementById('title-overlay')!;
  private bestScoreLine = document.getElementById('best-score-line')!;
  private hudTop = document.getElementById('hud-top')!;
  private hudBottomWrap = document.getElementById('hud-bottom-wrap')!;

  private tutBanner = document.getElementById('tutorial-banner')!;
  private tutStepBadge = document.getElementById('tut-step-badge')!;
  private tutTitle = document.getElementById('tut-title')!;
  private tutBody = document.getElementById('tut-body')!;
  private tutRealWorld = document.getElementById('tut-realworld')!;
  private btnTutSkip = document.getElementById('btn-tut-skip') as HTMLButtonElement;
  private btnTutNext = document.getElementById('btn-tut-next') as HTMLButtonElement;

  private granaryFill = document.getElementById('granary-fill')!;
  private granaryText = document.getElementById('granary-text')!;
  private quotaText = document.getElementById('quota-text')!;
  private coinText = document.getElementById('coin-text')!;
  private weatherPill = document.getElementById('weather-pill')!;
  private weatherIcon = document.getElementById('weather-icon')!;
  private weatherText = document.getElementById('weather-text')!;
  private upgradeDot = document.getElementById('upgrade-dot')!;
  private btnMute = document.getElementById('btn-mute') as HTMLButtonElement;
  private btnPause = document.getElementById('btn-pause') as HTMLButtonElement;

  private windNeedle = document.getElementById('wind-needle')!;
  private windForecastNeedle = document.getElementById('wind-forecast-needle')!;
  private windBadge = document.getElementById('wind-badge')!;
  private windDetail = document.getElementById('wind-detail')!;
  private windForecast = document.getElementById('wind-forecast')!;

  private laneButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('.lane-btn'));
  private btnGrain = document.getElementById('btn-dispatch-grain') as HTMLButtonElement;
  private btnLivestock = document.getElementById('btn-dispatch-livestock') as HTMLButtonElement;
  private btnOverload = document.getElementById('btn-overload') as HTMLButtonElement;
  private overloadCheck = document.getElementById('overload-check')!;
  private btnEscort = document.getElementById('btn-escort') as HTMLButtonElement;
  private escortBtnSub = document.getElementById('escort-btn-sub')!;

  private eduModal = document.getElementById('edu-modal')!;
  private eduTag = document.getElementById('edu-tag')!;
  private eduStep = document.getElementById('edu-step')!;
  private eduTitle = document.getElementById('edu-title')!;
  private eduBody = document.getElementById('edu-body')!;
  private eduRealWorld = document.getElementById('edu-realworld')!;
  private btnEduSkip = document.getElementById('btn-edu-skip') as HTMLButtonElement;
  private btnEduNext = document.getElementById('btn-edu-next') as HTMLButtonElement;

  private upgradeModal = document.getElementById('upgrade-modal')!;
  private upgradeCoinLabel = document.getElementById('upgrade-coin-label')!;
  private upgradeGrid = document.getElementById('upgrade-grid')!;

  private glossaryModal = document.getElementById('glossary-modal')!;
  private glossaryList = document.getElementById('glossary-list')!;

  private endModal = document.getElementById('end-modal')!;
  private endCrest = document.getElementById('end-crest')!;
  private endTitle = document.getElementById('end-title')!;
  private endBody = document.getElementById('end-body')!;
  private endDeliveries = document.getElementById('end-deliveries')!;
  private endCoins = document.getElementById('end-coins')!;
  private endCrates = document.getElementById('end-crates')!;

  constructor(callbacks: UICallbacks) {
    this.callbacks = callbacks;
    this.populateGlossary();
    this.bindEvents();
    this.updateMuteButton();
  }

  private bindEvents(): void {
    document.getElementById('btn-start-game')!.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('click');
      this.callbacks.onStartGame(false);
    });

    document.getElementById('btn-play-again')!.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('click');
      this.endModal.classList.add('hidden');
      this.uiLayer.classList.remove('modal-open');
      this.callbacks.onPlayAgain();
    });

    this.laneButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        gameAudio.unlockAndStartBgm();
        const lane = Number(btn.dataset.lane ?? '1');
        this.callbacks.onSelectLane(lane);
      });
    });

    this.btnGrain.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      this.callbacks.onDispatchBarge('grain');
    });

    this.btnLivestock.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      this.callbacks.onDispatchBarge('livestock');
    });

    this.btnOverload.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      this.callbacks.onToggleOverload();
    });

    this.btnEscort.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      this.callbacks.onSendEscort();
    });

    document.getElementById('btn-upgrades')!.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('click');
      this.openUpgradeModal();
    });

    document.getElementById('btn-close-upgrades')!.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeOverlayModals();
    });

    document.getElementById('btn-glossary')!.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.playSfx('click');
      this.openGlossaryModal();
    });

    document.getElementById('btn-close-glossary')!.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.closeOverlayModals();
    });

    this.btnMute.addEventListener('click', () => {
      gameAudio.unlockAndStartBgm();
      gameAudio.toggleMute();
      this.updateMuteButton();
    });

    this.btnPause.addEventListener('click', () => {
      gameAudio.playSfx('click');
      if (!this.lastSnapshot) return;
      this.callbacks.onSetPaused(!this.lastSnapshot.paused);
    });

    // Non-blocking tutorial banner buttons
    this.btnTutNext.addEventListener('click', () => {
      gameAudio.playSfx('click');
      if (this.tutorialIndex >= 0 && this.tutorialIndex < TUTORIAL_STEPS.length - 1) {
        this.tutorialIndex += 1;
        this.renderTutorialBanner(TUTORIAL_STEPS[this.tutorialIndex]);
      } else {
        this.tutorialIndex = -1;
        this.tutBanner.classList.add('hidden');
      }
    });

    this.btnTutSkip.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.tutorialIndex = -1;
      this.tutBanner.classList.add('hidden');
    });

    this.btnEduNext.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.eduModal.classList.add('hidden');
      this.uiLayer.classList.remove('modal-open');
      if (this.modalPausedGame) {
        this.modalPausedGame = false;
        this.callbacks.onSetPaused(false);
      }
    });

    this.btnEduSkip.addEventListener('click', () => {
      gameAudio.playSfx('click');
      this.eduModal.classList.add('hidden');
      this.uiLayer.classList.remove('modal-open');
      if (this.modalPausedGame) {
        this.modalPausedGame = false;
        this.callbacks.onSetPaused(false);
      }
    });
  }

  public setBestRecord(record: PersistentRecord): void {
    if (record.bestScore > 0) {
      this.bestScoreLine.textContent = `Best Relief Score: ${record.bestScore} • Sieges Lifted: ${record.victories}`;
    } else {
      this.bestScoreLine.textContent = 'K-12 Historical Simulation • Guided Tutorial Included';
    }
  }

  public showGameplayChrome(): void {
    this.titleOverlay.classList.add('hidden');
    this.endModal.classList.add('hidden');
    this.eduModal.classList.add('hidden');
    this.upgradeModal.classList.add('hidden');
    this.glossaryModal.classList.add('hidden');
    this.tutBanner.classList.add('hidden');
    this.uiLayer.classList.remove('modal-open');
    this.tutorialIndex = -1;
    this.modalPausedGame = false;
    this.hudTop.classList.remove('hidden');
    this.hudBottomWrap.classList.remove('hidden');
  }

  public startOnboardingTutorial(): void {
    this.tutorialIndex = 0;
    this.renderTutorialBanner(TUTORIAL_STEPS[0]);
    this.tutBanner.classList.remove('hidden');
  }

  private renderTutorialBanner(prompt: EduPrompt): void {
    this.tutStepBadge.textContent = prompt.stepLabel ?? prompt.tag;
    this.tutTitle.textContent = prompt.title;
    this.tutBody.textContent = prompt.body;
    this.tutRealWorld.textContent = `Real-World Logistics: ${prompt.realWorld}`;
    this.btnTutNext.textContent =
      this.tutorialIndex < TUTORIAL_STEPS.length - 1 ? 'Next →' : 'Got It!';
  }

  public showContextPrompt(topic: ContextTopic): void {
    const prompt = CONTEXT_PROMPTS[topic];
    if (!prompt) return;
    if (!this.eduModal.classList.contains('hidden') || !this.endModal.classList.contains('hidden')) {
      return;
    }
    this.tutBanner.classList.add('hidden');
    this.tutorialIndex = -1;
    this.modalPausedGame = true;
    this.callbacks.onSetPaused(true);
    this.uiLayer.classList.add('modal-open');
    this.renderEduPrompt(prompt, false);
  }

  private renderEduPrompt(prompt: EduPrompt, isTutorial: boolean): void {
    this.eduTag.textContent = prompt.tag;
    this.eduStep.textContent = prompt.stepLabel ?? '';
    this.eduTitle.textContent = prompt.title;
    this.eduBody.textContent = prompt.body;
    this.eduRealWorld.textContent = prompt.realWorld;
    this.btnEduSkip.classList.toggle('hidden', !isTutorial);
    this.btnEduNext.textContent = 'Got It — Sail On!';
    this.eduModal.classList.remove('hidden');
  }

  private openUpgradeModal(): void {
    this.modalPausedGame = true;
    this.callbacks.onSetPaused(true);
    this.uiLayer.classList.add('modal-open');
    this.renderUpgradeCards();
    this.upgradeModal.classList.remove('hidden');
  }

  private openGlossaryModal(): void {
    this.modalPausedGame = true;
    this.callbacks.onSetPaused(true);
    this.uiLayer.classList.add('modal-open');
    this.glossaryModal.classList.remove('hidden');
  }

  private closeOverlayModals(): void {
    this.upgradeModal.classList.add('hidden');
    this.glossaryModal.classList.add('hidden');
    this.uiLayer.classList.remove('modal-open');
    if (this.modalPausedGame) {
      this.modalPausedGame = false;
      this.callbacks.onSetPaused(false);
    }
  }

  private renderUpgradeCards(): void {
    if (!this.lastSnapshot) return;
    const snap = this.lastSnapshot;
    this.upgradeCoinLabel.textContent = `${snap.coins} Coin`;
    this.upgradeGrid.innerHTML = '';

    for (const cfg of UPGRADE_CONFIGS) {
      const level = snap.upgrades[cfg.id];
      const maxed = level >= cfg.maxLevel;
      const cost = maxed ? 0 : cfg.costs[level];
      const canAfford = !maxed && snap.coins >= cost;

      const card = document.createElement('div');
      card.className = 'upgrade-item';
      card.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <h3>${cfg.name}</h3>
            <span class="stat-label">Lv ${level} / ${cfg.maxLevel}</span>
          </div>
          <p class="upgrade-desc">${cfg.description}</p>
          <div class="upgrade-rw" style="margin-top:6px;">Real-World: ${cfg.realWorld}</div>
        </div>
        <div class="upgrade-foot">
          <span class="stat-value" style="font-size:16px;">${maxed ? 'MAXED' : `${cost} Coin`}</span>
          <button class="btn-parchment ${canAfford ? 'btn-emerald' : ''}" type="button" ${canAfford ? '' : 'disabled'}>
            ${maxed ? 'Equipped' : 'Upgrade'}
          </button>
        </div>
      `;

      const btn = card.querySelector('button')!;
      btn.addEventListener('click', () => {
        this.callbacks.onBuyUpgrade(cfg.id);
      });

      this.upgradeGrid.appendChild(card);
    }
  }

  private populateGlossary(): void {
    this.glossaryList.innerHTML = '';
    for (const item of GLOSSARY_ITEMS) {
      const el = document.createElement('div');
      el.className = 'glossary-entry';
      el.innerHTML = `<strong>${item.term}</strong><p>${item.definition}</p>`;
      this.glossaryList.appendChild(el);
    }
  }

  public showEndScreen(data: {
    result: 'victory' | 'gameover';
    score: number;
    deliveries: number;
    totalCoinsEarned: number;
    cratesRescued: number;
  }): void {
    this.eduModal.classList.add('hidden');
    this.upgradeModal.classList.add('hidden');
    this.glossaryModal.classList.add('hidden');
    this.tutBanner.classList.add('hidden');
    this.uiLayer.classList.add('modal-open');

    if (data.result === 'victory') {
      this.endCrest.textContent = 'Blockade Broken • 1429';
      this.endCrest.style.background = '#2d6a4f';
      this.endTitle.textContent = 'Orléans Resupplied!';
      this.endBody.textContent =
        'Brilliant logistics, Supply Coordinator! By timing Loire tailwinds, steering around river hazards, and screening the bastilles, your convoys filled Orléans’ granaries and lifted the siege.';
    } else {
      this.endCrest.textContent = 'Granary Depleted';
      this.endCrest.style.background = '#9e2a2b';
      this.endTitle.textContent = 'Siege Supply Ran Dry';
      this.endBody.textContent =
        'Orléans ran out of grain reserves before enough convoys arrived. Try launching barges during green East Tailwinds, sending Escort Ferries to screen bastilles, and upgrading Oak Hulls early!';
    }

    this.endDeliveries.textContent = String(data.deliveries);
    this.endCoins.textContent = String(data.totalCoinsEarned);
    this.endCrates.textContent = String(data.cratesRescued);
    this.endModal.classList.remove('hidden');
  }

  public updateHud(snap: HudSnapshot): void {
    this.lastSnapshot = snap;

    // Granary meter
    const pct = Math.round(snap.granary);
    this.granaryText.textContent = `${pct}%`;
    this.granaryFill.style.width = `${pct}%`;
    this.granaryFill.className = 'meter-fill' + (pct <= 25 ? ' danger' : pct <= 50 ? ' warn' : '');

    // Quota & Coins
    this.quotaText.textContent = `${snap.deliveries} / ${snap.quota}`;
    this.coinText.textContent = `${snap.coins} Coin`;

    // Weather / Hazard pill
    this.weatherPill.className = 'parchment-panel weather-pill interactive';
    if (snap.hazard === 'fog') {
      this.weatherPill.classList.add('hazard-fog');
      this.weatherIcon.textContent = '🌫';
      this.weatherText.textContent = `Fog Bank (${Math.ceil(snap.hazardTimer)}s)`;
    } else if (snap.hazard === 'flood') {
      this.weatherPill.classList.add('hazard-flood');
      this.weatherIcon.textContent = '🌊';
      this.weatherText.textContent = `Snowmelt Flood (${Math.ceil(snap.hazardTimer)}s)`;
    } else {
      this.weatherIcon.textContent = '☀';
      this.weatherText.textContent = 'Clear River';
    }

    this.upgradeDot.classList.toggle('hidden', !snap.canAffordAnyUpgrade);
    this.btnPause.textContent = snap.paused ? '▶' : '⏸';

    // Wind-Vane Dial
    this.windNeedle.setAttribute('transform', `rotate(${Math.round(snap.wind.angleDeg)} 50 50)`);
    this.windForecastNeedle.setAttribute('transform', `rotate(${Math.round(snap.wind.nextAngleDeg)} 50 50)`);
    this.windBadge.className = `wind-status-badge ${snap.wind.category}`;
    this.windBadge.textContent =
      snap.wind.category === 'tailwind'
        ? 'Tailwind — Sail!'
        : snap.wind.category === 'crosswind'
          ? 'Crosswind — Steady'
          : 'Headwind — Hold!';

    this.windDetail.textContent = `${snap.wind.label} (${snap.wind.strength.toFixed(1)}×)`;
    this.windForecast.textContent = `Next shift in ${Math.max(1, Math.ceil(snap.wind.timeToShift))}s`;

    // Lane selection
    this.laneButtons.forEach((btn) => {
      const lane = Number(btn.dataset.lane ?? '1');
      btn.classList.toggle('active', lane === snap.selectedLane);
    });

    // Dispatch buttons
    this.btnGrain.disabled = snap.grainCooldown > 0 || snap.paused;
    this.btnLivestock.disabled = snap.livestockCooldown > 0 || snap.coins < 15 || snap.paused;

    this.btnOverload.classList.toggle('active', snap.overloadEnabled);
    this.btnOverload.setAttribute('aria-pressed', String(snap.overloadEnabled));
    this.overloadCheck.textContent = snap.overloadEnabled ? '☑' : '☐';

    this.btnEscort.disabled = snap.escortCooldown > 0 || snap.paused;
    this.escortBtnSub.textContent =
      snap.escortCooldown > 0
        ? `Recharging (${Math.ceil(snap.escortCooldown)}s)`
        : 'Ready • Screens Bastille';

    if (!this.upgradeModal.classList.contains('hidden')) {
      this.renderUpgradeCards();
    }
  }

  private updateMuteButton(): void {
    this.btnMute.textContent = gameAudio.isMuted() ? '🔇' : '🔊';
  }
}
