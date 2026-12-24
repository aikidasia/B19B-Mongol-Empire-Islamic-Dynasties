import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { MapScene } from './scenes/MapScene';
import { CampaignAudio } from './systems/audio';
import { CampaignSimulation } from './systems/simulation';
import type { SavedRecords } from './types';
import { HudController } from './ui/HudController';

const RECORDS_KEY = 'tapestry_attrition_records_v1';

const DEFAULT_RECORDS: SavedRecords = {
  bestScore: 0,
  bestDays: null,
  campaignsCompleted: 0,
  tutorialCompleted: false,
};

async function bootstrap(): Promise<void> {
  // Ensure offline medieval OFL fonts are ready before Phaser renders text
  try {
    await document.fonts.ready;
  } catch {
    // Fallback gracefully
  }

  const audio = new CampaignAudio();
  void audio.preload();

  const sim = new CampaignSimulation();
  const mapScene = new MapScene();
  mapScene.bindSimulation(sim);

  let records: SavedRecords = { ...DEFAULT_RECORDS };
  try {
    const loaded = await loadState<SavedRecords>(RECORDS_KEY, DEFAULT_RECORDS);
    if (loaded && typeof loaded === 'object') {
      records = {
        ...DEFAULT_RECORDS,
        ...loaded,
        bestScore: Number.isFinite(loaded.bestScore) ? loaded.bestScore : 0,
        campaignsCompleted: Number.isFinite(loaded.campaignsCompleted)
          ? loaded.campaignsCompleted
          : 0,
      };
    }
  } catch {
    records = { ...DEFAULT_RECORDS };
  }

  const startCampaign = (skipTutorial = false): void => {
    sim.startNewCampaign();
    hud.showGameplay(!skipTutorial && !records.tutorialCompleted);
    mapScene.centerCameraOnColumn(false);
  };

  const hud = new HudController(sim, audio, startCampaign);
  hud.setSavedRecords(records);

  sim.on('campaignEnded', (stats) => {
    records.bestScore = Math.max(records.bestScore, stats.score);
    records.tutorialCompleted = true;
    if (stats.victory) {
      records.campaignsCompleted += 1;
      records.bestDays =
        records.bestDays === null
          ? stats.daysElapsed
          : Math.min(records.bestDays, stats.daysElapsed);
    }
    hud.setSavedRecords(records);
    void saveState(RECORDS_KEY, records);
  });

  // Boot Phaser 4 with responsive full-viewport sizing and trilinear mipmaps
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#241a11',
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
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        sim.setPaused(true);
      });
      canvas.addEventListener('webglcontextrestored', () => {
        sim.setPaused(false);
      });
    }
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return {
        screen: sim.screen,
        score: sim.stats.score,
        lives: Math.round(sim.column.cohesion),
        day: sim.day,
        paused: sim.paused || sim.modalPaused,
        player: {
          x: Math.round(sim.column.x),
          y: Math.round(sim.column.y),
          nodeId: sim.column.currentNodeId,
          mode: sim.column.mode,
          fodder: Math.round(sim.column.fodder),
          provisions: Math.round(sim.column.provisions),
          firewood: Math.round(sim.column.firewood),
          cohesion: Math.round(sim.column.cohesion),
        },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.tick(dt);
      }
      hud.render();
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startCampaign(skipTutorial = true) {
      startCampaign(skipTutorial);
    },
    selectNode(nodeId: string) {
      sim.selectNode(nodeId);
    },
    confirmMarch() {
      sim.confirmMarch();
    },
  };
}

void bootstrap();
