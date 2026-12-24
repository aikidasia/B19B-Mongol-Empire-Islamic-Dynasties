import Phaser from 'phaser';
import { CrecyAudio } from './audio';
import { CrecyScene } from './scenes/CrecyScene';
import { CrecyUI } from './ui';
import type { GameHandle } from './types';

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Continue if FontFaceSet is unavailable
  }

  const audio = new CrecyAudio();
  audio.preload();

  const scene = new CrecyScene();
  const ui = new CrecyUI(scene, audio);

  scene.configure(audio, {
    onStateChange: (snapshot) => {
      ui.renderState(snapshot);
    },
    onToast: (msg) => {
      ui.showToast(msg);
    },
    onRunEnded: (victory, snapshot) => {
      ui.showEndReport(victory, snapshot);
    },
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#eadbc0',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (ev) => {
        ev.preventDefault();
        scene.setPaused(true);
      });
      canvas.addEventListener('webglcontextrestored', () => {
        scene.setPaused(false);
      });
    }
  });

  const handle: GameHandle = {
    get state() {
      return scene.getStateSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
      }
    },
    pause() {
      scene.setPaused(true);
    },
    resume() {
      scene.setPaused(false);
    },
    startGame() {
      scene.startGame();
    },
    restartGame() {
      scene.restartGame();
    },
    fireVolley() {
      return scene.fireVolley();
    },
    setAim(angleDeg: number, drawWeightLb: number) {
      scene.setAim(angleDeg, drawWeightLb);
    },
    setSupplyRate(mode) {
      scene.setSupplyRate(mode);
    },
    deployTent() {
      return scene.deployTent();
    },
    dismissPopup() {
      scene.dismissPopup();
    },
    advanceTutorial() {
      scene.advanceTutorial();
    },
    skipTutorial() {
      scene.skipTutorial();
    },
  };

  window.game = handle;
}

boot();
