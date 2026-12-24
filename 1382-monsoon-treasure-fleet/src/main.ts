import Phaser from 'phaser';
import { ChartScene } from './scenes/ChartScene';
import { GameAudio } from './systems/audio';
import { GameSimulation } from './systems/simulation';
import { HudController } from './ui/HudController';

async function boot(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback serif if font loading is interrupted
    }
  }

  const container = document.getElementById('game-container');
  const uiRoot = document.getElementById('ui-root');
  if (!container || !uiRoot) return;

  const sim = new GameSimulation();
  const audio = new GameAudio();
  const chartScene = new ChartScene();
  chartScene.bindSimulation(sim);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: container,
    backgroundColor: '#dfd0b0',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [chartScene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  const hud = new HudController(uiRoot, sim, audio, chartScene);

  // Expose deterministic window.game handle for playtests & inspection
  window.game = {
    get state() {
      const st = sim.state;
      const pos = chartScene.getShipPosition();
      return {
        screen: st.screen,
        score: st.score,
        lives: Math.max(0, Math.ceil(st.morale / 20)),
        player: { x: pos.x, y: pos.y, portId: st.currentPortId },
        water: st.water,
        rations: st.rations,
        morale: st.morale,
        tributeSeals: st.tributeSeals.length,
        reachedEastAfrica: st.reachedEastAfrica,
        month: st.month,
        year: st.year,
        tutorialStep: st.tutorialStep,
        isSailing: st.activeVoyage !== null,
      };
    },
    sim(seconds: number) {
      const step = 1 / 30;
      let remaining = Math.max(0, seconds);
      while (remaining > 0) {
        const dt = Math.min(step, remaining);
        sim.update(dt);
        remaining -= dt;
      }
      hud.render();
    },
    pause() {
      sim.pause();
    },
    resume() {
      sim.resume();
    },
    startGame() {
      sim.startNewExpedition();
      chartScene.centerOnPort('nanjing', true);
    },
    selectPort(portId: string) {
      sim.selectPort(portId);
    },
    sailTo(portId: string) {
      return sim.startVoyage(portId);
    },
    getFleetState() {
      return sim.state;
    },
  };
}

void boot();
