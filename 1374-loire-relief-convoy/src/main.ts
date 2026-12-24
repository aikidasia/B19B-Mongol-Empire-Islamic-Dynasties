import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { LoireScene } from './scenes/LoireScene';
import { UIController } from './ui';
import { gameAudio } from './audio';
import type { CargoType, HazardType, PersistentRecord } from './types';
import type { ContextTopic } from './education';

const DEFAULT_RECORD: PersistentRecord = {
  bestScore: 0,
  victories: 0,
  bestDeliveries: 0,
};

async function boot(): Promise<void> {
  // Wait for bundled OFL fonts before rendering canvas text
  if (document.fonts?.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    } catch {
      // Continue with fallback fonts
    }
  }

  // Preload audio buffers in background
  void gameAudio.preload();

  // Load persistent lifetime record via Pillowfort storage
  let record: PersistentRecord = { ...DEFAULT_RECORD };
  try {
    const loaded = await loadState<PersistentRecord>('loire_relief_record_v1', DEFAULT_RECORD);
    if (loaded && typeof loaded === 'object') {
      record = {
        bestScore: Number.isFinite(loaded.bestScore) ? loaded.bestScore : 0,
        victories: Number.isFinite(loaded.victories) ? loaded.victories : 0,
        bestDeliveries: Number.isFinite(loaded.bestDeliveries) ? loaded.bestDeliveries : 0,
      };
    }
  } catch {
    // Non-fatal fallback
  }

  const scene = new LoireScene();

  const ui = new UIController({
    onStartGame: (skipTutorial = false) => {
      scene.startNewRun();
      ui.showGameplayChrome();
      if (!skipTutorial) {
        ui.startOnboardingTutorial();
      }
    },
    onDispatchBarge: (type: CargoType) => {
      scene.dispatchBarge(type);
    },
    onSelectLane: (lane: number) => {
      scene.setSelectedLane(lane);
    },
    onToggleOverload: () => {
      scene.toggleOverload();
    },
    onSendEscort: () => {
      scene.dispatchEscortAuto();
    },
    onBuyUpgrade: (id) => {
      scene.buyUpgrade(id);
    },
    onSetPaused: (paused) => {
      scene.paused = paused;
      scene.emitHud();
    },
    onPlayAgain: () => {
      scene.startNewRun();
      ui.showGameplayChrome();
    },
  });

  ui.setBestRecord(record);

  scene.bus.on('hud-update', (snap) => {
    ui.updateHud(snap);
  });

  scene.bus.on('context-topic', (topic: ContextTopic) => {
    ui.showContextPrompt(topic);
  });

  scene.bus.on(
    'game-ended',
    async (data: {
      result: 'victory' | 'gameover';
      score: number;
      deliveries: number;
      totalCoinsEarned: number;
      cratesRescued: number;
    }) => {
      record = {
        bestScore: Math.max(record.bestScore, data.score),
        victories: record.victories + (data.result === 'victory' ? 1 : 0),
        bestDeliveries: Math.max(record.bestDeliveries, data.deliveries),
      };
      ui.setBestRecord(record);
      ui.showEndScreen(data);
      try {
        await saveState('loire_relief_record_v1', record);
      } catch {
        // Ignore storage errors in sandboxed runs
      }
    }
  );

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#d9c59e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  };

  const game = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        scene.paused = true;
      });
      canvas.addEventListener('webglcontextrestored', () => {
        scene.paused = false;
      });
    }
  });

  // Expose deterministic window.game handle for playtesting & debugging
  window.game = {
    get state() {
      return {
        screen: scene.screen,
        score: scene.score,
        lives: Math.ceil(scene.granary),
        granary: Math.round(scene.granary),
        deliveries: scene.deliveries,
        quota: scene.quota,
        coins: scene.coins,
        hazard: scene.hazard,
        activeBarges: scene.getActiveBargeCount(),
        paused: scene.paused,
        player: scene.getLeadBargePos(),
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
      }
      scene.emitHud();
    },
    pause() {
      scene.paused = true;
      scene.emitHud();
    },
    resume() {
      scene.paused = false;
      scene.emitHud();
    },
    startGame(skipTutorial = false) {
      scene.startNewRun();
      ui.showGameplayChrome();
      if (!skipTutorial) {
        ui.startOnboardingTutorial();
      }
    },
    dispatchBarge(type: CargoType) {
      return scene.dispatchBarge(type);
    },
    triggerHazard(type: HazardType) {
      scene.triggerHazard(type);
    },
  };
}

void boot();
