import Phaser from 'phaser';
import { SoundController } from './audio/SoundController';
import { getColumnById, getColumnPosition } from './data/campaignData';
import { MapScene } from './scenes/MapScene';
import { CampaignEngine } from './simulation/CampaignEngine';
import { HudController } from './ui/HudController';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback font if document.fonts rejects
    }
  }

  const container = document.getElementById('game-container');
  const uiRoot = document.getElementById('ui-root');
  if (!container || !uiRoot) {
    throw new Error('Missing #game-container or #ui-root');
  }

  const engine = new CampaignEngine();
  const sound = new SoundController();
  void sound.preload();

  const mapScene = new MapScene();
  mapScene.bindEngine(engine);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#122644',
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

  const hud = new HudController(uiRoot, engine, sound);

  const buildPublicState = () => {
    const snap = engine.getSnapshot();
    const sel = getColumnById(snap.columns, snap.selectedColumnId);
    const pos = getColumnPosition(sel);
    return {
      screen: snap.screen === 'victory' || snap.screen === 'defeat' ? 'gameover' : snap.screen,
      score: snap.score,
      lives: snap.columns.filter((c) => c.water > 0).length,
      day: snap.day,
      player: {
        x: Math.round(pos.x * 1000),
        y: Math.round(pos.y * 1000),
        selectedColumn: snap.selectedColumnId,
      },
      syncStatus: snap.syncStatus,
      columns: snap.columns.map((c) => ({
        id: c.id,
        progress: Number(c.progress.toFixed(3)),
        water: Math.round(c.water),
        projectedArrivalDay: c.projectedArrivalDay,
        arrivedDay: c.arrivedDay,
      })),
    };
  };

  window.game = {
    get state() {
      return buildPublicState();
    },
    sim(seconds: number) {
      engine.sim(seconds);
    },
    pause() {
      game.scene.pause('MapScene');
    },
    resume() {
      game.scene.resume('MapScene');
    },
    advanceDay() {
      engine.advanceDay();
    },
    startCampaign() {
      sound.unlockAndStartBgm();
      engine.startNewCampaign(false);
    },
  };

  window.addEventListener('beforeunload', () => {
    hud.dispose();
    sound.dispose();
  });
}

void bootstrap();
