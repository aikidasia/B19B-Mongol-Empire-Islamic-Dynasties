import Phaser from 'phaser';
import { ValleyAudio } from './audio';
import { ValleyScene } from './scenes/ValleyScene';
import { ValleySimulation } from './simulation';
import { ValleyUI } from './ui';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed cleanly if font API unavailable
    }
  }

  const sim = new ValleySimulation();
  const audio = new ValleyAudio();
  const scene = new ValleyScene();
  scene.bindSimulation(sim);

  const ui = new ValleyUI(sim, audio);
  ui.render(sim.state);

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#24160e',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    scene: [scene],
  };

  const phaserGame = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      const s = sim.state;
      return {
        screen: s.screen,
        score: s.score,
        day: s.day,
        hoursLeft: s.hoursLeft,
        season: s.season,
        waterLevel: s.waterLevel,
        weirIntegrity: s.weirIntegrity,
        ceremonyIndex: s.ceremonyIndex,
        deliveredStone: s.deliveredStone,
        deliveredGold: s.deliveredGold,
        activeConvoys: s.convoys.length,
        trappedBarges: s.convoys.filter((c) => c.trappedBySandbar).length,
        tutorialActive: s.tutorialActive,
        resources: { ...s.resources },
        player: { x: 512, y: 512 },
      };
    },
    sim(seconds: number): void {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
    },
    pause(): void {
      sim.setPaused(true);
    },
    resume(): void {
      sim.setPaused(false);
    },
    start(): void {
      sim.startNewGame(false);
    },
    skipTutorial(): void {
      sim.skipTutorial();
    },
    triggerAction(action: string): boolean {
      switch (action) {
        case 'weir':
          return sim.maintainWeir();
        case 'fuel':
          return sim.gatherFuel();
        case 'stone':
          return sim.craftSandstone();
        case 'gold':
          return sim.patronizeArtisans();
        case 'barge':
          return sim.launchBarge();
        case 'wagon':
          return sim.dispatchWagon();
        case 'dredge':
          return sim.dredgeSandbar();
        case 'dawn':
          sim.advanceDawn();
          return true;
        default:
          return false;
      }
    },
  };
}

void bootstrap();
