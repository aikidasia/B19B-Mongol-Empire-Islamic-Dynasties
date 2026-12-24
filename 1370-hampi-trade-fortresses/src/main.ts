import Phaser from 'phaser';
import { GameAudio } from './audio';
import { MapScene } from './scenes/MapScene';
import { HampiSimulation } from './sim';
import { GameHandle } from './types';
import { UIController } from './ui';

async function bootstrap(): Promise<void> {
  // Wait briefly for offline fonts so canvas text uses VarelaRound/SpectralBold cleanly
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 600)),
    ]);
  } catch {
    // Proceed cleanly if fonts API unavailable
  }

  const sim = new HampiSimulation();
  const audio = new GameAudio();
  void audio.init();

  sim.on('sfx', (name) => {
    audio.play(name);
  });

  const ui = new UIController(sim, audio);
  const mapScene = new MapScene();
  mapScene.bindController(sim, (sel) => ui.selectMapObject(sel));

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#231810',
    scene: [mapScene],
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
  };

  const phaserGame = new Phaser.Game(config);

  // Graceful WebGL context loss handling
  const bindContextLoss = () => {
    const canvas = phaserGame.canvas;
    if (!canvas) return;
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      sim.setPaused(true);
    });
    canvas.addEventListener('webglcontextrestored', () => {
      sim.setPaused(false);
    });
  };
  phaserGame.events.once('ready', bindContextLoss);

  // Unlock WebAudio on first user gesture anywhere
  const unlockOnce = () => {
    audio.unlockAndStartBgm();
    window.removeEventListener('pointerdown', unlockOnce);
    window.removeEventListener('keydown', unlockOnce);
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('keydown', unlockOnce, { passive: true });

  // Expose deterministic window.game handle for playtesting & inspection
  const handle: GameHandle = {
    get state() {
      const s = sim.getSnapshot();
      return {
        screen: s.screen,
        score: s.score,
        lives: Math.max(0, Math.ceil(s.morale / 34)),
        player: {
          gold: s.gold,
          grain: s.grain,
          horses: s.horses,
          morale: s.morale,
          prosperity: s.prosperity,
        },
        year: s.year,
        season: s.season,
        sluiceLevel: s.sluiceLevel,
        activeRoute: s.activeRoute,
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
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
    start() {
      sim.startNewGame(false);
    },
    restart() {
      sim.startNewGame(false);
    },
  };

  window.game = handle;
}

void bootstrap();
