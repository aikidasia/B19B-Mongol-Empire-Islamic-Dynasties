import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { MapScene } from './scenes/MapScene';
import { totalUnits, TradeSim } from './sim/TradeSim';
import type { PortId, SaveData } from './types';
import { HudController, type AudioBridge } from './ui/HudController';

const SAVE_KEY = 'red_sea_spice_winds_v1';

const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  bestTreasury: 320,
  bestEfficiency: 0,
  seasonsCompleted: 0,
  activeRun: null,
};

async function bootstrap(): Promise<void> {
  // Wait for offline OFL fonts before rendering canvas text
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font loading timeout
    }
  }

  const sim = new TradeSim();

  // Audio setup via @pillowfort/web-kit/audio
  const audioMgr = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.65,
    muteStorageKey: 'red_sea_spice_winds_muted',
  });

  let bgmStarted = false;
  let audioLoaded = false;

  const ensureAudioLoaded = async () => {
    if (audioLoaded) return;
    audioLoaded = true;
    await audioMgr.load({
      bgm: 'assets/audio/bgm_spice_winds.mp3',
      click: 'assets/audio/sfx_click.wav',
      dhow: 'assets/audio/sfx_dhow_sail.wav',
      caravan: 'assets/audio/sfx_caravan_bells.wav',
      riverboat: 'assets/audio/sfx_riverboat.wav',
      coins: 'assets/audio/sfx_coins.wav',
      storm: 'assets/audio/sfx_storm.wav',
      stamp: 'assets/audio/sfx_stamp.wav',
    });
    if (!bgmStarted && !audioMgr.isMuted()) {
      bgmStarted = true;
      audioMgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  };

  const audioBridge: AudioBridge = {
    unlock: () => {
      audioMgr.unlock();
      void ensureAudioLoaded();
      if (!bgmStarted && audioLoaded && !audioMgr.isMuted()) {
        bgmStarted = true;
        audioMgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
      }
    },
    playClick: () => audioMgr.playSfx('click', { volume: 0.45 }),
    playDhow: () => audioMgr.playSfx('dhow', { volume: 0.55 }),
    playCaravan: () => audioMgr.playSfx('caravan', { volume: 0.55 }),
    playRiverboat: () => audioMgr.playSfx('riverboat', { volume: 0.55 }),
    playCoins: () => audioMgr.playSfx('coins', { volume: 0.6 }),
    playStorm: () => audioMgr.playSfx('storm', { volume: 0.65 }),
    playStamp: () => audioMgr.playSfx('stamp', { volume: 0.65 }),
    toggleMute: () => {
      const muted = audioMgr.toggleMute();
      if (!muted && !bgmStarted && audioLoaded) {
        bgmStarted = true;
        audioMgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
      }
      return muted;
    },
    isMuted: () => audioMgr.isMuted(),
  };

  // Persist save helper
  const persistNow = () => {
    void saveState(SAVE_KEY, sim.buildSaveData());
  };

  const hud = new HudController(sim, audioBridge, persistNow);

  // Hydrate persistent records
  const saved = await loadState<SaveData>(SAVE_KEY, DEFAULT_SAVE);
  sim.hydrateFromSave(saved);
  hud.setSavedSnapshot(saved);

  registerAutoSave(() => sim.buildSaveData(), {
    intervalMs: 12000,
    key: SAVE_KEY,
  });

  // Direct port-tap interaction on the Phaser map
  const onPortClick = (port: PortId) => {
    if (sim.screen !== 'playing') return;
    audioBridge.unlock();
    if (port === 'aydhab') {
      // If Aydhab already has stock and tutorial is at caravan step, send caravan; otherwise schedule dhow
      if (!sim.tutorialDone && sim.tutorialStep === 2 && sim.canDispatchCaravan()) {
        if (sim.dispatchCaravan()) audioBridge.playCaravan();
      } else if (sim.dispatchDhow()) {
        audioBridge.playDhow();
      }
    } else if (port === 'qus') {
      if (totalUnits(sim.stock.qus) > 0 && sim.canDispatchRiverboat()) {
        if (sim.dispatchRiverboat()) audioBridge.playRiverboat();
      } else if (sim.canDispatchCaravan()) {
        if (sim.dispatchCaravan()) audioBridge.playCaravan();
      } else {
        sim.emit('toast', 'Qus Hub: send a Caravan from Aydhab to fill this Nile dock!');
      }
    } else if (port === 'alexandria') {
      if (sim.canDispatchRiverboat()) {
        if (sim.dispatchRiverboat()) audioBridge.playRiverboat();
      } else {
        sim.triggerConcept('customs_duties', true);
      }
    }
  };

  // Boot Phaser 4 with responsive RESIZE scale and trilinear mipmapping
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0f2c56',
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true,
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    scene: [new MapScene(sim, onPortClick)],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting and inspection
  window.game = {
    get state() {
      return {
        screen: sim.screen,
        score: Math.round(sim.treasury),
        lives: 3,
        treasury: Math.round(sim.treasury),
        season: sim.season,
        month: sim.monthIndex + 1,
        monthName: sim.monthName,
        speed: sim.speed,
        efficiency: sim.efficiency,
        monsoon: sim.monsoon,
        aydhabStock: totalUnits(sim.stock.aydhab),
        qusStock: totalUnits(sim.stock.qus),
        alexandriaCleared: sim.stock.alexandriaClearedSeason,
        activeVessels: sim.vessels.length,
        tutorialStep: sim.tutorialStep,
        tutorialDone: sim.tutorialDone,
        activeStorm: Boolean(sim.activeStorm),
        player: { x: 0.458, y: 0.805 },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      hud.renderAll();
    },
    pause() {
      sim.setSpeed(0);
    },
    resume() {
      sim.setSpeed(1);
    },
    startGame() {
      sim.startNewCharter(false);
    },
    dispatchDhow() {
      return sim.dispatchDhow();
    },
    dispatchCaravan() {
      return sim.dispatchCaravan();
    },
    dispatchRiverboat() {
      return sim.dispatchRiverboat();
    },
    resolveStorm(choice: 'jettison' | 'weather') {
      sim.resolveStorm(choice);
    },
    advanceToLedger() {
      sim.concludeSeason();
    },
  };
}

void bootstrap();
