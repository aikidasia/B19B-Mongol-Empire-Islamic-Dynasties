import Phaser from 'phaser';
import { SoundManager } from './audio/soundManager';
import { MapScene } from './scenes/MapScene';
import { FleetSimulation } from './simulation/fleetSim';
import { OrderScope, ShipOrder } from './types';
import { HudController } from './ui/hudController';

async function bootstrap(): Promise<void> {
  // Ensure offline @font-face typography is loaded before canvas text renders
  try {
    await document.fonts.ready;
  } catch {
    // proceed
  }

  const sim = new FleetSimulation();
  const sound = new SoundManager();
  sound.preload().catch(() => {});

  const mapScene = new MapScene();
  mapScene.bindSimulation(sim);

  const hud = new HudController(sim, sound);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#0b132b',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR'
    },
    scene: [mapScene]
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & debugging
  const buildState = () => {
    const snap = sim.getSnapshot();
    const sel = sim.ships.find((s) => s.id === snap.selectedShipId) ?? sim.ships[0];
    return {
      screen: snap.screen,
      score: snap.score,
      lives: snap.shipsAfloat,
      phase: snap.phaseIndex + 1,
      shipsAfloat: snap.shipsAfloat,
      forecastAccuracy: snap.forecastAccuracy,
      paused: snap.paused,
      player: {
        x: sel ? Math.round(sel.x) : 0,
        y: sel ? Math.round(sel.y) : 0,
        selectedShipId: snap.selectedShipId
      }
    };
  };

  window.game = {
    get state() {
      return buildState();
    },
    sim(seconds: number) {
      if (sim.screen === 'title') {
        sim.startRun(true);
      } else if (sim.tutorialActive) {
        sim.skipTutorial();
      }
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        if (sim.activeConcept) {
          sim.dismissConcept();
        }
        sim.step(dt, true);
      }
      hud.render(sim.getSnapshot());
    },
    pause() {
      sim.setSpeed(0);
    },
    resume() {
      sim.setSpeed(sim.speedMultiplier || 1);
    },
    start(skipTutorial = false) {
      sound.unlockAndStartBgm();
      sim.startRun(skipTutorial);
    },
    restart() {
      sim.startRun(true);
    },
    issueOrder(order: ShipOrder, scope?: OrderScope) {
      sim.issueOrder(order, scope);
    },
    calibrateBarometer() {
      sim.calibrateBarometer();
    },
    alignCompass() {
      sim.alignCompass();
    },
    toggleCurrents() {
      sim.toggleCurrentsOverlay();
    }
  };
}

bootstrap();
