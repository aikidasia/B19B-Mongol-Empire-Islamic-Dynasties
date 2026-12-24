import Phaser from 'phaser';
import { ALTITUDE_STAMINA_COST, CONCEPTS, KHIPU_KNOTS } from '../data/education';
import { REGIONS } from '../data/regions';
import { GameAudio } from '../systems/audio';
import {
  evaluateNetwork,
  findNearestRepairOrigin,
  getOpenDirections,
  NetworkEvaluation,
  tileKey,
} from '../systems/routing';
import { countTotalStars, persistSave } from '../systems/storage';
import { DispatchDef, RegionDef, SaveData, TileState, ToolMode } from '../types';
import { GameHud } from '../ui/hud';

interface TileVisual {
  container: Phaser.GameObjects.Container;
  plateGfx: Phaser.GameObjects.Graphics;
  roadGfx: Phaser.GameObjects.Graphics;
  overlayGfx: Phaser.GameObjects.Graphics;
  bridgeSprite?: Phaser.GameObjects.Sprite;
  hubSprite?: Phaser.GameObjects.Image;
  tamboSprite?: Phaser.GameObjects.Image;
  labelText?: Phaser.GameObjects.Text;
  staminaText?: Phaser.GameObjects.Text;
  alertText?: Phaser.GameObjects.Text;
}

interface ActiveRunner {
  sprite: Phaser.GameObjects.Sprite;
  staminaBg: Phaser.GameObjects.Graphics;
  staminaBar: Phaser.GameObjects.Graphics;
  path: TileState[];
  segIndex: number;
  segProgress: number;
  stamina: number;
  state: 'running' | 'cheering';
  cheerTimer: number;
}

interface ActiveRepair {
  target: TileState;
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  duration: number;
  elapsed: number;
  crewDot: Phaser.GameObjects.Container;
  lineGfx: Phaser.GameObjects.Graphics;
}

export class MapScene extends Phaser.Scene {
  private audio!: GameAudio;
  private hud!: GameHud;
  private save!: SaveData;

  private screenMode: 'title' | 'playing' | 'gameover' = 'title';
  private pausedByModal = false;
  private regionIndex = 0;
  private region!: RegionDef;
  private dispatchIndex = 0;
  private supplies = 3;
  private score = 0;
  private lives = 3;
  private toolMode: ToolMode = 'rotate';
  private tutorialStep = 0; // 0=rotate, 1=place tambo, 2=send runner, 3=done

  private grid = new Map<string, TileState>();
  private visuals = new Map<string, TileVisual>();
  private lastEval: NetworkEvaluation = {
    connectedToTarget: false,
    staminaSafe: false,
    damagedOnRoute: false,
    bestPath: [],
    safePath: [],
    firstWindedTile: null,
  };

  private bgImage?: Phaser.GameObjects.Image;
  private boardContainer!: Phaser.GameObjects.Container;
  private fxContainer!: Phaser.GameObjects.Container;
  private pulseGfx!: Phaser.GameObjects.Graphics;

  private tileSize = 96;
  private boardOriginX = 0;
  private boardOriginY = 0;

  private dispatchRemainingSec = 90;
  private dispatchElapsedSec = 0;
  private stormTriggeredForDispatch = false;
  private regionTimeBonusAccum = 0;

  private activeRunner: ActiveRunner | null = null;
  private activeRepairs: ActiveRepair[] = [];
  private titleDemoRunner?: Phaser.GameObjects.Sprite;
  private titleDemoPhase = 0;
  private pulseTime = 0;

  private runOrigin: [number, number] = [0.5, 0.92];
  private cheerOrigin: [number, number] = [0.5, 0.92];
  private hasRunAnim = false;
  private hasCheerAnim = false;
  private cursorCol = 1;
  private cursorRow = 2;

  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  init(data?: { audio?: GameAudio; hud?: GameHud; save?: SaveData }): void {
    const reg = this.registry.get('services') as
      | { audio: GameAudio; hud: GameHud; save: SaveData }
      | undefined;
    this.audio = data?.audio ?? reg!.audio;
    this.hud = data?.hud ?? reg!.hud;
    this.save = data?.save ?? reg!.save;
    this.screenMode = 'title';
    this.pausedByModal = false;
    this.activeRunner = null;
    this.activeRepairs = [];
    this.bgImage = undefined;
    this.titleDemoRunner = undefined;
  }

  preload(): void {
    this.load.image('bg_sacred_valley', 'assets/backgrounds/map_sacred_valley.png');
    this.load.image('bg_altiplano', 'assets/backgrounds/map_altiplano.png');
    this.load.image('bg_coastal_gorge', 'assets/backgrounds/map_coastal_gorge.png');

    this.load.image('cusco_hub', 'assets/sprites/cusco_hub.png');
    this.load.image('tambo_station', 'assets/sprites/tambo_station.png');
    this.load.image('outpost_city', 'assets/sprites/outpost_city.png');
    this.load.image('khipu_knot', 'assets/sprites/khipu_knot.png');
    this.load.image('chasqui_idle', 'assets/chasqui_idle.png');

    this.load.spritesheet('bridge_states', 'assets/sprites/bridge_states_2x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });

    // Load animated Chasqui packs if present
    this.load.pack('chasqui_run_pack', 'assets/chasqui_run/pack.json');
    this.load.pack('chasqui_cheer_pack', 'assets/chasqui_cheer/pack.json');
  }

  create(): void {
    this.parseAnimMetadata();

    this.boardContainer = this.add.container(0, 0).setDepth(10);
    this.pulseGfx = this.add.graphics().setDepth(15);
    this.fxContainer = this.add.container(0, 0).setDepth(25);

    this.loadRegion(0, true);
    this.layoutScene();
    this.spawnTitleDemoRunner();

    this.resizeHandler = () => this.layoutScene();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    // Keyboard controls for desktop accessibility (Arrow/WASD cursor + Space/Enter action)
    this.input.keyboard?.on('keydown-SPACE', () => {
      if (this.screenMode !== 'playing' || this.pausedByModal || this.hud.isModalOpen()) return;
      if (this.lastEval.staminaSafe) {
        this.trySendRunner();
      } else {
        const cur = this.grid.get(tileKey(this.cursorCol, this.cursorRow));
        if (cur) this.onTileTapped(cur);
      }
    });
    this.input.keyboard?.on('keydown-ENTER', () => {
      if (this.screenMode !== 'playing' || this.pausedByModal || this.hud.isModalOpen()) return;
      if (this.lastEval.staminaSafe) {
        this.trySendRunner();
      } else {
        const cur = this.grid.get(tileKey(this.cursorCol, this.cursorRow));
        if (cur) this.onTileTapped(cur);
      }
    });
    const moveCursor = (dc: number, dr: number) => {
      if (this.screenMode !== 'playing' || this.pausedByModal || this.hud.isModalOpen()) return;
      this.cursorCol = Phaser.Math.Clamp(this.cursorCol + dc, 0, (this.region?.cols ?? 7) - 1);
      this.cursorRow = Phaser.Math.Clamp(this.cursorRow + dr, 0, (this.region?.rows ?? 5) - 1);
      this.syncWindowHandle();
    };
    this.input.keyboard?.on('keydown-LEFT', () => moveCursor(-1, 0));
    this.input.keyboard?.on('keydown-RIGHT', () => moveCursor(1, 0));
    this.input.keyboard?.on('keydown-UP', () => moveCursor(0, -1));
    this.input.keyboard?.on('keydown-DOWN', () => moveCursor(0, 1));
    this.input.keyboard?.on('keydown-A', () => moveCursor(-1, 0));
    this.input.keyboard?.on('keydown-D', () => moveCursor(1, 0));
    this.input.keyboard?.on('keydown-W', () => moveCursor(0, -1));
    this.input.keyboard?.on('keydown-S', () => moveCursor(0, 1));
    this.input.keyboard?.on('keydown-T', () => {
      if (this.screenMode === 'playing' && !this.pausedByModal && !this.hud.isModalOpen()) {
        this.setToolMode(this.toolMode === 'tambo' ? 'rotate' : 'tambo');
      }
    });

    this.hud.markSceneReady();
    this.syncWindowHandle();
  }

  private parseAnimMetadata(): void {
    const runMeta = this.cache.json.get('chasqui_run__anims');
    if (runMeta && this.anims.exists('chasqui_run')) {
      this.hasRunAnim = true;
      if (Array.isArray(runMeta.origin) && runMeta.origin.length === 2) {
        this.runOrigin = [runMeta.origin[0], runMeta.origin[1]];
      }
    }
    const cheerMeta = this.cache.json.get('chasqui_cheer__anims');
    if (cheerMeta && this.anims.exists('chasqui_cheer')) {
      this.hasCheerAnim = true;
      if (Array.isArray(cheerMeta.origin) && cheerMeta.origin.length === 2) {
        this.cheerOrigin = [cheerMeta.origin[0], cheerMeta.origin[1]];
      }
    }
  }

  private spawnTitleDemoRunner(): void {
    if (this.titleDemoRunner) {
      this.titleDemoRunner.destroy();
      this.titleDemoRunner = undefined;
    }
    const tex = this.hasRunAnim ? 'chasqui_run__f000' : 'chasqui_idle';
    const runner = this.add.sprite(0, 0, tex).setDepth(22);
    if (this.hasRunAnim) {
      runner.setOrigin(this.runOrigin[0], this.runOrigin[1]);
      runner.play('chasqui_run');
    } else {
      runner.setOrigin(0.5, 0.85);
    }
    this.titleDemoRunner = runner;
  }

  public startGameFromTitle(): void {
    void this.audio.initAndUnlock();
    this.audio.play('ui', 0.7);
    if (this.titleDemoRunner) {
      this.titleDemoRunner.destroy();
      this.titleDemoRunner = undefined;
    }
    this.screenMode = 'playing';
    this.hud.showPlaying();
    this.loadRegion(0, false);
    this.syncWindowHandle();
  }

  public selectRegion(idx: number): void {
    void this.audio.initAndUnlock();
    this.screenMode = 'playing';
    this.hud.showPlaying();
    this.loadRegion(Math.max(0, Math.min(REGIONS.length - 1, idx)), false);
    this.syncWindowHandle();
  }

  public setToolMode(mode: ToolMode): void {
    this.toolMode = mode;
    this.hud.updateToolMode(mode, this.supplies);
    this.redrawAllTiles();
    this.updateTutorialCoach();
    this.syncWindowHandle();
  }

  public setModalPaused(paused: boolean): void {
    this.pausedByModal = paused;
  }

  public getCurrentSave(): SaveData {
    return this.save;
  }

  private loadRegion(idx: number, isTitlePreview: boolean): void {
    this.regionIndex = idx;
    this.region = REGIONS[idx];
    this.dispatchIndex = 0;
    this.supplies = this.region.startingSupplies;
    this.toolMode = 'rotate';
    this.regionTimeBonusAccum = 0;
    this.clearRunnerAndRepairs();

    // Tutorial active only on Region 0 if not completed yet
    this.tutorialStep = idx === 0 && !this.save.tutorialCompleted ? 0 : 3;

    // Background tapestry
    if (this.bgImage) {
      this.bgImage.setTexture(this.region.backgroundKey);
    } else {
      this.bgImage = this.add
        .image(0, 0, this.region.backgroundKey)
        .setOrigin(0.5, 0.5)
        .setDepth(0);
    }

    // Rebuild grid state
    this.grid.clear();
    this.boardContainer.removeAll(true);
    this.visuals.clear();

    for (const bp of this.region.tiles) {
      const state: TileState = {
        col: bp.col,
        row: bp.row,
        kind: bp.kind,
        shape: bp.shape,
        rotation: bp.initialRotation,
        altitude: bp.altitude,
        fixed: Boolean(bp.fixed),
        label: bp.label,
        outpostId: bp.outpostId,
        hasTambo: Boolean(bp.hasInitialTambo),
        damaged: Boolean(bp.startsDamaged),
        repairProgress: 0,
        isRepairing: false,
        powered: false,
        minStaminaRemaining: -1,
      };
      this.grid.set(tileKey(bp.col, bp.row), state);
      this.createTileVisual(state);
    }

    this.layoutScene();
    this.setupDispatch(0, isTitlePreview);
  }

  private createTileVisual(tile: TileState): void {
    const container = this.add.container(0, 0);
    const plateGfx = this.add.graphics();
    const roadGfx = this.add.graphics();
    const overlayGfx = this.add.graphics();
    container.add([plateGfx, roadGfx, overlayGfx]);

    const vis: TileVisual = {
      container,
      plateGfx,
      roadGfx,
      overlayGfx,
    };

    if (tile.kind === 'bridge') {
      const sp = this.add.sprite(0, 0, 'bridge_states', tile.damaged ? 1 : 0);
      sp.setOrigin(0.5, 0.5);
      container.add(sp);
      vis.bridgeSprite = sp;
    } else if (tile.kind === 'cusco') {
      const img = this.add.image(0, -4, 'cusco_hub').setOrigin(0.5, 0.5);
      container.add(img);
      vis.hubSprite = img;
    } else if (tile.kind === 'outpost') {
      const img = this.add.image(0, -4, 'outpost_city').setOrigin(0.5, 0.5);
      container.add(img);
      vis.hubSprite = img;
    }

    if (tile.kind === 'road') {
      const tambo = this.add
        .image(0, -2, 'tambo_station')
        .setOrigin(0.5, 0.5)
        .setVisible(tile.hasTambo);
      container.add(tambo);
      vis.tamboSprite = tambo;
    }

    if (tile.label) {
      const lbl = this.add
        .text(0, 34, tile.label, {
          fontFamily: 'VarelaUI, sans-serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fff8ea',
          backgroundColor: 'rgba(19, 29, 51, 0.84)',
          padding: { left: 5, right: 5, top: 2, bottom: 2 },
        })
        .setOrigin(0.5, 0.5);
      container.add(lbl);
      vis.labelText = lbl;
    }

    if (tile.kind !== 'blocked') {
      const stam = this.add
        .text(0, -28, '', {
          fontFamily: 'VarelaUI, sans-serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#f7eedb',
          backgroundColor: 'rgba(19, 29, 51, 0.8)',
          padding: { left: 4, right: 4, top: 1, bottom: 1 },
        })
        .setOrigin(0.5, 0.5)
        .setVisible(false);
      container.add(stam);
      vis.staminaText = stam;

      const alert = this.add
        .text(0, -32, '⚠ TAP REPAIR', {
          fontFamily: 'VarelaUI, sans-serif',
          fontSize: '10.5px',
          fontStyle: 'bold',
          color: '#fff7ed',
          backgroundColor: '#b91c1c',
          padding: { left: 5, right: 5, top: 2, bottom: 2 },
        })
        .setOrigin(0.5, 0.5)
        .setVisible(false);
      container.add(alert);
      vis.alertText = alert;

      // Interactive hit zone
      container.setSize(this.tileSize, this.tileSize);
      container.setInteractive({ useHandCursor: true });
      container.on('pointerdown', () => this.onTileTapped(tile));
    }

    this.boardContainer.add(container);
    this.visuals.set(tileKey(tile.col, tile.row), vis);
  }

  private setupDispatch(index: number, isTitlePreview: boolean): void {
    this.dispatchIndex = index;
    const disp = this.currentDispatch();
    this.dispatchRemainingSec = disp.timeLimitSec;
    this.dispatchElapsedSec = 0;
    this.stormTriggeredForDispatch = false;

    if (disp.preDamageCoord) {
      const dt = this.grid.get(tileKey(disp.preDamageCoord.col, disp.preDamageCoord.row));
      if (dt) {
        dt.damaged = true;
        dt.isRepairing = false;
        dt.repairProgress = 0;
      }
    }

    this.recomputeNetwork(false);
    this.hud.updateTopStats(this.region, this.supplies, this.save);
    this.hud.updateToolMode(this.toolMode, this.supplies);
    this.hud.updateDispatch(
      disp,
      this.dispatchRemainingSec,
      this.dispatchIndex,
      this.region.dispatches.length
    );
    this.updateTutorialCoach();

    // Auto-show educational pop-up if this dispatch introduces a new concept
    if (!isTitlePreview && disp.introConceptId) {
      this.maybeShowConcept(disp.introConceptId);
    }
  }

  private maybeShowConcept(conceptId: string): void {
    if (this.save.seenConcepts.includes(conceptId)) return;
    const concept = CONCEPTS[conceptId];
    if (!concept) return;
    this.save.seenConcepts.push(conceptId);
    void persistSave(this.save);
    this.pausedByModal = true;
    this.hud.openConceptModal(concept, () => {
      this.pausedByModal = false;
    });
  }

  private currentDispatch(): DispatchDef {
    return this.region.dispatches[
      Math.min(this.dispatchIndex, this.region.dispatches.length - 1)
    ];
  }

  private layoutScene(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    // Cover background tapestry smoothly without distortion
    if (this.bgImage) {
      this.bgImage.setPosition(w / 2, h / 2);
      const texW = this.bgImage.width || 2048;
      const texH = this.bgImage.height || 1024;
      const scale = Math.max(w / texW, h / texH);
      this.bgImage.setScale(scale);
    }

    // Reserve safe HUD margins top & bottom so tiles never collide with HUD bars
    const isNarrow = w < 680;
    const isShortLandscape = h < 460;
    const topReserve = isShortLandscape ? 82 : isNarrow ? 155 : 112;
    const bottomReserve = isShortLandscape ? 54 : isNarrow ? 128 : 88;
    const sideReserve = isNarrow ? 14 : 28;

    const availW = Math.max(240, w - sideReserve * 2);
    const availH = Math.max(200, h - topReserve - bottomReserve);

    const cols = this.region?.cols ?? 7;
    const rows = this.region?.rows ?? 5;

    this.tileSize = Math.floor(Math.min(availW / cols, availH / rows, 118));
    const boardW = this.tileSize * cols;
    const boardH = this.tileSize * rows;

    this.boardOriginX = Math.floor((w - boardW) / 2);
    this.boardOriginY = Math.floor(topReserve + (availH - boardH) / 2);

    // Position every tile visual
    for (const tile of this.grid.values()) {
      const vis = this.visuals.get(tileKey(tile.col, tile.row));
      if (!vis) continue;
      const cx = this.tileCenterX(tile.col);
      const cy = this.tileCenterY(tile.row);
      vis.container.setPosition(cx, cy);
      if (tile.kind !== 'blocked') {
        vis.container.setSize(this.tileSize, this.tileSize);
        const hitArea = vis.container.input?.hitArea as Phaser.Geom.Rectangle | undefined;
        if (hitArea) {
          hitArea.setSize(this.tileSize, this.tileSize);
          hitArea.setPosition(-this.tileSize / 2, -this.tileSize / 2);
        }
      }

      const spriteScale = (this.tileSize * 0.82) / 256;
      if (vis.hubSprite) {
        vis.hubSprite.setScale(spriteScale * 1.12);
      }
      if (vis.tamboSprite) {
        vis.tamboSprite.setScale(spriteScale * 0.88);
      }
      if (vis.bridgeSprite) {
        vis.bridgeSprite.setScale((this.tileSize * 0.96) / 256);
      }
      if (vis.labelText) {
        vis.labelText.setPosition(0, this.tileSize * 0.37);
        vis.labelText.setFontSize(this.tileSize < 64 ? '10px' : '12px');
      }
      if (vis.staminaText) {
        vis.staminaText.setPosition(0, -this.tileSize * 0.34);
      }
      if (vis.alertText) {
        vis.alertText.setPosition(0, -this.tileSize * 0.35);
      }
    }

    this.redrawAllTiles();
  }

  private tileCenterX(col: number): number {
    return this.boardOriginX + (col + 0.5) * this.tileSize;
  }

  private tileCenterY(row: number): number {
    return this.boardOriginY + (row + 0.5) * this.tileSize;
  }

  private onTileTapped(tile: TileState): void {
    if (this.screenMode !== 'playing' || this.pausedByModal || this.hud.isModalOpen()) return;
    if (this.activeRunner) return;

    void this.audio.initAndUnlock();

    // 1. Tapping a damaged tile ALWAYS dispatches a repair crew from nearest Tambo/Cusco
    if (tile.damaged) {
      if (!tile.isRepairing) {
        this.startRepairCrew(tile);
      }
      return;
    }

    // 2. Tambo Placement Mode
    if (this.toolMode === 'tambo') {
      if (tile.kind === 'road' && !tile.hasTambo && this.supplies > 0) {
        tile.hasTambo = true;
        this.supplies -= 1;
        this.audio.play('tambo', 0.82);
        this.spawnBurst(this.tileCenterX(tile.col), this.tileCenterY(tile.row), 0xf6c953, 12);
        this.spawnFloatingText(
          this.tileCenterX(tile.col),
          this.tileCenterY(tile.row) - 18,
          'Tambo Built!',
          '#f6c953'
        );
        this.toolMode = 'rotate';
        this.hud.updateTopStats(this.region, this.supplies, this.save);
        this.hud.updateToolMode(this.toolMode, this.supplies);

        if (this.tutorialStep === 1) {
          this.tutorialStep = 2;
        }

        this.recomputeNetwork(true);
        this.updateTutorialCoach();
        this.syncWindowHandle();
      } else {
        this.audio.play('ui', 0.45);
        this.spawnFloatingText(
          this.tileCenterX(tile.col),
          this.tileCenterY(tile.row) - 14,
          tile.hasTambo ? 'Already a Tambo' : 'Place on Road Tile',
          '#fbbf24'
        );
      }
      return;
    }

    // 3. Rotate Mode: rotate non-fixed road tiles 90 deg clockwise
    if (!tile.fixed && tile.kind === 'road') {
      tile.rotation = (tile.rotation + 1) % 4;
      this.audio.play('rotate', 0.72);

      const vis = this.visuals.get(tileKey(tile.col, tile.row));
      if (vis) {
        this.tweens.add({
          targets: vis.roadGfx,
          scaleX: 1.09,
          scaleY: 1.09,
          duration: 75,
          yoyo: true,
          ease: 'Sine.easeOut',
        });
      }

      this.recomputeNetwork(true);

      // Tutorial progression: Step 0 -> Step 1 when Pisac connects!
      if (this.tutorialStep === 0 && this.lastEval.connectedToTarget) {
        this.tutorialStep = 1;
        this.maybeShowConcept('altitude_tambo');
      }

      this.updateTutorialCoach();
      this.syncWindowHandle();
    }
  }

  private startRepairCrew(tile: TileState): void {
    const nearest = findNearestRepairOrigin(this.grid, tile);
    if (!nearest) return;

    tile.isRepairing = true;
    tile.repairProgress = 0;

    // Closer Tambos repair much faster (real-world logistics!)
    const duration = Math.max(1.6, Math.min(4.6, 1.2 + nearest.distTiles * 0.75));

    const ox = this.tileCenterX(nearest.origin.col);
    const oy = this.tileCenterY(nearest.origin.row);
    const tx = this.tileCenterX(tile.col);
    const ty = this.tileCenterY(tile.row);

    const lineGfx = this.add.graphics();
    const crewDot = this.add.container(ox, oy);
    const badge = this.add.circle(0, 0, 11, 0x2f6b47).setStrokeStyle(2.5, 0xf6c953);
    const icon = this.add
      .text(0, 0, '⚒', { fontSize: '12px', color: '#fff8ea' })
      .setOrigin(0.5, 0.5);
    crewDot.add([badge, icon]);
    this.fxContainer.add([lineGfx, crewDot]);

    this.audio.play('ui', 0.8);
    this.spawnFloatingText(
      tx,
      ty - 20,
      `Builders sent (${duration.toFixed(1)}s)`,
      '#86efac'
    );

    this.activeRepairs.push({
      target: tile,
      originX: ox,
      originY: oy,
      targetX: tx,
      targetY: ty,
      duration,
      elapsed: 0,
      crewDot,
      lineGfx,
    });
    this.redrawAllTiles();
  }

  private recomputeNetwork(playChimeOnNewSafe: boolean): void {
    const wasSafe = this.lastEval.staminaSafe;
    const disp = this.currentDispatch();
    this.lastEval = evaluateNetwork(
      this.grid,
      this.region.cols,
      this.region.rows,
      disp.targetOutpostId
    );

    if (playChimeOnNewSafe && !wasSafe && this.lastEval.staminaSafe) {
      this.audio.play('connect', 0.78);
    }

    // Update HUD route status pill
    if (this.activeRunner) {
      this.hud.updateRouteStatus('ok', 'Chasqui runner sprinting along the Qhapaq Ñan!', false);
    } else if (this.lastEval.staminaSafe) {
      this.hud.updateRouteStatus(
        'ok',
        `Golden circuit to ${disp.targetName} is ready! Tap Send Chasqui.`,
        true
      );
    } else if (this.lastEval.connectedToTarget && !this.lastEval.staminaSafe) {
      this.hud.updateRouteStatus(
        'warn',
        'Connected, but steep passes tire the runner! Place a Tambo along the path.',
        false
      );
    } else if (this.lastEval.damagedOnRoute) {
      this.hud.updateRouteStatus(
        'bad',
        'A bridge or road on this route is damaged! Tap it to dispatch repair builders.',
        false
      );
    } else {
      this.hud.updateRouteStatus(
        'idle',
        `Rotate golden road tiles to link Cusco to ${disp.targetName}.`,
        false
      );
    }

    this.redrawAllTiles();
  }

  private updateTutorialCoach(): void {
    if (this.regionIndex !== 0 || this.dispatchIndex !== 0 || this.tutorialStep >= 3) {
      this.hud.setCoachMessage(null);
      return;
    }

    if (this.tutorialStep === 0) {
      this.hud.setCoachMessage(
        '<strong>Guided Step 1 of 3:</strong> Tap the glowing road tile next to <strong>Cusco</strong> to rotate it and complete the golden circuit to <strong>Pisac</strong>!'
      );
    } else if (this.tutorialStep === 1) {
      if (this.toolMode !== 'tambo') {
        this.hud.setCoachMessage(
          '<strong>Guided Step 2 of 3:</strong> The steep High Pass drains stamina! Tap <strong>⛺ Place Tambo</strong> below, then tap the glowing pass tile.'
        );
      } else {
        this.hud.setCoachMessage(
          '<strong>Guided Step 2 of 3:</strong> Now tap the glowing <strong>High Pass (▲▲)</strong> tile between Cusco and Pisac to build your Tambo waystation!'
        );
      }
    } else if (this.tutorialStep === 2) {
      this.hud.setCoachMessage(
        '<strong>Guided Step 3 of 3:</strong> Your road is golden and stamina-safe! Tap <strong>▶ Send Chasqui</strong> to dispatch the Khipu record!'
      );
    }
  }

  private redrawAllTiles(): void {
    const disp = this.currentDispatch();
    const s = this.tileSize;
    const half = s / 2;

    for (const tile of this.grid.values()) {
      const vis = this.visuals.get(tileKey(tile.col, tile.row));
      if (!vis) continue;

      vis.plateGfx.clear();
      vis.roadGfx.clear();
      vis.overlayGfx.clear();

      if (tile.kind === 'blocked') continue;

      // 1. Woven tile backing plate
      const isTarget = tile.outpostId === disp.targetOutpostId;
      const plateFill =
        tile.altitude === 'pass'
          ? 0x5c3728
          : tile.altitude === 'highland'
            ? 0x45462f
            : 0x2a4a38;
      const plateAlpha = tile.kind === 'cusco' || tile.kind === 'outpost' ? 0.52 : 0.64;

      vis.plateGfx.fillStyle(plateFill, plateAlpha);
      vis.plateGfx.fillRoundedRect(-half + 4, -half + 4, s - 8, s - 8, 10);

      // Subtle border (gold if powered, crimson if damaged, cream otherwise)
      const borderColor = tile.damaged
        ? 0xf87171
        : isTarget
          ? 0xf6c953
          : tile.powered
            ? 0xe3a73b
            : 0xeadbc0;
      const borderAlpha = tile.damaged || isTarget || tile.powered ? 0.9 : 0.35;
      vis.plateGfx.lineStyle(isTarget || tile.damaged ? 2.5 : 1.5, borderColor, borderAlpha);
      vis.plateGfx.strokeRoundedRect(-half + 4, -half + 4, s - 8, s - 8, 10);

      // 2. Altitude chevron indicator in corner for road tiles
      if (tile.kind === 'road' && tile.altitude !== 'valley') {
        const chevColor = tile.altitude === 'pass' ? 0xfca5a5 : 0xfcd34d;
        vis.plateGfx.fillStyle(chevColor, 0.9);
        const cx = half - 14;
        const cy = -half + 15;
        vis.plateGfx.fillTriangle(cx, cy - 5, cx - 5, cy + 3, cx + 5, cy + 3);
        if (tile.altitude === 'pass') {
          vis.plateGfx.fillTriangle(cx, cy + 2, cx - 5, cy + 10, cx + 5, cy + 10);
        }
      }

      // 3. Draw Golden Road Circuit arms
      let dirs = getOpenDirections(tile);
      if (tile.kind === 'cusco' || tile.kind === 'outpost') {
        dirs = dirs.filter((d) => {
          const nc = tile.col + (d === 'E' ? 1 : d === 'W' ? -1 : 0);
          const nr = tile.row + (d === 'S' ? 1 : d === 'N' ? -1 : 0);
          const nb = this.grid.get(tileKey(nc, nr));
          return Boolean(nb && nb.kind !== 'blocked');
        });
      }
      const roadW = Math.max(12, Math.floor(s * 0.22));
      const curbW = roadW + 6;
      const isLit = tile.powered && !tile.damaged;
      const roadColor = tile.damaged
        ? 0x7c2d12
        : isLit
          ? 0xf6c953
          : 0xc2a878;
      const curbColor = isLit ? 0x92400e : 0x3b2f24;

      const drawArms = (width: number, color: number, alpha: number) => {
        vis.roadGfx.lineStyle(width, color, alpha);
        vis.roadGfx.fillStyle(color, alpha);
        vis.roadGfx.fillCircle(0, 0, width * 0.5);
        for (const d of dirs) {
          const ex = d === 'E' ? half - 3 : d === 'W' ? -half + 3 : 0;
          const ey = d === 'S' ? half - 3 : d === 'N' ? -half + 3 : 0;
          vis.roadGfx.beginPath();
          vis.roadGfx.moveTo(0, 0);
          vis.roadGfx.lineTo(ex, ey);
          vis.roadGfx.strokePath();
        }
      };

      if (tile.kind !== 'bridge') {
        drawArms(curbW, curbColor, 0.95);
        drawArms(roadW, roadColor, 1);
        if (isLit) {
          drawArms(Math.max(4, Math.floor(roadW * 0.34)), 0xfffbeb, 0.72);
        }
      }

      // 4. Bridge state frame
      if (vis.bridgeSprite) {
        vis.bridgeSprite.setFrame(tile.damaged ? 1 : 0);
      }

      // 5. Tambo visibility
      if (vis.tamboSprite) {
        vis.tamboSprite.setVisible(tile.hasTambo);
      }

      // 6. Stamina / Tambo Placement Overlay
      if (vis.staminaText) {
        const showStamina =
          (this.toolMode === 'tambo' || (this.lastEval.connectedToTarget && !this.lastEval.staminaSafe)) &&
          tile.powered &&
          tile.kind !== 'cusco';
        if (showStamina) {
          if (tile.hasTambo) {
            vis.staminaText.setText('⛺ 100%');
            vis.staminaText.setColor('#86efac');
          } else if (tile.minStaminaRemaining >= 0) {
            vis.staminaText.setText(`⚡${tile.minStaminaRemaining}%`);
            vis.staminaText.setColor(
              tile.minStaminaRemaining >= 40 ? '#86efac' : '#fde047'
            );
          } else {
            vis.staminaText.setText('Winded!');
            vis.staminaText.setColor('#fca5a5');
          }
          vis.staminaText.setVisible(true);
        } else {
          vis.staminaText.setVisible(false);
        }
      }

      // Highlight valid Tambo placement tiles when in Tambo mode
      if (this.toolMode === 'tambo' && tile.kind === 'road' && !tile.hasTambo && !tile.damaged) {
        vis.overlayGfx.lineStyle(3, 0x4ade80, 0.9);
        vis.overlayGfx.strokeCircle(0, 0, half * 0.62);
      }

      // 7. Damage / Repair alert badge
      if (vis.alertText) {
        if (tile.damaged) {
          vis.alertText.setVisible(true);
          vis.alertText.setText(
            tile.isRepairing
              ? `⚒ ${Math.round(tile.repairProgress * 100)}%`
              : '⚠ TAP REPAIR'
          );
          vis.alertText.setBackgroundColor(tile.isRepairing ? '#2f6b47' : '#b91c1c');
        } else {
          vis.alertText.setVisible(false);
        }
      }
    }
  }

  public trySendRunner(): void {
    if (this.screenMode !== 'playing' || this.pausedByModal || this.hud.isModalOpen()) return;
    if (this.activeRunner) return;

    void this.audio.initAndUnlock();

    if (!this.lastEval.staminaSafe || this.lastEval.safePath.length < 2) {
      this.audio.play('fail', 0.6);
      return;
    }

    const path = this.lastEval.safePath;
    const startTile = path[0];
    const sx = this.tileCenterX(startTile.col);
    const sy = this.tileCenterY(startTile.row);

    const tex = this.hasRunAnim ? 'chasqui_run__f000' : 'chasqui_idle';
    const sprite = this.add.sprite(sx, sy, tex);
    if (this.hasRunAnim) {
      sprite.setOrigin(this.runOrigin[0], this.runOrigin[1]);
      sprite.play('chasqui_run');
    } else {
      sprite.setOrigin(0.5, 0.85);
    }

    const staminaBg = this.add.graphics();
    const staminaBar = this.add.graphics();
    this.fxContainer.add([sprite, staminaBg, staminaBar]);

    this.activeRunner = {
      sprite,
      staminaBg,
      staminaBar,
      path,
      segIndex: 0,
      segProgress: 0,
      stamina: 100,
      state: 'running',
      cheerTimer: 0,
    };

    if (this.tutorialStep === 2) {
      this.tutorialStep = 3;
      this.save.tutorialCompleted = true;
      void persistSave(this.save);
      this.updateTutorialCoach();
    }

    this.audio.play('handoff', 0.78);
    this.recomputeNetwork(false);
    this.syncWindowHandle();
  }

  private triggerStormWashout(coord: { col: number; row: number }): void {
    const tile = this.grid.get(tileKey(coord.col, coord.row));
    if (!tile || tile.damaged) return;

    tile.damaged = true;
    tile.isRepairing = false;
    tile.repairProgress = 0;

    const tx = this.tileCenterX(tile.col);
    const ty = this.tileCenterY(tile.row);

    this.audio.play('storm', 0.85);
    this.cameras.main.shake(260, 0.005);
    this.spawnBurst(tx, ty, 0x60a5fa, 18);
    this.spawnFloatingText(tx, ty - 24, '⛰ Mountain Storm!', '#93c5fd');

    this.recomputeNetwork(false);
    this.maybeShowConcept('storm_washout');
  }

  private spawnBurst(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 20 + Math.random() * 42;
      const dot = this.add.circle(x, y, 3.5 + Math.random() * 2.5, color);
      this.fxContainer.add(dot);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist,
        alpha: 0,
        scale: 0.2,
        duration: 420 + Math.random() * 240,
        ease: 'Cubic.easeOut',
        onComplete: () => dot.destroy(),
      });
    }
  }

  private spawnFloatingText(x: number, y: number, msg: string, color: string): void {
    const txt = this.add
      .text(x, y, msg, {
        fontFamily: 'VarelaUI, sans-serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color,
        stroke: '#131d33',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5);
    this.fxContainer.add(txt);
    this.tweens.add({
      targets: txt,
      y: y - 34,
      alpha: 0,
      duration: 1150,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private clearRunnerAndRepairs(): void {
    if (this.activeRunner) {
      this.activeRunner.sprite.destroy();
      this.activeRunner.staminaBg.destroy();
      this.activeRunner.staminaBar.destroy();
      this.activeRunner = null;
    }
    for (const rep of this.activeRepairs) {
      rep.crewDot.destroy();
      rep.lineGfx.destroy();
    }
    this.activeRepairs = [];
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.stepSimulation(dt);
  }

  public stepSimulation(dt: number): void {
    this.pulseTime += dt;

    // Animate title screen background Chasqui runner trotting across the valley
    if (this.screenMode === 'title' && this.titleDemoRunner) {
      this.titleDemoPhase += dt * 0.45;
      const p0 = this.tileCenterX(0);
      const p1 = this.tileCenterX(3);
      const t = (Math.sin(this.titleDemoPhase) + 1) * 0.5;
      const x = Phaser.Math.Linear(p0, p1, t);
      const y = this.tileCenterY(2) + 8;
      this.titleDemoRunner.setPosition(x, y);
      this.titleDemoRunner.setFlipX(Math.cos(this.titleDemoPhase) < 0);
      return;
    }

    if (this.screenMode !== 'playing' || this.pausedByModal || this.hud.isModalOpen()) {
      return;
    }

    this.drawPulseHighlights();

    // Update active repair crews
    for (let i = this.activeRepairs.length - 1; i >= 0; i--) {
      const rep = this.activeRepairs[i];
      rep.elapsed += dt;
      const p = Math.min(1, rep.elapsed / rep.duration);
      rep.target.repairProgress = p;

      const cx = Phaser.Math.Linear(rep.originX, rep.targetX, p);
      const cy = Phaser.Math.Linear(rep.originY, rep.targetY, p);
      rep.crewDot.setPosition(cx, cy);

      rep.lineGfx.clear();
      rep.lineGfx.lineStyle(3, 0x86efac, 0.75);
      rep.lineGfx.lineBetween(rep.originX, rep.originY, cx, cy);

      if (p >= 1) {
        rep.target.damaged = false;
        rep.target.isRepairing = false;
        rep.target.repairProgress = 0;
        rep.crewDot.destroy();
        rep.lineGfx.destroy();
        this.activeRepairs.splice(i, 1);

        this.audio.play('repair', 0.85);
        this.spawnBurst(rep.targetX, rep.targetY, 0x4ade80, 14);
        this.spawnFloatingText(rep.targetX, rep.targetY - 18, 'Bridge Restored!', '#86efac');
        this.recomputeNetwork(true);
      } else {
        const vis = this.visuals.get(tileKey(rep.target.col, rep.target.row));
        if (vis?.alertText) {
          vis.alertText.setText(`⚒ ${Math.round(p * 100)}%`);
        }
      }
    }

    // Update dispatch timer & storms (pause urgency timer during tutorial Step 0-2 so kids never feel rushed)
    const disp = this.currentDispatch();
    const tutorialHoldingTimer = this.regionIndex === 0 && this.dispatchIndex === 0 && this.tutorialStep < 3;

    if (!tutorialHoldingTimer && (!this.activeRunner || this.activeRunner.state === 'running')) {
      this.dispatchElapsedSec += dt;
      this.dispatchRemainingSec = Math.max(0, this.dispatchRemainingSec - dt);
      this.hud.updateDispatch(
        disp,
        this.dispatchRemainingSec,
        this.dispatchIndex,
        this.region.dispatches.length
      );

      // Storm event trigger
      if (
        !this.stormTriggeredForDispatch &&
        disp.stormTriggerAtSec !== undefined &&
        disp.stormTargetCoord &&
        this.dispatchElapsedSec >= disp.stormTriggerAtSec
      ) {
        this.stormTriggeredForDispatch = true;
        this.triggerStormWashout(disp.stormTargetCoord);
      }

      if (this.dispatchRemainingSec <= 0 && !this.activeRunner) {
        // Gentle grace refill so students can keep learning instead of hitting a harsh wall
        this.audio.play('fail', 0.65);
        this.dispatchRemainingSec = Math.round(disp.timeLimitSec * 0.6);
        this.spawnFloatingText(
          this.scale.width / 2,
          this.scale.height / 2,
          'Urgent Extension! Keep routing!',
          '#fbbf24'
        );
      }
    }

    // Update active Chasqui runner
    if (this.activeRunner) {
      this.updateActiveRunner(dt);
    }

    this.syncWindowHandle();
  }

  private updateActiveRunner(dt: number): void {
    const r = this.activeRunner!;
    if (r.state === 'cheering') {
      r.cheerTimer -= dt;
      if (r.cheerTimer <= 0) {
        this.completeDispatchDelivery();
      }
      return;
    }

    // Move along segments at brisk pace (2.1 tiles/sec)
    const speedTilesPerSec = 2.15;
    r.segProgress += dt * speedTilesPerSec;

    if (r.segProgress >= 1) {
      r.segProgress -= 1;
      r.segIndex += 1;

      const arrived = r.path[r.segIndex];
      if (!arrived) {
        this.beginRunnerCheer();
        return;
      }

      // Check if a storm just damaged the tile right ahead
      if (arrived.damaged) {
        this.audio.play('fail', 0.7);
        this.spawnFloatingText(
          this.tileCenterX(arrived.col),
          this.tileCenterY(arrived.row) - 22,
          'Road Washed Out! Repair!',
          '#fca5a5'
        );
        this.clearRunnerAndRepairs();
        this.recomputeNetwork(false);
        return;
      }

      r.stamina = Math.max(0, r.stamina - ALTITUDE_STAMINA_COST[arrived.altitude]);

      if (arrived.hasTambo) {
        r.stamina = 100;
        this.audio.play('handoff', 0.85);
        const ax = this.tileCenterX(arrived.col);
        const ay = this.tileCenterY(arrived.row);
        this.spawnBurst(ax, ay, 0xf6c953, 10);
        this.spawnFloatingText(ax, ay - 26, 'Fresh Chasqui! 100%', '#86efac');
      }

      if (r.segIndex >= r.path.length - 1) {
        r.sprite.setPosition(
          this.tileCenterX(arrived.col),
          this.tileCenterY(arrived.row) + 6
        );
        this.beginRunnerCheer();
        return;
      }
    }

    const fromTile = r.path[r.segIndex];
    const toTile = r.path[r.segIndex + 1];
    if (!fromTile || !toTile) return;

    const fx = this.tileCenterX(fromTile.col);
    const fy = this.tileCenterY(fromTile.row) + 6;
    const tx = this.tileCenterX(toTile.col);
    const ty = this.tileCenterY(toTile.row) + 6;

    const x = Phaser.Math.Linear(fx, tx, r.segProgress);
    const y = Phaser.Math.Linear(fy, ty, r.segProgress);

    r.sprite.setPosition(x, y);
    if (Math.abs(tx - fx) > 2) {
      r.sprite.setFlipX(tx < fx);
    }

    // Draw floating runner stamina bar
    const bw = 42;
    const bh = 6;
    const bx = x - bw / 2;
    const by = y - 62;
    r.staminaBg.clear();
    r.staminaBg.fillStyle(0x131d33, 0.85);
    r.staminaBg.fillRoundedRect(bx - 1, by - 1, bw + 2, bh + 2, 3);

    r.staminaBar.clear();
    const frac = Math.max(0, Math.min(1, r.stamina / 100));
    const col = frac > 0.45 ? 0x4ade80 : frac > 0.2 ? 0xfbbf24 : 0xf87171;
    r.staminaBar.fillStyle(col, 1);
    r.staminaBar.fillRoundedRect(bx, by, bw * frac, bh, 2);
  }

  private beginRunnerCheer(): void {
    const r = this.activeRunner!;
    r.state = 'cheering';
    r.cheerTimer = 1.35;
    r.staminaBg.clear();
    r.staminaBar.clear();

    if (this.hasCheerAnim) {
      r.sprite.setOrigin(this.cheerOrigin[0], this.cheerOrigin[1]);
      r.sprite.play('chasqui_cheer');
    } else {
      this.tweens.add({
        targets: r.sprite,
        y: r.sprite.y - 16,
        duration: 220,
        yoyo: true,
        repeat: 2,
      });
    }

    this.audio.play('cheer', 0.88);
    // Celebratory woven-textile ribbon burst!
    const x = r.sprite.x;
    const y = r.sprite.y - 24;
    this.spawnBurst(x, y, 0xf6c953, 12);
    this.spawnBurst(x, y, 0xb84a2d, 10);
    this.spawnBurst(x, y, 0x4ade80, 10);
    this.spawnFloatingText(x, y - 22, 'Khipu Delivered! ★', '#f6c953');
  }

  private completeDispatchDelivery(): void {
    const disp = this.currentDispatch();
    this.clearRunnerAndRepairs();

    // Rewards & progression
    this.score += 100 + Math.round(this.dispatchRemainingSec * 2);
    this.supplies += 1;
    this.regionTimeBonusAccum += this.dispatchRemainingSec / disp.timeLimitSec;
    this.save.totalDeliveries += 1;

    if (!this.save.collectedKnots.includes(disp.knotRewardId)) {
      this.save.collectedKnots.push(disp.knotRewardId);
    }

    const knot = KHIPU_KNOTS.find((k) => k.id === disp.knotRewardId) ?? KHIPU_KNOTS[0];
    const isLastDispatch = this.dispatchIndex >= this.region.dispatches.length - 1;

    let starsEarned = 0;
    if (isLastDispatch) {
      const avgRatio = this.regionTimeBonusAccum / this.region.dispatches.length;
      starsEarned = avgRatio >= 0.45 ? 3 : avgRatio >= 0.25 ? 2 : 1;
      const prevStars = this.save.regionStars[this.region.id] ?? 0;
      this.save.regionStars[this.region.id] = Math.max(prevStars, starsEarned);
      if (this.regionIndex + 1 > this.save.unlockedRegionIndex && this.regionIndex + 1 < REGIONS.length) {
        this.save.unlockedRegionIndex = this.regionIndex + 1;
      }
    }

    void persistSave(this.save);
    this.hud.updateTopStats(this.region, this.supplies, this.save);
    this.pausedByModal = true;

    const hasNextRegion = this.regionIndex + 1 < REGIONS.length;
    this.hud.openDeliveryRewardModal(
      disp.khipuName,
      disp.targetName,
      knot.name,
      knot.meaning,
      isLastDispatch,
      starsEarned,
      this.region.realWorldLesson,
      hasNextRegion,
      () => {
        this.pausedByModal = false;
        if (isLastDispatch) {
          this.loadRegion(this.regionIndex, false);
        } else {
          this.setupDispatch(this.dispatchIndex + 1, false);
        }
      },
      hasNextRegion
        ? () => {
            this.pausedByModal = false;
            this.loadRegion(this.regionIndex + 1, false);
          }
        : undefined
    );
    this.syncWindowHandle();
  }

  private drawPulseHighlights(): void {
    this.pulseGfx.clear();
    const pulse = (Math.sin(this.pulseTime * 5) + 1) * 0.5;

    // Highlight active target outpost
    const disp = this.currentDispatch();
    for (const tile of this.grid.values()) {
      if (tile.outpostId === disp.targetOutpostId) {
        const cx = this.tileCenterX(tile.col);
        const cy = this.tileCenterY(tile.row);
        this.pulseGfx.lineStyle(3.5, 0xf6c953, 0.45 + pulse * 0.5);
        this.pulseGfx.strokeCircle(cx, cy, this.tileSize * (0.44 + pulse * 0.06));
      }
    }

    // Guided Tutorial pulsing ring
    if (this.regionIndex === 0 && this.dispatchIndex === 0) {
      if (this.tutorialStep === 0) {
        const cx = this.tileCenterX(1);
        const cy = this.tileCenterY(2);
        this.pulseGfx.lineStyle(4, 0x4ade80, 0.55 + pulse * 0.45);
        this.pulseGfx.strokeRoundedRect(
          cx - this.tileSize * 0.46,
          cy - this.tileSize * 0.46,
          this.tileSize * 0.92,
          this.tileSize * 0.92,
          12
        );
      } else if (this.tutorialStep === 1) {
        const cx = this.tileCenterX(2);
        const cy = this.tileCenterY(2);
        this.pulseGfx.lineStyle(4, 0xf6c953, 0.55 + pulse * 0.45);
        this.pulseGfx.strokeRoundedRect(
          cx - this.tileSize * 0.46,
          cy - this.tileSize * 0.46,
          this.tileSize * 0.92,
          this.tileSize * 0.92,
          12
        );
      }
    }
  }

  private syncWindowHandle(): void {
    const runnerX = this.activeRunner
      ? Math.round(this.activeRunner.sprite.x)
      : Math.round(this.tileCenterX(this.cursorCol));
    const runnerY = this.activeRunner
      ? Math.round(this.activeRunner.sprite.y)
      : Math.round(this.tileCenterY(this.cursorRow));

    window.game = {
      state: {
        screen: this.screenMode,
        score: this.score,
        lives: this.lives,
        stars: countTotalStars(this.save),
        regionId: this.region?.id ?? 'sacred_valley',
        dispatchIndex: this.dispatchIndex,
        tutorialStep: this.tutorialStep,
        toolMode: this.toolMode,
        routeConnected: this.lastEval.connectedToTarget,
        routeSafe: this.lastEval.staminaSafe,
        runnerActive: Boolean(this.activeRunner),
        player: { x: runnerX, y: runnerY },
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(dt);
        }
      },
      pause: () => {
        this.pausedByModal = true;
      },
      resume: () => {
        this.pausedByModal = false;
      },
    };
  }
}
