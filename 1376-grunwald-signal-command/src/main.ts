import Phaser from 'phaser';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { BattleScene } from './scenes/BattleScene';
import { TacticalAudio } from './systems/audioManager';
import { TacticalSimulation } from './systems/simulation';
import { HudController } from './ui/hudController';
import { OrderType } from './types';

async function bootstrap(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Proceed even if font readiness rejects in headless environments
  }

  const audio = new TacticalAudio();
  void audio.preload();

  let hud: HudController | null = null;

  const sim = new TacticalSimulation({
    onSfx: (name) => {
      switch (name) {
        case 'click':
          audio.playClick();
          break;
        case 'gallop':
          audio.playGallop();
          break;
        case 'dash':
          audio.playDash();
          break;
        case 'horn':
          audio.playHorn();
          break;
        case 'fog':
          audio.playFog();
          break;
        case 'clash':
          audio.playClash();
          break;
        case 'victory':
          audio.playVictory();
          break;
        case 'defeat':
          audio.playDefeat();
          break;
      }
    },
    onBriefing: (topic) => {
      hud?.showBriefing(topic);
    },
    onGameOver: (victory, score) => {
      hud?.showGameOver(victory);
      void saveState('high_score', Math.max(sim.highScore, score));
    },
  });

  // Load saved high score asynchronously via platform storage
  loadState<number>('high_score', 0)
    .then((saved) => {
      if (Number.isFinite(saved) && saved > sim.highScore) {
        sim.highScore = saved;
        hud?.sync();
      }
    })
    .catch(() => {
      // Ignore storage errors
    });

  hud = new HudController(sim, audio);

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#1b241c',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [BattleScene],
  };

  const game = new Phaser.Game(config);
  game.scene.start('BattleScene', {
    sim,
    onStateChanged: () => {
      hud?.sync();
    },
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sim.paused = true;
  });

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const stepSize = 1 / 60;
      const steps = Math.max(1, Math.round(seconds / stepSize));
      for (let i = 0; i < steps; i++) {
        sim.step(stepSize);
      }
      hud?.sync();
    },
    pause() {
      sim.paused = true;
      hud?.sync();
    },
    resume() {
      sim.paused = false;
      hud?.sync();
    },
    startBattle() {
      sim.startNewBattle();
      hud?.sync();
    },
    dismissBriefing() {
      sim.dismissBriefing();
      hud?.sync();
    },
    selectBanner(bannerId: string) {
      sim.selectBanner(bannerId);
      hud?.sync();
    },
    dispatchOrder(bannerId: string, order: OrderType) {
      const ok = sim.dispatchOrder(bannerId, order);
      hud?.sync();
      return ok;
    },
    triggerSpeedDash() {
      const ok = sim.triggerSpeedDash();
      hud?.sync();
      return ok;
    },
  };
}

void bootstrap();
