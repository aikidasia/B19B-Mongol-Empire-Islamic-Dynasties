import Phaser from 'phaser';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { gameAudio } from './audio';
import { ScaleScene } from './scenes/ScaleScene';
import { DEFAULT_RECORDS, sim } from './simulation';
import { PanSide, PersistentRecords, PillarId, WeightType } from './types';
import { GameUI } from './ui';

const STORAGE_KEY = 'grain_garrison_records_v1';

async function boot(): Promise<void> {
  // Ensure offline Spectral fonts are loaded before Phaser draws canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  // Preload audio assets in background
  void gameAudio.preload();

  // Hydrate persistent records safely
  const saved = await loadState<PersistentRecords>(STORAGE_KEY, DEFAULT_RECORDS);
  sim.hydrateRecords(saved);

  const ui = new GameUI();
  ui.refreshTitleRecords();

  sim.on('recordsChanged', (records: PersistentRecords) => {
    void saveState(STORAGE_KEY, records);
  });

  registerAutoSave(() => ({ [STORAGE_KEY]: sim.records }), { intervalMs: 15000 });

  const scaleScene = new ScaleScene();
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#2b2116',
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [scaleScene],
  });

  // Handle WebGL context loss gracefully
  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Keyboard shortcuts for desktop accessibility
  const pillarOrder: PillarId[] = ['food', 'tax', 'cavalry'];
  let focusedPillarIdx = 2; // Start focused on Cavalry (needs help in Season 1)

  const pickFirstAvailableWeight = (): WeightType | null => {
    if (sim.selectedWeight && sim.getAvailableWeightCount(sim.selectedWeight) > 0) {
      return sim.selectedWeight;
    }
    const unlocked = sim.getUnlockedWeights();
    // Prefer matching weight for focused pillar if available
    const preferred: Record<PillarId, WeightType> = {
      food: 'grain',
      tax: 'tax',
      cavalry: 'cavalry',
    };
    const pref = preferred[pillarOrder[focusedPillarIdx]];
    if (sim.getAvailableWeightCount(pref) > 0) return pref;
    for (const w of unlocked) {
      if (sim.getAvailableWeightCount(w) > 0) return w;
    }
    return null;
  };

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (sim.screen === 'title') {
        e.preventDefault();
        gameAudio.unlockAndStartBgm();
        ui.startFromTitle();
        return;
      }
      if (ui.isModalOpen()) {
        e.preventDefault();
        gameAudio.unlockAndStartBgm();
        ui.activateModalPrimary();
        return;
      }
    }
    if (e.key === 'Escape' && ui.isModalOpen()) {
      ui.closeModal();
      return;
    }
    if (sim.screen !== 'playing' || ui.isModalOpen()) return;

    const k = e.key.toLowerCase();
    if (e.key === '1') sim.selectWeight('grain');
    else if (e.key === '2') sim.selectWeight('tax');
    else if (e.key === '3') sim.selectWeight('cavalry');
    else if (e.key === '4') sim.selectWeight('trade');
    else if (e.key === '5') sim.selectWeight('granary');
    else if (e.key === 'ArrowUp' || k === 'w') {
      focusedPillarIdx = (focusedPillarIdx + 2) % 3;
      gameAudio.playSfx('click', { volume: 0.45 });
    } else if (e.key === 'ArrowDown' || k === 's') {
      focusedPillarIdx = (focusedPillarIdx + 1) % 3;
      gameAudio.playSfx('click', { volume: 0.45 });
    } else if (e.key === 'ArrowRight' || k === 'd') {
      const w = pickFirstAvailableWeight();
      if (w) sim.placeWeight(w, pillarOrder[focusedPillarIdx], 'right');
    } else if (e.key === 'ArrowLeft' || k === 'a') {
      const w = pickFirstAvailableWeight();
      if (w) sim.placeWeight(w, pillarOrder[focusedPillarIdx], 'left');
    } else if (k === 'r') sim.clearPlacedWeights();
    else if (k === 'g') ui.openGlossaryModal();
    else if (k === 'c') ui.openDecreesModal();
    else if (k === 'm') {
      gameAudio.toggleMute();
      ui.refreshMuteIcon();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      sim.endSeason();
    }
  });

  // Expose deterministic window.game handle for playtest & verification
  window.game = {
    get state() {
      const pillars = sim.getEffectivePillars();
      return {
        screen: sim.screen,
        score: sim.score,
        lives: Math.max(0, Math.ceil(sim.stability / 25)),
        stability: sim.stability,
        treasury: sim.treasury,
        seasonNumber: sim.seasonNumber,
        year: sim.year,
        seasonName: sim.seasonName,
        rank: sim.currentRank.title,
        pillars,
        placedCount: sim.placedWeights.length,
        tutorialOpen: sim.tutorialOpen,
        player: { x: Math.round(window.innerWidth / 2), y: Math.round(window.innerHeight / 2) },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        if (scaleScene.sys?.isActive()) {
          scaleScene.stepSimulation(dt);
        }
      }
    },
    pause() {
      sim.paused = true;
      game.scene.pause('ScaleScene');
    },
    resume() {
      sim.paused = false;
      game.scene.resume('ScaleScene');
    },
    placeWeightForTest(type: WeightType, pillar: PillarId, side: PanSide) {
      return sim.placeWeight(type, pillar, side);
    },
    endSeasonForTest() {
      return sim.endSeason();
    },
  };
}

void boot();
