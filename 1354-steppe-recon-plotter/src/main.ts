import { createAudio } from '@pillowfort/web-kit/audio';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { CartographyRenderer } from './renderer';
import { SteppeSimulation } from './simulation';
import { UIController } from './ui';

interface SavedProfile {
  highScore: number;
  seenConcepts: string[];
}

const DEFAULT_PROFILE: SavedProfile = {
  highScore: 0,
  seenConcepts: [],
};

async function bootstrap(): Promise<void> {
  // Wait for bundled offline OFL fonts before first canvas draw
  if (document.fonts?.ready) {
    await document.fonts.ready.catch(() => {});
  }

  const canvas = document.getElementById('map-canvas') as HTMLCanvasElement;
  const sim = new SteppeSimulation();
  const renderer = new CartographyRenderer(canvas);

  // Audio setup via @pillowfort/web-kit/audio
  const audio = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.65,
    muteStorageKey: 'steppe_recon_muted',
  });

  let audioLoaded = false;
  let bgmStarted = false;

  const ensureAudioStarted = async () => {
    await audio.unlock();
    if (!audioLoaded) {
      audioLoaded = true;
      await audio.load({
        bgm: 'assets/audio/steppe_ambient.mp3',
        plot: 'assets/audio/sfx_plot.wav',
        rustle: 'assets/audio/sfx_rustle.wav',
        courier: 'assets/audio/sfx_courier.wav',
        alert: 'assets/audio/sfx_alert.wav',
        intercept: 'assets/audio/sfx_intercept.wav',
        day: 'assets/audio/sfx_day.wav',
        forage: 'assets/audio/sfx_forage.wav',
        victory: 'assets/audio/sfx_victory.wav',
        defeat: 'assets/audio/sfx_defeat.wav',
      });
    }
    if (!bgmStarted && !audio.isMuted()) {
      bgmStarted = true;
      audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  };

  const playSfx = (key: string) => {
    if (!audioLoaded || audio.isMuted()) return;
    audio.playSfx(key, { volume: 0.65, jitter: 0.04 });
  };

  // Hydrate persistent records
  const profile = await loadState<SavedProfile>('steppe_recon_profile', DEFAULT_PROFILE);
  if (profile && typeof profile === 'object') {
    if (Number.isFinite(profile.highScore)) {
      sim.highScore = profile.highScore;
    }
    if (Array.isArray(profile.seenConcepts)) {
      for (const c of profile.seenConcepts) sim.seenConcepts.add(c);
    }
  }

  const persistProfile = () => {
    void saveState('steppe_recon_profile', {
      highScore: Math.max(sim.highScore, sim.score),
      seenConcepts: Array.from(sim.seenConcepts),
    });
  };

  registerAutoSave(
    () => ({
      steppe_recon_profile: {
        highScore: Math.max(sim.highScore, sim.score),
        seenConcepts: Array.from(sim.seenConcepts),
      },
    }),
    { intervalMs: 12000 },
  );

  const ui = new UIController({
    sim,
    renderer,
    onToggleMute: () => {
      void ensureAudioStarted();
      const muted = audio.toggleMute();
      if (!muted && !bgmStarted && audioLoaded) {
        bgmStarted = true;
        audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
      }
      return muted;
    },
    onSfx: playSfx,
    onStartCampaign: (withTutorial) => {
      void ensureAudioStarted();
      playSfx('rustle');
      sim.resetCampaign(true);
      ui.setInteractionMode('march');
      ui.startTutorial(withTutorial);
      ui.sync();
    },
    onRestartCampaign: () => {
      void ensureAudioStarted();
      playSfx('rustle');
      sim.resetCampaign(true);
      ui.setInteractionMode('march');
      ui.startTutorial(false);
      ui.sync();
    },
  });

  sim.onSfx = playSfx;
  sim.onConceptTriggered = (conceptId) => {
    ui.showConcept(conceptId);
    persistProfile();
  };
  sim.onStateChanged = () => {
    if (sim.screen === 'gameover') {
      persistProfile();
    }
    ui.sync();
  };

  // Unlock audio on first pointer interaction
  const unlockOnce = () => {
    void ensureAudioStarted();
    window.removeEventListener('pointerdown', unlockOnce);
    window.removeEventListener('keydown', unlockOnce);
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('keydown', unlockOnce, { passive: true });

  // Canvas pointer interactions (click / tap coordinate grid)
  canvas.addEventListener('pointermove', (ev) => {
    renderer.hoverTile = renderer.screenToGrid(ev.clientX, ev.clientY);
  });

  canvas.addEventListener('pointerleave', () => {
    renderer.hoverTile = null;
  });

  canvas.addEventListener('pointerdown', (ev) => {
    if (sim.screen !== 'playing') return;
    const tile = renderer.screenToGrid(ev.clientX, ev.clientY);
    if (!tile) return;

    // Check if player tapped/clicked an allied unit directly to select it
    const clickedAlly = sim.getAllies().find((a) => a.col === tile.col && a.row === tile.row);
    if (clickedAlly && clickedAlly.id !== sim.selectedUnitId && renderer.interactionMode !== 'recon') {
      sim.selectedUnitId = clickedAlly.id;
      playSfx('rustle');
      ui.sync();
      return;
    }

    if (renderer.interactionMode === 'recon') {
      sim.rotateUnitCone(sim.selectedUnitId, tile.col, tile.row);
      ui.setInteractionMode('march');
      ui.sync();
      return;
    }

    if (renderer.interactionMode === 'march') {
      const ok = sim.plotOrder(sim.selectedUnitId, 'march', tile);
      if (ok) ui.sync();
    }
  });

  // Desktop keyboard shortcuts (1/2/3 select detachment, Space/Enter advance day, M mute)
  window.addEventListener('keydown', (ev) => {
    if (sim.screen !== 'playing') return;
    if (ev.key === '1') {
      sim.selectedUnitId = 'vanguard';
      ui.sync();
    } else if (ev.key === '2') {
      sim.selectedUnitId = 'center';
      ui.sync();
    } else if (ev.key === '3') {
      sim.selectedUnitId = 'rear';
      ui.sync();
    } else if (ev.key === 'Enter' || ev.key === ' ') {
      const modalOpen =
        !document.getElementById('concept-modal')!.classList.contains('hidden') ||
        !document.getElementById('glossary-modal')!.classList.contains('hidden');
      if (!modalOpen) {
        ev.preventDefault();
        sim.advanceDay();
      }
    } else if (ev.key.toLowerCase() === 'm') {
      const muted = audio.toggleMute();
      document.getElementById('btn-mute')!.textContent = muted ? 'Audio: Off' : 'Audio: On';
    }
  });

  // Responsive resize listener
  window.addEventListener('resize', () => {
    renderer.resize();
  });

  // Expose deterministic window.game handle for playtesting
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const step = 1 / 60;
      let remaining = Math.max(0, seconds);
      while (remaining > 0) {
        const dt = Math.min(step, remaining);
        sim.stepVisuals(dt);
        remaining -= dt;
      }
      renderer.render(sim);
    },
    pause() {
      sim.paused = true;
    },
    resume() {
      sim.paused = false;
    },
    advanceDay() {
      sim.advanceDay();
    },
    selectUnit(id: string) {
      sim.selectedUnitId = id;
      ui.sync();
    },
    startGame(withTutorial = false) {
      sim.resetCampaign(true);
      ui.setInteractionMode('march');
      ui.startTutorial(withTutorial);
      ui.sync();
    },
  };

  // Main render loop
  let lastTime = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.1, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    sim.stepVisuals(dt);
    renderer.render(sim);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

void bootstrap();
