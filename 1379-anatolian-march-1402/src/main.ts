import Phaser from 'phaser';
import { SoundController } from './audio/SoundController';
import { Simulation } from './engine/Simulation';
import { MapScene } from './scenes/MapScene';
import { HudController } from './ui/HudController';
import type { ActionType } from './types';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const sim = new Simulation();
  const sound = new SoundController();
  void sound.preload();

  sim.on('sfx', (key: string) => sound.playSfx(key));

  const mapScene = new MapScene();
  mapScene.setSimulation(sim);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#23180f',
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
  game.events.once(Phaser.Core.Events.READY, () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Unlock audio on first user pointer gesture anywhere
  const unlockOnce = () => {
    sound.unlockAndStartBgm();
    window.removeEventListener('pointerdown', unlockOnce);
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });

  // Mount HTML/CSS diegetic HUD controller
  new HudController(sim, sound);

  // Register typed window.game handle for deterministic inspection and playtesting
  window.game = {
    get state() {
      const s = sim.state;
      const pos = mapScene.getPlayerScreenPos();
      return {
        screen: s.screen,
        score: s.score,
        lives: s.endurance > 0 && s.water > 0 ? 1 : 0,
        day: s.day,
        week: s.week,
        phase: s.phase,
        water: s.water,
        endurance: s.endurance,
        morale: s.morale,
        weather: s.weather,
        currentNodeId: s.currentNodeId,
        outcome: s.outcome,
        player: { x: pos.x, y: pos.y, nodeId: s.currentNodeId },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        mapScene.update(i * 16.67, 16.67);
      }
    },
    pause() {
      sim.setPaused(true);
      game.scene.pause('MapScene');
    },
    resume() {
      sim.setPaused(false);
      game.scene.resume('MapScene');
    },
    startCampaign() {
      sound.unlockAndStartBgm();
      sim.startCampaign(false);
    },
    selectNode(nodeId: string) {
      sim.selectNode(nodeId);
    },
    executeAction(actionType: ActionType, targetNodeId?: string) {
      return sim.executeAction(actionType, targetNodeId);
    },
    toggleCompareRoutes() {
      sim.toggleCompareRoutes();
    },
    dismissPopup() {
      sim.dismissPopup(true);
    },
  };
}

void bootstrap();
