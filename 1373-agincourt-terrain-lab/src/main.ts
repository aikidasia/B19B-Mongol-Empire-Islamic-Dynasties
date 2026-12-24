import Phaser from 'phaser';
import { LabAudio } from './audio';
import { SCENARIO_PRESETS } from './eduContent';
import { TerrainPhysicsSim } from './physics';
import { TerrainScene } from './scenes/TerrainScene';
import { GameScreen, SimConfig } from './types';
import { LabUI } from './ui';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as any)?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (this: any, ctx: any, go: any, el: any) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

async function boot(): Promise<void> {
  try {
    await document.fonts.ready;
  } catch {
    // Fallback if fonts API unavailable
  }

  const sim = new TerrainPhysicsSim(SCENARIO_PRESETS.agincourt);
  const audio = new LabAudio();
  void audio.init();

  let screen: GameScreen = 'title';
  let paused = false;

  const scene = new TerrainScene();
  scene.bindSim(sim);

  const ui = new LabUI(sim, audio, {
    onStartLab: () => {
      screen = 'playing';
    },
    onRunToggle: () => {
      if (sim.completed) {
        sim.reset(true);
        scene.clearRuts();
      }
      sim.running = !sim.running;
      if (sim.running) {
        screen = 'playing';
      }
    },
    onReset: () => {
      sim.reset(true);
      scene.clearRuts();
      ui.updateTelemetry(sim.getTelemetry());
      scene.syncVisuals(0.016);
    },
    onRestToggle: () => {
      sim.toggleForcedRest();
      ui.updateTelemetry(sim.getTelemetry());
    },
    onConfigChange: () => {
      ui.updateTelemetry(sim.getTelemetry());
      scene.syncVisuals(0.016);
    },
    onModalStateChange: () => {
      ui.updateTelemetry(sim.getTelemetry());
    },
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#232b36',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat,
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    sim.running = false;
  });

  const stepFrame = (dtSec: number) => {
    if (paused) return;
    const events = sim.step(dtSec);

    if (events.stepSound) {
      audio.playMudStep(sim.soilMoisturePct);
    }
    if (events.armorClank) {
      audio.playArmorClank(sim.config.armorClass === 'heavy');
    }
    if (events.restTriggered) {
      audio.playRestCue();
    }
    if (events.triggeredConcepts.length > 0 && screen === 'playing') {
      ui.queueConcepts(events.triggeredConcepts);
    }
    if (events.trialCompleted) {
      ui.showTrialSummary(sim.getTelemetry());
    }

    const tel = sim.getTelemetry();
    audio.updateRainAmbience(dtSec, tel.rainfallMmHr);
    ui.updateTelemetry(tel);
    scene.syncVisuals(dtSec);
    syncWindowHandle();
  };

  // Drive simulation from Phaser's main loop
  game.events.on(Phaser.Core.Events.STEP, (_time: number, deltaMs: number) => {
    stepFrame(Math.min(0.05, deltaMs / 1000));
  });

  const syncWindowHandle = () => {
    const tel = sim.getTelemetry();
    const lead = sim.units[0] ?? { xM: 0, yM: 0, fatigue: 0 };
    if (!window.game) return;
    window.game.state = {
      screen,
      score: Math.round(tel.progressPct) + ui.trials.length * 100,
      lives: 1,
      player: {
        x: Math.round(lead.xM * 10) / 10,
        y: Math.round(lead.yM * 10) / 10,
        progressPct: Math.round(tel.progressPct),
        fatigue: Math.round(tel.avgFatiguePct),
      },
      telemetry: tel,
      config: { ...sim.config },
      activeModal: ui.activeModal,
      tutorialStep: ui.tutorialStep,
      trialsCompleted: ui.trials.length,
    };
  };

  window.game = {
    state: {
      screen: 'title',
      score: 0,
      lives: 1,
      player: { x: 0, y: 12, progressPct: 0, fatigue: 0 },
      telemetry: sim.getTelemetry(),
      config: { ...sim.config },
      activeModal: 'title',
      tutorialStep: -1,
      trialsCompleted: 0,
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        stepFrame(dt);
      }
    },
    pause() {
      paused = true;
      sim.running = false;
      syncWindowHandle();
    },
    resume() {
      paused = false;
      syncWindowHandle();
    },
    startGame() {
      audio.unlockAndStartBgm();
      screen = 'playing';
      ui.enterLab(true);
      syncWindowHandle();
    },
    runTrial() {
      if (screen === 'title') {
        screen = 'playing';
        ui.enterLab(false);
      }
      ui.dismissAllModals();
      if (sim.completed) {
        sim.reset(true);
        scene.clearRuts();
      }
      sim.running = true;
      syncWindowHandle();
    },
    resetTrial() {
      sim.reset(true);
      scene.clearRuts();
      ui.updateTelemetry(sim.getTelemetry());
      scene.syncVisuals(0.016);
      syncWindowHandle();
    },
    setConfig(partial: Partial<SimConfig>) {
      sim.updateConfig(partial);
      ui.syncControlsFromConfig();
      ui.updateTelemetry(sim.getTelemetry());
      scene.syncVisuals(0.016);
      syncWindowHandle();
    },
    dismissModals() {
      ui.dismissAllModals();
      syncWindowHandle();
    },
  };

  syncWindowHandle();
}

void boot();
