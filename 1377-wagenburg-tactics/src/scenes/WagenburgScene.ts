import Phaser from 'phaser';
import {
  axialToPixel,
  buildHilltopGrid,
  facingIndexToRadians,
  findHexPath,
  hexCorners,
  hexDistance,
  hexKey,
  hexNeighbors,
  isPointInCone,
  pixelToAxial,
} from '../hex';
import {
  ConceptId,
  EnemyKind,
  EnemyUnit,
  HexTile,
  HudSnapshot,
  PhaseState,
  Projectile,
  ScreenState,
  ToolMode,
  WagonKind,
  WagonUnit,
} from '../types';
import { ENEMY_CONFIG, WAGON_CONFIG, WAVES } from '../waves';
import { TUTORIAL_STEPS } from '../education';
import { UIController } from '../ui';
import { gameAudio } from '../audio';

interface ScheduledSpawn {
  time: number;
  kind: EnemyKind;
  spawnIndex: number;
}

interface FloatingLabel {
  text: Phaser.GameObjects.Text;
  vy: number;
  life: number;
  maxLife: number;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: number;
  life: number;
  maxLife: number;
}

export class WagenburgScene extends Phaser.Scene {
  public ui!: UIController;
  public onScoreSaved?: (score: number, wave: number) => void;

  // Game state
  public screen: ScreenState = 'title';
  public phase: PhaseState = 'build';
  public wave = 1;
  public keepHp = 100;
  public keepMaxHp = 100;
  public supply = 120;
  public score = 0;
  public counterCharge = 0;
  public activeTool: ToolMode = 'crossbow';
  public showArcs = true;
  public pausedByModal = false;
  public manualPaused = false;

  // Educational state
  private tutorialStepIndex = 0;
  private tutorialActive = true;
  private shownConcepts = new Set<ConceptId>();
  private conceptQueue: ConceptId[] = [];

  // Stats
  private stats = {
    crossfireHits: 0,
    maxChainLinks: 0,
    highGroundShots: 0,
    enemiesDefeated: 0,
  };

  // Grid & Layout
  private hexSize = 44;
  private boardCx = 640;
  private boardCy = 360;
  private tiles = new Map<string, HexTile>();
  private wagons = new Map<string, WagonUnit>(); // keyed by hexKey
  private enemies: EnemyUnit[] = [];
  private projectiles: Projectile[] = [];
  private spawnQueue: ScheduledSpawn[] = [];
  private waveElapsed = 0;
  private nextId = 1;

  // Interaction
  private hoveredHexKey: string | null = null;
  private selectedHexKey: string | null = null;
  private redeploySourceKey: string | null = null;
  private animTime = 0;
  private shockwaveRadius = 0;
  private shockwaveAlpha = 0;

  // Display objects
  private bgImage!: Phaser.GameObjects.Image;
  private terrainGfx!: Phaser.GameObjects.Graphics;
  private overlayGfx!: Phaser.GameObjects.Graphics;
  private chainGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private keepSprite!: Phaser.GameObjects.Image;
  private badgeTexts: Phaser.GameObjects.Text[] = [];
  private floatingLabels: FloatingLabel[] = [];
  private smokePuffs: SmokePuff[] = [];

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'WagenburgScene' });
  }

  public preload(): void {
    this.load.image('bg_parchment', 'assets/backgrounds/hilltop_parchment.png');
    this.load.image('wagon_crossbow', 'assets/sprites/wagon_crossbow.png');
    this.load.image('wagon_cannon', 'assets/sprites/wagon_cannon.png');
    this.load.image('keep_tower', 'assets/sprites/keep_tower.png');
    this.load.image('enemy_foot', 'assets/sprites/enemy_foot.png');
    this.load.image('enemy_rider', 'assets/sprites/enemy_rider.png');
    this.load.image('enemy_knight', 'assets/sprites/enemy_knight.png');
  }

  public create(): void {
    this.resetRunState(true);

    // Background parchment
    this.bgImage = this.add.image(0, 0, 'bg_parchment').setOrigin(0.5).setDepth(0);

    // Layered graphics for crisp woodcut map
    this.terrainGfx = this.add.graphics().setDepth(2);
    this.overlayGfx = this.add.graphics().setDepth(4);
    this.chainGfx = this.add.graphics().setDepth(6);
    this.fxGfx = this.add.graphics().setDepth(18);

    // Inner Keep sprite at (0,0)
    this.keepSprite = this.add.image(0, 0, 'keep_tower').setOrigin(0.5).setDepth(8);

    // Layout initial board
    this.recomputeLayout(this.scale.width, this.scale.height);

    // Resize listener with clean teardown
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.recomputeLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    // Pointer interactions
    this.input.on('pointermove', (ptr: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing' || this.pausedByModal) return;
      const axial = pixelToAxial(ptr.worldX, ptr.worldY, this.hexSize, this.boardCx, this.boardCy);
      const k = hexKey(axial.q, axial.r);
      this.hoveredHexKey = this.tiles.has(k) ? k : null;
    });

    this.input.on('pointerdown', (ptr: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing' || this.pausedByModal) return;
      gameAudio.unlockAndStartBgm();
      const axial = pixelToAxial(ptr.worldX, ptr.worldY, this.hexSize, this.boardCx, this.boardCy);
      const k = hexKey(axial.q, axial.r);
      if (!this.tiles.has(k)) {
        this.selectedHexKey = null;
        this.redeploySourceKey = null;
        this.emitHud();
        return;
      }
      this.handleHexClick(k);
    });

    // Keyboard shortcuts for desktop convenience (R to rotate, Space to start wave)
    this.input.keyboard?.on('keydown-R', () => {
      if (this.screen === 'playing' && !this.pausedByModal && this.selectedHexKey) {
        this.rotateSelectedWagon(1);
      }
    });
    this.input.keyboard?.on('keydown-Q', () => {
      if (this.screen === 'playing' && !this.pausedByModal && this.selectedHexKey) {
        this.rotateSelectedWagon(-1);
      }
    });

    // Place a scenic demo wagon fort on the title screen so the background is alive!
    this.buildTitleDiorama();
    this.drawTerrainStatic();

    if (this.ui) {
      this.ui.setSceneReady(true);
    }
  }

  private buildTitleDiorama(): void {
    this.clearEntities();
    // Place 4 scenic chained wagons around the hilltop for the live title backdrop
    const demoCoords: Array<{ q: number; r: number; kind: WagonKind; facing: number }> = [
      { q: 2, r: -1, kind: 'crossbow', facing: 0 },
      { q: 2, r: 0, kind: 'cannon', facing: 0 },
      { q: 1, r: 1, kind: 'crossbow', facing: 1 },
      { q: -2, r: 1, kind: 'crossbow', facing: 3 },
    ];
    for (const d of demoCoords) {
      const k = hexKey(d.q, d.r);
      const tile = this.tiles.get(k);
      if (!tile) continue;
      const cfg = WAGON_CONFIG[d.kind];
      const sprite = this.add
        .image(tile.x, tile.y, d.kind === 'crossbow' ? 'wagon_crossbow' : 'wagon_cannon')
        .setOrigin(0.5)
        .setDepth(10);
      const wagon: WagonUnit = {
        id: `demo_${this.nextId++}`,
        kind: d.kind,
        q: d.q,
        r: d.r,
        hexKey: k,
        facing: d.facing,
        hp: cfg.baseHp,
        maxHp: cfg.baseHp,
        baseMaxHp: cfg.baseHp,
        chainCount: 0,
        cooldown: 0,
        elevation: tile.elevation,
        sprite,
      };
      this.wagons.set(k, wagon);
    }
    this.recomputeChains();
    this.syncSpriteTransforms();
  }

  public startNewGame(): void {
    this.resetRunState(false);
    this.clearEntities();
    this.screen = 'playing';
    this.phase = 'build';
    this.tutorialActive = true;
    this.tutorialStepIndex = 0;
    this.activeTool = 'crossbow';
    this.recomputeLayout(this.scale.width, this.scale.height);
    this.emitHud();
    this.ui.showTutorial(TUTORIAL_STEPS[0], TUTORIAL_STEPS.length);
  }

  private resetRunState(isTitle: boolean): void {
    this.screen = isTitle ? 'title' : 'playing';
    this.phase = 'build';
    this.wave = 1;
    this.keepHp = 100;
    this.keepMaxHp = 100;
    this.supply = 120;
    this.score = 0;
    this.counterCharge = 0;
    this.activeTool = 'crossbow';
    this.showArcs = true;
    this.pausedByModal = false;
    this.manualPaused = false;
    this.selectedHexKey = null;
    this.redeploySourceKey = null;
    this.hoveredHexKey = null;
    this.spawnQueue = [];
    this.waveElapsed = 0;
    this.shockwaveRadius = 0;
    this.shockwaveAlpha = 0;
    this.shownConcepts.clear();
    this.conceptQueue = [];
    this.stats = {
      crossfireHits: 0,
      maxChainLinks: 0,
      highGroundShots: 0,
      enemiesDefeated: 0,
    };
  }

  private clearEntities(): void {
    for (const w of this.wagons.values()) {
      w.sprite?.destroy();
    }
    this.wagons.clear();
    for (const e of this.enemies) {
      e.sprite?.destroy();
    }
    this.enemies = [];
    this.projectiles = [];
    for (const b of this.badgeTexts) b.destroy();
    this.badgeTexts = [];
    for (const fl of this.floatingLabels) fl.text.destroy();
    this.floatingLabels = [];
    this.smokePuffs = [];
  }

  private recomputeLayout(w: number, h: number): void {
    const isPortrait = h > w;
    const safeTop = this.screen === 'playing' ? (isPortrait ? 148 : 124) : 24;
    const safeBottom = this.screen === 'playing' ? (isPortrait ? 132 : 84) : 24;
    const availW = Math.max(240, w - 20);
    const availH = Math.max(220, h - safeTop - safeBottom);

    // Radius-4 flat-top hex grid width ≈ 14 * size, height ≈ 9 * sqrt(3) * size ≈ 15.6 * size
    const sizeByW = availW / 14.2;
    const sizeByH = availH / 15.8;
    this.hexSize = Math.max(18, Math.min(52, Math.min(sizeByW, sizeByH)));

    this.boardCx = w * 0.5;
    this.boardCy = safeTop + availH * 0.5;

    // Cover background cleanly
    if (this.bgImage) {
      this.bgImage.setPosition(w * 0.5, h * 0.5);
      const scaleX = w / this.bgImage.width;
      const scaleY = h / this.bgImage.height;
      this.bgImage.setScale(Math.max(scaleX, scaleY));
    }

    // Rebuild tile positions
    const newTiles = buildHilltopGrid(this.hexSize, this.boardCx, this.boardCy);
    this.tiles = newTiles;

    // Update enemy screen positions from their axial coords if needed
    this.syncSpriteTransforms();
    this.drawTerrainStatic();
  }

  private syncSpriteTransforms(): void {
    if (this.keepSprite) {
      this.keepSprite.setPosition(this.boardCx, this.boardCy);
      this.keepSprite.setScale((this.hexSize * 1.72) / 256);
    }
    for (const w of this.wagons.values()) {
      const tile = this.tiles.get(w.hexKey);
      if (tile && w.sprite) {
        w.sprite.setPosition(tile.x, tile.y);
        w.sprite.setRotation(facingIndexToRadians(w.facing));
        w.sprite.setScale((this.hexSize * 1.48) / 256);
      }
    }
    for (const e of this.enemies) {
      if (e.sprite) {
        const s =
          e.kind === 'rider'
            ? (this.hexSize * 1.25) / 256
            : e.kind === 'knight'
              ? (this.hexSize * 1.05) / 256
              : (this.hexSize * 0.92) / 256;
        e.sprite.setScale(s);
      }
    }
  }

  private drawTerrainStatic(): void {
    const g = this.terrainGfx;
    g.clear();

    // Subtle woodcut elevation contour shading & slope hatching rings
    const ringColors: Record<string, number> = {
      low: 0xdcc89d,
      mid: 0xe6d2a4,
      high: 0xf1dca9,
      keep: 0xe8c77b,
    };

    for (const tile of this.tiles.values()) {
      const pts = hexCorners(tile.x, tile.y, this.hexSize - 1.2);
      const fill = ringColors[tile.elevation];
      const alpha = tile.elevation === 'low' ? 0.36 : tile.elevation === 'mid' ? 0.56 : 0.78;

      g.fillStyle(fill, alpha);
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < 6; i++) g.lineTo(pts[i].x, pts[i].y);
      g.closePath();
      g.fillPath();

      // Woodcut ink hex border
      const strokeAlpha = tile.elevation === 'high' ? 0.65 : tile.elevation === 'mid' ? 0.42 : 0.25;
      const lineW = tile.elevation === 'high' ? 1.8 : 1.1;
      g.lineStyle(lineW, 0x2b1e12, strokeAlpha);
      g.strokePath();

      // Woodcut slope hatch ticks on mid-slope and high-ground edges
      if (tile.elevation === 'high' || tile.elevation === 'mid') {
        const innerPts = hexCorners(tile.x, tile.y, this.hexSize * 0.84);
        g.lineStyle(1, 0x6b4a26, tile.elevation === 'high' ? 0.32 : 0.18);
        g.beginPath();
        g.moveTo(innerPts[0].x, innerPts[0].y);
        for (let i = 1; i < 6; i++) g.lineTo(innerPts[i].x, innerPts[i].y);
        g.closePath();
        g.strokePath();
      }
    }

    // Draw organic woodcut topographic slope rings (dashed/hatched contour ellipses)
    const contourRadii = [
      { r: this.hexSize * 4.35, color: 0x5c4024, alpha: 0.48, w: 2.2 }, // High-ground hilltop rim
      { r: this.hexSize * 6.05, color: 0x6e5132, alpha: 0.32, w: 1.5 }, // Mid-slope contour
    ];
    for (const c of contourRadii) {
      g.lineStyle(c.w, c.color, c.alpha);
      g.strokeCircle(this.boardCx, this.boardCy, c.r);
      // Small woodcut slope hachure ticks radiating outward from the hilltop contour
      const ticks = 36;
      for (let i = 0; i < ticks; i++) {
        const a = (i / ticks) * Math.PI * 2;
        const x1 = this.boardCx + Math.cos(a) * c.r;
        const y1 = this.boardCy + Math.sin(a) * c.r;
        const x2 = this.boardCx + Math.cos(a) * (c.r + 7);
        const y2 = this.boardCy + Math.sin(a) * (c.r + 7);
        g.lineStyle(1.1, c.color, c.alpha * 0.8);
        g.lineBetween(x1, y1, x2, y2);
      }
    }
  }

  private handleHexClick(key: string): void {
    const tile = this.tiles.get(key);
    if (!tile) return;

    // 1. If we are in redeploy destination mode
    if (this.activeTool === 'redeploy' && this.redeploySourceKey) {
      if (key === this.redeploySourceKey) {
        this.activeTool = 'select';
        this.redeploySourceKey = null;
        this.emitHud();
        return;
      }
      if (tile.elevation === 'keep' || tile.isSpawn || this.wagons.has(key)) {
        this.ui.showToast('Choose an empty hilltop or slope hex to move the wagon.');
        return;
      }
      this.executeRedeploy(this.redeploySourceKey, key);
      return;
    }

    // 2. Repair tool clicked on a wagon
    if (this.activeTool === 'repair') {
      if (this.wagons.has(key)) {
        this.selectedHexKey = key;
        this.repairSelectedWagon();
      } else {
        this.ui.showToast('Tap a damaged wagon to repair it (15 Timber).');
      }
      return;
    }

    // 3. Clicking an existing wagon selects it (unless we just want to inspect/rotate)
    if (this.wagons.has(key)) {
      this.selectedHexKey = key;
      gameAudio.play('ui_click');
      this.emitHud();
      return;
    }

    // 4. Placing a new wagon
    if (this.activeTool === 'crossbow' || this.activeTool === 'cannon') {
      if (tile.elevation === 'keep') {
        this.ui.showToast('The Inner Keep occupies the center hex.');
        return;
      }
      if (tile.isSpawn) {
        this.ui.showToast('Cannot place wagons on outer enemy approach hexes.');
        return;
      }
      this.placeWagon(key, this.activeTool);
      return;
    }

    // 5. Empty hex in select mode deselects
    this.selectedHexKey = null;
    this.emitHud();
  }

  private autoFacingForHex(q: number, r: number): number {
    // Auto-orient firing arc outward away from the Keep (0,0)
    const pos = axialToPixel(q, r, 1, 0, 0);
    const outAngle = Math.atan2(pos.y, pos.x);
    let bestDir = 0;
    let bestDiff = Infinity;
    for (let d = 0; d < 6; d++) {
      const rad = facingIndexToRadians(d);
      const diff = Math.abs(Math.atan2(Math.sin(outAngle - rad), Math.cos(outAngle - rad)));
      if (diff < bestDiff) {
        bestDiff = diff;
        bestDir = d;
      }
    }
    return bestDir;
  }

  private placeWagon(key: string, kind: WagonKind): void {
    const cfg = WAGON_CONFIG[kind];
    if (kind === 'cannon' && this.wave < 3) {
      this.ui.showToast('Hand-Cannon Wagons unlock on Wave 3!');
      return;
    }
    if (this.supply < cfg.cost) {
      this.ui.showToast(`Need ${cfg.cost} Timber Supply to build a ${cfg.name}.`);
      return;
    }
    const tile = this.tiles.get(key);
    if (!tile) return;

    this.supply -= cfg.cost;
    const facing = this.autoFacingForHex(tile.q, tile.r);
    const sprite = this.add
      .image(tile.x, tile.y, kind === 'crossbow' ? 'wagon_crossbow' : 'wagon_cannon')
      .setOrigin(0.5)
      .setDepth(10);

    const wagon: WagonUnit = {
      id: `w_${this.nextId++}`,
      kind,
      q: tile.q,
      r: tile.r,
      hexKey: key,
      facing,
      hp: cfg.baseHp,
      maxHp: cfg.baseHp,
      baseMaxHp: cfg.baseHp,
      chainCount: 0,
      cooldown: 0,
      elevation: tile.elevation,
      sprite,
    };

    this.wagons.set(key, wagon);
    this.selectedHexKey = key;
    const newlyChained = this.recomputeChains();
    this.syncSpriteTransforms();
    this.repathAllEnemies();

    gameAudio.play('wagon_place');
    if (newlyChained) {
      gameAudio.play('chain_lock');
      this.spawnFloatingText(tile.x, tile.y - 24, 'Chained! +35% HP', '#2e5d34');
    }
    if (tile.elevation === 'high') {
      this.spawnFloatingText(tile.x, tile.y - 8, 'High Ground! +25% Range', '#b97d16');
      this.triggerConcept('high_ground');
    }
    if (newlyChained) {
      this.triggerConcept('chaining');
    }
    if (this.countCrossfireHexes() > 0) {
      this.triggerConcept('crossfire');
    }

    // Advance interactive tutorial steps
    this.advanceTutorialOnAction('place');
    this.emitHud();
  }

  private recomputeChains(): boolean {
    let anyChained = false;
    let totalLinks = 0;
    for (const w of this.wagons.values()) {
      let links = 0;
      for (const n of hexNeighbors(w.q, w.r)) {
        if (this.wagons.has(hexKey(n.q, n.r))) links++;
      }
      const prevLinks = w.chainCount;
      w.chainCount = links;
      totalLinks += links;
      if (links > prevLinks) anyChained = true;

      // Boost max HP by +35% per chain link (capped at 2 links = +70%)
      const bonusMult = 1 + Math.min(2, links) * 0.35;
      const newMax = Math.round(w.baseMaxHp * bonusMult);
      const hpRatio = w.maxHp > 0 ? w.hp / w.maxHp : 1;
      w.maxHp = newMax;
      w.hp = Math.min(newMax, Math.max(1, Math.round(newMax * hpRatio)));
    }
    const uniqueLinks = Math.floor(totalLinks / 2);
    if (uniqueLinks > this.stats.maxChainLinks) {
      this.stats.maxChainLinks = uniqueLinks;
    }
    return anyChained;
  }

  public rotateSelectedWagon(delta: number): void {
    if (!this.selectedHexKey) return;
    const w = this.wagons.get(this.selectedHexKey);
    if (!w) return;
    w.facing = (((w.facing + delta) % 6) + 6) % 6;
    this.syncSpriteTransforms();
    if (this.countCrossfireHexes() > 0) {
      this.triggerConcept('crossfire');
    }
    this.emitHud();
  }

  public beginRedeploySelected(): void {
    if (!this.selectedHexKey) return;
    if (this.phase === 'combat' && this.supply < 15) {
      this.ui.showToast('Need 15 Timber for rapid combat redeployment!');
      return;
    }
    this.redeploySourceKey = this.selectedHexKey;
    this.activeTool = 'redeploy';
    this.ui.showToast('Tap any empty hex to relocate this wagon.');
    this.emitHud();
  }

  private executeRedeploy(fromKey: string, toKey: string): void {
    const w = this.wagons.get(fromKey);
    const destTile = this.tiles.get(toKey);
    if (!w || !destTile) return;

    if (this.phase === 'combat') {
      if (this.supply < 15) return;
      this.supply -= 15;
    }

    this.wagons.delete(fromKey);
    w.q = destTile.q;
    w.r = destTile.r;
    w.hexKey = toKey;
    w.elevation = destTile.elevation;
    w.facing = this.autoFacingForHex(destTile.q, destTile.r);
    this.wagons.set(toKey, w);

    this.selectedHexKey = toKey;
    this.redeploySourceKey = null;
    this.activeTool = 'select';

    const chained = this.recomputeChains();
    this.syncSpriteTransforms();
    this.repathAllEnemies();
    gameAudio.play('wagon_place');
    if (chained) gameAudio.play('chain_lock');
    this.spawnFloatingText(destTile.x, destTile.y - 18, 'Redeployed!', '#472b14');
    this.emitHud();
  }

  public repairSelectedWagon(): void {
    if (!this.selectedHexKey) return;
    const w = this.wagons.get(this.selectedHexKey);
    if (!w) return;
    if (w.hp >= w.maxHp - 1) {
      this.ui.showToast('This wagon is already at full structural integrity.');
      return;
    }
    if (this.supply < 15) {
      this.ui.showToast('Need 15 Timber Supply to repair.');
      return;
    }
    this.supply -= 15;
    w.hp = w.maxHp;
    gameAudio.play('repair_hammer');
    const tile = this.tiles.get(w.hexKey);
    if (tile) {
      this.spawnFloatingText(tile.x, tile.y - 20, 'Repaired!', '#2e5d34');
      this.spawnSmoke(tile.x, tile.y, 0xd8a848, 8);
    }
    this.emitHud();
  }

  public salvageSelectedWagon(): void {
    if (!this.selectedHexKey) return;
    const w = this.wagons.get(this.selectedHexKey);
    if (!w) return;
    const refund = Math.round(WAGON_CONFIG[w.kind].cost * 0.65);
    this.supply += refund;
    w.sprite?.destroy();
    this.wagons.delete(this.selectedHexKey);
    this.selectedHexKey = null;
    this.redeploySourceKey = null;
    this.recomputeChains();
    this.repathAllEnemies();
    this.ui.showToast(`Salvaged wagon for +${refund} Timber.`);
    this.emitHud();
  }

  public setTool(tool: ToolMode): void {
    this.activeTool = tool;
    if (tool !== 'redeploy') this.redeploySourceKey = null;
    this.emitHud();
  }

  public toggleArcs(): void {
    this.showArcs = !this.showArcs;
    this.emitHud();
  }

  public skipTutorial(): void {
    this.tutorialActive = false;
    this.ui.showTutorial(null, TUTORIAL_STEPS.length);
  }

  private advanceTutorialOnAction(action: 'place' | 'start_wave'): void {
    if (!this.tutorialActive) return;
    const step = TUTORIAL_STEPS[this.tutorialStepIndex];
    if (!step) return;

    if (step.requiredAction === 'place_first' && action === 'place' && this.wagons.size >= 1) {
      this.tutorialStepIndex = 1;
      this.ui.showTutorial(TUTORIAL_STEPS[1], TUTORIAL_STEPS.length);
    } else if (step.requiredAction === 'chain_second' && action === 'place' && this.wagons.size >= 2) {
      this.tutorialStepIndex = 2;
      this.ui.showTutorial(TUTORIAL_STEPS[2], TUTORIAL_STEPS.length);
    } else if (step.requiredAction === 'start_wave' && action === 'start_wave') {
      this.tutorialActive = false;
      this.ui.showTutorial(null, TUTORIAL_STEPS.length);
    }
  }

  private triggerConcept(id: ConceptId): void {
    if (this.shownConcepts.has(id) || this.screen !== 'playing') return;
    this.shownConcepts.add(id);
    if (this.pausedByModal) {
      this.conceptQueue.push(id);
    } else {
      this.ui.showConcept(id);
    }
  }

  public setModalOpen(open: boolean): void {
    this.pausedByModal = open;
    if (!open && this.conceptQueue.length > 0 && this.screen === 'playing') {
      const next = this.conceptQueue.shift()!;
      this.ui.showConcept(next);
    }
  }

  public startWave(): void {
    if (this.screen !== 'playing' || this.phase !== 'build') return;
    const def = WAVES[this.wave - 1];
    if (!def) return;

    this.phase = 'combat';
    this.waveElapsed = 0;
    this.spawnQueue = [];

    for (const grp of def.groups) {
      for (let i = 0; i < grp.count; i++) {
        this.spawnQueue.push({
          time: grp.delay + i * grp.interval,
          kind: grp.kind,
          spawnIndex: grp.spawnIndex,
        });
      }
    }
    this.spawnQueue.sort((a, b) => a.time - b.time);

    gameAudio.play('horn_charge', { volume: 0.5 });
    this.ui.showToast(`Wave ${def.waveNumber}: ${def.title}`);
    this.advanceTutorialOnAction('start_wave');
    this.emitHud();
  }

  public triggerCounterAttack(): void {
    if (this.phase !== 'combat' || this.counterCharge < 100) return;
    this.counterCharge = 0;
    this.shockwaveRadius = this.hexSize * 0.6;
    this.shockwaveAlpha = 1.0;
    gameAudio.play('horn_charge', { volume: 0.85 });
    this.spawnFloatingText(this.boardCx, this.boardCy - 34, 'COUNTER-ATTACK!', '#9e2a24');

    // Damage & push back all enemies
    for (const e of this.enemies) {
      const dx = e.x - this.boardCx;
      const dy = e.y - this.boardCy;
      const dist = Math.max(1, Math.hypot(dx, dy));
      const push = this.hexSize * 1.4;
      e.x += (dx / dist) * push;
      e.y += (dy / dist) * push;
      e.hp -= 42;
      e.slowTimer = Math.max(e.slowTimer, 2.0);
      this.spawnSmoke(e.x, e.y, 0xe9b444, 5);
    }

    // Rally chained wagons (+25% HP)
    for (const w of this.wagons.values()) {
      if (w.chainCount > 0) {
        w.hp = Math.min(w.maxHp, w.hp + Math.round(w.maxHp * 0.25));
      }
    }
    this.repathAllEnemies();
    this.emitHud();
  }

  private getWagonRangePx(w: WagonUnit): number {
    const base = WAGON_CONFIG[w.kind].rangeHexes * this.hexSize * 1.75;
    return w.elevation === 'high' ? base * 1.25 : w.elevation === 'mid' ? base * 1.08 : base;
  }

  private getWagonDamage(w: WagonUnit): number {
    const base = WAGON_CONFIG[w.kind].damage;
    return w.elevation === 'high' ? Math.round(base * 1.2) : base;
  }

  private countCrossfireHexes(): number {
    let count = 0;
    for (const tile of this.tiles.values()) {
      if (this.getCoverageCountAt(tile.x, tile.y) >= 2) count++;
    }
    return count;
  }

  private getCoverageCountAt(x: number, y: number): number {
    let cov = 0;
    for (const w of this.wagons.values()) {
      const wt = this.tiles.get(w.hexKey);
      if (!wt) continue;
      const halfArc = Phaser.Math.DegToRad(WAGON_CONFIG[w.kind].halfArcDeg);
      if (isPointInCone(wt.x, wt.y, facingIndexToRadians(w.facing), halfArc, this.getWagonRangePx(w), x, y)) {
        cov++;
      }
    }
    return cov;
  }

  private spawnEnemy(kind: EnemyKind, spawnIndex: number): void {
    const spawnTile = Array.from(this.tiles.values()).find((t) => t.spawnDir === spawnIndex);
    if (!spawnTile) return;
    const cfg = ENEMY_CONFIG[kind];
    const tex = kind === 'foot' ? 'enemy_foot' : kind === 'rider' ? 'enemy_rider' : 'enemy_knight';
    const sprite = this.add.image(spawnTile.x, spawnTile.y, tex).setOrigin(0.5).setDepth(12);

    const blocked = new Set(this.wagons.keys());
    const path = findHexPath(this.tiles, blocked, { q: spawnTile.q, r: spawnTile.r }, { q: 0, r: 0 });

    const enemy: EnemyUnit = {
      id: `e_${this.nextId++}`,
      kind,
      x: spawnTile.x,
      y: spawnTile.y,
      q: spawnTile.q,
      r: spawnTile.r,
      hp: cfg.hp,
      maxHp: cfg.hp,
      speed: cfg.speed,
      armor: cfg.armor,
      damage: cfg.damage,
      attackCooldown: 0,
      slowTimer: 0,
      reward: cfg.reward,
      path,
      pathIndex: 1,
      angle: Math.atan2(this.boardCy - spawnTile.y, this.boardCx - spawnTile.x),
      sprite,
    };
    this.enemies.push(enemy);
    this.syncSpriteTransforms();
  }

  private repathAllEnemies(): void {
    const blocked = new Set(this.wagons.keys());
    for (const e of this.enemies) {
      const cur = pixelToAxial(e.x, e.y, this.hexSize, this.boardCx, this.boardCy);
      const ck = hexKey(cur.q, cur.r);
      const start = this.tiles.has(ck) ? cur : { q: e.q, r: e.r };
      e.path = findHexPath(this.tiles, blocked, start, { q: 0, r: 0 });
      e.pathIndex = Math.min(1, e.path.length - 1);
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.stepSimulation(dt);
  }

  public stepSimulation(dt: number): void {
    this.animTime += dt;

    // Update shockwave & smoke visual juice even between waves
    if (this.shockwaveAlpha > 0) {
      this.shockwaveRadius += this.hexSize * 9 * dt;
      this.shockwaveAlpha = Math.max(0, this.shockwaveAlpha - dt * 1.4);
    }
    this.updateParticlesAndLabels(dt);

    if (this.screen === 'playing' && !this.pausedByModal && !this.manualPaused && this.phase === 'combat') {
      this.stepCombat(dt);
    }

    this.renderDynamicOverlays();
  }

  private stepCombat(dt: number): void {
    this.waveElapsed += dt;

    // 1. Spawn enemies
    while (this.spawnQueue.length > 0 && this.spawnQueue[0].time <= this.waveElapsed) {
      const s = this.spawnQueue.shift()!;
      this.spawnEnemy(s.kind, s.spawnIndex);
    }

    // 2. Wagon firing
    for (const w of this.wagons.values()) {
      w.cooldown = Math.max(0, w.cooldown - dt);
      if (w.cooldown > 0) continue;

      const wt = this.tiles.get(w.hexKey);
      if (!wt) continue;
      const cfg = WAGON_CONFIG[w.kind];
      const rangePx = this.getWagonRangePx(w);
      const halfArc = Phaser.Math.DegToRad(cfg.halfArcDeg);
      const facingRad = facingIndexToRadians(w.facing);

      // Pick closest enemy to the Keep inside this wagon's firing arc
      let bestTarget: EnemyUnit | null = null;
      let bestKeepDist = Infinity;
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        if (!isPointInCone(wt.x, wt.y, facingRad, halfArc, rangePx, e.x, e.y)) continue;
        const kd = Math.hypot(e.x - this.boardCx, e.y - this.boardCy);
        if (kd < bestKeepDist) {
          bestKeepDist = kd;
          bestTarget = e;
        }
      }

      if (bestTarget) {
        w.cooldown = cfg.fireInterval;
        const cov = this.getCoverageCountAt(bestTarget.x, bestTarget.y);
        const isCrossfire = cov >= 2;
        const baseDmg = this.getWagonDamage(w);
        const finalDmg = isCrossfire ? Math.round(baseDmg * 1.3) : baseDmg;

        if (w.elevation === 'high') this.stats.highGroundShots++;

        const ang = Math.atan2(bestTarget.y - wt.y, bestTarget.x - wt.x);
        const speed = w.kind === 'cannon' ? 420 : 520;
        this.projectiles.push({
          id: `p_${this.nextId++}`,
          kind: w.kind,
          x: wt.x + Math.cos(ang) * (this.hexSize * 0.45),
          y: wt.y + Math.sin(ang) * (this.hexSize * 0.45),
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          targetId: bestTarget.id,
          damage: finalDmg,
          armorPiercing: cfg.armorPiercing,
          isCrossfire,
          life: 1.2,
        });

        if (w.kind === 'cannon') {
          gameAudio.play('cannon_fire', { volume: 0.72 });
          this.spawnSmoke(
            wt.x + Math.cos(ang) * (this.hexSize * 0.6),
            wt.y + Math.sin(ang) * (this.hexSize * 0.6),
            0x4a4640,
            6
          );
        } else {
          gameAudio.play('crossbow_fire', { volume: 0.48 });
        }
      }
    }

    // 3. Projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      let hit = false;
      for (const e of this.enemies) {
        if (e.hp <= 0) continue;
        const dist = Math.hypot(e.x - p.x, e.y - p.y);
        if (dist <= this.hexSize * 0.42) {
          hit = true;
          const armorMult = p.armorPiercing ? 1.0 : 1.0 - e.armor;
          const dmg = Math.max(4, Math.round(p.damage * armorMult));
          e.hp -= dmg;

          if (p.kind === 'crossbow') {
            e.slowTimer = Math.max(e.slowTimer, WAGON_CONFIG.crossbow.slowDuration);
          } else {
            // Knockback from hand cannon
            const len = Math.max(1, Math.hypot(p.vx, p.vy));
            e.x += (p.vx / len) * 10;
            e.y += (p.vy / len) * 10;
            this.spawnSmoke(e.x, e.y, 0xd86b28, 5);
          }

          if (p.isCrossfire) {
            this.stats.crossfireHits++;
            this.score += 12;
            this.spawnFloatingText(e.x, e.y - 16, `Crossfire -${dmg}!`, '#c78b20');
          } else if (!p.armorPiercing && e.armor >= 0.4) {
            gameAudio.play('hit_armor', { volume: 0.5 });
            this.spawnFloatingText(e.x, e.y - 14, `Armored -${dmg}`, '#50565c');
          } else if (p.armorPiercing && e.armor >= 0.4) {
            this.spawnFloatingText(e.x, e.y - 16, `Pierced -${dmg}!`, '#9e2a24');
          } else {
            gameAudio.play('hit_enemy', { volume: 0.45 });
          }

          // Flash enemy briefly
          if (e.sprite) {
            e.sprite.setTint(0xffdddd).setTintMode(Phaser.TintModes.FILL);
            this.time.delayedCall(75, () => {
              if (e.sprite && e.sprite.active) {
                e.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
              }
            });
          }
          break;
        }
      }

      if (hit || p.life <= 0) {
        this.projectiles.splice(i, 1);
      }
    }

    // 4. Enemy movement & attacks
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.hp <= 0) {
        this.supply += e.reward;
        this.score += e.reward * 3;
        this.counterCharge = Math.min(100, this.counterCharge + 8);
        this.stats.enemiesDefeated++;
        this.spawnSmoke(e.x, e.y, 0x7c3128, 5);
        e.sprite?.destroy();
        this.enemies.splice(i, 1);
        continue;
      }

      e.slowTimer = Math.max(0, e.slowTimer - dt);
      e.attackCooldown = Math.max(0, e.attackCooldown - dt);

      const curAxial = pixelToAxial(e.x, e.y, this.hexSize, this.boardCx, this.boardCy);
      const curTile = this.tiles.get(hexKey(curAxial.q, curAxial.r));
      const uphillMult = curTile?.elevation === 'high' ? 0.82 : curTile?.elevation === 'mid' ? 0.92 : 1.0;
      const slowMult = e.slowTimer > 0 ? 0.62 : 1.0;

      // Determine next waypoint
      const nextCoord = e.path[e.pathIndex] ?? { q: 0, r: 0 };
      const nextKey = hexKey(nextCoord.q, nextCoord.r);
      const nextTile = this.tiles.get(nextKey);

      if (nextTile) {
        const dx = nextTile.x - e.x;
        const dy = nextTile.y - e.y;
        const dist = Math.hypot(dx, dy);
        e.angle = Math.atan2(dy, dx);

        // Is the next hex blocked by a wagon? Attack the wagon wall!
        const blockingWagon = this.wagons.get(nextKey);
        if (blockingWagon && dist < this.hexSize * 1.15) {
          if (e.attackCooldown <= 0) {
            e.attackCooldown = ENEMY_CONFIG[e.kind].attackInterval;
            blockingWagon.hp -= e.damage;
            this.counterCharge = Math.min(100, this.counterCharge + 7);
            gameAudio.play('hit_enemy', { volume: 0.45 });
            this.spawnSmoke(nextTile.x, nextTile.y, 0x8b6238, 3);
            this.triggerConcept('breach_counter');

            if (blockingWagon.hp <= 0) {
              // Wagon destroyed! Wall breached!
              this.spawnFloatingText(nextTile.x, nextTile.y - 18, 'WALL BREACHED!', '#9e2a24');
              this.spawnSmoke(nextTile.x, nextTile.y, 0x5c3c1e, 12);
              blockingWagon.sprite?.destroy();
              this.wagons.delete(nextKey);
              if (this.selectedHexKey === nextKey) this.selectedHexKey = null;
              this.recomputeChains();
              this.repathAllEnemies();
              this.triggerConcept('breach_counter');
            }
          }
        } else if (nextTile.elevation === 'keep' && dist < this.hexSize * 0.95) {
          // Attack Inner Keep!
          if (e.attackCooldown <= 0) {
            e.attackCooldown = ENEMY_CONFIG[e.kind].attackInterval;
            this.keepHp = Math.max(0, this.keepHp - Math.round(e.damage * 0.6));
            this.counterCharge = Math.min(100, this.counterCharge + 14);
            gameAudio.play('hit_enemy', { volume: 0.65 });
            this.spawnFloatingText(this.boardCx, this.boardCy - 20, `Keep -${Math.round(e.damage * 0.6)}`, '#9e2a24');
            this.triggerConcept('breach_counter');
            if (this.keepHp <= 0) {
              this.endRun(false);
              return;
            }
          }
        } else {
          // Advance toward next waypoint
          const moveSpeed = e.speed * (this.hexSize / 42) * uphillMult * slowMult;
          const step = moveSpeed * dt;
          if (dist <= step + 2) {
            e.x = nextTile.x;
            e.y = nextTile.y;
            e.q = nextTile.q;
            e.r = nextTile.r;
            if (e.pathIndex < e.path.length - 1) e.pathIndex++;
          } else {
            e.x += (dx / dist) * step;
            e.y += (dy / dist) * step;
          }
        }
      }

      if (e.sprite) {
        e.sprite.setPosition(e.x, e.y);
        e.sprite.setRotation(e.angle);
      }
    }

    // 5. Wave complete check
    if (this.spawnQueue.length === 0 && this.enemies.length === 0) {
      const def = WAVES[this.wave - 1];
      this.supply += def.reward;
      this.score += def.reward * 2 + this.stats.maxChainLinks * 25;
      gameAudio.play('wave_clear');

      if (this.wave >= WAVES.length) {
        this.endRun(true);
      } else {
        this.wave++;
        this.phase = 'build';
        const nextDef = WAVES[this.wave - 1];
        this.ui.showToast(`Wave Cleared! +${def.reward} Timber. Prepare for Wave ${this.wave}: ${nextDef.title}`);
        if (nextDef.introConcept) {
          this.triggerConcept(nextDef.introConcept);
        }
        this.onScoreSaved?.(this.score, this.wave);
      }
    }

    this.emitHud();
  }

  private endRun(victory: boolean): void {
    this.phase = victory ? 'victory' : 'defeat';
    this.screen = 'gameover';
    this.onScoreSaved?.(this.score, this.wave);
    this.emitHud();
    this.ui.showResult(victory, this.buildHudSnapshot());
  }

  private renderDynamicOverlays(): void {
    const ov = this.overlayGfx;
    const ch = this.chainGfx;
    const fx = this.fxGfx;
    ov.clear();
    ch.clear();
    fx.clear();

    // Clear previous crossfire badge texts
    for (const b of this.badgeTexts) b.destroy();
    this.badgeTexts = [];

    // 1. Spawn approach threat markers for the current/upcoming wave
    const activeWave = WAVES[Math.min(this.wave - 1, WAVES.length - 1)];
    const activeSpawnDirs = new Set(activeWave.groups.map((g) => g.spawnIndex));
    for (const tile of this.tiles.values()) {
      if (!tile.isSpawn || tile.spawnDir === undefined) continue;
      const isIncoming = activeSpawnDirs.has(tile.spawnDir);
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4.5);
      const ang = Math.atan2(this.boardCy - tile.y, this.boardCx - tile.x);
      const col = isIncoming ? 0x9e2a24 : 0x6e543a;
      const alpha = isIncoming ? 0.55 + pulse * 0.35 : 0.28;

      ov.fillStyle(col, alpha);
      const tipX = tile.x + Math.cos(ang) * (this.hexSize * 0.55);
      const tipY = tile.y + Math.sin(ang) * (this.hexSize * 0.55);
      const leftX = tile.x + Math.cos(ang + 2.4) * (this.hexSize * 0.42);
      const leftY = tile.y + Math.sin(ang + 2.4) * (this.hexSize * 0.42);
      const rightX = tile.x + Math.cos(ang - 2.4) * (this.hexSize * 0.42);
      const rightY = tile.y + Math.sin(ang - 2.4) * (this.hexSize * 0.42);
      ov.fillTriangle(tipX, tipY, leftX, leftY, rightX, rightY);
    }

    // 2. Firing arcs & golden interlocking crossfire hex highlights
    const drawAllArcs = this.showArcs || this.screen === 'title';
    for (const w of this.wagons.values()) {
      const wt = this.tiles.get(w.hexKey);
      if (!wt) continue;
      const isSel = w.hexKey === this.selectedHexKey;
      if (!drawAllArcs && !isSel) continue;

      const rangePx = this.getWagonRangePx(w);
      const halfArc = Phaser.Math.DegToRad(WAGON_CONFIG[w.kind].halfArcDeg);
      const facingRad = facingIndexToRadians(w.facing);
      const arcColor = w.kind === 'cannon' ? 0xb9621d : 0x2e6b36;
      const fillAlpha = isSel ? 0.24 : 0.13;

      ov.fillStyle(arcColor, fillAlpha);
      ov.slice(wt.x, wt.y, rangePx, facingRad - halfArc, facingRad + halfArc, false);
      ov.fillPath();

      ov.lineStyle(isSel ? 2.2 : 1.2, arcColor, isSel ? 0.72 : 0.38);
      ov.slice(wt.x, wt.y, rangePx, facingRad - halfArc, facingRad + halfArc, false);
      ov.strokePath();
    }

    // Highlight overlapping crossfire hexes in warm gold!
    if (drawAllArcs && this.wagons.size >= 2) {
      for (const tile of this.tiles.values()) {
        if (tile.elevation === 'keep') continue;
        const cov = this.getCoverageCountAt(tile.x, tile.y);
        if (cov >= 2) {
          const pts = hexCorners(tile.x, tile.y, this.hexSize * 0.88);
          ov.fillStyle(0xe9b444, cov >= 3 ? 0.34 : 0.22);
          ov.beginPath();
          ov.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < 6; i++) ov.lineTo(pts[i].x, pts[i].y);
          ov.closePath();
          ov.fillPath();
          ov.lineStyle(1.4, 0xc78b20, 0.55);
          ov.strokePath();
        }
      }
    }

    // 3. Tutorial glowing hex target
    if (this.screen === 'playing' && this.tutorialActive) {
      const step = TUTORIAL_STEPS[this.tutorialStepIndex];
      if (step?.highlightHexes) {
        const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 6);
        for (const hk of step.highlightHexes) {
          if (this.wagons.has(hk)) continue;
          const tile = this.tiles.get(hk);
          if (!tile) continue;
          const pts = hexCorners(tile.x, tile.y, this.hexSize * (0.9 + pulse * 0.08));
          ov.lineStyle(3.2, 0xc78b20, 0.75 + pulse * 0.25);
          ov.fillStyle(0xe9b444, 0.22 + pulse * 0.16);
          ov.beginPath();
          ov.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < 6; i++) ov.lineTo(pts[i].x, pts[i].y);
          ov.closePath();
          ov.fillPath();
          ov.strokePath();
        }
      }
    }

    // 4. Hover placement preview (including live cone + potential chain links!)
    if (
      this.screen === 'playing' &&
      this.hoveredHexKey &&
      !this.wagons.has(this.hoveredHexKey) &&
      (this.activeTool === 'crossbow' || this.activeTool === 'cannon' || this.activeTool === 'redeploy')
    ) {
      const tile = this.tiles.get(this.hoveredHexKey);
      if (tile && tile.elevation !== 'keep' && !tile.isSpawn) {
        const kind: WagonKind =
          this.activeTool === 'redeploy' && this.redeploySourceKey
            ? this.wagons.get(this.redeploySourceKey)?.kind ?? 'crossbow'
            : this.activeTool === 'cannon'
              ? 'cannon'
              : 'crossbow';
        const pts = hexCorners(tile.x, tile.y, this.hexSize * 0.94);
        ov.lineStyle(2.5, 0x2e5d34, 0.85);
        ov.fillStyle(0x2e5d34, 0.16);
        ov.beginPath();
        ov.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < 6; i++) ov.lineTo(pts[i].x, pts[i].y);
        ov.closePath();
        ov.fillPath();
        ov.strokePath();

        // Preview firing cone
        const facingRad = facingIndexToRadians(this.autoFacingForHex(tile.q, tile.r));
        const halfArc = Phaser.Math.DegToRad(WAGON_CONFIG[kind].halfArcDeg);
        const baseRange = WAGON_CONFIG[kind].rangeHexes * this.hexSize * 1.75;
        const rangePx = tile.elevation === 'high' ? baseRange * 1.25 : baseRange;
        ov.lineStyle(1.8, 0x2e5d34, 0.65);
        ov.slice(tile.x, tile.y, rangePx, facingRad - halfArc, facingRad + halfArc, false);
        ov.strokePath();

        // Preview potential iron chains to adjacent wagons
        for (const n of hexNeighbors(tile.q, tile.r)) {
          const nk = hexKey(n.q, n.r);
          if (nk === this.redeploySourceKey) continue;
          const nw = this.wagons.get(nk);
          const nt = this.tiles.get(nk);
          if (nw && nt) {
            ch.lineStyle(3.5, 0xc78b20, 0.85);
            ch.lineBetween(tile.x, tile.y, nt.x, nt.y);
          }
        }
      }
    }

    // 5. Iron chains between adjacent wagons (distinct woodcut iron link segments)
    const drawnPairs = new Set<string>();
    for (const w of this.wagons.values()) {
      const wt = this.tiles.get(w.hexKey);
      if (!wt) continue;
      for (const n of hexNeighbors(w.q, w.r)) {
        const nk = hexKey(n.q, n.r);
        if (!this.wagons.has(nk)) continue;
        const pairId = w.hexKey < nk ? `${w.hexKey}|${nk}` : `${nk}|${w.hexKey}`;
        if (drawnPairs.has(pairId)) continue;
        drawnPairs.add(pairId);
        const nt = this.tiles.get(nk)!;

        // Draw chunky iron chain links between centers
        ch.lineStyle(6, 0x1e1710, 0.9);
        ch.lineBetween(wt.x, wt.y, nt.x, nt.y);
        ch.lineStyle(3, 0x7c848c, 1);
        ch.lineBetween(wt.x, wt.y, nt.x, nt.y);

        // Chain link rivets
        for (const frac of [0.35, 0.5, 0.65]) {
          const lx = wt.x + (nt.x - wt.x) * frac;
          const ly = wt.y + (nt.y - wt.y) * frac;
          ch.fillStyle(0x1e1710, 1);
          ch.fillCircle(lx, ly, 4.2);
          ch.fillStyle(0xb6bdc4, 1);
          ch.fillCircle(lx, ly, 2.0);
        }
      }
    }

    // 6. Selected wagon ring & wagon HP bars
    for (const w of this.wagons.values()) {
      const wt = this.tiles.get(w.hexKey);
      if (!wt) continue;
      if (w.hexKey === this.selectedHexKey) {
        const pts = hexCorners(wt.x, wt.y, this.hexSize * 0.96);
        fx.lineStyle(3, 0xe9b444, 0.95);
        fx.beginPath();
        fx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < 6; i++) fx.lineTo(pts[i].x, pts[i].y);
        fx.closePath();
        fx.strokePath();
      }
      if (w.hp < w.maxHp) {
        this.drawHealthBar(fx, wt.x, wt.y + this.hexSize * 0.58, this.hexSize * 0.95, 5, w.hp / w.maxHp, 0x2e7d32);
      }
    }

    // Keep HP bar if damaged
    if (this.keepHp < this.keepMaxHp) {
      this.drawHealthBar(fx, this.boardCx, this.boardCy + this.hexSize * 0.72, this.hexSize * 1.2, 6, this.keepHp / this.keepMaxHp, 0xc78b20);
    }

    // 7. Enemy HP bars & slow indicator
    for (const e of this.enemies) {
      if (e.hp < e.maxHp) {
        this.drawHealthBar(fx, e.x, e.y - this.hexSize * 0.52, this.hexSize * 0.72, 4, e.hp / e.maxHp, 0xb8372f);
      }
      if (e.slowTimer > 0) {
        fx.lineStyle(1.6, 0x2e5d34, 0.8);
        fx.strokeCircle(e.x, e.y, this.hexSize * 0.42);
      }
    }

    // 8. Projectiles
    for (const p of this.projectiles) {
      if (p.kind === 'cannon') {
        fx.fillStyle(0x1e1710, 1);
        fx.fillCircle(p.x, p.y, 4.5);
        fx.fillStyle(0xe9b444, 0.9);
        fx.fillCircle(p.x, p.y, 2.2);
      } else {
        const ang = Math.atan2(p.vy, p.vx);
        fx.lineStyle(2.4, p.isCrossfire ? 0xc78b20 : 0x1e1710, 1);
        fx.lineBetween(p.x - Math.cos(ang) * 9, p.y - Math.sin(ang) * 9, p.x + Math.cos(ang) * 6, p.y + Math.sin(ang) * 6);
      }
    }

    // 9. Counter-attack shockwave
    if (this.shockwaveAlpha > 0) {
      fx.lineStyle(5, 0xe9b444, this.shockwaveAlpha);
      fx.strokeCircle(this.boardCx, this.boardCy, this.shockwaveRadius);
      fx.lineStyle(2, 0x9e2a24, this.shockwaveAlpha * 0.8);
      fx.strokeCircle(this.boardCx, this.boardCy, this.shockwaveRadius * 0.88);
    }

    // 10. Smoke puffs
    for (const s of this.smokePuffs) {
      const a = Math.max(0, s.life / s.maxLife);
      fx.fillStyle(s.color, a * 0.72);
      fx.fillCircle(s.x, s.y, s.r * (1.3 - a * 0.4));
    }
  }

  private drawHealthBar(
    g: Phaser.GameObjects.Graphics,
    cx: number,
    cy: number,
    w: number,
    h: number,
    ratio: number,
    color: number
  ): void {
    const r = Phaser.Math.Clamp(ratio, 0, 1);
    g.fillStyle(0x1e1710, 0.85);
    g.fillRect(cx - w / 2 - 1, cy - h / 2 - 1, w + 2, h + 2);
    g.fillStyle(0x3a2d20, 1);
    g.fillRect(cx - w / 2, cy - h / 2, w, h);
    g.fillStyle(color, 1);
    g.fillRect(cx - w / 2, cy - h / 2, w * r, h);
  }

  private spawnSmoke(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 14 + Math.random() * 28;
      this.smokePuffs.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: 4 + Math.random() * 4,
        color,
        life: 0.45 + Math.random() * 0.25,
        maxLife: 0.7,
      });
    }
  }

  private spawnFloatingText(x: number, y: number, msg: string, colorHex: string): void {
    const text = this.add
      .text(x, y, msg, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: colorHex,
        stroke: '#f8eed9',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(22);
    this.floatingLabels.push({ text, vy: -26, life: 1.05, maxLife: 1.05 });
  }

  private updateParticlesAndLabels(dt: number): void {
    for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
      const s = this.smokePuffs[i];
      s.life -= dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.life <= 0) this.smokePuffs.splice(i, 1);
    }
    for (let i = this.floatingLabels.length - 1; i >= 0; i--) {
      const fl = this.floatingLabels[i];
      fl.life -= dt;
      fl.text.y += fl.vy * dt;
      fl.text.setAlpha(Math.max(0, fl.life / fl.maxLife));
      if (fl.life <= 0) {
        fl.text.destroy();
        this.floatingLabels.splice(i, 1);
      }
    }
  }

  public buildHudSnapshot(): HudSnapshot {
    const sel = this.selectedHexKey ? this.wagons.get(this.selectedHexKey) : undefined;
    return {
      screen: this.screen,
      phase: this.phase,
      wave: this.wave,
      maxWaves: WAVES.length,
      keepHp: this.keepHp,
      keepMaxHp: this.keepMaxHp,
      supply: this.supply,
      score: this.score,
      counterCharge: this.counterCharge,
      activeTool: this.activeTool,
      showArcs: this.showArcs,
      cannonUnlocked: this.wave >= 3,
      selectedWagon: sel
        ? {
            id: sel.id,
            kind: sel.kind,
            hp: sel.hp,
            maxHp: sel.maxHp,
            elevation: sel.elevation,
            chainCount: sel.chainCount,
            facingDeg: sel.facing * 60,
          }
        : null,
      stats: { ...this.stats },
    };
  }

  private emitHud(): void {
    if (this.ui) {
      this.ui.updateHud(this.buildHudSnapshot());
    }
  }

  public getDebugState() {
    return {
      screen: this.screen,
      phase: this.phase,
      score: this.score,
      lives: this.keepHp,
      wave: this.wave,
      supply: this.supply,
      wagonCount: this.wagons.size,
      enemyCount: this.enemies.length,
      player: { x: Math.round(this.boardCx), y: Math.round(this.boardCy) },
    };
  }
}
