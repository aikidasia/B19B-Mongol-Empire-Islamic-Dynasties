import Phaser from 'phaser';
import { CanalSimulation } from './simulation';
import { CanalScene } from './scenes/CanalScene';
import { HudController } from './ui/HudController';
import { GameAudio } from './audio';
import { BargeType, EdgeId, LockId, NodeId } from './types';

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback fonts if font loading fails
    }
  }

  const audio = new GameAudio();
  const sim = new CanalSimulation();
  const canalScene = new CanalScene();
  canalScene.attach(sim, audio);

  const hud = new HudController(sim, audio);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    backgroundColor: '#F4EFE6',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [canalScene],
  });

  // WebGL context loss resilience
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        sim.setPaused(true);
      });
      canvas.addEventListener('webglcontextrestored', () => {
        if (!sim.activeConcept) {
          sim.setPaused(false);
        }
      });
    }
  });

  // Keyboard shortcuts for desktop players
  window.addEventListener('keydown', (e) => {
    if (sim.screen !== 'playing') return;
    if (e.key === '1') {
      sim.setSelectedBarge('light');
    } else if (e.key === '2') {
      sim.setSelectedBarge('heavy');
    } else if (e.key === ' ' || e.key === 'p' || e.key === 'P') {
      if (sim.activeConcept) {
        sim.dismissConcept();
      } else {
        sim.togglePause();
      }
      e.preventDefault();
    } else if (e.key === 'f' || e.key === 'F') {
      sim.toggleSpeed();
    } else if (e.key === 'Enter' && sim.activeConcept) {
      sim.dismissConcept();
    }
  });

  // Deterministic window.game handle for playtesting & debugging
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      hud.render();
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startCampaign(withTutorial = true) {
      sim.startCampaign(withTutorial);
    },
    dispatchToCity(cityId: NodeId, bargeType?: BargeType) {
      return sim.dispatchToCity(cityId, bargeType);
    },
    cycleLock(lockId: LockId) {
      return sim.cycleLock(lockId);
    },
    dredgeCanal(edgeId: EdgeId) {
      return sim.dredgeCanal(edgeId);
    },
    dismissConcept() {
      sim.dismissConcept();
    },
    skipTutorial() {
      sim.skipTutorial();
    },
  };
}

void bootstrap();
