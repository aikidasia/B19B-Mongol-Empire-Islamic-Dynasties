import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { DIKE_COL, GRID_COLS, GRID_ROWS, LakeSimulation } from '../simulation';
import { GridCell, ToolId } from '../types';

interface VisualCanoe {
  sprite: Phaser.GameObjects.Image;
  pathIndex: number;
  segmentIndex: number;
  t: number;
  dir: 1 | -1;
  speed: number;
}

export class GameScene extends Phaser.Scene {
  public eventsBus = new EventEmitter();
  private sim!: LakeSimulation;

  private waterBg!: Phaser.GameObjects.TileSprite;
  private gridGraphics!: Phaser.GameObjects.Graphics;
  private overlayGraphics!: Phaser.GameObjects.Graphics;
  private hoverGraphics!: Phaser.GameObjects.Graphics;
  private worldContainer!: Phaser.GameObjects.Container;

  private tileSprites = new Map<string, Phaser.GameObjects.Image>();
  private badgeTexts = new Map<string, Phaser.GameObjects.Text>();
  private canoes: VisualCanoe[] = [];

  private selectedTool: ToolId = 'chinampa';
  private hoveredCell: { col: number; row: number } | null = null;
  private tutorialHighlightCell: { col: number; row: number } | null = null;

  // Isometric projection parameters (computed dynamically by layoutBoard)
  private tileW = 64;
  private tileH = 32;
  private originX = 640;
  private originY = 180;

  private waterTime = 0;
  private floodWaveTimer = 0;
  private isPlaying = false;

  constructor() {
    super({ key: 'GameScene' });
  }

  public init(data?: { sim?: LakeSimulation; eventsBus?: EventEmitter }): void {
    if (data?.sim) this.sim = data.sim;
    if (data?.eventsBus) this.eventsBus = data.eventsBus;
    this.selectedTool = 'chinampa';
    this.hoveredCell = null;
    this.tutorialHighlightCell = null;
    this.waterTime = 0;
    this.floodWaveTimer = 0;
    this.tileSprites.clear();
    this.badgeTexts.clear();
    this.canoes = [];
  }

  public preload(): void {
    this.load.image('bg_lake_water', 'assets/sprites/bg_lake_water.png');
    this.load.image('tile_city_plaza', 'assets/sprites/tile_city_plaza.png');
    this.load.image('tile_chinampa', 'assets/sprites/tile_chinampa.png');
    this.load.image('tile_dike', 'assets/sprites/tile_dike.png');
    this.load.image('tile_aqueduct', 'assets/sprites/tile_aqueduct.png');
    this.load.image('tile_causeway', 'assets/sprites/tile_causeway.png');
    this.load.image('sprite_canoe', 'assets/sprites/sprite_canoe.png');
  }

  public create(): void {
    const { width, height } = this.scale;

    this.waterBg = this.add.tileSprite(0, 0, width, height, 'bg_lake_water').setOrigin(0, 0);
    this.waterBg.setDepth(0);

    this.worldContainer = this.add.container(0, 0);
    this.worldContainer.setDepth(5);

    this.gridGraphics = this.add.graphics();
    this.gridGraphics.setDepth(6);

    this.overlayGraphics = this.add.graphics();
    this.overlayGraphics.setDepth(12);

    this.hoverGraphics = this.add.graphics();
    this.hoverGraphics.setDepth(200);

    this.layoutBoard(width, height);
    this.syncGridVisuals();

    // Pointer interaction
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isPlaying) return;
      const cell = this.screenToGrid(pointer.x, pointer.y);
      this.hoveredCell = cell;
      this.eventsBus.emit('hover-cell', cell ? this.sim.getCell(cell.col, cell.row) : null);
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (!this.isPlaying) return;
      // Ignore clicks that landed on DOM buttons
      const target = pointer.event?.target as HTMLElement | null;
      if (target && target.tagName !== 'CANVAS') return;

      const cell = this.screenToGrid(pointer.x, pointer.y);
      if (!cell) return;
      this.hoveredCell = cell;
      this.eventsBus.emit('tile-clicked', cell);
    });

    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutBoard(gameSize.width, gameSize.height);
      this.syncGridVisuals();
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
    });

    this.eventsBus.emit('scene-ready', this);
  }

  public setPlaying(playing: boolean): void {
    this.isPlaying = playing;
  }

  public setSelectedTool(tool: ToolId): void {
    this.selectedTool = tool;
  }

  public setTutorialHighlightCell(cell: { col: number; row: number } | null): void {
    this.tutorialHighlightCell = cell;
  }

  public triggerFloodWaveFx(blocked: boolean): void {
    this.floodWaveTimer = 1.6;
    this.cameras.main.shake(blocked ? 180 : 380, blocked ? 0.003 : 0.008);
    const center = this.gridToScreen(DIKE_COL, Math.floor(GRID_ROWS / 2));
    this.spawnFloatingText(
      center.x,
      center.y - 24,
      blocked ? 'DIKE HELD SURGE!' : 'FLOOD BREACH!',
      blocked ? '#6de09f' : '#ff7b61',
    );
  }

  public spawnTileFeedback(col: number, row: number, text: string, color = '#f2d06b'): void {
    const pos = this.gridToScreen(col, row);
    this.spawnFloatingText(pos.x, pos.y - 16, text, color);
    this.spawnSplashBurst(pos.x, pos.y, color === '#5ce6df' ? 0x48e5dc : 0xd4af37);
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const txt = this.add
      .text(x, y, text, {
        fontFamily: 'VarelaUI, sans-serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        stroke: '#12161c',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(300);

    this.tweens.add({
      targets: txt,
      y: y - 34,
      alpha: 0,
      duration: 1050,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private spawnSplashBurst(x: number, y: number, tint: number): void {
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
      const dist = 16 + Math.random() * 18;
      const dot = this.add.circle(x, y, 3.2, tint, 0.9).setDepth(260);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist * 0.6,
        alpha: 0,
        scale: 0.2,
        duration: 420,
        ease: 'Quad.easeOut',
        onComplete: () => dot.destroy(),
      });
    }
  }

  private layoutBoard(width: number, height: number): void {
    if (this.waterBg) {
      this.waterBg.setSize(width, height);
    }

    // Reserve safe top/bottom bands for HUD and build dock
    const isShortLandscape = height < 460;
    const topPad = isShortLandscape ? 62 : 108;
    const bottomPad = isShortLandscape ? 72 : 112;
    const sidePad = 24;

    const availW = Math.max(260, width - sidePad * 2);
    const availH = Math.max(180, height - topPad - bottomPad);

    // Total diamond width in tiles = (GRID_COLS + GRID_ROWS) / 2
    const spanTiles = (GRID_COLS + GRID_ROWS) * 0.5;
    const maxW = availW / spanTiles;
    const maxH = (availH / spanTiles) * 2; // because tileH = tileW * 0.5

    this.tileW = Math.max(30, Math.min(92, Math.min(maxW, maxH)));
    this.tileH = this.tileW * 0.5;

    // Center the isometric diamond inside the available play band
    const boardPixelH = spanTiles * this.tileH;
    const centerOffset = ((GRID_COLS - GRID_ROWS) * this.tileW) * 0.25;
    this.originX = width * 0.5 - centerOffset;
    this.originY = topPad + (availH - boardPixelH) * 0.5 + this.tileH * 0.5;
  }

  public gridToScreen(col: number, row: number): { x: number; y: number } {
    return {
      x: this.originX + (col - row) * (this.tileW * 0.5),
      y: this.originY + (col + row) * (this.tileH * 0.5),
    };
  }

  public screenToGrid(sx: number, sy: number): { col: number; row: number } | null {
    const dx = sx - this.originX;
    const dy = sy - this.originY;
    const halfW = this.tileW * 0.5;
    const halfH = this.tileH * 0.5;
    const col = Math.round((dx / halfW + dy / halfH) * 0.5);
    const row = Math.round((dy / halfH - dx / halfW) * 0.5);
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
    return { col, row };
  }

  private drawIsoDiamond(
    g: Phaser.GameObjects.Graphics,
    cx: number,
    cy: number,
    hw: number,
    hh: number,
    fillColor?: number,
    fillAlpha = 1,
    strokeColor?: number,
    strokeAlpha = 1,
    lineWidth = 1.5,
  ): void {
    const pts = [
      { x: cx, y: cy - hh },
      { x: cx + hw, y: cy },
      { x: cx, y: cy + hh },
      { x: cx - hw, y: cy },
    ];
    if (fillColor !== undefined) {
      g.fillStyle(fillColor, fillAlpha);
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      g.lineTo(pts[1].x, pts[1].y);
      g.lineTo(pts[2].x, pts[2].y);
      g.lineTo(pts[3].x, pts[3].y);
      g.closePath();
      g.fillPath();
    }
    if (strokeColor !== undefined) {
      g.lineStyle(lineWidth, strokeColor, strokeAlpha);
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      g.lineTo(pts[1].x, pts[1].y);
      g.lineTo(pts[2].x, pts[2].y);
      g.lineTo(pts[3].x, pts[3].y);
      g.closePath();
      g.strokePath();
    }
  }

  public syncGridVisuals(): void {
    if (!this.sim || !this.gridGraphics) return;

    this.gridGraphics.clear();
    const hw = this.tileW * 0.5;
    const hh = this.tileH * 0.5;

    // Destroy old sprites/badges that are no longer needed
    const activeKeys = new Set<string>();
    const activeBadges = new Set<string>();

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const cell = this.sim.grid[r][c];
        const { x, y } = this.gridToScreen(c, r);

        // Draw base terrain diamond
        if (cell.baseKind === 'shore') {
          this.drawIsoDiamond(this.gridGraphics, x, y, hw, hh, 0x4b7748, 0.88, 0x2c4b2d, 0.7, 1.2);
        } else if (cell.baseKind === 'spring') {
          this.drawIsoDiamond(this.gridGraphics, x, y, hw, hh, 0x22d1c4, 0.92, 0xd4af37, 0.9, 2);
        } else if (cell.baseKind === 'saltwater') {
          this.drawIsoDiamond(this.gridGraphics, x, y, hw, hh, 0x162236, 0.68, 0x3b5878, 0.4, 1);
        } else {
          // Shallow lake tile
          const fillCol = cell.salinized ? 0x2c3c54 : cell.freshwaterReach ? 0x24b8aa : 0x1e8f84;
          const fillAlpha = cell.salinized ? 0.52 : cell.freshwaterReach ? 0.34 : 0.20;
          const strokeCol = cell.isDikeLine ? 0xd4af37 : 0x7be0d6;
          const strokeAlpha = cell.isDikeLine ? 0.75 : 0.28;
          this.drawIsoDiamond(
            this.gridGraphics,
            x,
            y,
            hw,
            hh,
            fillCol,
            fillAlpha,
            strokeCol,
            strokeAlpha,
            cell.isDikeLine ? 2 : 1,
          );
        }

        // Canal tile bright turquoise channel
        if (cell.kind === 'canal') {
          const canalCol = cell.connectedCanal ? 0x2de3d6 : 0x1ca39b;
          this.drawIsoDiamond(
            this.gridGraphics,
            x,
            y,
            hw * 0.94,
            hh * 0.94,
            canalCol,
            0.78,
            0xbffcf7,
            0.85,
            1.6,
          );
        }

        // Building sprites
        const spriteKey = this.spriteKeyForKind(cell.kind);
        const key = `${c},${r}`;
        if (spriteKey) {
          activeKeys.add(key);
          let img = this.tileSprites.get(key);
          if (!img) {
            img = this.add.image(x, y, spriteKey);
            this.tileSprites.set(key, img);
          } else if (img.texture.key !== spriteKey) {
            img.setTexture(spriteKey);
          }

          // Scale sprite neatly onto the isometric diamond
          const scale = (this.tileW * 1.06) / 256;
          img.setPosition(x, y - this.tileH * 0.12);
          img.setScale(scale);
          img.setDepth(20 + (r + c) * 2);

          if (cell.kind === 'chinampa' && cell.salinized) {
            img.setTint(0xa7b7c9);
          } else if (cell.kind === 'causeway' && !cell.drawbridgeOpen) {
            img.setTint(0xf4d58d);
          } else {
            img.clearTint();
          }
        }

        // Status badge on salinized chinampas or highland springs
        if (cell.kind === 'chinampa' && cell.salinized) {
          activeBadges.add(key);
          this.upsertBadge(key, x, y - this.tileH * 0.35, 'SALT!', '#ff8e72', 180);
        } else if (cell.baseKind === 'spring' && r === 4) {
          activeBadges.add(key);
          this.upsertBadge(key, x - 4, y - this.tileH * 0.38, 'SPRING', '#7ffaf0', 180);
        }
      }
    }

    for (const [k, sprite] of this.tileSprites.entries()) {
      if (!activeKeys.has(k)) {
        sprite.destroy();
        this.tileSprites.delete(k);
      }
    }
    for (const [k, txt] of this.badgeTexts.entries()) {
      if (!activeBadges.has(k)) {
        txt.destroy();
        this.badgeTexts.delete(k);
      }
    }

    this.syncCanoes();
  }

  private upsertBadge(
    key: string,
    x: number,
    y: number,
    label: string,
    color: string,
    depth: number,
  ): void {
    let txt = this.badgeTexts.get(key);
    if (!txt) {
      txt = this.add
        .text(x, y, label, {
          fontFamily: 'VarelaUI, sans-serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color,
          backgroundColor: 'rgba(20,24,30,0.82)',
          padding: { x: 4, y: 2 },
        })
        .setOrigin(0.5);
      this.badgeTexts.set(key, txt);
    }
    txt.setText(label);
    txt.setPosition(x, y);
    txt.setDepth(depth);
  }

  private spriteKeyForKind(kind: GridCell['kind']): string | null {
    switch (kind) {
      case 'city':
        return 'tile_city_plaza';
      case 'chinampa':
        return 'tile_chinampa';
      case 'dike':
        return 'tile_dike';
      case 'aqueduct':
        return 'tile_aqueduct';
      case 'causeway':
        return 'tile_causeway';
      default:
        return null;
    }
  }

  private syncCanoes(): void {
    const paths = this.sim.canoePaths;
    // Match visual canoe count to active canoe paths (up to 8)
    const desired = Math.min(8, paths.length);
    while (this.canoes.length > desired) {
      const removed = this.canoes.pop();
      removed?.sprite.destroy();
    }
    while (this.canoes.length < desired) {
      const idx = this.canoes.length;
      const startPt = paths[idx].waypoints[0];
      const pos = this.gridToScreen(startPt.col, startPt.row);
      const sprite = this.add.image(pos.x, pos.y, 'sprite_canoe');
      sprite.setScale((this.tileW * 0.42) / 256);
      sprite.setDepth(150);
      this.canoes.push({
        sprite,
        pathIndex: idx,
        segmentIndex: 0,
        t: Math.random(),
        dir: 1,
        speed: 0.75 + Math.random() * 0.35,
      });
    }
    // Update scale on resize
    for (const c of this.canoes) {
      c.sprite.setScale((this.tileW * 0.42) / 256);
    }
  }

  public stepSim(dtSeconds: number): void {
    this.waterTime += dtSeconds;

    if (this.waterBg) {
      this.waterBg.tilePositionX = this.waterTime * 9;
      this.waterBg.tilePositionY = Math.sin(this.waterTime * 0.45) * 6;
    }

    // Animate trading canoes along connected canal paths
    const paths = this.sim?.canoePaths ?? [];
    for (const canoe of this.canoes) {
      const path = paths[canoe.pathIndex];
      if (!path || path.waypoints.length < 2) {
        canoe.sprite.setVisible(false);
        continue;
      }
      canoe.sprite.setVisible(true);

      canoe.t += dtSeconds * canoe.speed * canoe.dir;
      if (canoe.t >= 1) {
        canoe.t = 0;
        canoe.segmentIndex++;
        if (canoe.segmentIndex >= path.waypoints.length - 1) {
          canoe.segmentIndex = path.waypoints.length - 2;
          canoe.t = 1;
          canoe.dir = -1;
        }
      } else if (canoe.t <= 0) {
        canoe.t = 1;
        canoe.segmentIndex--;
        if (canoe.segmentIndex < 0) {
          canoe.segmentIndex = 0;
          canoe.t = 0;
          canoe.dir = 1;
        }
      }

      const a = path.waypoints[canoe.segmentIndex];
      const b = path.waypoints[canoe.segmentIndex + 1];
      if (!a || !b) continue;
      const pa = this.gridToScreen(a.col, a.row);
      const pb = this.gridToScreen(b.col, b.row);
      const x = Phaser.Math.Linear(pa.x, pb.x, canoe.t);
      const y = Phaser.Math.Linear(pa.y, pb.y, canoe.t);
      canoe.sprite.setPosition(x, y);
      const angle = Math.atan2(
        (pb.y - pa.y) * canoe.dir,
        (pb.x - pa.x) * canoe.dir,
      );
      canoe.sprite.setRotation(angle);
      canoe.sprite.setDepth(145 + Math.floor(y * 0.1));
    }

    // Draw animated overlays (eastern saltwater waves, tutorial target pulse, hover diamond)
    this.drawDynamicOverlays(dtSeconds);
  }

  private drawDynamicOverlays(dtSeconds: number): void {
    if (!this.overlayGraphics || !this.hoverGraphics) return;
    this.overlayGraphics.clear();
    this.hoverGraphics.clear();

    const hw = this.tileW * 0.5;
    const hh = this.tileH * 0.5;

    // Flood surge visual wave sweep
    if (this.floodWaveTimer > 0) {
      this.floodWaveTimer = Math.max(0, this.floodWaveTimer - dtSeconds);
      const waveAlpha = Math.sin((this.floodWaveTimer / 1.6) * Math.PI) * 0.5;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = DIKE_COL; c < GRID_COLS; c++) {
          const p = this.gridToScreen(c, r);
          this.drawIsoDiamond(this.overlayGraphics, p.x, p.y, hw, hh, 0x38bdf8, waveAlpha);
        }
      }
    }

    // Pulsing tutorial target cell
    if (this.tutorialHighlightCell) {
      const p = this.gridToScreen(this.tutorialHighlightCell.col, this.tutorialHighlightCell.row);
      const pulse = 0.55 + 0.45 * Math.sin(this.waterTime * 5.2);
      this.drawIsoDiamond(
        this.hoverGraphics,
        p.x,
        p.y,
        hw * 0.96,
        hh * 0.96,
        0xf2d06b,
        0.18 + pulse * 0.2,
        0xf2d06b,
        0.95,
        2.8,
      );
    }

    // Hovered tile highlight
    if (this.hoveredCell && this.isPlaying) {
      const { col, row } = this.hoveredCell;
      const p = this.gridToScreen(col, row);
      const check = this.sim.canPlace(this.selectedTool, col, row);
      const stroke = check.ok ? 0x6de09f : 0xff7b61;
      const fill = check.ok ? 0x6de09f : 0xff7b61;
      this.drawIsoDiamond(
        this.hoverGraphics,
        p.x,
        p.y,
        hw * 0.95,
        hh * 0.95,
        fill,
        0.22,
        stroke,
        0.92,
        2.4,
      );
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.stepSim(dt);
  }
}
