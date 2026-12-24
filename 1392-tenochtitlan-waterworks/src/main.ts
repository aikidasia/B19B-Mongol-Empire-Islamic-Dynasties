import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { SoundController } from './audio';
import { LakeSimulation } from './simulation';
import { GameScene } from './scenes/GameScene';
import { UIController } from './ui';
import { ConceptId, GameStateSnapshot, SeasonReport, ToolId } from './types';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => any } })
    ?.renderNodes;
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

class TenochtitlanApp {
  private sim = new LakeSimulation();
  private sound = new SoundController();
  private eventsBus = new EventEmitter();
  private ui!: UIController;
  private scene: GameScene | null = null;
  private phaserGame!: Phaser.Game;

  private screen: 'title' | 'playing' | 'gameover' = 'title';
  private selectedTool: ToolId = 'chinampa';
  private tutorialActive = true;
  private tutorialStep = 0;
  private shownPopups = new Set<ConceptId>(['chinampa', 'canal']);
  private paused = false;

  constructor() {
    this.ui = new UIController({
      onStartGame: () => this.startGame(),
      onSelectTool: (tool) => this.selectTool(tool),
      onAdvanceSeason: () => this.advanceSeason(),
      onToggleMute: () => {
        const muted = this.sound.toggleMute();
        this.ui.setMutedLabel(muted);
      },
      onTutorialContinue: () => this.advanceTutorialManual(),
      onTutorialSkip: () => this.skipTutorial(),
      onRestart: () => this.resetGame(),
      onContinueSandbox: () => {
        this.sim.sandboxAfterWin = true;
        this.sim.outcome = 'none';
        this.screen = 'playing';
        this.scene?.setPlaying(true);
        this.syncWindowHandle();
      },
      onModalUiClick: () => this.sound.playSfx('ui', 0.5),
    });

    this.ui.setMutedLabel(this.sound.isMuted());
    void this.sound.preload();

    this.eventsBus.on('scene-ready', (scene: GameScene) => {
      this.scene = scene;
      this.scene.setPlaying(this.screen === 'playing');
      this.scene.setSelectedTool(this.selectedTool);
      this.syncTutorialVisuals();
      this.syncWindowHandle();
    });

    this.eventsBus.on('hover-cell', (cell) => {
      this.ui.updateHoverTooltip(cell, this.selectedTool);
    });

    this.eventsBus.on('tile-clicked', (pos: { col: number; row: number }) => {
      this.placeTile(pos.col, pos.row);
    });

    this.initPhaser();
    this.registerWindowHandle();
    this.bindKeyboardShortcuts();
  }

  private initPhaser(): void {
    const parent = document.getElementById('game-root')!;
    const gameScene = new GameScene();

    this.phaserGame = new Phaser.Game({
      type: Phaser.AUTO,
      parent,
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: '#102a2e',
      render: {
        antialias: true,
        mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      },
      scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.NO_CENTER,
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat,
      },
      scene: [gameScene],
    });

    this.phaserGame.scene.start('GameScene', {
      sim: this.sim,
      eventsBus: this.eventsBus,
    });

    // Guard WebGL context loss gracefully
    this.phaserGame.canvas?.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
    });
  }

  private bindKeyboardShortcuts(): void {
    window.addEventListener('keydown', (e) => {
      if (this.screen === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        this.startGame();
        return;
      }
      if (this.screen !== 'playing') return;
      if (e.key === '1') this.selectTool('chinampa');
      else if (e.key === '2') this.selectTool('canal');
      else if (e.key === '3') this.selectTool('aqueduct');
      else if (e.key === '4') this.selectTool('dike');
      else if (e.key === '5') this.selectTool('causeway');
      else if (e.key === '6' || e.key === 'x' || e.key === 'X') this.selectTool('clear');
      else if (e.key === ' ' || e.key === 'Enter') {
        if (this.tutorialActive && this.tutorialStep === 0) {
          this.advanceTutorialManual();
        }
      }
    });
  }

  public startGame(): void {
    this.sound.unlockAndStartBgm();
    this.sound.playSfx('ui', 0.6);
    this.screen = 'playing';
    this.ui.showGameplay();
    this.ui.updateMetrics(this.sim);
    this.ui.setSelectedTool(this.selectedTool);
    this.scene?.setPlaying(true);
    this.syncTutorialVisuals();
    this.syncWindowHandle();
  }

  public resetGame(): void {
    this.sound.playSfx('ui', 0.55);
    this.sim.reset();
    this.screen = 'playing';
    this.selectedTool = 'chinampa';
    this.tutorialActive = false;
    this.tutorialStep = 4;
    this.ui.showGameplay();
    this.ui.setSelectedTool(this.selectedTool);
    this.ui.updateMetrics(this.sim);
    this.ui.updateTutorial(false, 4);
    this.scene?.setPlaying(true);
    this.scene?.setSelectedTool(this.selectedTool);
    this.scene?.setTutorialHighlightCell(null);
    this.scene?.syncGridVisuals();
    this.syncWindowHandle();
  }

  public selectTool(tool: ToolId): void {
    this.sound.unlockAndStartBgm();
    this.sound.playSfx('ui', 0.5);
    this.selectedTool = tool;
    this.ui.setSelectedTool(tool);
    this.scene?.setSelectedTool(tool);

    // Trigger automatic K-12 concept popup when player first selects advanced tools
    if (
      (tool === 'aqueduct' || tool === 'dike' || tool === 'causeway') &&
      !this.shownPopups.has(tool)
    ) {
      this.shownPopups.add(tool);
      this.sim.unlockedConcepts.add(tool);
      this.ui.enqueueConceptPopup(tool);
      this.ui.updateMetrics(this.sim);
    }

    this.syncWindowHandle();
  }

  public placeTile(col: number, row: number): boolean {
    if (this.screen !== 'playing') return false;
    this.sound.unlockAndStartBgm();

    const result = this.sim.applyTool(this.selectedTool, col, row);
    if (!result.changed) {
      if (result.reason) {
        this.scene?.spawnTileFeedback(col, row, 'Blocked', '#ff8e72');
      }
      return false;
    }

    // Play tailored sound effect & floating feedback
    if (this.selectedTool === 'clear') {
      this.sound.playSfx('demolish', 0.6);
      this.scene?.spawnTileFeedback(col, row, `+${result.refund ?? 0} Jade`, '#f2d06b');
    } else if (this.selectedTool === 'canal' || this.selectedTool === 'aqueduct') {
      this.sound.playSfx('water', 0.65);
      this.scene?.spawnTileFeedback(
        col,
        row,
        this.selectedTool === 'canal' ? 'Canal!' : 'Aqueduct!',
        '#5ce6df',
      );
    } else if (result.toggledBridge) {
      this.sound.playSfx('ui', 0.55);
      const cell = this.sim.getCell(col, row);
      this.scene?.spawnTileFeedback(
        col,
        row,
        cell?.drawbridgeOpen ? 'Bridge Open' : 'Bridge Closed',
        '#f2d06b',
      );
    } else {
      this.sound.playSfx('place', 0.65);
      const label =
        this.selectedTool === 'chinampa'
          ? '+Chinampa'
          : this.selectedTool === 'dike'
            ? '+Salt Dike'
            : '+Causeway';
      this.scene?.spawnTileFeedback(col, row, label, '#6de09f');
    }

    // Check if any chinampa just got salinized -> trigger Salinization concept popup
    if (this.sim.metrics.salinizedCount > 0 && !this.shownPopups.has('salinization')) {
      this.shownPopups.add('salinization');
      this.sim.unlockedConcepts.add('salinization');
      this.ui.enqueueConceptPopup('salinization');
    }

    // Advance interactive tutorial steps cleanly
    if (this.tutorialActive) {
      if (this.tutorialStep === 1 && this.selectedTool === 'chinampa') {
        this.tutorialStep = 2;
        this.selectTool('canal');
      } else if (this.tutorialStep === 2 && this.selectedTool === 'canal') {
        this.tutorialStep = 3;
      }
      this.syncTutorialVisuals();
    }

    this.scene?.syncGridVisuals();
    this.ui.updateMetrics(this.sim);
    this.syncWindowHandle();
    return true;
  }

  public advanceSeason(): SeasonReport | null {
    if (this.screen !== 'playing') return null;
    this.sound.unlockAndStartBgm();

    const report = this.sim.advanceSeason();

    if (report.floodSurged) {
      this.sound.playSfx('flood', 0.72);
      this.scene?.triggerFloodWaveFx(report.floodBlocked);
      if (!this.shownPopups.has('flood_surge')) {
        this.shownPopups.add('flood_surge');
        this.sim.unlockedConcepts.add('flood_surge');
        this.ui.enqueueConceptPopup('flood_surge');
      }
    } else {
      this.sound.playSfx('season', 0.68);
      if (this.sim.metrics.connectedChinampas > 0) {
        window.setTimeout(() => this.sound.playSfx('canoe', 0.5), 240);
      }
    }

    if (this.tutorialActive && this.tutorialStep === 3) {
      this.tutorialActive = false;
      this.tutorialStep = 4;
      this.syncTutorialVisuals();
    }

    this.scene?.syncGridVisuals();
    this.ui.updateMetrics(this.sim);
    this.ui.showSeasonToast(report);

    if (this.sim.outcome === 'victory' || this.sim.outcome === 'defeat') {
      this.screen = 'gameover';
      this.scene?.setPlaying(false);
      if (this.sim.outcome === 'victory') {
        this.sound.playSfx('victory', 0.75);
      }
      this.ui.showEndgame(this.sim.outcome, this.sim);
    }

    this.syncWindowHandle();
    return report;
  }

  public advanceTutorialManual(): void {
    this.sound.playSfx('ui', 0.5);
    if (this.tutorialStep === 0) {
      this.tutorialStep = 1;
      this.selectTool('chinampa');
      this.syncTutorialVisuals();
      this.syncWindowHandle();
    }
  }

  public skipTutorial(): void {
    this.sound.playSfx('ui', 0.5);
    this.tutorialActive = false;
    this.tutorialStep = 4;
    this.syncTutorialVisuals();
    this.syncWindowHandle();
  }

  private syncTutorialVisuals(): void {
    this.ui.updateTutorial(this.tutorialActive, this.tutorialStep);
    if (!this.scene) return;
    if (!this.tutorialActive) {
      this.scene.setTutorialHighlightCell(null);
      return;
    }
    if (this.tutorialStep === 1) {
      this.scene.setTutorialHighlightCell({ col: 3, row: 4 });
    } else if (this.tutorialStep === 2) {
      this.scene.setTutorialHighlightCell({ col: 4, row: 3 });
    } else {
      this.scene.setTutorialHighlightCell(null);
    }
  }

  private getSnapshot(): GameStateSnapshot {
    return {
      screen: this.screen,
      outcome: this.sim.outcome,
      score: this.sim.metrics.score,
      lives: Math.max(0, Math.round((100 - this.sim.metrics.floodDamage) / 25)),
      player: {
        selectedTool: this.selectedTool,
        tutorialStep: this.tutorialStep,
        tutorialActive: this.tutorialActive,
      },
      metrics: { ...this.sim.metrics },
      unlockedConcepts: Array.from(this.sim.unlockedConcepts),
    };
  }

  private registerWindowHandle(): void {
    window.game = {
      state: this.getSnapshot(),
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.scene?.stepSim(dt);
        }
        this.syncWindowHandle();
      },
      pause: () => {
        this.paused = true;
        this.phaserGame.scene.pause('GameScene');
      },
      resume: () => {
        this.paused = false;
        this.phaserGame.scene.resume('GameScene');
      },
      startGame: () => this.startGame(),
      selectTool: (tool: ToolId) => this.selectTool(tool),
      placeTile: (col: number, row: number) => this.placeTile(col, row),
      advanceSeason: () => this.advanceSeason(),
      skipTutorial: () => this.skipTutorial(),
      resetGame: () => this.resetGame(),
    };
  }

  private syncWindowHandle(): void {
    if (window.game) {
      window.game.state = this.getSnapshot();
    }
  }
}

document.fonts.ready.finally(() => {
  new TenochtitlanApp();
});
