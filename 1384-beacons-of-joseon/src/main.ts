import Phaser from 'phaser';
import { MapScene } from './scenes/MapScene';
import { AudioSystem } from './systems/audioSystem';
import { GameController } from './systems/gameController';
import { HudController } from './ui/hudController';

function bootstrap(): void {
  const audio = new AudioSystem();
  const controller = new GameController(audio);
  const mapScene = new MapScene();
  mapScene.setController(controller);

  new HudController(controller, audio);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#dfd1b4',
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

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Expose deterministic window.game handle for automated playtesting
  window.game = {
    get state() {
      return controller.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        controller.sim(dt);
      }
      mapScene.redrawAll();
    },
    pause() {
      controller.paused = true;
    },
    resume() {
      controller.paused = false;
    },
    start() {
      controller.startGame();
    },
    rotateNode(nodeId: string) {
      controller.rotateNode(nodeId);
    },
    advanceMonth() {
      controller.advanceMonth();
    },
  };
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
