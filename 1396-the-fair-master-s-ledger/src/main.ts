import { FairAudio } from './systems/audio';
import { BgCanvas } from './systems/bgCanvas';
import { FairSimulation } from './systems/simulation';
import { DashboardUI } from './ui/dashboard';
import type { GameHandle, TabId } from './types';

function bootstrap(): void {
  const canvas = document.getElementById('bg-canvas') as HTMLCanvasElement | null;
  const appRoot = document.getElementById('app');
  if (!canvas || !appRoot) return;

  const bg = new BgCanvas(canvas);
  const audio = new FairAudio();
  const sim = new FairSimulation();
  const ui = new DashboardUI(appRoot, sim, audio);

  void audio.init();
  void sim.hydrate();
  ui.render();

  // Keyboard shortcuts for desktop accessibility
  window.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (sim.state.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      audio.unlockAndStartBgm();
      sim.startNewGame(true);
      audio.play('chime');
      return;
    }
    if (sim.state.screen !== 'playing') return;

    const tabs: TabId[] = ['bills', 'contracts', 'settlement'];
    const curIdx = tabs.indexOf(sim.state.activeTab);

    if (e.key === '1') sim.setTab('bills');
    else if (e.key === '2') sim.setTab('contracts');
    else if (e.key === '3') sim.setTab('settlement');
    else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
      sim.setTab(tabs[(curIdx + 1) % tabs.length]);
    } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
      sim.setTab(tabs[(curIdx + tabs.length - 1) % tabs.length]);
    } else if ((e.key === ' ' || e.key === 'Enter') && sim.state.tutorialActive) {
      e.preventDefault();
      sim.nextTutorialStep();
    } else if (e.key.toLowerCase() === 'g') sim.toggleGlossary();
    else if (e.key.toLowerCase() === 'm') {
      audio.toggleMute();
      ui.render();
    } else if (e.key === 'Escape') {
      if (sim.state.glossaryOpen) sim.toggleGlossary(false);
      else if (sim.state.activeConcept) sim.dismissConcept();
    }
  });

  // Main animation loop for ambient candlelight & parchment dust motes
  let lastTs = performance.now();
  let rafId = 0;

  const frame = (now: number) => {
    const dt = Math.min(0.1, Math.max(0, (now - lastTs) / 1000));
    lastTs = now;
    if (!sim.state.paused) {
      bg.step(dt);
      sim.stepTime(dt);
    }
    bg.render();
    rafId = window.requestAnimationFrame(frame);
  };
  rafId = window.requestAnimationFrame(frame);

  // Expose deterministic window.game handle for playtesting and inspection
  const handle: GameHandle = {
    get state() {
      const fair = sim.getCurrentFair();
      return {
        screen: sim.state.screen,
        score: sim.state.score,
        lives: Math.max(1, Math.round(sim.state.trust / 20)),
        fairIndex: sim.state.fairIndex,
        activeTab: sim.state.activeTab,
        treasuryLT: sim.state.treasuryLT,
        trust: sim.state.trust,
        coinChestsSaved: sim.state.coinChestsSaved,
        tutorialActive: sim.state.tutorialActive,
        player: {
          role: 'Champagne Fair Master of Accounts',
          fairName: fair.name,
          tab: sim.state.activeTab,
        },
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        bg.step(dt);
        sim.stepTime(dt);
      }
      bg.render();
    },
    pause() {
      sim.state.paused = true;
    },
    resume() {
      sim.state.paused = false;
    },
    startNewGame() {
      sim.startNewGame(false);
    },
    skipTutorial() {
      sim.finishTutorial();
    },
    setTab(tab: TabId) {
      sim.setTab(tab);
    },
  };

  window.game = handle;

  window.addEventListener('beforeunload', () => {
    window.cancelAnimationFrame(rafId);
    bg.dispose();
    sim.dispose();
    audio.dispose();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
