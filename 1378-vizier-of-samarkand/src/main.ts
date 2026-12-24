import Phaser from 'phaser';
import { AudioController, type SfxName } from './audio';
import { MapScene } from './scenes/MapScene';
import { SamarkandSim } from './sim';
import { SamarkandUI } from './ui';

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback fonts if browser rejects
    }
  }

  const audio = new AudioController();
  void audio.preload();

  const sim = new SamarkandSim();
  sim.on('sfx', (name: SfxName) => {
    audio.playSfx(name);
  });

  const uiRoot = document.getElementById('ui-root');
  if (!uiRoot) {
    throw new Error('Missing #ui-root element');
  }
  const ui = new SamarkandUI(uiRoot, sim, audio);

  const mapScene = new MapScene();
  mapScene.bindExternal(sim, {
    onPlotClick: (plotId) => ui.openPlotDrawer(plotId),
    onPastureClick: () => ui.openPastureDrawer(),
    onCaravanClick: () => {
      audio.unlockAndStartBgm();
      sim.openArrivedCaravan();
    },
  });

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0F2447',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    scene: [mapScene],
  };

  const phaserGame = new Phaser.Game(config);

  // Handle WebGL context loss gracefully
  phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & inspection
  const syncHandleState = () => {
    const snap = sim.getSnapshot();
    const mappedScreen =
      snap.screen === 'victory' || snap.screen === 'gameover' ? 'gameover' : snap.screen;
    return {
      screen: mappedScreen,
      score: snap.prestige,
      lives: snap.herdReserves,
      year: snap.year,
      season: snap.season,
      treasury: snap.treasury,
      tiles: snap.tiles,
      herdReserves: snap.herdReserves,
      prestige: snap.prestige,
      tutorialStep: snap.tutorialStep,
      player: { x: 1024, y: 512 },
    };
  };

  window.game = {
    get state() {
      return syncHandleState();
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
    advanceSeason() {
      sim.advanceSeason();
    },
    startNewGame() {
      sim.startNewGame(false);
    },
  };
}

void bootstrap();
