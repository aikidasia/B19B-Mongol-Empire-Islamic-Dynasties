import Phaser from 'phaser';
import { SoundManager } from './audio/soundManager';
import { SimulationEngine } from './simulation/engine';
import { MapScene } from './scenes/MapScene';
import { HudController } from './ui/hudController';
import type { GameHandle } from './types';

async function bootstrap(): Promise<void> {
  // Wait for local offline OFL Spectral fonts before rendering Canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => window.setTimeout(resolve, 1500)),
      ]);
    } catch {
      // Fallback to Georgia serif
    }
  }

  const soundMgr = new SoundManager();
  void soundMgr.preload();

  const engine = new SimulationEngine();
  void engine.hydrateStorage();

  const mapScene = new MapScene();

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#132232',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [mapScene],
  };

  const phaserGame = new Phaser.Game(config);
  phaserGame.scene.start('MapScene', { engine, soundMgr });

  // Handle WebGL context loss gracefully
  phaserGame.events.once('ready', () => {
    const canvas = phaserGame.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
    }
  });

  // Mount diegetic HTML/CSS HUD & Treaty Scroll Controller
  new HudController(engine, soundMgr);

  // Register deterministic window.game handle for playtesting and inspection
  const handle: GameHandle = {
    get state() {
      const s = engine.state;
      const rebelCount = Object.values(s.ports).filter((p) => p.rebelled).length;
      return {
        screen: s.screen,
        score: s.score,
        lives: Math.max(0, 2 - rebelCount),
        season: s.season,
        stability: s.stability,
        rice: s.rice,
        cloves: s.cloves,
        nutmeg: s.nutmeg,
        gold: s.gold,
        diplomats: s.diplomats,
        crisisActive: s.crisisActive,
        selectedPortId: s.selectedPortId,
        player: { x: 0.395, y: 0.74 },
      };
    },
    sim(seconds: number): void {
      const scene = phaserGame.scene.getScene('MapScene') as MapScene | null;
      if (scene && scene.scene.isActive()) {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
      }
    },
    pause(): void {
      phaserGame.scene.pause('MapScene');
    },
    resume(): void {
      phaserGame.scene.resume('MapScene');
    },
    startNewGame(): void {
      engine.startNewGame();
    },
    selectPort(portId: string | null): void {
      engine.selectPort(portId);
    },
    advanceSeason(): void {
      engine.advanceSeason();
    },
  };

  window.game = handle;
}

void bootstrap();
