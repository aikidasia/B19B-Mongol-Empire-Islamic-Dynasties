import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { LedgerAudio } from './audio';
import { TUTORIAL_STEPS } from './content';
import { SaharaMapCanvas } from './mapCanvas';
import {
  advanceCycle,
  createInitialState,
  deployEmergencyReserves,
  setExchangePolicy,
  setGradualRelease,
  setTariff,
} from './simulation';
import type { ExchangePolicy, GameState, HubId } from './types';
import { LedgerUI } from './ui';

const AUTO_ADVANCE_INTERVAL_SEC = 4.5;
const BEST_SCORE_KEY = 'gold_salt_best_score';

class GoldSaltLedgerApp {
  private state: GameState;
  private audio: LedgerAudio;
  private map: SaharaMapCanvas;
  private ui: LedgerUI;
  private autoTimer = 0;
  private lastFrameMs = 0;

  constructor() {
    this.state = createInitialState(0, true);
    this.audio = new LedgerAudio();

    const mapCanvas = document.getElementById('map-canvas') as HTMLCanvasElement;
    this.map = new SaharaMapCanvas(mapCanvas, (hubId) =>
      this.handleSelectHub(hubId),
    );

    this.ui = new LedgerUI({
      onStartGame: () => this.startGame(),
      onAdvanceCycle: () => this.handleAdvanceCycle(),
      onToggleAuto: () => this.handleToggleAuto(),
      onTariffChange: (rate) => this.handleTariffChange(rate),
      onExchangeChange: (policy) => this.handleExchangeChange(policy),
      onGradualToggle: () => this.handleGradualToggle(),
      onGradualRateChange: (rate) => this.handleGradualRateChange(rate),
      onDeployEmergency: () => this.handleDeployEmergency(),
      onToggleMute: () => this.handleToggleMute(),
      onToggleGlossary: (open) => this.handleToggleGlossary(open),
      onReplayTutorial: () => this.handleReplayTutorial(),
      onTutorialStep: (delta) => this.handleTutorialStep(delta),
      onTutorialSkip: () => this.handleTutorialSkip(),
      onConceptAction: (runAction) => this.handleConceptAction(runAction),
      onCloseHubCallout: () => this.handleSelectHub(null),
      onPlayAgain: () => this.handlePlayAgain(),
    });

    this.registerWindowHandle();
    this.bindKeyboard();
    this.bindResize();

    void this.bootstrap();
  }

  private async bootstrap(): Promise<void> {
    await this.audio.init();
    const savedBest = await loadState<number>(BEST_SCORE_KEY, 0);
    if (Number.isFinite(savedBest) && savedBest > this.state.bestScore) {
      this.state.bestScore = savedBest;
    }

    // Wait for offline OFL fonts before first canvas text paint
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
        // Fallback fonts still render safely
      }
    }

    this.map.resize();
    this.renderAll();

    this.lastFrameMs = performance.now();
    requestAnimationFrame((now) => this.loop(now));
  }

  private bindResize(): void {
    const onResize = () => {
      this.map.resize();
      this.ui.render(this.state, this.audio.isMuted());
    };
    window.addEventListener('resize', onResize);
  }

  private bindKeyboard(): void {
    window.addEventListener('keydown', (ev) => {
      if (ev.key === 'm' || ev.key === 'M') {
        this.handleToggleMute();
        return;
      }
      if (ev.key === 'g' || ev.key === 'G') {
        if (this.state.screen === 'playing') {
          this.handleToggleGlossary(!this.state.glossaryOpen);
        }
        return;
      }
      if (ev.key === 'Escape') {
        if (this.state.glossaryOpen) {
          this.handleToggleGlossary(false);
        } else if (this.state.selectedHubId) {
          this.handleSelectHub(null);
        }
        return;
      }
      if (ev.key === ' ' || ev.key === 'Enter') {
        if (this.state.screen === 'title') {
          ev.preventDefault();
          this.startGame();
        } else if (
          this.state.screen === 'playing' &&
          !this.state.tutorialActive &&
          !this.state.activePopup &&
          !this.state.glossaryOpen
        ) {
          // Don't hijack focused buttons/sliders
          const activeTag = document.activeElement?.tagName;
          if (activeTag !== 'BUTTON' && activeTag !== 'INPUT') {
            ev.preventDefault();
            this.handleAdvanceCycle();
          }
        }
      }
    });
  }

  private registerWindowHandle(): void {
    window.game = {
      state: this.buildPublicState(),
      sim: (seconds: number) => this.simulateSeconds(seconds),
      pause: () => {
        this.state.paused = true;
      },
      resume: () => {
        this.state.paused = false;
      },
      start: () => this.startGame(),
      advanceCycle: () => this.handleAdvanceCycle(),
      skipTutorial: () => this.handleTutorialSkip(),
    };
  }

  private buildPublicState() {
    return {
      screen: this.state.screen,
      score: this.state.score,
      lives: this.state.lives,
      cycle: this.state.cycle,
      bullion: this.state.bullion,
      inflation: this.state.inflation,
      goldSaltRatio: this.state.goldSaltRatio,
      diplomacy: Math.round(this.state.diplomacy),
      tariffRate: this.state.tariffRate,
      gradualReleaseEnabled: this.state.gradualReleaseEnabled,
      sandstormActive: this.state.sandstorm.active,
      tutorialActive: this.state.tutorialActive,
      outcome: this.state.outcome,
      player: {
        role: 'Chief Treasury Warden',
        hub: this.state.selectedHubId,
      },
    };
  }

  private syncPublicState(): void {
    if (window.game) {
      window.game.state = this.buildPublicState();
    }
  }

  private startGame(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playCelebration();
    if (this.state.screen === 'title') {
      this.state.screen = 'playing';
      this.renderAll();
    }
  }

  private handlePlayAgain(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playClick();
    const best = this.state.bestScore;
    this.state = createInitialState(best, false);
    this.state.screen = 'playing';
    this.autoTimer = 0;
    this.renderAll();
  }

  private handleAdvanceCycle(): void {
    if (this.state.screen !== 'playing') return;
    if (this.state.tutorialActive) {
      this.state.tutorialActive = false;
    }
    this.audio.unlockAndStartBgm();

    const result = advanceCycle(this.state);
    this.autoTimer = 0;
    this.map.spawnCycleBurst(this.state);

    if (result.gameEnded) {
      if (this.state.outcome === 'victory') {
        this.audio.playCelebration();
      } else {
        this.audio.playWarning();
      }
      void saveState(BEST_SCORE_KEY, this.state.bestScore);
    } else if (result.sandstormTriggered) {
      this.audio.playSandstorm();
    } else if (result.hajjOccurred) {
      if (this.state.hajj.lastResult === 'gradual_success') {
        this.audio.playCelebration();
      } else {
        this.audio.playWarning();
      }
    } else if (result.inflationWarning) {
      this.audio.playWarning();
    } else {
      this.audio.playCaravanBell();
    }

    this.renderAll();
  }

  private handleToggleAuto(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playClick();
    this.state.autoAdvance = !this.state.autoAdvance;
    this.autoTimer = 0;
    this.renderAll();
  }

  private handleTariffChange(rate: number): void {
    this.audio.unlockAndStartBgm();
    setTariff(this.state, rate);
    this.audio.playClick();
    this.renderAll();
  }

  private handleExchangeChange(policy: ExchangePolicy): void {
    this.audio.unlockAndStartBgm();
    setExchangePolicy(this.state, policy);
    this.audio.playCoin();
    this.renderAll();
  }

  private handleGradualToggle(): void {
    this.audio.unlockAndStartBgm();
    setGradualRelease(this.state, !this.state.gradualReleaseEnabled);
    this.audio.playCoin();
    this.renderAll();
  }

  private handleGradualRateChange(rate: number): void {
    this.audio.unlockAndStartBgm();
    setGradualRelease(this.state, true, rate);
    this.audio.playClick();
    this.renderAll();
  }

  private handleDeployEmergency(): void {
    this.audio.unlockAndStartBgm();
    const res = deployEmergencyReserves(this.state);
    if (res.ok) {
      this.audio.playCelebration();
      this.map.spawnCycleBurst(this.state);
    } else {
      this.audio.playWarning();
    }
    this.renderAll();
  }

  private handleToggleMute(): void {
    this.audio.toggleMute();
    this.renderAll();
  }

  private handleToggleGlossary(open: boolean): void {
    this.audio.unlockAndStartBgm();
    this.audio.playClick();
    this.state.glossaryOpen = open;
    this.renderAll();
  }

  private handleReplayTutorial(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playClick();
    this.state.tutorialActive = true;
    this.state.tutorialStepIndex = 0;
    this.state.glossaryOpen = false;
    this.renderAll();
  }

  private handleTutorialStep(delta: number): void {
    this.audio.unlockAndStartBgm();
    this.audio.playClick();
    const next = this.state.tutorialStepIndex + delta;
    if (next >= TUTORIAL_STEPS.length) {
      this.state.tutorialActive = false;
      this.audio.playCelebration();
    } else {
      this.state.tutorialStepIndex = Math.max(0, next);
    }
    this.renderAll();
  }

  private handleTutorialSkip(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playClick();
    this.state.tutorialActive = false;
    this.renderAll();
  }

  private handleConceptAction(runAction: boolean): void {
    this.audio.unlockAndStartBgm();
    const popup = this.state.activePopup;
    this.state.activePopup = null;
    if (popup && runAction) {
      if (popup.actionType === 'enable_gradual') {
        setGradualRelease(this.state, true, 90);
        this.audio.playCoin();
      } else if (popup.actionType === 'deploy_emergency') {
        const res = deployEmergencyReserves(this.state);
        if (res.ok) this.audio.playCelebration();
      } else {
        this.audio.playClick();
      }
    } else {
      this.audio.playClick();
    }
    this.renderAll();
  }

  private handleSelectHub(hubId: HubId | null): void {
    this.audio.unlockAndStartBgm();
    if (hubId !== this.state.selectedHubId) {
      this.audio.playClick();
    }
    this.state.selectedHubId = hubId;
    this.renderAll();
  }

  private renderAll(): void {
    this.syncPublicState();
    this.ui.render(this.state, this.audio.isMuted());
    this.map.resize();
    this.map.render(this.state);
  }

  private stepSimulation(dt: number): void {
    if (this.state.paused) return;
    this.map.update(dt, this.state);

    if (
      this.state.screen === 'playing' &&
      this.state.autoAdvance &&
      !this.state.tutorialActive &&
      !this.state.activePopup &&
      !this.state.glossaryOpen
    ) {
      this.autoTimer += dt;
      if (this.autoTimer >= AUTO_ADVANCE_INTERVAL_SEC) {
        this.autoTimer = 0;
        this.handleAdvanceCycle();
      }
    }
  }

  private simulateSeconds(seconds: number): void {
    const step = 1 / 60;
    let remaining = Math.max(0, seconds);
    while (remaining > 0) {
      const dt = Math.min(step, remaining);
      this.stepSimulation(dt);
      remaining -= dt;
    }
    this.map.render(this.state);
    this.syncPublicState();
  }

  private loop(nowMs: number): void {
    const dt = Math.min(0.1, Math.max(0, (nowMs - this.lastFrameMs) / 1000));
    this.lastFrameMs = nowMs;

    this.stepSimulation(dt);
    this.map.render(this.state);

    requestAnimationFrame((t) => this.loop(t));
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new GoldSaltLedgerApp();
});
