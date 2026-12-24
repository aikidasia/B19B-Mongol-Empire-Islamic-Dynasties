import Phaser from 'phaser';
import { CLANS, GRID_COLS, GRID_ROWS, SECTORS } from '../data/campaignData';
import type { HakataSimulation } from '../game/simulation';
import type { SoundManager } from '../audio/soundManager';
import type { ClanId, FleetShip, GridTile, SectorId } from '../types';

interface ShipVisual {
  sprite: Phaser.GameObjects.Sprite;
  hpBg: Phaser.GameObjects.Rectangle;
  hpFill: Phaser.GameObjects.Rectangle;
}

interface SupplyCartVisual {
  dot: Phaser.GameObjects.Arc;
  label?: Phaser.GameObjects.Text;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  t: number;
  duration: number;
}

interface ArrowVisual {
  line: Phaser.GameObjects.Line;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  t: number;
  duration: number;
}

export class HakataMapScene extends Phaser.Scene {
  private sim!: HakataSimulation;
  private soundMgr!: SoundManager;

  // Layout geometry
  private boardX = 0;
  private boardY = 0;
  private tileSize = 56;
  private boardW = 0;
  private boardH = 0;

  // Scene layers
  private bgSprite!: Phaser.GameObjects.Image;
  private mapGraphics!: Phaser.GameObjects.Graphics;
  private waveGraphics!: Phaser.GameObjects.Graphics;
  private wallConnectorGraphics!: Phaser.GameObjects.Graphics;
  private highlightGraphics!: Phaser.GameObjects.Graphics;

  private wallSprites = new Map<string, Phaser.GameObjects.Sprite>();
  private wallHpBars = new Map<string, { bg: Phaser.GameObjects.Rectangle; fill: Phaser.GameObjects.Rectangle }>();
  private quarrySprites = new Map<string, Phaser.GameObjects.Image>();
  private quarryReadyRings = new Map<string, Phaser.GameObjects.Arc>();
  private sectorLabels = new Map<SectorId, Phaser.GameObjects.Text>();
  private sectorMedals = new Map<SectorId, Phaser.GameObjects.Image>();
  private clanSprites = new Map<ClanId, Phaser.GameObjects.Sprite>();
  private shipVisuals = new Map<number, ShipVisual>();

  private carts: SupplyCartVisual[] = [];
  private arrows: ArrowVisual[] = [];
  private hoverTile: { col: number; row: number } | null = null;
  private animTime = 0;
  private simUnsubscribers: Array<() => void> = [];

  constructor() {
    super({ key: 'HakataMapScene' });
  }

  public bindContext(sim: HakataSimulation, soundMgr: SoundManager): void {
    this.sim = sim;
    this.soundMgr = soundMgr;
  }

  preload(): void {
    if (!this.textures.exists('hakata_scroll_bg')) {
      this.load.image('hakata_scroll_bg', 'assets/backgrounds/hakata_scroll_bg.png');
    }
    if (!this.textures.exists('stone_wall_states')) {
      this.load.spritesheet('stone_wall_states', 'assets/sprites/stone_wall_states_4x1.png', {
        frameWidth: 256,
        frameHeight: 256,
      });
    }
    if (!this.textures.exists('quarry_node')) {
      this.load.image('quarry_node', 'assets/sprites/quarry_node.png');
    }
    if (!this.textures.exists('fleet_ship')) {
      this.load.image('fleet_ship', 'assets/sprites/fleet_ship.png');
    }
    if (!this.textures.exists('clan_mon_crests')) {
      this.load.spritesheet('clan_mon_crests', 'assets/sprites/clan_mon_crests_4x1.png', {
        frameWidth: 256,
        frameHeight: 256,
      });
    }
    if (!this.textures.exists('defense_medal')) {
      this.load.image('defense_medal', 'assets/sprites/defense_medal.png');
    }
  }

  create(): void {
    this.wallSprites.clear();
    this.wallHpBars.clear();
    this.quarrySprites.clear();
    this.quarryReadyRings.clear();
    this.sectorLabels.clear();
    this.sectorMedals.clear();
    this.clanSprites.clear();
    this.shipVisuals.clear();
    this.carts = [];
    this.arrows = [];
    this.animTime = 0;

    // 1. Background washi scroll
    this.bgSprite = this.add.image(0, 0, 'hakata_scroll_bg').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Layered scroll-map graphics
    this.mapGraphics = this.add.graphics().setDepth(2);
    this.waveGraphics = this.add.graphics().setDepth(3);
    this.wallConnectorGraphics = this.add.graphics().setDepth(5);
    this.highlightGraphics = this.add.graphics().setDepth(8);

    // 3. Create static Quarry sprites & Sector labels
    for (const sec of SECTORS) {
      const qKey = `${sec.quarryCol},${sec.quarryRow}`;
      const ring = this.add
        .circle(0, 0, 20, 0xd4a442, 0.18)
        .setStrokeStyle(2, 0xb88628, 0.85)
        .setDepth(5);
      this.quarryReadyRings.set(qKey, ring);

      const qSprite = this.add.image(0, 0, 'quarry_node').setOrigin(0.5, 0.5).setDepth(6);
      this.quarrySprites.set(qKey, qSprite);

      const label = this.add
        .text(0, 0, sec.name.toUpperCase(), {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#2b2118',
          backgroundColor: 'rgba(247, 239, 222, 0.86)',
          padding: { x: 7, y: 3 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(14);
      this.sectorLabels.set(sec.id, label);

      const medalImg = this.add
        .image(0, 0, 'defense_medal')
        .setOrigin(0.5, 0.5)
        .setDepth(15)
        .setVisible(false);
      this.sectorMedals.set(sec.id, medalImg);
    }

    // 4. Create Clan Mon sprites (shown when assigned to a sector)
    for (const clan of CLANS) {
      const sprite = this.add
        .sprite(0, 0, 'clan_mon_crests', clan.monFrame)
        .setOrigin(0.5, 0.5)
        .setDepth(13)
        .setVisible(false);
      this.clanSprites.set(clan.id, sprite);
    }

    // 5. Bind simulation events
    this.bindSimEvents();

    // 6. Pointer interaction (works identically for mouse & touch)
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.hoverTile = this.screenToGrid(pointer.x, pointer.y);
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.soundMgr.unlockAndStartBgm();
      const cell = this.screenToGrid(pointer.x, pointer.y);
      if (cell) {
        this.sim.interactTile(cell.col, cell.row);
      }
    });

    // 7. Initial layout + resize listener
    this.layoutBoard(this.scale.width, this.scale.height);
    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutBoard(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);

    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      for (const unsub of this.simUnsubscribers) unsub();
      this.simUnsubscribers = [];
    });

    // Sync any existing state (e.g. on restart)
    this.syncAllWalls();
    this.syncClanPositions();
  }

  private bindSimEvents(): void {
    const onTileChanged = (tile: GridTile, reason: 'build' | 'repair' | 'damage' | 'destroy' | 'upgrade') => {
      this.syncWallAt(tile);
      this.redrawWallConnectors();
      if (reason === 'build' || reason === 'repair') {
        this.soundMgr.playStonePlace();
        this.spawnBuildDust(tile.col, tile.row);
      } else if (reason === 'destroy') {
        this.soundMgr.playImpact();
        this.cameras.main.shake(140, 0.004);
      }
    };

    const onClanMoved = () => {
      this.soundMgr.playClanAssign();
      this.syncClanPositions();
    };

    const onWaveStarted = () => {
      this.soundMgr.playWaveAlert();
    };

    const onWaveCleared = (_w: unknown, _b: number, earnedMedal: boolean) => {
      if (earnedMedal) {
        this.soundMgr.playMedal();
      } else {
        this.soundMgr.playClanAssign();
      }
    };

    const onShipSpawned = (ship: FleetShip) => {
      this.createShipVisual(ship);
    };

    const onShipDestroyed = (ship: FleetShip) => {
      this.destroyShipVisual(ship);
      this.spawnSplash(ship.x, ship.y, 0x3b6e8c);
    };

    const onShipImpact = (ship: FleetShip, hitWall: boolean, tile: GridTile) => {
      this.soundMgr.playImpact();
      this.spawnSplash(tile.col, tile.row, hitWall ? 0xc2b298 : 0xc0392b);
      if (!hitWall) {
        this.cameras.main.shake(110, 0.003);
      }
      const vis = this.shipVisuals.get(ship.id);
      if (vis) {
        this.tweens.add({
          targets: vis.sprite,
          y: vis.sprite.y - 6,
          duration: 90,
          yoyo: true,
        });
      }
    };

    const onArrowFired = (fromCol: number, fromRow: number, ship: FleetShip, clanId: ClanId) => {
      this.soundMgr.playArrow();
      const from = this.gridToScreen(fromCol, fromRow);
      const to = this.gridToScreen(ship.x, ship.y);
      const clan = CLANS.find((c) => c.id === clanId);
      const color = clan ? clan.accentHex : 0x2b2118;
      const line = this.add.line(0, 0, from.x, from.y, from.x, from.y, color, 0.92).setLineWidth(2.5).setDepth(16);
      this.arrows.push({
        line,
        fromX: from.x,
        fromY: from.y,
        toX: to.x,
        toY: to.y,
        t: 0,
        duration: 0.22,
      });
    };

    const onCartDispatched = (fromCol: number, fromRow: number, toCol: number, toRow: number, amount: number) => {
      const from = this.gridToScreen(fromCol, fromRow);
      const to = this.gridToScreen(toCol, toRow);
      const dot = this.add
        .circle(from.x, from.y, amount > 0 ? 6 : 4, amount > 0 ? 0xd49b2a : 0x8a7962, 0.95)
        .setStrokeStyle(1.5, 0x2b2118, 0.9)
        .setDepth(12);
      let label: Phaser.GameObjects.Text | undefined;
      if (amount > 0) {
        this.soundMgr.playStonePlace();
        label = this.add
          .text(from.x, from.y - 14, `+${amount}`, {
            fontFamily: '"Spectral", Georgia, serif',
            fontSize: '14px',
            fontStyle: 'bold',
            color: '#6e4710',
            backgroundColor: 'rgba(249,241,222,0.9)',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5, 0.5)
          .setDepth(17);
      }
      this.carts.push({
        dot,
        label,
        fromX: from.x,
        fromY: from.y,
        toX: to.x,
        toY: to.y,
        t: 0,
        duration: 0.95,
      });
    };

    const onTideChanged = (tide: string) => {
      if (tide === 'rough') {
        this.soundMgr.playRoughTide();
      }
    };

    const onSectorFortified = () => {
      this.soundMgr.playMedal();
      this.syncSectorMedals();
    };

    const onStateChanged = () => {
      this.syncSectorMedals();
      this.syncClanPositions();
      // If campaign was reset, clean up visuals cleanly
      if (this.sim.ships.length === 0 && this.shipVisuals.size > 0) {
        for (const [, vis] of this.shipVisuals) {
          vis.sprite.destroy();
          vis.hpBg.destroy();
          vis.hpFill.destroy();
        }
        this.shipVisuals.clear();
      }
      if (this.sim.getTotalWallsBuilt() === 0 && this.wallSprites.size > 0) {
        this.syncAllWalls();
      }
    };

    this.sim.on('tileChanged', onTileChanged);
    this.sim.on('clanMoved', onClanMoved);
    this.sim.on('waveStarted', onWaveStarted);
    this.sim.on('waveCleared', onWaveCleared);
    this.sim.on('shipSpawned', onShipSpawned);
    this.sim.on('shipDestroyed', onShipDestroyed);
    this.sim.on('shipImpact', onShipImpact);
    this.sim.on('arrowFired', onArrowFired);
    this.sim.on('cartDispatched', onCartDispatched);
    this.sim.on('tideChanged', onTideChanged);
    this.sim.on('sectorFortified', onSectorFortified);
    this.sim.on('stateChanged', onStateChanged);

    this.simUnsubscribers.push(
      () => this.sim.off('tileChanged', onTileChanged),
      () => this.sim.off('clanMoved', onClanMoved),
      () => this.sim.off('waveStarted', onWaveStarted),
      () => this.sim.off('waveCleared', onWaveCleared),
      () => this.sim.off('shipSpawned', onShipSpawned),
      () => this.sim.off('shipDestroyed', onShipDestroyed),
      () => this.sim.off('shipImpact', onShipImpact),
      () => this.sim.off('arrowFired', onArrowFired),
      () => this.sim.off('cartDispatched', onCartDispatched),
      () => this.sim.off('tideChanged', onTideChanged),
      () => this.sim.off('sectorFortified', onSectorFortified),
      () => this.sim.off('stateChanged', onStateChanged)
    );
  }

  private layoutBoard(viewW: number, viewH: number): void {
    // Cover viewport with parchment backdrop
    if (this.bgSprite) {
      this.bgSprite.setPosition(viewW / 2, viewH / 2);
      const scaleX = viewW / 2048;
      const scaleY = viewH / 1024;
      this.bgSprite.setScale(Math.max(scaleX, scaleY));
    }

    // Reserve clean safe margins for top HUD bar and bottom Command Dock
    const isPortrait = viewH > viewW;
    const isShortLandscape = viewH < 460;
    const topSafe = isShortLandscape ? 54 : isPortrait ? 112 : 76;
    const bottomSafe = isShortLandscape ? 74 : isPortrait ? 168 : 114;
    const sideSafe = isPortrait ? 10 : 24;

    const availW = Math.max(240, viewW - sideSafe * 2);
    const availH = Math.max(180, viewH - topSafe - bottomSafe);

    this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
    this.boardW = this.tileSize * GRID_COLS;
    this.boardH = this.tileSize * GRID_ROWS;
    this.boardX = Math.floor((viewW - this.boardW) / 2);
    this.boardY = Math.floor(topSafe + (availH - this.boardH) / 2);

    this.redrawStaticMap();
    this.redrawWallConnectors();
    this.repositionStaticObjects();
    this.syncAllWalls();
    this.syncClanPositions();
    this.syncSectorMedals();
  }

  private gridToScreen(col: number, row: number): { x: number; y: number } {
    return {
      x: this.boardX + (col + 0.5) * this.tileSize,
      y: this.boardY + (row + 0.5) * this.tileSize,
    };
  }

  private screenToGrid(x: number, y: number): { col: number; row: number } | null {
    const col = Math.floor((x - this.boardX) / this.tileSize);
    const row = Math.floor((y - this.boardY) / this.tileSize);
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
    return { col, row };
  }

  private redrawStaticMap(): void {
    const g = this.mapGraphics;
    g.clear();

    // Outer scroll-map ink frame
    g.fillStyle(0xf5ecd7, 0.72);
    g.fillRoundedRect(this.boardX - 8, this.boardY - 8, this.boardW + 16, this.boardH + 16, 10);
    g.lineStyle(2.5, 0x3b2f24, 0.85);
    g.strokeRoundedRect(this.boardX - 8, this.boardY - 8, this.boardW + 16, this.boardH + 16, 10);

    // Draw each tile with Japanese woodblock / ink-wash scroll palette
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.getTile(c, r);
        if (!tile) continue;
        const x = this.boardX + c * this.tileSize;
        const y = this.boardY + r * this.tileSize;

        if (tile.terrain === 'sea') {
          g.fillStyle(0x466d87, 0.78);
          g.fillRect(x, y, this.tileSize, this.tileSize);
        } else if (tile.terrain === 'shoal') {
          g.fillStyle(0x6e95a8, 0.72);
          g.fillRect(x, y, this.tileSize, this.tileSize);
        } else if (tile.terrain === 'beach') {
          // Warm sandy coastal landing strip
          g.fillStyle(0xe6d3a7, 0.92);
          g.fillRect(x, y, this.tileSize, this.tileSize);
          // Subtle shoreline foam edge on top border
          g.fillStyle(0xf7f2e4, 0.65);
          g.fillRect(x, y, this.tileSize, Math.max(3, this.tileSize * 0.08));
          // Buildable beach outline
          g.lineStyle(1.2, 0x8f7754, 0.55);
          g.strokeRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4);
        } else {
          // Inland parchment hills / pine plains
          const shade = (c + r) % 2 === 0 ? 0xd9cfa9 : 0xd2c79f;
          g.fillStyle(shade, 0.76);
          g.fillRect(x, y, this.tileSize, this.tileSize);
        }
      }
    }

    // Subtle scroll-map grid lines
    g.lineStyle(1, 0x3b2f24, 0.14);
    for (let c = 0; c <= GRID_COLS; c++) {
      const x = this.boardX + c * this.tileSize;
      g.lineBetween(x, this.boardY, x, this.boardY + this.boardH);
    }
    for (let r = 0; r <= GRID_ROWS; r++) {
      const y = this.boardY + r * this.tileSize;
      g.lineBetween(this.boardX, y, this.boardX + this.boardW, y);
    }

    // Sector vertical boundary lines (crisp ink dividers)
    g.lineStyle(2, 0x2b2118, 0.42);
    for (let i = 1; i < SECTORS.length; i++) {
      const x = this.boardX + SECTORS[i].startCol * this.tileSize;
      g.lineBetween(x, this.boardY, x, this.boardY + this.boardH);
    }

    // Inland supply roads connecting each Quarry to its coastal sector center
    g.lineStyle(3, 0x9c8259, 0.6);
    for (const sec of SECTORS) {
      const qPos = this.gridToScreen(sec.quarryCol, sec.quarryRow);
      const bCol = Math.round(sec.bannerCol);
      const bRow = sec.beachRows[bCol] ?? 5;
      const bPos = this.gridToScreen(bCol, bRow);
      g.lineBetween(qPos.x, qPos.y, bPos.x, bPos.y);
    }
  }

  private redrawWallConnectors(): void {
    const g = this.wallConnectorGraphics;
    g.clear();

    // Draw stone masonry bridge joints between adjacent coastal wall tiles so the Genko Borui reads as one continuous wall
    const thickness = Math.max(8, this.tileSize * 0.24);
    for (let c = 0; c < GRID_COLS - 1; c++) {
      const secA = this.sim.getSectorDefForCol(c);
      const secB = this.sim.getSectorDefForCol(c + 1);
      const rA = secA.beachRows[c];
      const rB = secB.beachRows[c + 1];
      if (rA === undefined || rB === undefined) continue;

      const tA = this.sim.getTile(c, rA);
      const tB = this.sim.getTile(c + 1, rB);
      if (tA?.hasWall && tB?.hasWall) {
        const pA = this.gridToScreen(c, rA);
        const pB = this.gridToScreen(c + 1, rB);
        g.lineStyle(thickness + 3, 0x3b3128, 0.92);
        g.lineBetween(pA.x, pA.y, pB.x, pB.y);
        g.lineStyle(thickness - 2, 0xa89f91, 0.95);
        g.lineBetween(pA.x, pA.y, pB.x, pB.y);
      }
    }
  }

  private repositionStaticObjects(): void {
    const quarryScale = (this.tileSize * 1.08) / 256;
    const medalScale = (this.tileSize * 0.56) / 256;
    const fontSize = Math.max(11, Math.min(15, Math.floor(this.tileSize * 0.25)));

    for (const sec of SECTORS) {
      const qKey = `${sec.quarryCol},${sec.quarryRow}`;
      const qPos = this.gridToScreen(sec.quarryCol, sec.quarryRow);
      const qSprite = this.quarrySprites.get(qKey);
      if (qSprite) {
        qSprite.setPosition(qPos.x, qPos.y).setScale(quarryScale);
      }
      const ring = this.quarryReadyRings.get(qKey);
      if (ring) {
        ring.setPosition(qPos.x, qPos.y).setRadius(this.tileSize * 0.48);
      }

      const labelX = this.boardX + ((sec.startCol + sec.endCol + 1) / 2) * this.tileSize;
      const labelY = this.boardY + this.boardH - Math.max(14, this.tileSize * 0.32);
      const label = this.sectorLabels.get(sec.id);
      if (label) {
        label.setPosition(labelX, labelY).setFontSize(`${fontSize}px`);
      }

      const medal = this.sectorMedals.get(sec.id);
      if (medal && label) {
        medal.setPosition(labelX + label.width * 0.5 + this.tileSize * 0.26, labelY).setScale(medalScale);
      }
    }
  }

  private syncAllWalls(): void {
    // Clear stale sprites
    for (const [, sp] of this.wallSprites) sp.destroy();
    this.wallSprites.clear();
    for (const [, bar] of this.wallHpBars) {
      bar.bg.destroy();
      bar.fill.destroy();
    }
    this.wallHpBars.clear();

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.getTile(c, r);
        if (tile?.hasWall) {
          this.syncWallAt(tile);
        }
      }
    }
    this.redrawWallConnectors();
  }

  private syncWallAt(tile: GridTile): void {
    const key = `${tile.col},${tile.row}`;
    const pos = this.gridToScreen(tile.col, tile.row);

    if (!tile.hasWall) {
      const existing = this.wallSprites.get(key);
      if (existing) {
        existing.destroy();
        this.wallSprites.delete(key);
      }
      const bar = this.wallHpBars.get(key);
      if (bar) {
        bar.bg.destroy();
        bar.fill.destroy();
        this.wallHpBars.delete(key);
      }
      return;
    }

    const hpRatio = tile.wallMaxHp > 0 ? tile.wallHp / tile.wallMaxHp : 1;
    // Frame 0 = intact stone wall, Frame 1 = upgraded watchtower wall, Frame 2 = cracked damaged wall
    const frame = hpRatio < 0.5 ? 2 : tile.wallLevel >= 1 ? 1 : 0;
    const scale = (this.tileSize * 1.06) / 256;

    let sprite = this.wallSprites.get(key);
    if (!sprite) {
      sprite = this.add.sprite(pos.x, pos.y, 'stone_wall_states', frame).setOrigin(0.5, 0.5).setDepth(7);
      this.wallSprites.set(key, sprite);
    } else {
      sprite.setFrame(frame);
    }
    sprite.setPosition(pos.x, pos.y).setScale(scale);

    // Show mini HP bar only when damaged
    let bar = this.wallHpBars.get(key);
    if (hpRatio < 0.99) {
      const barW = Math.max(24, this.tileSize * 0.72);
      const barH = 5;
      const barY = pos.y + this.tileSize * 0.34;
      if (!bar) {
        const bg = this.add.rectangle(pos.x, barY, barW, barH, 0x2b2118, 0.85).setDepth(11);
        const fill = this.add
          .rectangle(pos.x - barW / 2, barY, barW * hpRatio, barH - 2, hpRatio < 0.4 ? 0xc0392b : 0x558b2f, 1)
          .setOrigin(0, 0.5)
          .setDepth(12);
        bar = { bg, fill };
        this.wallHpBars.set(key, bar);
      } else {
        bar.bg.setPosition(pos.x, barY).setSize(barW, barH).setVisible(true);
        bar.fill
          .setPosition(pos.x - barW / 2, barY)
          .setSize(Math.max(2, barW * hpRatio), barH - 2)
          .setFillStyle(hpRatio < 0.4 ? 0xc0392b : 0x558b2f, 1)
          .setVisible(true);
      }
    } else if (bar) {
      bar.bg.setVisible(false);
      bar.fill.setVisible(false);
    }
  }

  private syncClanPositions(): void {
    const monScale = (this.tileSize * 0.72) / 256;
    const perSector = new Map<SectorId, ClanId[]>();

    for (const clan of CLANS) {
      const rt = this.sim.clans[clan.id];
      if (rt.sectorId) {
        const arr = perSector.get(rt.sectorId) ?? [];
        arr.push(clan.id);
        perSector.set(rt.sectorId, arr);
      }
    }

    for (const clan of CLANS) {
      const sprite = this.clanSprites.get(clan.id);
      if (!sprite) continue;
      const rt = this.sim.clans[clan.id];
      if (!rt.sectorId) {
        sprite.setVisible(false);
        continue;
      }

      const sec = this.sim.getSectorDef(rt.sectorId);
      const list = perSector.get(rt.sectorId) ?? [clan.id];
      const idx = list.indexOf(clan.id);
      const offsetCols = (idx - (list.length - 1) / 2) * 0.85;
      const baseCol = sec.bannerCol + offsetCols;
      const beachRow = sec.beachRows[Math.round(sec.bannerCol)] ?? 5;
      const pos = this.gridToScreen(baseCol, beachRow + 1.05);

      sprite.setVisible(true).setScale(monScale).setAlpha(rt.marchTimer > 0 ? 0.6 : 1);
      this.tweens.killTweensOf(sprite);
      this.tweens.add({
        targets: sprite,
        x: pos.x,
        y: pos.y,
        duration: 240,
        ease: 'Quad.easeOut',
      });
    }
  }

  private syncSectorMedals(): void {
    for (const sec of SECTORS) {
      const medal = this.sectorMedals.get(sec.id);
      if (medal) {
        medal.setVisible(this.sim.sectors[sec.id].fortified);
      }
    }
  }

  private createShipVisual(ship: FleetShip): void {
    const pos = this.gridToScreen(ship.x, ship.y);
    const scale = (this.tileSize * (ship.isHeavy ? 0.96 : 0.78)) / 256;
    const sprite = this.add.sprite(pos.x, pos.y, 'fleet_ship').setOrigin(0.5, 0.5).setScale(scale).setDepth(10);
    const barW = Math.max(24, this.tileSize * 0.65);
    const hpBg = this.add.rectangle(pos.x, pos.y - this.tileSize * 0.42, barW, 5, 0x1f1914, 0.85).setDepth(11).setVisible(false);
    const hpFill = this.add
      .rectangle(pos.x - barW / 2, pos.y - this.tileSize * 0.42, barW, 3, 0xd64538, 1)
      .setOrigin(0, 0.5)
      .setDepth(12)
      .setVisible(false);
    this.shipVisuals.set(ship.id, { sprite, hpBg, hpFill });
  }

  private destroyShipVisual(ship: FleetShip): void {
    const vis = this.shipVisuals.get(ship.id);
    if (!vis) return;
    vis.hpBg.destroy();
    vis.hpFill.destroy();
    this.tweens.add({
      targets: vis.sprite,
      alpha: 0,
      scale: vis.sprite.scale * 0.5,
      duration: 220,
      onComplete: () => vis.sprite.destroy(),
    });
    this.shipVisuals.delete(ship.id);
  }

  private spawnBuildDust(col: number, row: number): void {
    const pos = this.gridToScreen(col, row);
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI * 2 * i) / 6;
      const p = this.add.circle(pos.x, pos.y, 4, 0xe8dcc0, 0.85).setDepth(15);
      this.tweens.add({
        targets: p,
        x: pos.x + Math.cos(ang) * this.tileSize * 0.42,
        y: pos.y + Math.sin(ang) * this.tileSize * 0.42,
        alpha: 0,
        scale: 0.3,
        duration: 320,
        onComplete: () => p.destroy(),
      });
    }
  }

  private spawnSplash(col: number, row: number, color: number): void {
    const pos = this.gridToScreen(col, row);
    const ring = this.add.circle(pos.x, pos.y, 5, color, 0).setStrokeStyle(2.5, color, 0.9).setDepth(15);
    this.tweens.add({
      targets: ring,
      radius: this.tileSize * 0.48,
      alpha: 0,
      duration: 360,
      onComplete: () => ring.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    // Step deterministic simulation
    this.sim.step(dt);

    // Animate waves (subtle calm ripples vs dramatic Rough Tide whitecaps)
    this.drawAnimatedWaves();

    // Draw interactive highlights, tutorial spotlights & threat markers
    this.drawHighlights();

    // Update quarry ready pulse rings
    for (const sec of SECTORS) {
      const qTile = this.sim.getTile(sec.quarryCol, sec.quarryRow);
      const ring = this.quarryReadyRings.get(`${sec.quarryCol},${sec.quarryRow}`);
      if (ring && qTile) {
        const ready = qTile.quarryBoostTimer <= 0;
        ring.setVisible(ready);
        if (ready) {
          const pulse = 0.94 + Math.sin(this.animTime * 3.5) * 0.08;
          ring.setScale(pulse);
        }
      }
    }

    // Sync active ships
    for (const ship of this.sim.ships) {
      let vis = this.shipVisuals.get(ship.id);
      if (!vis) {
        this.createShipVisual(ship);
        vis = this.shipVisuals.get(ship.id);
      }
      if (!vis) continue;

      const pos = this.gridToScreen(ship.x, ship.y);
      const sway = Math.sin(this.animTime * (this.sim.tide === 'rough' ? 6.5 : 3.2) + ship.id) * 2.5;
      vis.sprite.setPosition(pos.x + sway, pos.y);
      vis.sprite.setRotation(Math.sin(this.animTime * 2.5 + ship.id) * (this.sim.tide === 'rough' ? 0.14 : 0.05));

      // Phaser 4 safe fill tint flash on hit
      if (ship.hitFlash > 0) {
        vis.sprite.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
      } else {
        vis.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
      }

      const ratio = Math.max(0, ship.hp / ship.maxHp);
      const showHp = ratio < 0.99;
      vis.hpBg.setVisible(showHp);
      vis.hpFill.setVisible(showHp);
      if (showHp) {
        const barW = Math.max(24, this.tileSize * 0.65);
        const by = pos.y - this.tileSize * 0.42;
        vis.hpBg.setPosition(pos.x, by);
        vis.hpFill.setPosition(pos.x - barW / 2, by).setSize(Math.max(2, barW * ratio), 3);
      }
    }

    // Animate arrows
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const a = this.arrows[i];
      a.t += dt;
      const p = Math.min(1, a.t / a.duration);
      const pTail = Math.max(0, p - 0.35);
      const x1 = Phaser.Math.Linear(a.fromX, a.toX, pTail);
      const y1 = Phaser.Math.Linear(a.fromY, a.toY, pTail);
      const x2 = Phaser.Math.Linear(a.fromX, a.toX, p);
      const y2 = Phaser.Math.Linear(a.fromY, a.toY, p);
      a.line.setTo(x1, y1, x2, y2);
      if (p >= 1) {
        a.line.destroy();
        this.arrows.splice(i, 1);
      }
    }

    // Animate supply carts along roads
    for (let i = this.carts.length - 1; i >= 0; i--) {
      const c = this.carts[i];
      c.t += dt;
      const p = Math.min(1, c.t / c.duration);
      const cx = Phaser.Math.Linear(c.fromX, c.toX, p);
      const cy = Phaser.Math.Linear(c.fromY, c.toY, p);
      c.dot.setPosition(cx, cy);
      if (c.label) {
        c.label.setPosition(cx, cy - 16 - p * 12).setAlpha(1 - p * 0.7);
      }
      if (p >= 1) {
        c.dot.destroy();
        c.label?.destroy();
        this.carts.splice(i, 1);
      }
    }
  }

  private drawAnimatedWaves(): void {
    const g = this.waveGraphics;
    g.clear();
    const isRough = this.sim.tide === 'rough';
    const waveColor = isRough ? 0xf2f7fa : 0xdbe7ee;
    const alpha = isRough ? 0.55 : 0.28;
    const speed = isRough ? 34 : 14;
    const amp = isRough ? 4.5 : 2.2;

    g.lineStyle(isRough ? 2.4 : 1.4, waveColor, alpha);

    for (let r = 0; r < 4; r++) {
      const baseY = this.boardY + (r + 0.5) * this.tileSize;
      for (let seg = 0; seg < 6; seg++) {
        const shift = ((this.animTime * speed + seg * 120 + r * 55) % (this.boardW - 40));
        const sx = this.boardX + 16 + shift;
        const sy = baseY + Math.sin(this.animTime * 2.5 + seg + r) * amp;
        g.beginPath();
        g.moveTo(sx, sy);
        g.lineTo(sx + 14, sy - amp * 0.7);
        g.lineTo(sx + 28, sy);
        g.strokePath();
      }
    }

    // Subtle stormy indigo tint across bay water during Rough Tides
    if (isRough) {
      g.fillStyle(0x1f3c56, 0.22);
      g.fillRect(this.boardX, this.boardY, this.boardW, this.tileSize * 4);
    }
  }

  private drawHighlights(): void {
    const g = this.highlightGraphics;
    g.clear();
    if (this.sim.screen !== 'playing') return;

    const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4.5);
    const tutStep = this.sim.getCurrentTutorialStep();

    // 1. Incoming wave threat arrows at top of threatened sectors
    for (const sec of SECTORS) {
      if (this.sim.sectors[sec.id].incomingThreat) {
        const cx = this.boardX + ((sec.startCol + sec.endCol + 1) / 2) * this.tileSize;
        const cy = this.boardY + 12 + pulse * 4;
        g.fillStyle(0xc0392b, 0.72 + pulse * 0.25);
        g.fillTriangle(cx - 9, cy - 6, cx + 9, cy - 6, cx, cy + 7);
      }
    }

    // 2. Clan assignment mode highlight: outline sectors cleanly
    if (this.sim.selectedTool === 'assign' && this.sim.selectedClanId) {
      const clan = CLANS.find((c) => c.id === this.sim.selectedClanId);
      const color = clan ? clan.accentHex : 0xb93b2a;
      for (const sec of SECTORS) {
        const sx = this.boardX + sec.startCol * this.tileSize + 2;
        const sw = (sec.endCol - sec.startCol + 1) * this.tileSize - 4;
        g.lineStyle(3, color, 0.45 + pulse * 0.4);
        g.strokeRoundedRect(sx, this.boardY + 2, sw, this.boardH - 4, 6);
      }
    }

    // 3. Tutorial spotlight cues
    if (tutStep?.highlightType === 'beach') {
      const imazu = SECTORS[0];
      for (const [colStr, row] of Object.entries(imazu.beachRows)) {
        const col = Number(colStr);
        const tile = this.sim.getTile(col, row);
        if (tile && !tile.hasWall) {
          const x = this.boardX + col * this.tileSize + 3;
          const y = this.boardY + row * this.tileSize + 3;
          g.lineStyle(3, 0xd48b1c, 0.65 + pulse * 0.35);
          g.strokeRoundedRect(x, y, this.tileSize - 6, this.tileSize - 6, 6);
        }
      }
    } else if (tutStep?.highlightType === 'quarry') {
      const imazu = SECTORS[0];
      const qPos = this.gridToScreen(imazu.quarryCol, imazu.quarryRow);
      g.lineStyle(3.5, 0xd48b1c, 0.7 + pulse * 0.3);
      g.strokeCircle(qPos.x, qPos.y, this.tileSize * (0.52 + pulse * 0.08));
    }

    // 4. Hover / focus tile outline
    if (this.hoverTile) {
      const tile = this.sim.getTile(this.hoverTile.col, this.hoverTile.row);
      if (tile && (tile.terrain === 'beach' || tile.terrain === 'quarry')) {
        const x = this.boardX + tile.col * this.tileSize + 2;
        const y = this.boardY + tile.row * this.tileSize + 2;
        g.lineStyle(2.5, 0x2b2118, 0.75);
        g.strokeRoundedRect(x, y, this.tileSize - 4, this.tileSize - 4, 5);
      }
    }
  }
}
