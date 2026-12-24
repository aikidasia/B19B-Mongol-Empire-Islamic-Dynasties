import Phaser from 'phaser';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { GameAudio } from './audio';
import { MapScene } from './scenes/MapScene';
import { HudController } from './ui/HudController';
import type { SaveProgress } from './types';

const SAVE_KEY = 'maya_calakmul_tikal_progress_v1';

const DEFAULT_PROGRESS: SaveProgress = {
  schemaVersion: 1,
  completedMissions: [],
  currentMissionId: 1,
  seenConcepts: [],
  tutorialDone: false,
  bestPortersByMission: {},
};

function hydrateProgress(raw: unknown): SaveProgress {
  if (!raw || typeof raw !== 'object') return structuredClone(DEFAULT_PROGRESS);
  const r = raw as Partial<SaveProgress>;
  return {
    schemaVersion: 1,
    completedMissions: Array.isArray(r.completedMissions)
      ? r.completedMissions.filter((n) => typeof n === 'number' && n >= 1 && n <= 4)
      : [],
    currentMissionId:
      typeof r.currentMissionId === 'number' && r.currentMissionId >= 1 && r.currentMissionId <= 4
        ? r.currentMissionId
        : 1,
    seenConcepts: Array.isArray(r.seenConcepts)
      ? r.seenConcepts.filter((s) => typeof s === 'string')
      : [],
    tutorialDone: Boolean(r.tutorialDone),
    bestPortersByMission:
      r.bestPortersByMission && typeof r.bestPortersByMission === 'object'
        ? { ...r.bestPortersByMission }
        : {},
  };
}

async function bootstrap(): Promise<void> {
  // Wait for bundled offline OFL fonts before rendering Phaser canvas text
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font readiness fallback
    }
  }

  const audio = new GameAudio();
  const savedRaw = await loadState<SaveProgress>(SAVE_KEY, DEFAULT_PROGRESS);
  const progress = hydrateProgress(savedRaw);

  const mapScene = new MapScene();

  const container = document.getElementById('game-container');
  if (!container) throw new Error('Missing #game-container');

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    backgroundColor: '#1a2721',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
  });

  let hud: HudController | null = null;

  const syncWindowGameState = (): void => {
    if (!window.game || !hud) return;
    window.game.state.screen = hud.screen;
    window.game.state.score = hud.score;
    window.game.state.missionId = hud.currentMission.id;
    window.game.state.path = [...hud.path];
    window.game.state.stagingPosts = [...hud.stagingPosts];
    window.game.state.pavedEdges = [...hud.pavedEdges];
    window.game.state.dispatched = mapScene.isDispatching();
    window.game.state.completedMissions = [...progress.completedMissions];
    window.game.state.player = mapScene.getPorterPosition();
  };

  window.game = {
    state: {
      screen: 'title',
      score: 0,
      lives: 3,
      missionId: progress.currentMissionId,
      path: ['calakmul'],
      stagingPosts: ['calakmul'],
      pavedEdges: [],
      dispatched: false,
      completedMissions: [...progress.completedMissions],
      player: { x: 245, y: 220 },
    },
    sim(seconds: number): void {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        mapScene.stepSimulation(dt);
      }
      syncWindowGameState();
    },
    pause(): void {
      game.scene.pause('MapScene');
    },
    resume(): void {
      game.scene.resume('MapScene');
    },
    startGame(): void {
      hud?.startGame();
    },
    selectMission(id: number): void {
      hud?.loadMission(id, false);
    },
  };

  mapScene.bus.once('ready', () => {
    hud = new HudController(mapScene, audio, progress, {
      onStateChange: syncWindowGameState,
      onSaveProgress: () => {
        void saveState(SAVE_KEY, progress);
      },
    });

    // Enable title Start button only once Phaser scene is ready
    const startBtn = document.getElementById('btn-start') as HTMLButtonElement | null;
    if (startBtn) {
      startBtn.disabled = false;
      startBtn.textContent = 'Begin Field Research';
    }

    registerAutoSave(() => ({ [SAVE_KEY]: progress }), { intervalMs: 12000, key: SAVE_KEY });
    syncWindowGameState();
  });
}

void bootstrap();
