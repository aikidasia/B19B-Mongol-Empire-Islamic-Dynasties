import Phaser from 'phaser';
import { loadState, saveState, registerAutoSave } from '@pillowfort/web-kit/platform';
import type { GameRuntimeState, SaveData, ScenarioId } from './types';
import { HarborScene } from './HarborScene';
import { UIController } from './ui';
import { gameAudio } from './audio';

const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  completedScenarios: [],
  tutorialSeen: false,
  score: 0,
};

async function bootstrap(): Promise<void> {
  // Wait briefly for offline OFL fonts so Canvas text renders cleanly
  if (document.fonts?.ready) {
    await Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => setTimeout(resolve, 600)),
    ]);
  }

  const rawSave = await loadState<Partial<SaveData>>('golden_horn_save', DEFAULT_SAVE);
  const saveData: SaveData = {
    ...DEFAULT_SAVE,
    ...(rawSave && typeof rawSave === 'object' ? rawSave : {}),
    completedScenarios: Array.isArray(rawSave?.completedScenarios)
      ? (rawSave.completedScenarios.filter(
          (id): id is ScenarioId => id === 'chain' || id === 'slipway' || id === 'pontoon',
        ))
      : [],
    score: Number.isFinite(rawSave?.score) ? Number(rawSave.score) : 0,
  };

  void gameAudio.preload();

  const runtimeState: GameRuntimeState = {
    screen: 'title',
    score: saveData.score,
    lives: 3,
    scenarioId: 'chain',
    formulaComplete: false,
    isSafeDesign: false,
    testRunning: false,
    completedScenarios: [...saveData.completedScenarios],
    player: { x: 480, y: 360 },
  };

  const scene = new HarborScene();

  const ui = new UIController({
    onStartGame: () => {
      runtimeState.screen = 'playing';
      const showTutorial = !saveData.tutorialSeen;
      saveData.tutorialSeen = true;
      void saveState('golden_horn_save', saveData);
      ui.showGameplay(showTutorial);
      ui.loadScenario(runtimeState.scenarioId, false);
    },
    onSelectScenario: (id) => {
      runtimeState.scenarioId = id;
      ui.loadScenario(id, true);
      scene.setScenarioState(id, ui.getSliderValues());
      runtimeState.isSafeDesign = ui.isDesignSafe();
      runtimeState.formulaComplete = ui.isFormulaComplete();
    },
    onSliderChange: (values) => {
      scene.setScenarioState(runtimeState.scenarioId, values);
      runtimeState.isSafeDesign = ui.isDesignSafe();
    },
    onFormulaChange: (isComplete) => {
      runtimeState.formulaComplete = isComplete;
    },
    onRunTest: () => {
      runtimeState.testRunning = true;
      scene.startLoadTest(ui.isFormulaComplete());
    },
  });

  ui.setCompletedScenarios(saveData.completedScenarios);

  scene.setCallbacks({
    onReady: () => {
      runtimeState.player = scene.getStageFocalPoint();
    },
    onTestComplete: (passed, reason) => {
      runtimeState.testRunning = false;
      if (passed && !saveData.completedScenarios.includes(runtimeState.scenarioId)) {
        saveData.completedScenarios.push(runtimeState.scenarioId);
        saveData.score = saveData.completedScenarios.length * 100;
        runtimeState.score = saveData.score;
        runtimeState.completedScenarios = [...saveData.completedScenarios];
        void saveState('golden_horn_save', saveData);
      }
      ui.showTestResult(passed, reason);
    },
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    backgroundColor: '#102a3c',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: window.innerWidth,
      height: window.innerHeight,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [scene],
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Register seamless tab-close & periodic auto-save
  registerAutoSave(() => ({ golden_horn_save: saveData }), { intervalMs: 12000 });

  // Expose typed window.game handle for deterministic testing & debugging
  window.game = {
    state: runtimeState,
    sim: (seconds: number) => {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.advanceSimulation(dt);
      }
      runtimeState.player = scene.getStageFocalPoint();
      runtimeState.testRunning = scene.isTestRunning();
    },
    pause: () => {
      game.scene.pause('HarborScene');
    },
    resume: () => {
      game.scene.resume('HarborScene');
    },
    selectScenario: (id: ScenarioId) => {
      runtimeState.scenarioId = id;
      ui.loadScenario(id, false);
      scene.setScenarioState(id, ui.getSliderValues());
    },
    runTest: () => {
      runtimeState.testRunning = true;
      scene.startLoadTest(ui.isFormulaComplete());
    },
  };
}

void bootstrap();
