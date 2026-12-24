import * as THREE from 'three';
import { loadState, saveState } from '@pillowfort/web-kit/platform';
import {
  type BlockType,
  type CameraMode,
  type GameScreen,
  type GameStateSnapshot,
  type SaveProgress,
  type ToolMode,
  type WallAnalysis,
} from './types';
import {
  buildStarterBlueprint,
  CONCEPTS,
  STAGES,
} from './stages';
import { analyzeWall, createEmptyGrid } from './statics';
import { GraniteScene } from './scene';
import { SoundController } from './audio';
import { GameUI } from './ui';

const SAVE_KEY = 'granite_wall_statics_progress_v1';
const DEFAULT_SAVE: SaveProgress = {
  schemaVersion: 1,
  currentStageId: 1,
  completedStages: [],
  seenConcepts: [],
  tutorialDone: false,
  bestStabilityByStage: {},
};

class GraniteWallGame {
  private scene: GraniteScene;
  private sound: SoundController;
  private ui: GameUI;
  private timer = new THREE.Timer();

  private screen: GameScreen = 'title';
  private paused = false;
  private stageId = 1;
  private cameraMode: CameraMode = 'side';
  private selectedTool: ToolMode = 'heavy';
  private showPlumb = true;
  private showVectors = false;

  private grid: (BlockType | null)[][] = createEmptyGrid();
  private analysis: WallAnalysis;
  private progress: SaveProgress = structuredClone(DEFAULT_SAVE);

  // Interactive tutorial state (Stage 1)
  private tutorialStep: number | null = 0;
  private tutorialVisitedOrbit = false;

  // Rain simulation state
  private rainTesting = false;
  private rainElapsed = 0;
  private rainRumblePlayed = false;
  private conceptQueue: string[] = [];

  // Pointer & keyboard blueprint cursor state
  private isPainting = false;
  private lastPaintedKey = '';
  private cursorRow = 1;
  private cursorCol = 3;

  constructor() {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    this.scene = new GraniteScene(canvas);
    this.sound = new SoundController();
    this.ui = new GameUI({
      onStartGame: () => this.startGame(),
      onSelectStage: (id) => this.selectStage(id),
      onSelectTool: (tool) => this.setTool(tool),
      onToggleCamera: () => this.toggleCameraMode(),
      onTogglePlumb: () => this.togglePlumb(),
      onToggleVectors: () => this.toggleVectors(),
      onToggleMute: () => {
        const muted = this.sound.toggleMute();
        this.ui.updateMuteButton(muted);
      },
      onLoadStarter: () => this.loadStarterWall(),
      onClearWall: () => this.clearWall(),
      onRunRainTest: () => {
        if (this.rainTesting) {
          this.stopRainTest(false);
        } else {
          this.startRainTest();
        }
      },
      onSkipTutorial: () => {
        this.sound.playClick();
        this.progress.tutorialDone = true;
        this.tutorialStep = null;
        this.ui.updateTutorialStep(null);
        void this.persistProgress();
      },
      onModalClosed: () => {
        this.sound.playClick();
        this.showNextQueuedConcept();
      },
    });

    // Show a monumental Great Enclosure wall on the animated title screen
    this.grid = buildStarterBlueprint(4);
    this.analysis = analyzeWall(this.grid, 0, this.getStage());
    this.scene.syncWall(this.grid, this.analysis);

    this.bindInputs(canvas);
    this.registerWindowHandle();
    void this.boot();
  }

  private async boot(): Promise<void> {
    try {
      await document.fonts.ready;
    } catch {
      // continue if fonts fail
    }

    const saved = await loadState<SaveProgress>(SAVE_KEY, DEFAULT_SAVE);
    if (saved && typeof saved === 'object') {
      this.progress = {
        ...structuredClone(DEFAULT_SAVE),
        ...saved,
        completedStages: Array.isArray(saved.completedStages) ? saved.completedStages : [],
        seenConcepts: Array.isArray(saved.seenConcepts) ? saved.seenConcepts : [],
        bestStabilityByStage:
          saved.bestStabilityByStage && typeof saved.bestStabilityByStage === 'object'
            ? saved.bestStabilityByStage
            : {},
      };
    }

    this.ui.updateMuteButton(this.sound.isMuted());
    await Promise.all([this.scene.warmup(), this.sound.preload()]);
    this.ui.setReady();

    requestAnimationFrame((t) => this.loop(t));
  }

  private getStage() {
    return STAGES.find((s) => s.id === this.stageId) ?? STAGES[0];
  }

  private startGame(): void {
    this.sound.unlockAndStartBgm();
    this.sound.playClick();
    this.screen = 'playing';
    this.scene.setTitleMode(false);
    this.ui.showGameplay();

    // Start at stage 1 for fresh players or resume saved stage
    const initialStage =
      this.progress.currentStageId >= 1 && this.progress.currentStageId <= STAGES.length
        ? this.progress.currentStageId
        : 1;
    this.selectStage(initialStage, true);
  }

  selectStage(id: number, silent = false): void {
    if (!silent) this.sound.playClick();
    if (this.rainTesting) this.stopRainTest(false);

    this.stageId = Math.max(1, Math.min(STAGES.length, id));
    this.progress.currentStageId = this.stageId;
    const stage = this.getStage();

    this.scene.setTargetCourses(stage.targetCourses);
    this.ui.updateStage(stage, this.progress.completedStages);

    // Ensure selected tool is unlocked on this stage
    if (this.selectedTool !== 'erase' && !stage.unlockedTools.includes(this.selectedTool)) {
      this.setTool('heavy', true);
    }

    // Auto-enable force vectors on stages that introduce them
    if (stage.autoEnableVectors && !this.showVectors) {
      this.showVectors = true;
      this.scene.setVectorsVisible(true);
      this.ui.updateVectorsButton(true);
    }

    // Give a clean foundation row on Stage 1 so the player sees the 3D curved wall immediately
    this.grid = createEmptyGrid();
    if (this.stageId === 1) {
      this.grid[0][2] = 'heavy';
      this.grid[0][3] = 'heavy';
      this.grid[0][4] = 'heavy';
    } else {
      // Load a partial base for higher stages so players can build upward right away
      this.grid[0][1] = 'heavy';
      this.grid[0][2] = 'heavy';
      this.grid[0][3] = 'heavy';
      this.grid[0][4] = 'heavy';
      this.grid[0][5] = 'heavy';
    }

    this.recomputeAndSync();

    // Tutorial only on Stage 1 if not completed
    if (this.stageId === 1 && !this.progress.tutorialDone) {
      this.tutorialStep = 0;
      this.tutorialVisitedOrbit = false;
      this.ui.updateTutorialStep(0);
    } else {
      this.tutorialStep = null;
      this.ui.updateTutorialStep(null);
    }

    // Queue any unseen concept popups when advancing to later stages (not on initial boot into Stage 1,
    // so the player lands immediately in live interactive gameplay with the tutorial coach banner)
    if (!silent) {
      this.conceptQueue = stage.conceptsToIntroduce.filter(
        (cid) => !this.progress.seenConcepts.includes(cid) && Boolean(CONCEPTS[cid]),
      );
      if (this.conceptQueue.length > 0 && !this.ui.isModalOpen()) {
        this.showNextQueuedConcept();
      }
    }

    void this.persistProgress();
  }

  private triggerConceptOnce(conceptId: string): void {
    if (this.progress.seenConcepts.includes(conceptId)) return;
    if (!CONCEPTS[conceptId]) return;
    if (this.ui.isModalOpen()) {
      if (!this.conceptQueue.includes(conceptId)) {
        this.conceptQueue.push(conceptId);
      }
      return;
    }
    this.conceptQueue.push(conceptId);
    this.showNextQueuedConcept();
  }

  private showNextQueuedConcept(): void {
    if (this.conceptQueue.length === 0) return;
    const nextId = this.conceptQueue.shift()!;
    const concept = CONCEPTS[nextId];
    if (!concept) return;
    if (!this.progress.seenConcepts.includes(nextId)) {
      this.progress.seenConcepts.push(nextId);
      void this.persistProgress();
    }
    this.sound.playAdvisor();
    this.ui.showConceptModal(concept);
  }

  private setTool(tool: ToolMode, silent = false): void {
    const stage = this.getStage();
    if (tool !== 'erase' && !stage.unlockedTools.includes(tool)) return;
    this.selectedTool = tool;
    this.ui.updateSelectedTool(tool);
    if (!silent) this.sound.playClick();
  }

  setCameraMode(mode: CameraMode): void {
    this.cameraMode = mode;
    this.scene.setCameraMode(mode);
    this.ui.updateCameraButton(mode);
    if (mode === 'orbit') {
      this.tutorialVisitedOrbit = true;
      this.checkTutorialProgress();
    }
  }

  private toggleCameraMode(): void {
    this.sound.playClick();
    this.setCameraMode(this.cameraMode === 'side' ? 'orbit' : 'side');
  }

  private togglePlumb(): void {
    this.sound.playClick();
    this.showPlumb = !this.showPlumb;
    this.scene.setPlumbVisible(this.showPlumb);
    this.ui.updatePlumbButton(this.showPlumb);
  }

  private toggleVectors(): void {
    this.sound.playClick();
    this.showVectors = !this.showVectors;
    this.scene.setVectorsVisible(this.showVectors);
    this.ui.updateVectorsButton(this.showVectors);
  }

  loadStarterWall(): void {
    if (this.rainTesting) return;
    this.sound.playPlace('heavy');
    this.grid = buildStarterBlueprint(this.stageId);
    this.recomputeAndSync();
    this.checkTutorialProgress();
  }

  private clearWall(): void {
    if (this.rainTesting) return;
    this.sound.playRemove();
    this.grid = createEmptyGrid();
    this.recomputeAndSync();
  }

  private applyToolAt(row: number, col: number): void {
    if (this.rainTesting || this.ui.isModalOpen()) return;
    const current = this.grid[row][col];

    if (this.selectedTool === 'erase') {
      if (current === null) return;
      this.grid[row][col] = null;
      this.sound.playRemove();
    } else {
      if (current === this.selectedTool) return;
      this.grid[row][col] = this.selectedTool;
      this.sound.playPlace(this.selectedTool);
    }

    this.recomputeAndSync();
    this.checkTutorialProgress();
  }

  private recomputeAndSync(): void {
    const stage = this.getStage();
    const activeRain = this.rainTesting
      ? stage.rainIntensity * Math.min(1, this.rainElapsed / (stage.rainDurationSec * 0.45))
      : 0;

    this.analysis = analyzeWall(this.grid, activeRain, stage);
    this.scene.syncWall(this.grid, this.analysis);
    this.ui.updateAnalysis(this.analysis, stage);
  }

  private checkTutorialProgress(): void {
    if (this.tutorialStep === null) return;
    const a = this.analysis;

    if (this.tutorialStep === 0 && a.baseWidth >= 4) {
      this.tutorialStep = 1;
      this.setTool('medium', true);
      this.sound.playAdvisor();
      this.ui.updateTutorialStep(1);
    } else if (this.tutorialStep === 1 && a.maxCourseReached >= 4 && a.batterAngleDeg >= 4) {
      this.tutorialStep = 2;
      this.sound.playAdvisor();
      this.ui.updateTutorialStep(2);
    } else if (this.tutorialStep === 2 && this.tutorialVisitedOrbit) {
      this.tutorialStep = 3;
      this.sound.playAdvisor();
      this.ui.updateTutorialStep(3);
    }
  }

  startRainTest(): void {
    if (this.rainTesting || this.screen !== 'playing') return;
    if (this.analysis.blockCount === 0) {
      this.sound.playAdvisor();
      return;
    }

    this.sound.playClick();
    void this.sound.startRainAmbience();
    this.rainTesting = true;
    this.rainElapsed = 0;
    this.rainRumblePlayed = false;
    this.scene.setRainState(true, 0.15);
    this.ui.updateRainTesting(true, 0);
  }

  private stopRainTest(evaluateResult: boolean): void {
    const stage = this.getStage();
    this.rainTesting = false;
    this.sound.stopRainAmbience();
    this.ui.updateRainTesting(false, 0);

    if (!evaluateResult) {
      this.scene.setRainState(false, 0);
      this.recomputeAndSync();
      return;
    }

    // Final evaluation at full storm intensity
    const finalAnalysis = analyzeWall(this.grid, stage.rainIntensity, stage);
    this.analysis = finalAnalysis;
    this.ui.updateAnalysis(finalAnalysis, stage);

    const passed =
      finalAnalysis.maxCourseReached >= stage.targetCourses &&
      finalAnalysis.stabilityScore >= stage.minStability &&
      finalAnalysis.failedCount === 0;

    if (passed) {
      this.sound.playSuccess();
      if (!this.progress.completedStages.includes(stage.id)) {
        this.progress.completedStages.push(stage.id);
      }
      const prevBest = this.progress.bestStabilityByStage[stage.id] ?? 0;
      this.progress.bestStabilityByStage[stage.id] = Math.max(prevBest, finalAnalysis.stabilityScore);
      if (this.stageId === 1) {
        this.progress.tutorialDone = true;
        this.tutorialStep = null;
        this.ui.updateTutorialStep(null);
      }
      this.ui.updateStage(stage, this.progress.completedStages);
      void this.persistProgress();
    } else {
      this.sound.playRumble();
    }

    this.ui.showRainResultModal({
      passed,
      stage,
      analysis: finalAnalysis,
      hasNextStage: this.stageId < STAGES.length,
      onNextStage: () => {
        this.scene.setRainState(false, 0);
        this.selectStage(this.stageId + 1);
      },
      onRevise: () => {
        this.scene.setRainState(false, 0);
        this.recomputeAndSync();
      },
    });
  }

  private stepSimulation(dt: number): void {
    if (this.paused) return;

    if (this.rainTesting) {
      const stage = this.getStage();
      this.rainElapsed += dt;
      const progress = Math.min(1, this.rainElapsed / stage.rainDurationSec);
      const currentRain = stage.rainIntensity * Math.min(1, progress * 1.45);

      this.analysis = analyzeWall(this.grid, currentRain, stage);
      this.scene.setRainState(true, currentRain);
      this.scene.updateOverlays(this.analysis);
      this.ui.updateAnalysis(this.analysis, stage);
      this.ui.updateRainTesting(true, progress);

      if (this.analysis.failedCount > 0) {
        const triggered = this.scene.triggerFailures(this.analysis);
        if (triggered && !this.rainRumblePlayed) {
          this.rainRumblePlayed = true;
          this.sound.playRumble();
        }
      }

      if (this.rainElapsed >= stage.rainDurationSec) {
        this.stopRainTest(true);
      }
    }

    this.scene.update(dt);
    this.syncWindowState();
  }

  private loop(time: number): void {
    this.timer.update(time);
    const dt = Math.min(this.timer.getDelta(), 0.05);

    this.stepSimulation(dt);
    this.scene.render();

    requestAnimationFrame((t) => this.loop(t));
  }

  private bindInputs(canvas: HTMLCanvasElement): void {
    window.addEventListener('resize', () => this.scene.resize());

    canvas.addEventListener('pointerdown', (e) => {
      if (this.screen !== 'playing' || this.cameraMode !== 'side' || this.ui.isModalOpen()) return;
      if (e.button === 2) return;
      const cell = this.scene.pickGridCell(e.clientX, e.clientY);
      if (cell) {
        this.isPainting = true;
        this.lastPaintedKey = `${cell.row},${cell.col}`;
        this.applyToolAt(cell.row, cell.col);
      }
    });

    canvas.addEventListener('pointermove', (e) => {
      if (this.screen !== 'playing' || this.cameraMode !== 'side' || this.ui.isModalOpen()) {
        this.scene.setHoverCell(null, this.selectedTool);
        return;
      }
      const cell = this.scene.pickGridCell(e.clientX, e.clientY);
      this.scene.setHoverCell(cell, this.selectedTool);
      if (this.isPainting && cell) {
        const key = `${cell.row},${cell.col}`;
        if (key !== this.lastPaintedKey) {
          this.lastPaintedKey = key;
          this.applyToolAt(cell.row, cell.col);
        }
      }
    });

    const endPaint = () => {
      this.isPainting = false;
      this.lastPaintedKey = '';
    };
    window.addEventListener('pointerup', endPaint);
    window.addEventListener('pointercancel', endPaint);

    // Keyboard shortcuts & blueprint cursor navigation
    window.addEventListener('keydown', (e) => {
      if (this.screen !== 'playing') return;
      if (this.ui.isModalOpen()) {
        if (e.key === 'Escape' || e.key === 'Enter') {
          this.ui.closeModal();
        }
        return;
      }

      const key = e.key.toLowerCase();
      if (e.key === 'ArrowLeft' || key === 'a') {
        this.cursorCol = Math.max(0, this.cursorCol - 1);
        this.scene.setHoverCell({ row: this.cursorRow, col: this.cursorCol }, this.selectedTool);
        this.syncWindowState();
      } else if (e.key === 'ArrowRight' || key === 'd') {
        this.cursorCol = Math.min(6, this.cursorCol + 1);
        this.scene.setHoverCell({ row: this.cursorRow, col: this.cursorCol }, this.selectedTool);
        this.syncWindowState();
      } else if (e.key === 'ArrowUp' || key === 'w') {
        this.cursorRow = Math.min(7, this.cursorRow + 1);
        this.scene.setHoverCell({ row: this.cursorRow, col: this.cursorCol }, this.selectedTool);
        this.syncWindowState();
      } else if (e.key === 'ArrowDown' || key === 's') {
        this.cursorRow = Math.max(0, this.cursorRow - 1);
        this.scene.setHoverCell({ row: this.cursorRow, col: this.cursorCol }, this.selectedTool);
        this.syncWindowState();
      } else if (e.key === 'Enter' || key === 'e') {
        this.applyToolAt(this.cursorRow, this.cursorCol);
        this.syncWindowState();
      } else if (e.key === '1') this.setTool('heavy');
      else if (e.key === '2') this.setTool('medium');
      else if (e.key === '3') this.setTool('drain');
      else if (e.key === '4') this.setTool('capstone');
      else if (e.key === '5' || e.key === 'Backspace') this.setTool('erase');
      else if (key === 'v') this.toggleCameraMode();
      else if (key === 'p') this.togglePlumb();
      else if (key === 'f') this.toggleVectors();
      else if (key === 'r') this.clearWall();
      else if (e.code === 'Space') {
        e.preventDefault();
        if (this.rainTesting) this.stopRainTest(false);
        else this.startRainTest();
      }
    });
  }

  private async persistProgress(): Promise<void> {
    await saveState(SAVE_KEY, this.progress);
  }

  private buildStateSnapshot(): GameStateSnapshot {
    const stage = this.getStage();
    const rainProgress = this.rainTesting
      ? Math.min(1, this.rainElapsed / stage.rainDurationSec)
      : 0;
    return {
      screen: this.screen,
      score: this.progress.completedStages.length * 100 + this.analysis.stabilityScore,
      lives: 3,
      stageId: this.stageId,
      cameraMode: this.cameraMode,
      selectedTool: this.selectedTool,
      blockCount: this.analysis.blockCount,
      stability: this.analysis.stabilityScore,
      batterAngleDeg: Math.round(this.analysis.batterAngleDeg * 10) / 10,
      maxCourseReached: this.analysis.maxCourseReached,
      rainTesting: this.rainTesting,
      rainProgress: Math.round(rainProgress * 100) / 100,
      player: {
        x: this.cursorCol,
        y: this.cursorRow,
        z: this.scene.getCameraPosition().z,
      },
    };
  }

  private syncWindowState(): void {
    if (window.game) {
      window.game.state = this.buildStateSnapshot();
    }
  }

  private registerWindowHandle(): void {
    window.game = {
      state: this.buildStateSnapshot(),
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = 1 / 60;
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(dt);
        }
        this.scene.render();
      },
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      loadStarterWall: () => {
        this.loadStarterWall();
      },
      startRainTest: () => {
        this.startRainTest();
      },
      setCameraMode: (mode: CameraMode) => {
        this.setCameraMode(mode);
      },
      selectStage: (id: number) => {
        this.selectStage(id);
      },
      dismissModal: () => {
        this.ui.closeModal();
      },
    };
  }
}

new GraniteWallGame();
