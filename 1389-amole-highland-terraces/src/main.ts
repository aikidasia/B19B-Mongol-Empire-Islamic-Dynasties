import Phaser from 'phaser';
import { HighlandScene } from './scenes/HighlandScene';
import { HighlandAudio } from './systems/audio';
import { HighlandSim } from './systems/simulation';
import { OverlayUI } from './ui/OverlayUI';
import type { ActiveEventType, CropType } from './types';

async function bootstrap(): Promise<void> {
  // Wait for offline @font-face typography before drawing Phaser canvas text
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fallback cleanly if font API unavailable
    }
  }

  const sim = new HighlandSim();
  const audio = new HighlandAudio();
  const ui = new OverlayUI(sim, audio);

  await Promise.all([sim.initStorage(), audio.preload()]);

  sim.on('sfx', (key) => {
    audio.play(key);
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1f2b1e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      roundPixels: false,
    },
    scene: [HighlandScene],
  });

  // Start scene with injected sim & selection callback
  game.scene.start('HighlandScene', {
    sim,
    onSelectTarget: (target: { type: 'plot' | 'granary' | 'pass' | 'archive'; id?: number }) => {
      ui.selectTarget(target);
    },
  });

  game.events.once('scene-ready', () => {
    ui.markSceneReady();
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & debugging
  const getExposedState = () => ({
    screen: sim.state.screen,
    score: Math.floor(sim.state.score),
    lives: Math.max(0, Math.ceil(sim.state.stability / 34)),
    player: { x: 1024, y: 512 },
    amole: Math.floor(sim.state.amole),
    granary: Math.floor(sim.state.granary),
    year: sim.state.year,
    season: sim.state.season,
    archiveTier: sim.state.archiveTier,
    stability: Math.round(sim.state.stability),
  });

  window.game = {
    get state() {
      return getExposedState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt, true);
      }
      ui.renderAll();
    },
    pause() {
      sim.state.paused = true;
      ui.renderAll();
    },
    resume() {
      sim.state.paused = false;
      ui.renderAll();
    },
    startGame(skipTutorial = false) {
      sim.startNewGame(skipTutorial);
    },
    plantPlot(plotId: number, crop: CropType) {
      return sim.plantPlot(plotId, crop);
    },
    harvestAll() {
      return sim.harvestAll();
    },
    upgradeArchive() {
      return sim.upgradeArchive();
    },
    triggerEvent(ev: ActiveEventType) {
      sim.triggerEvent(ev);
    },
  };
}

void bootstrap();
