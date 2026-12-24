import Phaser from 'phaser';
import {
  deleteState,
  loadState,
  registerAutoSave,
  saveState,
} from '@pillowfort/web-kit/platform';
import { SoundManager } from './audio/SoundManager';
import { OceanChartScene } from './scenes/OceanChartScene';
import { TradeSim } from './sim/TradeSim';
import type { SimSnapshot } from './types';
import { HudController } from './ui/HudController';

const SAVE_KEY = 'monsoon_dhow_save_v1';
const BEST_KEY = 'monsoon_dhow_best_wealth';

async function boot(): Promise<void> {
  // Wait for curated offline fonts to load before rendering canvas text
  try {
    await document.fonts.ready;
  } catch {
    // Continue gracefully if FontFaceSet unavailable
  }

  const sim = new TradeSim();
  const sound = new SoundManager();
  void sound.preload();

  let activeScene: OceanChartScene | null = null;
  let savedRun: Partial<SimSnapshot> | null = null;

  const hud = new HudController({
    sim,
    sound,
    getScene: () => activeScene,
    onRequestContinue: () => {
      if (savedRun) {
        sim.hydrateFromSave(savedRun);
      } else {
        sim.startNewGame();
      }
    },
    onRequestFreshRun: () => {
      void deleteState(SAVE_KEY);
      savedRun = null;
      hud.setHasSave(false);
      sim.startNewGame();
    },
  });

  // Load persisted state via Pillowfort platform storage
  try {
    const [loadedSave, loadedBest] = await Promise.all([
      loadState<Partial<SimSnapshot> | null>(SAVE_KEY, null),
      loadState<number>(BEST_KEY, 350),
    ]);
    if (typeof loadedBest === 'number' && Number.isFinite(loadedBest)) {
      sim.bestWealth = Math.max(sim.bestWealth, loadedBest);
    }
    if (loadedSave && typeof loadedSave === 'object' && Array.isArray(loadedSave.dhows)) {
      savedRun = loadedSave;
      hud.setHasSave(true);
    }
  } catch {
    // Fallback cleanly with fresh state
  }

  // Auto-save on tab close & periodically during active play
  registerAutoSave(
    () => {
      if (sim.screen !== 'playing') return undefined;
      return {
        [SAVE_KEY]: sim.getSnapshot(),
        [BEST_KEY]: Math.max(sim.bestWealth, sim.coins),
      };
    },
    { intervalMs: 12000 }
  );

  // Save discrete milestones (voyage arrival, annual fair)
  sim.on('dhowArrived', () => {
    void saveState(BEST_KEY, Math.max(sim.bestWealth, sim.coins));
  });
  sim.on('annualFair', () => {
    void saveState(SAVE_KEY, sim.getSnapshot());
    void saveState(BEST_KEY, Math.max(sim.bestWealth, sim.coins));
  });

  // Create Phaser 4 Scene & Game
  const chartScene = new OceanChartScene();
  chartScene.configure({
    sim,
    onPortSelected: (portId) => hud.handlePortClick(portId),
    onDhowSelected: (dhowId) => hud.handleDhowClick(dhowId),
    onBeaconClicked: (portId) => hud.handleBeaconClick(portId),
    onReady: () => {
      activeScene = chartScene;
    },
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#0d4554',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [chartScene],
  });

  // WebGL context loss safeguard
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sim.setPaused(true);
  });
  game.canvas?.addEventListener('webglcontextrestored', () => {
    sim.setPaused(false);
  });

  // Expose deterministic window.game handle for playtesting & debugging
  const syncWindowState = () => {
    const snap = sim.getSnapshot();
    if (!window.game) return;
    window.game.state.screen = snap.screen;
    window.game.state.score = snap.coins;
    window.game.state.lives = snap.dhows.length;
    window.game.state.player = {
      coins: snap.coins,
      reputation: snap.reputation,
      year: snap.year,
      season: snap.season,
      dhows: snap.dhows.length,
    };
  };

  window.game = {
    state: {
      screen: sim.screen,
      score: sim.coins,
      lives: sim.dhows.length,
      player: {
        coins: sim.coins,
        reputation: sim.reputation,
        year: sim.year,
        season: sim.season,
        dhows: sim.dhows.length,
      },
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      syncWindowState();
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    start() {
      sound.unlockAndStartBgm();
      sim.startNewGame();
    },
  };

  sim.on('stateChanged', syncWindowState);
  syncWindowState();
}

void boot();
