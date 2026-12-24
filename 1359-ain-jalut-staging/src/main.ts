import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { CampaignEngine } from './game/CampaignState';
import { MapScene } from './scenes/MapScene';
import { HudController } from './ui/HudController';
import { ROUTE_NODES } from './data/campaignData';
import { ActionId } from './types';

async function bootstrap(): Promise<void> {
  // Wait for bundled Spectral offline fonts before canvas labels draw
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed gracefully if font loading promise rejects
    }
  }

  const audio = createAudio({
    bgmVolume: 0.42,
    sfxVolume: 0.72,
    muteStorageKey: 'ain_jalut_muted',
  });

  // Preload BGM + layered WAV SFX asynchronously
  void audio.load({
    bgm: 'assets/audio/levant_campaign_bgm.mp3',
    click: 'assets/audio/sfx_click.wav',
    march: 'assets/audio/sfx_march.wav',
    rapid: 'assets/audio/sfx_rapid.wav',
    treaty: 'assets/audio/sfx_treaty.wav',
    garrison: 'assets/audio/sfx_garrison.wav',
    alert: 'assets/audio/sfx_alert.wav',
    victory: 'assets/audio/sfx_victory.wav',
    defeat: 'assets/audio/sfx_defeat.wav',
  });

  const engine = new CampaignEngine();
  engine.on('sfx', (key) => {
    audio.playSfx(key, { volume: 0.85 });
  });

  const hud = new HudController(engine, audio);

  const mapScene = new MapScene();
  mapScene.bindEngine(engine, () => {
    hud.setMapReady();
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#2a1f16',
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

  // WebGL context loss resilience
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for playtesting & debugging
  const syncWindowGame = () => {
    const snap = engine.getSnapshot();
    const pos = mapScene.getArmyWorldPosition();
    if (!window.game) return;
    window.game.state.screen = snap.screen;
    window.game.state.score = snap.score;
    window.game.state.lives = snap.garrisonsRemaining;
    window.game.state.phase = snap.phase;
    window.game.state.node = ROUTE_NODES[snap.currentNodeIndex].id;
    window.game.state.forage = snap.forage;
    window.game.state.readiness = snap.readiness;
    window.game.state.neutrality = snap.neutrality;
    window.game.state.mongolPhasesAway = snap.mongolPhasesAway;
    window.game.state.player = {
      x: pos.x,
      y: pos.y,
      nodeIndex: snap.currentNodeIndex,
    };
  };

  window.game = {
    state: {
      screen: 'title',
      score: 0,
      lives: 2,
      phase: 1,
      node: 'cairo',
      forage: 84,
      readiness: 86,
      neutrality: 48,
      mongolPhasesAway: 7,
      player: { x: 0, y: 0, nodeIndex: 0 },
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        mapScene.stepSimulation(dt);
      }
      syncWindowGame();
    },
    pause() {
      game.scene.pause('MapScene');
    },
    resume() {
      game.scene.resume('MapScene');
    },
    startCampaign() {
      engine.startNewCampaign(false);
    },
    restartCampaign() {
      engine.startNewCampaign(false);
    },
    performAction(action: ActionId) {
      return engine.performAction(action);
    },
    resolveAmbush(accuracy: number) {
      engine.resolveAmbush(accuracy);
    },
  };

  engine.on('stateChanged', syncWindowGame);
  syncWindowGame();
}

void bootstrap();
