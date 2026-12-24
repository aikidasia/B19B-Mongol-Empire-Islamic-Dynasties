import Phaser from 'phaser';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { RelayAudio } from './game/audio';
import { MapScene } from './game/MapScene';
import { YamSimulation } from './game/simulation';
import { HudController } from './ui/HudController';

async function bootstrap(): Promise<void> {
  // Ensure offline OFL fonts are ready before rendering Canvas/Phaser text
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback serif if font API is unavailable
    }
  }

  const sim = new YamSimulation();
  const audio = new RelayAudio();
  void audio.preload();

  // Hydrate persistent high score
  const savedHigh = await loadState<number>('yam_high_score', 0);
  if (Number.isFinite(savedHigh) && savedHigh > 0) {
    sim.highScore = savedHigh;
  }

  const mapScene = new MapScene();
  mapScene.setSimulation(sim);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0b111d',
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
      canvas.addEventListener('webglcontextlost', (ev) => {
        ev.preventDefault();
      });
    }
  });

  const hud = new HudController(sim, audio, () => mapScene);

  // Persist high score on deliveries & auto-save
  sim.on('courierArrived', () => {
    void saveState('yam_high_score', sim.highScore);
  });
  registerAutoSave(() => ({ yam_high_score: sim.highScore }), { intervalMs: 15000 });

  // Expose typed window.game handle for deterministic playtesting & inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const stepDt = 1 / 30;
      let remaining = Math.max(0, seconds);
      while (remaining > 0) {
        const dt = Math.min(stepDt, remaining);
        sim.step(dt);
        remaining -= dt;
      }
      hud.render(true);
    },
    pause() {
      sim.paused = true;
      hud.render(true);
    },
    resume() {
      sim.paused = false;
      sim.wizardPaused = false;
      hud.render(true);
    },
    startGame(withTutorial = true) {
      audio.unlockAndStartBgm();
      sim.startNewGame(withTutorial);
      hud.render(true);
    },
    dispatchFirstDecree() {
      const pending = sim.decrees.find((d) => d.status === 'pending');
      if (!pending) return false;
      const ok = sim.dispatchDecree(pending.id);
      hud.render(true);
      return ok;
    },
    buildStation(nodeId: string) {
      const ok = sim.buildStation(nodeId);
      hud.render(true);
      return ok;
    },
  };
}

void bootstrap();
