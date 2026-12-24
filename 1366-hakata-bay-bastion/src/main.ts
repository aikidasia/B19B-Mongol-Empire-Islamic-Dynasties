import Phaser from 'phaser';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { SoundManager } from './audio/soundManager';
import { HakataSimulation } from './game/simulation';
import { HakataMapScene } from './scenes/HakataMapScene';
import { HudController } from './ui/hudController';
import type { SaveData } from './types';

const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  highScore: 0,
  bestWave: 1,
  victories: 0,
};

async function hydrateSave(): Promise<SaveData> {
  const raw = await loadState<Partial<SaveData>>('hakata_lifetime_v1', DEFAULT_SAVE);
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_SAVE };
  return {
    schemaVersion: 1,
    highScore: Number.isFinite(raw.highScore) ? Number(raw.highScore) : 0,
    bestWave: Number.isFinite(raw.bestWave) ? Number(raw.bestWave) : 1,
    victories: Number.isFinite(raw.victories) ? Number(raw.victories) : 0,
  };
}

async function boot(): Promise<void> {
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => window.setTimeout(resolve, 400)),
    ]);
  } catch {
    // Ignore font-ready fallback errors
  }

  const sim = new HakataSimulation();
  const soundMgr = new SoundManager();
  void soundMgr.preload();

  const saveData = await hydrateSave();
  const hud = new HudController(sim, soundMgr, saveData);

  // Persist lifetime records on wave clear and campaign completion
  const persistRecords = (victory = false) => {
    const snap = sim.getSnapshot();
    const next: SaveData = {
      schemaVersion: 1,
      highScore: Math.max(saveData.highScore, snap.score),
      bestWave: Math.max(saveData.bestWave, snap.wave),
      victories: saveData.victories + (victory ? 1 : 0),
    };
    Object.assign(saveData, next);
    hud.setSaveData(saveData);
    void saveState('hakata_lifetime_v1', saveData);
  };

  sim.on('waveCleared', () => persistRecords(false));
  sim.on('gameOver', (victory) => persistRecords(victory));

  registerAutoSave(
    () => ({
      hakata_lifetime_v1: {
        ...saveData,
        highScore: Math.max(saveData.highScore, sim.score),
        bestWave: Math.max(saveData.bestWave, sim.waveIndex + 1),
      },
    }),
    { intervalMs: 15000 }
  );

  // Create Phaser 4 scene and game
  const mapScene = new HakataMapScene();
  mapScene.bindContext(sim, soundMgr);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#efe5cc',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  });

  // Handle WebGL context loss safely
  game.events.once(Phaser.Core.Events.READY, () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.style.touchAction = 'none';
      canvas.addEventListener('webglcontextlost', (ev) => {
        ev.preventDefault();
        sim.paused = true;
      });
      canvas.addEventListener('webglcontextrestored', () => {
        sim.paused = false;
      });
    }
  });

  // Expose deterministic window.game handle for playtesting & inspection
  const handle = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      sim.emitState();
    },
    pause() {
      sim.paused = true;
      sim.emitState();
    },
    resume() {
      sim.paused = false;
      sim.emitState();
    },
    startCampaign() {
      sim.startNewCampaign(false);
    },
    skipTutorial() {
      sim.skipTutorial();
    },
  };

  window.game = handle;
}

void boot();
