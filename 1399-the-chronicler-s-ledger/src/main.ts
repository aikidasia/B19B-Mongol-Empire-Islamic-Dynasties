import { DeskAmbient } from './canvas/DeskAmbient';
import { SoundManager } from './audio/SoundManager';
import { GameState } from './game/GameState';
import { ScriptoriumUI } from './ui/ScriptoriumUI';

async function boot(): Promise<void> {
  // Wait for custom OFL fonts before rendering
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font API errors
    }
  }

  const canvas = document.getElementById('desk-canvas') as HTMLCanvasElement | null;
  const uiRoot = document.getElementById('ui-root');
  if (!canvas || !uiRoot) {
    throw new Error('Missing #desk-canvas or #ui-root elements');
  }

  const desk = new DeskAmbient(canvas);
  desk.start();

  const state = new GameState();
  await state.hydrate();

  const sound = new SoundManager(state.save.muted);
  const ui = new ScriptoriumUI(uiRoot, state, sound, desk);

  // Expose deterministic window.game handle for playtesting & inspection
  window.game = {
    get state() {
      const c = state.getCurrentCase();
      const total = state.getAllClaims(c).length;
      const mappedScreen =
        state.screen === 'complete'
          ? 'gameover'
          : state.screen === 'verdict'
          ? 'playing'
          : state.screen;
      return {
        screen: mappedScreen as 'title' | 'playing' | 'verdict' | 'complete',
        score: state.save.totalScore,
        lives: 3,
        caseIndex: state.currentCaseIndex,
        caseTitle: c.title,
        activeTab: state.activeTab,
        tutorialStep: state.tutorialStep,
        sealsPlaced: Object.keys(state.seals).length,
        sealsTotal: total,
        player: { x: 0, y: 0, rank: state.getOverallRank() }
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        desk.step(dt);
      }
      desk.render();
    },
    pause() {
      desk.setPaused(true);
    },
    resume() {
      desk.setPaused(false);
    },
    startCase(index: number) {
      state.startCase(index);
      ui.render();
    },
    selectTab(tab) {
      state.activeTab = tab;
      ui.render();
    }
  };
}

void boot();
