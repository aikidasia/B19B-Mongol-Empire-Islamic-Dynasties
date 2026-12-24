import Phaser from 'phaser';
import { SoundManager } from './audio/soundManager';
import { AndeanScene } from './scenes/AndeanScene';
import { AndeanSimulation } from './sim/simulation';
import { DashboardUI } from './ui/DashboardUI';
import { ResourceType, TierId } from './types';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed if fonts fail to report ready
    }
  }

  const sim = new AndeanSimulation();
  const sound = new SoundManager();
  void sound.preload();

  const gameContainer = document.getElementById('game-container')!;
  const uiRoot = document.getElementById('ui-root')!;

  const phaserGame = new Phaser.Game({
    type: Phaser.AUTO,
    parent: gameContainer,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1d140e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [AndeanScene],
  });

  // Start AndeanScene with our simulation instance
  phaserGame.scene.start('AndeanScene', { sim });

  // WebGL context loss safeguard
  phaserGame.events.once('ready', () => {
    const canvas = phaserGame.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  new DashboardUI(uiRoot, sim, sound);

  // Keyboard shortcuts for desktop accessibility
  window.addEventListener('keydown', (ev) => {
    const snap = sim.getSnapshot();
    if (ev.key === 'm' || ev.key === 'M') {
      sound.unlockAndStartBgm();
      sound.toggleMute();
      sound.playClick();
    } else if (ev.key === 'h' || ev.key === 'H') {
      if (snap.screen === 'playing') {
        sound.unlockAndStartBgm();
        sound.playClick();
        sim.setGlossaryOpen(!snap.glossaryOpen);
      }
    } else if (ev.key === 'Escape') {
      if (snap.glossaryOpen) sim.setGlossaryOpen(false);
      else if (snap.activeConcept) sim.dismissConcept();
    } else if (ev.key === 'Enter' || ev.key === ' ') {
      if (snap.screen === 'title') {
        ev.preventDefault();
        sound.unlockAndStartBgm();
        sound.playKnotChime();
        sim.startNewGame(true);
      } else if (snap.screen === 'playing' && snap.activeConcept) {
        ev.preventDefault();
        sound.playKnotChime();
        sim.dismissConcept();
      } else if (snap.screen === 'playing' && !snap.glossaryOpen) {
        ev.preventDefault();
        sound.playSeasonTurn();
        sim.advanceSeason();
      }
    }
  });

  // Expose typed window.game handle for deterministic inspection & playtesting
  const handle = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const scene = phaserGame.scene.getScene('AndeanScene') as AndeanScene | undefined;
      if (scene && scene.scene.isActive()) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
      }
    },
    pause() {
      phaserGame.scene.pause('AndeanScene');
    },
    resume() {
      phaserGame.scene.resume('AndeanScene');
    },
    startGame(withTutorial = true) {
      sim.startNewGame(withTutorial);
    },
    advanceSeason() {
      sim.advanceSeason();
    },
    adjustMita(tier: TierId, delta: number) {
      return sim.adjustMita(tier, delta);
    },
    transferResource(from: TierId, to: TierId, resource: ResourceType) {
      return sim.transferResource(from, to, resource, 1);
    },
    dismissModal() {
      const snap = sim.getSnapshot();
      if (snap.glossaryOpen) sim.setGlossaryOpen(false);
      if (snap.activeConcept) sim.dismissConcept();
      if (snap.tutorialStepIndex >= 0) sim.skipTutorial();
    },
    toggleMute() {
      return sound.toggleMute();
    },
  };

  window.game = handle;
}

void bootstrap();
