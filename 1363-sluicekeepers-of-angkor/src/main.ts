import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { AngkorAudio } from './audio';
import { HudController } from './hud';
import { AngkorScene } from './scenes/AngkorScene';
import { HydraulicSimulation } from './simulation';
import { SluiceId } from './types';

async function boot(): Promise<void> {
  // Wait for local offline OFL fonts before rendering canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 1200)),
      ]);
    } catch {
      // Proceed gracefully with fallback fonts if needed
    }
  }

  const sim = new HydraulicSimulation();
  const audio = new AngkorAudio();
  void audio.preload();

  // Hydrate persistent lifetime best score
  const savedBest = await loadState<number>('angkor_best_score', 0);
  sim.setBestScore(savedBest);

  const onSaveBest = (score: number) => {
    if (score > 0) {
      void saveState('angkor_best_score', score);
    }
  };

  new HudController(sim, audio, onSaveBest);

  const scene = new AngkorScene();
  scene.bindDependencies(sim, audio);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1b2418',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Register deterministic window.game handle for automated inspection & playtesting
  const buildStateView = () => {
    const snap = sim.getSnapshot();
    const openSluices = (['S1', 'S2', 'S3', 'S4', 'S5', 'S6'] as SluiceId[]).filter(
      (id) => snap.sluices[id].open,
    );
    return {
      screen: snap.screen,
      score: snap.score,
      lives: snap.leveeIntegrity,
      day: snap.day,
      harvests: snap.harvests,
      season: snap.season.id,
      tutorialStep: snap.tutorialStep,
      tutorialActive: snap.tutorialActive,
      festivalActive: snap.festivalActive,
      barays: {
        west: snap.barays.west.percent,
        east: snap.barays.east.percent,
      },
      player: {
        role: 'Royal Khmer Hydraulic Engineer',
        openSluices,
      },
    };
  };

  window.game = {
    get state() {
      return buildStateView();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    toggleSluice(id: SluiceId) {
      sim.toggleSluice(id);
    },
    startGame() {
      sim.startNewGame(false);
    },
    restartGame() {
      sim.startNewGame(true);
    },
  };
}

void boot();
