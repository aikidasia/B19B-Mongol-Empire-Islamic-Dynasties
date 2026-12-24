import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { WagenburgScene } from './scenes/WagenburgScene';
import { UIController } from './ui';
import { gameAudio } from './audio';
import { SaveData, ToolMode } from './types';

const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  bestScore: 0,
  wavesBest: 0,
  tutorialDone: false,
};

async function bootstrap(): Promise<void> {
  // Wait for bundled OFL fonts before rendering canvas labels
  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => {});
  }

  // Preload audio buffers in background
  void gameAudio.preload();

  const ui = new UIController();
  ui.setSceneReady(false);

  // Hydrate persistent save data
  const saved = await loadState<SaveData>('wagenburg_save_v1', DEFAULT_SAVE);
  let bestScore = Number.isFinite(saved?.bestScore) ? saved.bestScore : 0;
  let wavesBest = Number.isFinite(saved?.wavesBest) ? saved.wavesBest : 0;
  ui.setBestScore(bestScore);

  const scene = new WagenburgScene();
  scene.ui = ui;
  scene.onScoreSaved = (score: number, wave: number) => {
    const nextBest = Math.max(bestScore, score);
    const nextWave = Math.max(wavesBest, wave);
    if (nextBest > bestScore || nextWave > wavesBest) {
      bestScore = nextBest;
      wavesBest = nextWave;
      ui.setBestScore(bestScore);
      void saveState<SaveData>('wagenburg_save_v1', {
        schemaVersion: 1,
        bestScore,
        wavesBest,
        tutorialDone: true,
      });
    }
  };

  // Wire UI events -> Scene
  ui.on('start-game', () => scene.startNewGame());
  ui.on('restart-game', () => scene.startNewGame());
  ui.on('select-tool', (tool: ToolMode) => scene.setTool(tool));
  ui.on('start-wave', () => scene.startWave());
  ui.on('trigger-counter', () => scene.triggerCounterAttack());
  ui.on('toggle-arcs', () => scene.toggleArcs());
  ui.on('skip-tutorial', () => scene.skipTutorial());
  ui.on('rotate-selected', (delta: number) => scene.rotateSelectedWagon(delta));
  ui.on('begin-redeploy', () => scene.beginRedeploySelected());
  ui.on('repair-selected', () => scene.repairSelectedWagon());
  ui.on('salvage-selected', () => scene.salvageSelectedWagon());
  ui.on('modal-open', (open: boolean) => scene.setModalOpen(open));

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#dfd0ae',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [scene],
  };

  const game = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    game.canvas?.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });
  });

  // Expose deterministic window.game handle for playtesting & debugging
  window.game = {
    get state() {
      return scene.getDebugState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
      }
    },
    pause() {
      scene.manualPaused = true;
    },
    resume() {
      scene.manualPaused = false;
    },
    startGame() {
      document.getElementById('btn-play-start')?.click();
    },
    startWave() {
      scene.startWave();
    },
  };
}

void bootstrap();
