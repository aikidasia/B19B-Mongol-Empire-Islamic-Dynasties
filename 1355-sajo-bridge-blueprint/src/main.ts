import { createAudio } from '@pillowfort/web-kit/audio';
import { loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { TUTORIAL_STEPS } from './education';
import { coordKey, evaluateBridge, findBridgePath, getCell } from './physics';
import { BlueprintRenderer } from './renderer';
import { SCENARIOS } from './scenarios';
import {
  BridgeMetrics,
  BridgePiece,
  ConceptId,
  ConvoyUnit,
  CrossingStrategy,
  GameScreen,
  GridCoord,
  SaveData,
  StressTestState,
  ToolType,
} from './types';
import { BlueprintUI } from './ui';

const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  completedScenarios: [],
  bestStars: {},
  seenConcepts: [],
  tutorialCompleted: false,
  highScore: 0,
};

class SajoBridgeGame {
  private canvas: HTMLCanvasElement;
  private renderer: BlueprintRenderer;
  private ui: BlueprintUI;
  private audio = createAudio({ bgmVolume: 0.28, sfxVolume: 0.65 });

  private screen: GameScreen = 'title';
  private save: SaveData = structuredClone(DEFAULT_SAVE);
  private scenarioIndex = 0;
  private pieces = new Map<string, BridgePiece>();
  private activeTool: ToolType = 'pontoon';
  private anchorAngle = 45;
  private floodSurgeEnabled = false;
  private strategy: CrossingStrategy = 'main_direct';
  private hoverCell: GridCoord | null = null;
  private isPointerDown = false;
  private lastPaintedKey = '';

  private tutorialActive = false;
  private tutorialStep = 0;
  private audioUnlocked = false;
  private paused = false;
  private simTime = 0;
  private lastFrameMs = 0;
  private score = 0;

  private metrics: BridgeMetrics;
  private stressTest: StressTestState = this.createIdleStressTest();

  constructor() {
    this.canvas = document.getElementById('blueprint-canvas') as HTMLCanvasElement;
    this.renderer = new BlueprintRenderer(this.canvas);
    this.metrics = evaluateBridge(
      this.currentScenario,
      this.pieces,
      this.floodSurgeEnabled,
      this.strategy
    );

    this.ui = new BlueprintUI({
      onStart: () => this.startGame(),
      onSelectScenario: (idx) => this.loadScenario(idx),
      onSelectTool: (tool) => this.selectTool(tool),
      onChangeAnchorAngle: (angle) => this.setAnchorAngle(angle),
      onToggleFloodSurge: () => this.toggleFloodSurge(),
      onChangeStrategy: (strat) => this.setStrategy(strat),
      onRunTest: () => this.runStressTest(),
      onClearBridge: () => this.clearBridge(),
      onToggleMute: () => this.toggleMute(),
      onSkipTutorial: () => this.finishTutorial(),
      onCloseConcept: () => {},
      onRetryResult: () => {
        this.stressTest = this.createIdleStressTest();
        this.recalculate();
      },
      onNextScenario: () => {
        const next = (this.scenarioIndex + 1) % SCENARIOS.length;
        this.loadScenario(next);
      },
      onPlayClick: () => this.playSfx('click'),
    });

    this.bindInput();
    this.exposeHandle();
    this.initAsync();
  }

  private get currentScenario() {
    return SCENARIOS[this.scenarioIndex];
  }

  private createIdleStressTest(): StressTestState {
    return {
      active: false,
      elapsed: 0,
      duration: 4.2,
      floodActive: false,
      floodWaveProgress: 0,
      convoys: [],
      finished: false,
      passed: false,
      failureMessage: '',
      failedCoord: null,
      stars: 0,
    };
  }

  private async initAsync(): Promise<void> {
    // Load persistent progress safely
    try {
      const loaded = await loadState<SaveData>('sajo_bridge_save_v1', DEFAULT_SAVE);
      if (loaded && typeof loaded === 'object') {
        this.save = {
          ...structuredClone(DEFAULT_SAVE),
          ...loaded,
          completedScenarios: Array.isArray(loaded.completedScenarios)
            ? loaded.completedScenarios
            : [],
          bestStars:
            loaded.bestStars && typeof loaded.bestStars === 'object' ? loaded.bestStars : {},
          seenConcepts: Array.isArray(loaded.seenConcepts) ? loaded.seenConcepts : [],
          highScore: Number.isFinite(loaded.highScore) ? loaded.highScore : 0,
        };
        this.score = this.save.highScore;
      }
    } catch {
      this.save = structuredClone(DEFAULT_SAVE);
    }

    registerAutoSave(() => ({ sajo_bridge_save_v1: this.save }), { intervalMs: 12000 });

    // Preload audio assets in background
    void this.audio.load({
      bgm: 'assets/audio/bgm_drafting.mp3',
      click: 'assets/audio/sfx_click.wav',
      place: 'assets/audio/sfx_place.wav',
      cable: 'assets/audio/sfx_cable.wav',
      remove: 'assets/audio/sfx_remove.wav',
      creak: 'assets/audio/sfx_creak.wav',
      splash: 'assets/audio/sfx_splash.wav',
      pass: 'assets/audio/sfx_pass.wav',
      fail: 'assets/audio/sfx_fail.wav',
    });

    // Wait for offline fonts so canvas labels render crisply
    if (document.fonts?.ready) {
      await document.fonts.ready.catch(() => {});
    }

    // Seed an attractive animated preview bridge on title screen
    this.seedTitlePreviewBridge();
    this.handleResize();
    this.ui.updateScenarioTabs(this.scenarioIndex, this.save);
    this.ui.syncScenarioControls(
      this.currentScenario,
      this.activeTool,
      this.anchorAngle,
      this.floodSurgeEnabled,
      this.strategy
    );
    this.recalculate();

    this.lastFrameMs = performance.now();
    requestAnimationFrame((now) => this.loop(now));
  }

  private seedTitlePreviewBridge(): void {
    this.pieces.clear();
    const r = this.currentScenario.westAbutment.r;
    for (let c = 2; c <= 9; c++) {
      const hasPontoon = c === 4 || c === 7;
      this.pieces.set(coordKey(c, r), {
        c,
        r,
        hasPontoon,
        spanType: 'truss',
        hasCable: false,
        cableAngle: 45,
      });
    }
  }

  private unlockAudio(): void {
    if (this.audioUnlocked) return;
    this.audioUnlocked = true;
    this.audio.unlock();
    this.audio.playBgm('bgm', { loop: true, volume: 0.28, fadeMs: 600 });
    this.ui.updateMuteButton(this.audio.isMuted());
  }

  private playSfx(key: string): void {
    if (!this.audioUnlocked) return;
    this.audio.playSfx(key, { jitter: 0.04 });
  }

  private toggleMute(): void {
    this.unlockAudio();
    this.audio.toggleMute();
    this.ui.updateMuteButton(this.audio.isMuted());
  }

  public startGame(): void {
    this.unlockAudio();
    this.playSfx('click');
    this.screen = 'playing';
    this.ui.setTitleVisible(false);
    this.loadScenario(0, true);
  }

  public loadScenario(index: number, fromStart = false): void {
    const safeIndex = Math.max(0, Math.min(SCENARIOS.length - 1, index));
    this.scenarioIndex = safeIndex;
    const sc = this.currentScenario;

    this.pieces.clear();
    this.stressTest = this.createIdleStressTest();
    this.activeTool = sc.unlockedTools[0] ?? 'pontoon';
    this.floodSurgeEnabled = sc.supportsFloodSurge;
    this.strategy = sc.supportsStrategy ? 'split_ford' : 'main_direct';
    this.anchorAngle = 45;

    this.renderer.computeGridTransform(sc);
    this.ui.updateScenarioTabs(this.scenarioIndex, this.save);
    this.ui.syncScenarioControls(
      sc,
      this.activeTool,
      this.anchorAngle,
      this.floodSurgeEnabled,
      this.strategy
    );
    this.recalculate();

    // Launch interactive tutorial on first visit to Scenario 1
    if (safeIndex === 0 && !this.save.tutorialCompleted && fromStart) {
      this.tutorialActive = true;
      this.tutorialStep = 0;
      this.ui.updateTutorial(TUTORIAL_STEPS[0]);
    } else {
      this.tutorialActive = false;
      this.ui.updateTutorial(null);
      // Automatically show new concept wizard when entering a new scenario concept
      this.maybeTriggerConcept(sc.introConcept);
    }
  }

  private maybeTriggerConcept(id: ConceptId): void {
    if (this.save.seenConcepts.includes(id)) return;
    this.save.seenConcepts.push(id);
    void saveState('sajo_bridge_save_v1', this.save);
    this.ui.showConcept(id);
  }

  private selectTool(tool: ToolType): void {
    if (!this.currentScenario.unlockedTools.includes(tool)) return;
    this.activeTool = tool;
    this.ui.syncScenarioControls(
      this.currentScenario,
      this.activeTool,
      this.anchorAngle,
      this.floodSurgeEnabled,
      this.strategy
    );
    if (tool === 'cable') {
      this.maybeTriggerConcept('anchor_drift');
    } else if (tool === 'prefab') {
      this.maybeTriggerConcept('prefab_ford');
    }
    this.checkTutorialProgress();
  }

  private setAnchorAngle(angle: number): void {
    this.anchorAngle = Math.max(15, Math.min(75, angle));
    // Update all existing cables so students see live geometry response immediately!
    for (const p of this.pieces.values()) {
      if (p.hasCable) {
        p.cableAngle = this.anchorAngle;
      }
    }
    this.recalculate();
  }

  private toggleFloodSurge(): void {
    if (!this.currentScenario.supportsFloodSurge) return;
    this.floodSurgeEnabled = !this.floodSurgeEnabled;
    if (this.floodSurgeEnabled) {
      this.playSfx('splash');
      this.maybeTriggerConcept('flood_surge');
    }
    this.ui.syncScenarioControls(
      this.currentScenario,
      this.activeTool,
      this.anchorAngle,
      this.floodSurgeEnabled,
      this.strategy
    );
    this.recalculate();
  }

  private setStrategy(strategy: CrossingStrategy): void {
    this.strategy = strategy;
    this.ui.syncScenarioControls(
      this.currentScenario,
      this.activeTool,
      this.anchorAngle,
      this.floodSurgeEnabled,
      this.strategy
    );
    this.recalculate();
  }

  private clearBridge(): void {
    if (this.stressTest.active) return;
    this.pieces.clear();
    this.stressTest = this.createIdleStressTest();
    this.playSfx('remove');
    this.recalculate();
  }

  private finishTutorial(): void {
    this.tutorialActive = false;
    this.save.tutorialCompleted = true;
    void saveState('sajo_bridge_save_v1', this.save);
    this.ui.updateTutorial(null);
  }

  private checkTutorialProgress(): void {
    if (!this.tutorialActive) return;

    let pontoonCount = 0;
    for (const p of this.pieces.values()) {
      if (p.hasPontoon) pontoonCount++;
    }

    if (this.tutorialStep === 0 && pontoonCount >= 1) {
      this.tutorialStep = 1;
    }
    if (this.tutorialStep === 1 && pontoonCount >= 2) {
      this.tutorialStep = 2;
      this.activeTool = 'truss';
      this.ui.syncScenarioControls(
        this.currentScenario,
        this.activeTool,
        this.anchorAngle,
        this.floodSurgeEnabled,
        this.strategy
      );
    }
    if (this.tutorialStep === 2 && this.metrics.connected) {
      this.tutorialStep = 3;
    }

    this.ui.updateTutorial(TUTORIAL_STEPS[this.tutorialStep] ?? null);
  }

  private applyToolAt(coord: GridCoord): void {
    if (this.screen !== 'playing' || this.stressTest.active || this.ui.isAnyModalOpen()) return;
    const sc = this.currentScenario;
    const cell = getCell(sc, coord.c, coord.r);
    if (!cell) return;

    const isWater = cell.terrain !== 'bank_west' && cell.terrain !== 'bank_east';
    const key = coordKey(coord.c, coord.r);
    const existing = this.pieces.get(key);

    if (this.activeTool === 'erase') {
      if (existing) {
        this.pieces.delete(key);
        this.playSfx('remove');
        this.recalculate();
      }
      return;
    }

    if (!isWater) return;

    if (this.activeTool === 'pontoon') {
      const piece: BridgePiece = existing ?? {
        c: coord.c,
        r: coord.r,
        hasPontoon: false,
        spanType: 'none',
        hasCable: false,
        cableAngle: this.anchorAngle,
      };
      if (!piece.hasPontoon) {
        piece.hasPontoon = true;
        this.pieces.set(key, piece);
        this.playSfx('place');
        this.recalculate();
        this.checkTutorialProgress();
      }
      return;
    }

    if (this.activeTool === 'truss' || this.activeTool === 'prefab') {
      const piece: BridgePiece = existing ?? {
        c: coord.c,
        r: coord.r,
        hasPontoon: false,
        spanType: 'none',
        hasCable: false,
        cableAngle: this.anchorAngle,
      };
      if (piece.spanType !== this.activeTool) {
        piece.spanType = this.activeTool;
        this.pieces.set(key, piece);
        this.playSfx('place');
        this.recalculate();
        this.checkTutorialProgress();
      }
      return;
    }

    if (this.activeTool === 'cable') {
      if (existing && existing.hasPontoon) {
        existing.hasCable = !existing.hasCable || existing.cableAngle !== this.anchorAngle;
        existing.cableAngle = this.anchorAngle;
        this.playSfx('cable');
        this.recalculate();
      }
    }
  }

  public runStressTest(): void {
    this.unlockAudio();
    if (this.stressTest.active) return;

    const sc = this.currentScenario;
    const path = findBridgePath(sc, this.pieces);
    this.recalculate();

    if (!path) {
      this.playSfx('fail');
      this.ui.showResult({
        passed: false,
        stars: 0,
        diagnosis:
          'Your bridge does not reach from the West Bank (W) to the East Bank (E) yet! Place continuous Truss or Prefab Spans between both abutments.',
        scenario: sc,
        scenarioIndex: this.scenarioIndex,
        metrics: this.metrics,
        strategy: this.strategy,
      });
      return;
    }

    if (this.tutorialActive && this.tutorialStep === 3) {
      this.finishTutorial();
    }

    // Build convoy units (supply wagons on main bridge + flank-ford scouts in Scenario 3)
    const convoys: ConvoyUnit[] = [
      {
        id: 1,
        kind: 'wagon',
        progress: 0,
        speed: 0.25,
        weightTons: Math.round(this.metrics.requiredLoadTons * 0.5),
        path,
        x: path[0].c,
        y: path[0].r,
        angle: 0,
        stalled: false,
      },
      {
        id: 2,
        kind: 'wagon',
        progress: -0.22,
        speed: 0.25,
        weightTons: Math.round(this.metrics.requiredLoadTons),
        path,
        x: path[0].c,
        y: path[0].r,
        angle: 0,
        stalled: false,
      },
    ];

    if (sc.supportsStrategy && this.strategy === 'split_ford' && sc.fordPath) {
      convoys.push({
        id: 3,
        kind: 'scout',
        progress: -0.05,
        speed: 0.3,
        weightTons: 3,
        path: sc.fordPath,
        x: sc.fordPath[0].c,
        y: sc.fordPath[0].r,
        angle: 0,
        stalled: false,
      });
    }

    const floodActive = sc.supportsFloodSurge && this.floodSurgeEnabled;
    if (floodActive) {
      this.playSfx('splash');
    } else {
      this.playSfx('creak');
    }

    this.stressTest = {
      active: true,
      elapsed: 0,
      duration: 4.0,
      floodActive,
      floodWaveProgress: 0,
      convoys,
      finished: false,
      passed: this.metrics.passed,
      failureMessage: this.metrics.summaryDiagnosis,
      failedCoord:
        !this.metrics.passed && this.metrics.weakestElement
          ? { c: this.metrics.weakestElement.c, r: this.metrics.weakestElement.r }
          : null,
      stars: this.computeStars(this.metrics),
    };
    this.ui.updateMetrics(this.metrics, true);
  }

  private computeStars(metrics: BridgeMetrics): number {
    if (!metrics.passed) return 0;
    let stars = 1;
    if (metrics.safetyFactor >= metrics.requiredSafetyFactor + 0.15) stars++;
    if (metrics.budgetUsed <= metrics.budgetLimit * 0.88) stars++;
    return Math.min(3, stars);
  }

  /** Helper for deterministic verification / quick testing via window.game */
  public autoBuildSolution(): void {
    const sc = this.currentScenario;
    this.pieces.clear();
    const r = sc.westAbutment.r;
    const startC = sc.westAbutment.c + 1;
    const endC = sc.eastAbutment.c - 1;
    const usePrefab = sc.unlockedTools.includes('prefab');
    const useCable = sc.unlockedTools.includes('cable');

    for (let c = startC; c <= endC; c++) {
      const cell = getCell(sc, c, r);
      const isRock = cell?.terrain === 'rock';
      const hasPontoon = isRock || (!usePrefab && (c - startC) === 2 && endC - startC >= 6);
      this.pieces.set(coordKey(c, r), {
        c,
        r,
        hasPontoon,
        spanType: usePrefab ? 'prefab' : 'truss',
        hasCable: useCable && hasPontoon,
        cableAngle: 45,
      });
    }
    this.recalculate();
    this.checkTutorialProgress();
  }

  private recalculate(activeWagonCells?: Set<string>): void {
    this.metrics = evaluateBridge(
      this.currentScenario,
      this.pieces,
      this.floodSurgeEnabled,
      this.strategy,
      activeWagonCells
    );
    this.ui.updateMetrics(this.metrics, this.stressTest.active);
  }

  private updateSimulation(dt: number): void {
    this.simTime += dt;

    if (!this.stressTest.active) return;

    this.stressTest.elapsed += dt;
    this.stressTest.floodWaveProgress = Math.min(1, this.stressTest.elapsed / 3.2);

    const activeCells = new Set<string>();
    let allArrived = true;
    let hitFailure = false;

    for (const u of this.stressTest.convoys) {
      if (!u.stalled) {
        u.progress += u.speed * dt;
      }

      if (u.progress < 1) {
        allArrived = false;
      }

      const clamped = Math.max(0, Math.min(1, u.progress));
      const segFloat = clamped * (u.path.length - 1);
      const idx = Math.min(u.path.length - 2, Math.floor(segFloat));
      const frac = segFloat - idx;
      const p0 = u.path[idx];
      const p1 = u.path[idx + 1];

      u.x = p0.c + (p1.c - p0.c) * frac;
      u.y = p0.r + (p1.r - p0.r) * frac;
      u.angle = Math.atan2(p1.r - p0.r, p1.c - p0.c);

      if (u.progress > 0 && u.progress < 1 && u.kind === 'wagon') {
        activeCells.add(coordKey(Math.round(u.x), Math.round(u.y)));

        // Fail dramatically when lead wagon reaches weak point on failing design
        if (
          !this.stressTest.passed &&
          this.stressTest.failedCoord &&
          Math.abs(u.x - this.stressTest.failedCoord.c) < 0.45 &&
          Math.abs(u.y - this.stressTest.failedCoord.r) < 0.45
        ) {
          u.stalled = true;
          hitFailure = true;
        }
      }
    }

    this.recalculate(activeCells);

    if (hitFailure || (!this.stressTest.passed && this.stressTest.elapsed >= 2.2)) {
      this.finishStressTest(false);
    } else if (allArrived || this.stressTest.elapsed >= this.stressTest.duration) {
      this.finishStressTest(this.stressTest.passed);
    }
  }

  private finishStressTest(passed: boolean): void {
    this.stressTest.active = false;
    this.stressTest.finished = true;
    this.stressTest.passed = passed;
    this.recalculate();

    const sc = this.currentScenario;
    if (passed) {
      this.playSfx('pass');
      const stars = this.stressTest.stars;
      if (!this.save.completedScenarios.includes(sc.id)) {
        this.save.completedScenarios.push(sc.id);
      }
      this.save.bestStars[sc.id] = Math.max(this.save.bestStars[sc.id] ?? 0, stars);
      const scenarioPoints = stars * 100 + Math.round(this.metrics.safetyFactor * 50);
      this.score = Math.max(this.score, scenarioPoints * this.save.completedScenarios.length);
      this.save.highScore = Math.max(this.save.highScore, this.score);
      void saveState('sajo_bridge_save_v1', this.save);
      this.ui.updateScenarioTabs(this.scenarioIndex, this.save);
    } else {
      this.playSfx('fail');
    }

    this.ui.showResult({
      passed,
      stars: this.stressTest.stars,
      diagnosis: this.stressTest.failureMessage,
      scenario: sc,
      scenarioIndex: this.scenarioIndex,
      metrics: this.metrics,
      strategy: this.strategy,
    });
  }

  private renderFrame(): void {
    const highlightCells =
      this.tutorialActive && TUTORIAL_STEPS[this.tutorialStep]
        ? TUTORIAL_STEPS[this.tutorialStep].highlightCells
        : undefined;

    this.renderer.render({
      time: this.simTime,
      scenario: this.currentScenario,
      pieces: this.pieces,
      metrics: this.metrics,
      hoverCell: this.hoverCell,
      activeTool: this.activeTool,
      anchorAngle: this.anchorAngle,
      floodSurge: this.floodSurgeEnabled,
      strategy: this.strategy,
      stressTest: this.stressTest,
      highlightCells,
      isTitleScreen: this.screen === 'title',
    });
  }

  private loop(nowMs: number): void {
    const dt = Math.min(0.05, Math.max(0, (nowMs - this.lastFrameMs) / 1000));
    this.lastFrameMs = nowMs;

    if (!this.paused) {
      this.updateSimulation(dt);
    }
    this.renderFrame();
    requestAnimationFrame((next) => this.loop(next));
  }

  private handleResize(): void {
    this.renderer.resize(window.innerWidth, window.innerHeight, this.currentScenario);
  }

  private bindInput(): void {
    window.addEventListener('resize', () => this.handleResize());

    this.canvas.addEventListener('pointerdown', (e) => {
      this.unlockAudio();
      if (this.screen !== 'playing') return;
      this.isPointerDown = true;
      const coord = this.renderer.screenToGrid(e.clientX, e.clientY, this.currentScenario);
      this.hoverCell = coord;
      if (coord) {
        this.lastPaintedKey = coordKey(coord.c, coord.r);
        this.applyToolAt(coord);
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const coord = this.renderer.screenToGrid(e.clientX, e.clientY, this.currentScenario);
      this.hoverCell = coord;
      if (this.isPointerDown && coord && this.activeTool !== 'cable') {
        const key = coordKey(coord.c, coord.r);
        if (key !== this.lastPaintedKey) {
          this.lastPaintedKey = key;
          this.applyToolAt(coord);
        }
      }
    });

    const endDrag = () => {
      this.isPointerDown = false;
      this.lastPaintedKey = '';
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    // Keyboard drafting cursor & shortcuts for desktop accessibility
    window.addEventListener('keydown', (e) => {
      if (this.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.startGame();
        return;
      }
      if (this.screen !== 'playing' || this.ui.isAnyModalOpen()) return;

      const sc = this.currentScenario;
      if (!this.hoverCell) {
        this.hoverCell = { c: sc.westAbutment.c + 1, r: sc.westAbutment.r };
      }

      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        this.hoverCell = { c: Math.min(sc.cols - 1, this.hoverCell.c + 1), r: this.hoverCell.r };
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        this.hoverCell = { c: Math.max(0, this.hoverCell.c - 1), r: this.hoverCell.r };
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        this.hoverCell = { c: this.hoverCell.c, r: Math.min(sc.rows - 1, this.hoverCell.r + 1) };
        return;
      }
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        this.hoverCell = { c: this.hoverCell.c, r: Math.max(0, this.hoverCell.r - 1) };
        return;
      }
      if (e.key === ' ') {
        e.preventDefault();
        this.applyToolAt(this.hoverCell);
        return;
      }

      if (e.key === '1') this.selectTool('pontoon');
      if (e.key === '2') this.selectTool('truss');
      if (e.key === '3') this.selectTool('prefab');
      if (e.key === '4') this.selectTool('cable');
      if (e.key === '5' || e.key === 'Backspace') this.selectTool('erase');
      if (e.key === 'Enter' && this.metrics.connected) this.runStressTest();
    });
  }

  private exposeHandle(): void {
    const self = this;
    window.game = {
      get state() {
        const cursor = self.hoverCell ?? self.currentScenario.westAbutment;
        return {
          screen: self.screen,
          score: self.score,
          lives: 3,
          scenarioIndex: self.scenarioIndex,
          tutorialActive: self.tutorialActive,
          tutorialStep: self.tutorialStep,
          activeTool: self.activeTool,
          testing: self.stressTest.active,
          floodSurgeEnabled: self.floodSurgeEnabled,
          strategy: self.strategy,
          connected: self.metrics.connected,
          safetyFactor: self.metrics.safetyFactor,
          budgetUsed: self.metrics.budgetUsed,
          player: { x: cursor.c, y: cursor.r },
        };
      },
      sim(seconds: number) {
        const steps = Math.max(1, Math.ceil(seconds / 0.016));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          self.updateSimulation(dt);
        }
        self.renderFrame();
      },
      pause() {
        self.paused = true;
      },
      resume() {
        self.paused = false;
      },
      startGame() {
        self.startGame();
      },
      loadScenario(index: number) {
        self.loadScenario(index);
      },
      runStressTest() {
        self.runStressTest();
      },
      autoBuildSolution() {
        self.autoBuildSolution();
      },
    };
  }
}

new SajoBridgeGame();
