import Phaser from 'phaser';
import { createAudio } from '@pillowfort/web-kit/audio';
import { MapScene } from './scenes/MapScene';
import { GameSim } from './sim/GameSim';
import { FerryRouteId, NodeId } from './types';
import { HudController } from './ui/HudController';

async function bootstrap(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed if font readiness check fails
    }
  }

  const audio = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.65,
    muteStorageKey: 'ganghwa_archives_muted'
  });

  const audioManifest: Record<string, string> = {
    bgm: 'assets/audio/bgm_celadon.mp3',
    click: 'assets/audio/sfx_click.wav',
    ferry: 'assets/audio/sfx_ferry.wav',
    deliver: 'assets/audio/sfx_deliver.wav',
    salt: 'assets/audio/sfx_salt.wav',
    print: 'assets/audio/sfx_print.wav',
    weather: 'assets/audio/sfx_weather.wav',
    relief: 'assets/audio/sfx_relief.wav',
    fail: 'assets/audio/sfx_fail.wav',
    victory: 'assets/audio/sfx_victory.wav'
  };

  let audioLoaded = false;
  let bgmStarted = false;

  const unlockAndStartAudio = async () => {
    audio.unlock();
    if (!audioLoaded) {
      audioLoaded = true;
      await audio.load(audioManifest);
    }
    if (!bgmStarted) {
      bgmStarted = true;
      audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  };

  const sim = new GameSim();
  sim.on('sfx', (key: string) => {
    if (audioLoaded) {
      audio.playSfx(key, { jitter: 0.05 });
    }
  });

  // Boot Phaser 4 MapScene
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#7A9E87',
    render: {
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      antialias: true
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER
    },
    scene: [new MapScene(sim)]
  });

  game.events.once('ready', () => {
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Wire HUD Controller
  new HudController(sim, {
    onStartGame: () => {
      void unlockAndStartAudio();
      sim.startNewGame(false);
    },
    onToggleMute: () => {
      void unlockAndStartAudio();
      audio.toggleMute();
      return audio.isMuted();
    }
  });

  // Keyboard shortcuts for convenience (Space = Pause, Esc = close node panel)
  window.addEventListener('keydown', (ev) => {
    if (sim.screen !== 'playing') return;
    if (ev.code === 'Space') {
      ev.preventDefault();
      sim.togglePause();
    } else if (ev.code === 'Escape') {
      if (sim.activeConcept) sim.dismissConcept();
      else sim.selectNode(null);
    }
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      const s = sim.getSnapshot();
      return {
        screen: s.screen === 'victory' ? 'gameover' : s.screen,
        score: s.score,
        lives: s.unrest >= 100 ? 0 : 1,
        food: Math.round(s.food),
        silver: Math.floor(s.silver),
        unrest: Math.round(s.unrest),
        archive: Math.floor(s.archive),
        supplies: Math.round(s.supplies),
        day: s.day,
        weather: s.weather,
        ferries: s.ferries.length,
        tutorialStep: s.tutorialActive ? s.tutorialStep : -1,
        player: { x: 0.5, y: 0.5 }
      };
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
    startGame() {
      sim.startNewGame(false);
    },
    selectNode(node: NodeId | null) {
      sim.selectNode(node);
    },
    dispatchFerry(route: FerryRouteId = 'north') {
      return sim.dispatchFerry(route);
    },
    skipTutorial() {
      sim.skipTutorial();
    },
    dismissConcept() {
      sim.dismissConcept();
    }
  };
}

void bootstrap();
