import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { SoundEngine } from './audio';
import { CampaignMapRenderer } from './mapRenderer';
import { ImperialSimulation } from './simulation';
import type { PanelId, SavedRecords } from './types';
import { CommandDeskUI } from './ui';

const RECORDS_KEY = 'imperial_supply_records_v1';
const DEFAULT_RECORDS: SavedRecords = {
  bestScore: 0,
  victories: 0,
  bestCohesion: 0,
};

async function bootstrap(): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => {});
  }

  const canvas = document.getElementById('campaign-canvas') as HTMLCanvasElement | null;
  if (!canvas) throw new Error('Missing #campaign-canvas');

  const sim = new ImperialSimulation();
  const sound = new SoundEngine();
  const mapRenderer = new CampaignMapRenderer(canvas);

  let records: SavedRecords = { ...DEFAULT_RECORDS };
  try {
    const loaded = await loadState<SavedRecords>(RECORDS_KEY, DEFAULT_RECORDS);
    if (loaded && typeof loaded === 'object') {
      records = {
        bestScore: Number.isFinite(loaded.bestScore) ? loaded.bestScore : 0,
        victories: Number.isFinite(loaded.victories) ? loaded.victories : 0,
        bestCohesion: Number.isFinite(loaded.bestCohesion) ? loaded.bestCohesion : 0,
      };
    }
  } catch {
    records = { ...DEFAULT_RECORDS };
  }

  const persistRecords = () => {
    records.bestScore = Math.max(records.bestScore, sim.state.score);
    records.bestCohesion = Math.max(records.bestCohesion, sim.state.cohesion);
    if (sim.state.victory) records.victories += 1;
    saveState(RECORDS_KEY, records).catch(() => {});
    ui.showBestRecord(records);
  };

  const ui = new CommandDeskUI(sim, sound, persistRecords);
  ui.showBestRecord(records);
  ui.renderAll();

  // Interactive Canvas Click / Tap
  canvas.addEventListener('pointerdown', (ev) => {
    if (sim.state.screen !== 'playing') return;
    sound.initOnGesture();
    const hit = mapRenderer.hitTest(ev.clientX, ev.clientY, sim.state);
    if (hit.regionId) {
      sim.state.selectedRegionId = hit.regionId;
      sim.state.selectedRouteId = null;
      sound.playTabSwitch();
      ui.renderInspector();
    } else if (hit.routeId) {
      sim.state.selectedRouteId = hit.routeId;
      sim.state.selectedRegionId = null;
      sound.playTabSwitch();
      ui.renderInspector();
    }
  });

  // Keyboard shortcuts for desktop accessibility
  window.addEventListener('keydown', (ev) => {
    if (sim.state.screen !== 'playing') return;
    if (ev.target instanceof HTMLSelectElement || ev.target instanceof HTMLInputElement) return;
    if (ev.key === '1') ui.switchPanel('map');
    else if (ev.key === '2') ui.switchPanel('ledger');
    else if (ev.key === '3') ui.switchPanel('diplomacy');
    else if (ev.key === 'm' || ev.key === 'M') {
      const muted = sound.toggleMute();
      const btn = document.getElementById('btn-mute');
      if (btn) btn.textContent = muted ? '🔇' : '🔊';
    }
  });

  // Responsive resize
  const onResize = () => {
    mapRenderer.resize();
  };
  window.addEventListener('resize', onResize);

  // Main Animation Loop
  let paused = false;
  let lastTime = performance.now();

  const frame = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    if (!paused) {
      mapRenderer.render(sim.state, dt);
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  // Expose deterministic window.game handle for playtesting & debugging
  const getExposedState = () => {
    const sel = sim.getRegion(sim.state.selectedRegionId ?? 'valeria') ?? sim.state.regions[0];
    return {
      screen: sim.state.screen,
      score: sim.state.score,
      lives: Math.max(0, Math.ceil(sim.state.cohesion / 20)),
      cohesion: sim.state.cohesion,
      era: sim.state.era,
      turn: sim.state.turn,
      season: sim.state.season,
      activePanel: sim.state.activePanel,
      gold: sim.state.gold,
      totalGrain: sim.getTotalGrain(),
      victory: sim.state.victory,
      player: { x: sel.x, y: sel.y },
    };
  };

  window.game = {
    get state() {
      return getExposedState();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      for (let i = 0; i < steps; i++) {
        mapRenderer.render(sim.state, 1 / 60);
      }
    },
    pause() {
      paused = true;
    },
    resume() {
      paused = false;
    },
    switchPanel(panel: PanelId) {
      ui.switchPanel(panel);
    },
    advanceSeason() {
      ui.handleAdvanceSeason();
    },
  };
}

bootstrap().catch((err) => {
  console.error('Failed to bootstrap Imperial Supply Command:', err);
});
