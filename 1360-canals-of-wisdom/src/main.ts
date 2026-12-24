import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { BaghdadScene } from './scenes/BaghdadScene';
import { BaghdadSimulation } from './simulation';
import { InstitutionKey, ToolMode } from './types';
import { UIController } from './ui';

async function boot(): Promise<void> {
  // Wait briefly for offline OFL fonts to be ready before Phaser draws canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    } catch {
      // Ignore font load errors
    }
  }

  const audio = createAudio({
    bgmVolume: 0.42,
    sfxVolume: 0.65,
    muteStorageKey: 'canals_of_wisdom_muted',
    defaultSfxMinGapMs: 45,
  });

  // Preload BGM and SFX asynchronously
  void audio.load({
    bgm: 'assets/audio/baghdad_bgm.mp3',
    sluice: 'assets/audio/sfx_sluice.wav',
    water: 'assets/audio/sfx_water.wav',
    dredge: 'assets/audio/sfx_dredge.wav',
    coin: 'assets/audio/sfx_coin.wav',
    endow: 'assets/audio/sfx_endow.wav',
    alert: 'assets/audio/sfx_alert.wav',
    ui: 'assets/audio/sfx_ui.wav',
  });

  const sim = new BaghdadSimulation();
  const baghdadScene = new BaghdadScene();
  baghdadScene.setSimulation(sim);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#0f1a30',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [baghdadScene],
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

  new UIController(sim, audio);

  // Register deterministic debug/state handle on window.game
  const buildGameState = () => {
    const snap = sim.getSnapshot();
    return {
      screen: snap.screen === 'victory' ? 'gameover' : snap.screen,
      actualScreen: snap.screen,
      score: snap.score,
      lives: Math.max(0, Math.ceil(snap.population / 400)),
      player: { x: 4, y: 3 },
      treasury: snap.treasury,
      population: snap.population,
      wisdom: snap.wisdom,
      weather: snap.weather,
      tutorialStep: snap.tutorialStep,
      tutorialActive: snap.tutorialActive,
      wateredFarms: snap.wateredFarms,
      wateredCities: snap.wateredCities,
      wateredInstitutions: snap.wateredInstitutions,
      blockedCount: snap.blockedCount,
      dredgeShips: snap.dredgeShips,
    };
  };

  window.game = {
    get state() {
      return buildGameState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.1));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      sim.emitState();
    },
    pause() {
      sim.pausedManually = true;
    },
    resume() {
      sim.pausedManually = false;
    },
    startGame(skipTutorial = false) {
      sim.startGame(skipTutorial);
    },
    clickTile(col: number, row: number) {
      sim.clickTile(col, row);
    },
    setTool(tool: ToolMode) {
      sim.setTool(tool);
    },
    fundInstitution(key: InstitutionKey) {
      return sim.fundInstitution(key);
    },
    buyDredgeShip() {
      return sim.buyDredgeShip();
    },
    triggerDrought() {
      sim.triggerDrought();
    },
    triggerSiltDemo() {
      sim.triggerSiltDemo();
    },
  };
}

void boot();
