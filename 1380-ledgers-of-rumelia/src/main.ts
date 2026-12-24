import Phaser from 'phaser';
import { deleteState, loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { AudioController } from './audio/AudioController';
import { MapScene } from './scenes/MapScene';
import { RumeliaSimulation } from './sim/simulation';
import { SavePayload } from './types';
import { LedgerUI } from './ui/LedgerUI';

const SAVE_KEY = 'rumelia_ledger_save_v1';
const BEST_SCORE_KEY = 'rumelia_best_score_v1';

async function boot(): Promise<void> {
  // Wait for offline Spectral fonts so canvas labels render cleanly
  try {
    await document.fonts.ready;
  } catch {
    // Proceed cleanly if FontFaceSet is unavailable
  }

  const bestScore = await loadState<number>(BEST_SCORE_KEY, 0);
  const sim = new RumeliaSimulation(Number.isFinite(bestScore) ? bestScore : 0);
  const audio = new AudioController();
  void audio.preload();

  // Check for existing saved run
  const saved = await loadState<SavePayload | null>(SAVE_KEY, null);
  const hasSavedRun = Boolean(saved && saved.schemaVersion === 1 && saved.state && saved.state.turn > 1);
  if (hasSavedRun && saved) {
    sim.hydrate({ ...saved.state, screen: 'title' }, bestScore);
  }

  const mapScene = new MapScene();
  const ui = new LedgerUI(sim, audio, () => {
    void deleteState(SAVE_KEY);
  });
  ui.setHasSavedRun(hasSavedRun);

  mapScene.bindSimulation(sim, (kind, id) => {
    ui.focusEntityFromMap(kind, id);
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#2B1D16',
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

  // Save on season advance & periodic/tab-close auto-save
  sim.on('seasonAdvanced', () => {
    if (sim.state.screen === 'playing') {
      void saveState(SAVE_KEY, { schemaVersion: 1, state: sim.state });
    } else {
      void deleteState(SAVE_KEY);
    }
    void saveState(BEST_SCORE_KEY, sim.state.bestScore);
  });

  registerAutoSave(
    () => ({
      [BEST_SCORE_KEY]: sim.state.bestScore,
      ...(sim.state.screen === 'playing'
        ? { [SAVE_KEY]: { schemaVersion: 1, state: sim.state } }
        : {}),
    }),
    { intervalMs: 12000 },
  );

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Expose deterministic window.game handle for playtesting and inspection
  const syncWindowGame = () => {
    const s = sim.state;
    window.game = {
      state: {
        screen: s.screen,
        score: s.score,
        lives: s.peasantMorale >= 15 && s.frontierSecurity >= 15 ? 1 : 0,
        year: s.year,
        season: sim.getSeason(),
        turn: s.turn,
        treasury: s.treasury,
        granary: s.granary,
        peasantMorale: s.peasantMorale,
        frontierSecurity: s.frontierSecurity,
        blizzardActive: s.blizzardActive,
        player: { x: 0.46, y: 0.45 },
      },
      sim(seconds: number) {
        // Step Phaser scene animations deterministically
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapScene.update(performance.now(), 16.667);
        }
      },
      pause() {
        game.scene.pause('MapScene');
      },
      resume() {
        game.scene.resume('MapScene');
      },
      advanceSeason() {
        sim.advanceSeason();
      },
      startGame() {
        sim.startNewGame();
      },
    };
  };

  sim.on('stateChanged', syncWindowGame);
  syncWindowGame();
}

void boot();
