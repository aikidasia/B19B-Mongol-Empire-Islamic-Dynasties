import { GameAudio } from './audio';
import { ChartRenderer } from './chartRenderer';
import { MapRenderer } from './mapRenderer';
import { computeForecast, Simulation } from './simulation';
import { DashboardUI } from './ui';

async function bootstrap(): Promise<void> {
  // Wait for bundled medieval fonts before initial canvas draw
  try {
    await document.fonts.ready;
  } catch {
    // Continue gracefully if fonts API unavailable
  }

  const audio = new GameAudio();
  void audio.init();

  const sim = new Simulation({
    onShipArrived: () => audio.playSfx('bell', 0.5),
    onInfectionDetected: () => audio.playSfx('alert', 0.72),
    onOutbreakInCity: () => audio.playSfx('alert', 0.8),
    onWorkflowUnlocked: () => audio.playSfx('unlock', 0.75),
    onConceptTriggered: () => audio.playSfx('parchment', 0.5),
    onActionFeedback: () => audio.playSfx('seal', 0.6),
  });

  const mapCanvas = document.getElementById('map-canvas') as HTMLCanvasElement;
  const epiCanvas = document.getElementById('chart-epidemic') as HTMLCanvasElement;
  const tradeCanvas = document.getElementById('chart-trade') as HTMLCanvasElement;

  const mapRenderer = new MapRenderer(mapCanvas);
  const chartRenderer = new ChartRenderer(epiCanvas, tradeCanvas);

  const handleResize = (): void => {
    mapRenderer.resize();
    chartRenderer.resize();
    const fc = computeForecast(sim.state, sim.state.policyDays);
    chartRenderer.render(sim.state, fc);
  };

  const ui = new DashboardUI(sim, audio, handleResize);

  // Interactive map tap/click to select ships
  mapCanvas.addEventListener('pointerdown', (e) => {
    audio.unlockAndStartBgm();
    if (sim.state.screen !== 'playing') return;
    const bounds = mapCanvas.getBoundingClientRect();
    const x = e.clientX - bounds.left;
    const y = e.clientY - bounds.top;
    const picked = mapRenderer.pickShipAt(x, y, sim.state.ships);
    if (picked) {
      sim.state.selectedShipId = picked.id;
      audio.playSfx('parchment', 0.45);
      ui.syncUI(computeForecast(sim.state, sim.state.policyDays));
    } else if (sim.state.selectedShipId !== null) {
      sim.state.selectedShipId = null;
      ui.syncUI(computeForecast(sim.state, sim.state.policyDays));
    }
  });

  window.addEventListener('resize', handleResize);
  handleResize();

  // Expose typed window.game handle for deterministic testing & inspection
  const updateHandleState = () => {
    const st = sim.state;
    return {
      screen: st.screen,
      score: st.score,
      day: st.day,
      policyDays: st.policyDays,
      citySymptomatic: Math.round(st.citySymptomatic),
      cityIncubating: Math.round(st.cityIncubating),
      foodSupply: Math.round(st.foodSupply),
      treasury: Math.round(st.treasury),
      shipsCount: st.ships.length,
      paused: st.paused,
      tutorialActive: st.tutorialActive,
      activeConcept: st.activeConcept,
    };
  };

  window.game = {
    get state() {
      return updateHandleState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      const fc = computeForecast(sim.state, sim.state.policyDays);
      ui.syncUI(fc);
      mapRenderer.render(sim.state, 0.016);
      chartRenderer.render(sim.state, fc);
    },
    pause() {
      sim.state.paused = true;
    },
    resume() {
      sim.state.paused = false;
    },
    startGame() {
      ui.startNewGame(false);
    },
    setPolicy(days: number) {
      sim.setPolicyDays(days);
      const fc = computeForecast(sim.state, sim.state.policyDays);
      ui.syncUI(fc);
      chartRenderer.render(sim.state, fc);
    },
    dismissOverlays() {
      ui.dismissAllOverlays();
    },
  };

  // Initial UI & chart sync
  const initialFc = computeForecast(sim.state, sim.state.policyDays);
  ui.syncUI(initialFc);
  chartRenderer.render(sim.state, initialFc);

  // Main 60fps animation & simulation loop
  let lastTs = performance.now();
  let uiAccum = 0;

  const tick = (now: number): void => {
    const dt = Math.min(0.05, Math.max(0, (now - lastTs) / 1000));
    lastTs = now;

    sim.step(dt);
    mapRenderer.render(sim.state, dt);

    uiAccum += dt;
    if (uiAccum >= 0.12) {
      uiAccum = 0;
      const fc = computeForecast(sim.state, sim.state.policyDays);
      ui.syncUI(fc);
      chartRenderer.render(sim.state, fc);
    }

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

void bootstrap();
