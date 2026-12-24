import Phaser from 'phaser';
import { loadState, saveState, registerAutoSave } from '@pillowfort/web-kit/platform';
import { Simulation } from './systems/Simulation';
import { AudioSystem } from './systems/AudioSystem';
import { GameScene } from './scenes/GameScene';
import { HudController } from './ui/HudController';

const HIGH_SCORE_KEY = 'ming_beacon_high_score';

async function bootstrap(): Promise<void> {
  // Wait for local OFL Spectral font to load before rendering canvas text
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready.catch(() => undefined);
  }

  const sim = new Simulation();
  const audio = new AudioSystem();
  const scene = new GameScene();
  scene.attachSystems(sim, audio);

  // Hydrate lifetime high score safely via @pillowfort/web-kit/platform
  const savedHigh = await loadState<number>(HIGH_SCORE_KEY, 0);
  sim.setHighScore(Number.isFinite(savedHigh) ? savedHigh : 0);

  let lastSavedHigh = sim.highScore;
  sim.on('stateChange', (snap) => {
    if (snap.highScore > lastSavedHigh) {
      lastSavedHigh = snap.highScore;
      void saveState(HIGH_SCORE_KEY, lastSavedHigh);
    }
  });

  registerAutoSave(() => ({ [HIGH_SCORE_KEY]: sim.highScore }), { intervalMs: 15000 });

  const startGame = () => {
    sim.startNewGame(false);
  };

  const restartGame = () => {
    sim.startNewGame(true);
  };

  new HudController(sim, audio, startGame, restartGame);

  const container = document.getElementById('game-container')!;
  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: container,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1b242d',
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

  const phaserGame = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  phaserGame.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & state inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause() {
      sim.pause();
    },
    resume() {
      sim.resume();
    },
    startGame,
    restartGame,
  };
}

void bootstrap();
