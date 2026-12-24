import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { SoundController } from './audio/SoundController';
import { MapScene } from './scenes/MapScene';
import { SettlementSim } from './sim/SettlementSim';
import { HudController } from './ui/HudController';
import type { HubId } from './types';

interface SavedRecord {
  bestRenown: number;
}

const SAVE_KEY = 'sankore_supply_steward_v1';

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => undefined);
  }

  const saved = await loadState<SavedRecord>(SAVE_KEY, { bestRenown: 0 }).catch(() => ({
    bestRenown: 0,
  }));

  const sim = new SettlementSim(saved?.bestRenown ?? 0);
  const sound = new SoundController();
  void sound.preload();

  const uiRoot = document.getElementById('ui-root');
  if (!uiRoot) {
    throw new Error('Missing #ui-root container');
  }
  const hud = new HudController(uiRoot, sim, sound);

  // Persist best renown cleanly on game over
  sim.on('gameOver', (snap) => {
    void saveState<SavedRecord>(SAVE_KEY, { bestRenown: snap.bestRenown });
  });

  const gameContainer = document.getElementById('game-container') ?? undefined;
  const mapScene = new MapScene();

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: gameContainer,
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#c99a5d',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      powerPreference: 'default',
    },
    scene: [mapScene],
  });

  // Pass references once scene boots
  game.events.once('ready', () => {
    game.scene.start('MapScene', { sim, sound });
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & inspection
  const syncWindowHandle = () => {
    const snap = sim.getSnapshot();
    const handle = window.game;
    if (!handle) return;
    handle.state.screen = snap.screen;
    handle.state.score = snap.resources.renown;
    handle.state.lives = Math.max(0, 2 - snap.crisisStrikes);
    handle.state.season = snap.season;
    handle.state.seasonType = snap.seasonType;
    handle.state.renown = snap.resources.renown;
    handle.state.archiveTier = snap.archiveTier;
    handle.state.actionsLeft = snap.actionsLeft;
    handle.state.resources = { ...snap.resources };
    handle.state.outcome = snap.outcome;
    handle.state.tutorialActive = snap.tutorialActive;
  };

  window.game = {
    state: {
      screen: 'title',
      score: 15,
      lives: 2,
      season: 1,
      seasonType: 'flood',
      renown: 15,
      archiveTier: 1,
      actionsLeft: 3,
      resources: sim.getSnapshot().resources,
      outcome: 'none',
      tutorialActive: true,
      player: { x: 965, y: 365 },
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        mapScene.update(performance.now(), 16.67);
      }
      syncWindowHandle();
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    startGame() {
      sim.startNewGame(false);
    },
    selectHub(hub: HubId | null) {
      sim.selectHub(hub);
    },
    performAction(actionId: string) {
      return sim.performAction(actionId);
    },
    advanceSeason() {
      sim.advanceSeason();
    },
    skipTutorial() {
      sim.skipTutorial();
    },
    dismissConcept() {
      hud.dismissConcept();
    },
  };

  sim.on('stateChanged', syncWindowHandle);
  syncWindowHandle();
}

void bootstrap();
