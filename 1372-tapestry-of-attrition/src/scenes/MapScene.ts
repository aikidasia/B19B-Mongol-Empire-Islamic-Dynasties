import Phaser from 'phaser';
import { MAP_HEIGHT, MAP_NODES, MAP_WIDTH, ROAD_EDGES } from '../data/campaignData';
import type { CampaignSimulation } from '../systems/simulation';
import type { MapNode } from '../types';

interface NodeVisual {
  node: MapNode;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  harvestBadge?: Phaser.GameObjects.Text;
}

interface SmokePuff {
  circle: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: CampaignSimulation;
  private mapBg!: Phaser.GameObjects.Image;
  private roadGraphics!: Phaser.GameObjects.Graphics;
  private zoneGraphics!: Phaser.GameObjects.Graphics;
  private forageGraphics!: Phaser.GameObjects.Graphics;
  private duskOverlay!: Phaser.GameObjects.Rectangle;

  private nodeVisuals = new Map<string, NodeVisual>();
  private columnContainer!: Phaser.GameObjects.Container;
  private columnSprite!: Phaser.GameObjects.Image;
  private columnShadow!: Phaser.GameObjects.Ellipse;
  private campfireGlow!: Phaser.GameObjects.Arc;
  private patrolSprite!: Phaser.GameObjects.Image;

  private smokePuffs: SmokePuff[] = [];
  private smokeTimer = 0;
  private animTime = 0;

  // Camera pan/drag state
  private isDragging = false;
  private dragMoved = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;
  private userZoomOffset = 0;

  private onResizeBound?: () => void;
  private onStateChangedBound?: () => void;
  private onFloatTextBound?: (x: number, y: number, text: string, color: string) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSimulation(sim: CampaignSimulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('tapestry_map', 'assets/backgrounds/tapestry_map.png');
    this.load.image('wagon_column', 'assets/sprites/wagon_column.png');
    this.load.image('fortified_town', 'assets/sprites/fortified_town.png');
    this.load.image('valley_farm', 'assets/sprites/valley_farm.png');
    this.load.image('beacon_tower', 'assets/sprites/beacon_tower.png');
    this.load.image('forest_camp', 'assets/sprites/forest_camp.png');
    this.load.image('patrol_riders', 'assets/sprites/patrol_riders.png');
    this.load.image('destination_port', 'assets/sprites/destination_port.png');
  }

  public create(): void {
    this.nodeVisuals.clear();
    this.smokePuffs = [];
    this.smokeTimer = 0;
    this.animTime = 0;
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;
    this.userZoomOffset = 0;

    // 1. Tapestry parchment map backdrop
    this.mapBg = this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, 'tapestry_map');
    this.mapBg.setDepth(0);

    // 2. Graphics layers: Denial Zones -> Roads -> Foraging Ring
    this.zoneGraphics = this.add.graphics().setDepth(2);
    this.roadGraphics = this.add.graphics().setDepth(4);
    this.forageGraphics = this.add.graphics().setDepth(6);

    // 3. Map nodes with generated raster icons & crisp labels
    for (const node of MAP_NODES) {
      this.createNodeVisual(node);
    }

    // 4. Patrol Cavalry Sprite (hidden until Beacon Alert triggers)
    this.patrolSprite = this.add.image(0, 0, 'patrol_riders');
    this.patrolSprite.setScale(0.36).setDepth(14).setVisible(false);

    // 5. March Column Token (wagon + shadow + campfire glow)
    this.columnContainer = this.add.container(this.sim.column.x, this.sim.column.y).setDepth(16);
    this.columnShadow = this.add.ellipse(0, 22, 66, 22, 0x26180a, 0.34);
    this.campfireGlow = this.add.circle(-14, 16, 28, 0xff9a2e, 0.45).setVisible(false);
    this.columnSprite = this.add.image(0, -4, 'wagon_column').setScale(0.42);
    this.columnContainer.add([this.columnShadow, this.campfireGlow, this.columnSprite]);

    // 6. Soft Dusk Twilight Overlay (world-space covering map)
    this.duskOverlay = this.add
      .rectangle(MAP_WIDTH / 2, MAP_HEIGHT / 2, MAP_WIDTH + 400, MAP_HEIGHT + 400, 0x162240, 0)
      .setDepth(20);

    // 7. Camera setup & smooth pan/zoom controls
    this.cameras.main.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT);
    this.cameras.main.setBackgroundColor('#241a11');

    this.setupCameraInput();
    this.updateCameraLayout();
    this.centerCameraOnColumn(true);

    this.onResizeBound = () => this.updateCameraLayout();
    this.scale.on('resize', this.onResizeBound);

    this.onStateChangedBound = () => this.redrawStaticOverlays();
    this.sim.on('stateChanged', this.onStateChangedBound);

    this.onFloatTextBound = (x, y, text, color) => this.spawnFloatingText(x, y, text, color);
    this.sim.on('floatText', this.onFloatTextBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) this.scale.off('resize', this.onResizeBound);
      if (this.onStateChangedBound) this.sim.off('stateChanged', this.onStateChangedBound);
      if (this.onFloatTextBound) this.sim.off('floatText', this.onFloatTextBound);
    });

    this.redrawStaticOverlays();
  }

  private createNodeVisual(node: MapNode): void {
    const texKey = this.textureKeyForNode(node);
    const scale = node.iconScale ?? 0.48;

    // Subtle selection/reachable ring under icon
    const ring = this.add.circle(node.x, node.y + 8, 42, 0xe7c068, 0.0).setDepth(8);
    ring.setStrokeStyle(3, 0xc89634, 0.8);

    const sprite = this.add.image(node.x, node.y, texKey).setScale(scale).setDepth(10);
    // Generous interactive hit area for mobile thumbs
    sprite.setInteractive({ useHandCursor: true });
    sprite.on('pointerup', () => {
      if (this.dragMoved) return;
      this.sim.selectNode(node.id);
    });

    // Crisp medieval parchment nameplate below each node
    const labelText = this.add
      .text(node.x, node.y + 48, node.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#2c1c0f',
      })
      .setOrigin(0.5, 0.5)
      .setDepth(12);

    const padX = 12;
    const labelBg = this.add
      .rectangle(node.x, node.y + 48, labelText.width + padX * 2, 26, 0xf4e6c7, 0.92)
      .setStrokeStyle(1.5, 0x7a5930, 0.95)
      .setDepth(11);

    let harvestBadge: Phaser.GameObjects.Text | undefined;
    if (node.type === 'valley') {
      harvestBadge = this.add
        .text(node.x, node.y - 46, '★ Harvest', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#3a2204',
          backgroundColor: '#ebd07c',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(13);
    } else if (node.type === 'port') {
      harvestBadge = this.add
        .text(node.x, node.y - 54, '⚑ GOAL PORT', {
          fontFamily: 'MedievalSharp, Georgia, serif',
          fontSize: '16px',
          color: '#fff6de',
          backgroundColor: '#8f2424',
          padding: { x: 8, y: 3 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(13);
    }

    this.nodeVisuals.set(node.id, { node, sprite, ring, labelBg, labelText, harvestBadge });
  }

  private textureKeyForNode(node: MapNode): string {
    switch (node.type) {
      case 'fortress':
        return 'fortified_town';
      case 'valley':
        return 'valley_farm';
      case 'forest':
        return 'forest_camp';
      case 'beacon':
      case 'bridge':
        return 'beacon_tower';
      case 'port':
        return 'destination_port';
      case 'start':
      default:
        return 'fortified_town';
    }
  }

  private setupCameraInput(): void {
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartX = this.cameras.main.scrollX;
      this.camStartY = this.cameras.main.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const dx = pointer.x - this.dragStartX;
      const dy = pointer.y - this.dragStartY;
      if (Math.hypot(dx, dy) > 8) {
        this.dragMoved = true;
      }
      if (this.dragMoved) {
        const zoom = this.cameras.main.zoom;
        this.cameras.main.scrollX = this.camStartX - dx / zoom;
        this.cameras.main.scrollY = this.camStartY - dy / zoom;
      }
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    this.input.on(
      'wheel',
      (_pointer: Phaser.Input.Pointer, _gos: unknown, _dx: number, deltaY: number) => {
        const step = deltaY > 0 ? -0.08 : 0.08;
        this.userZoomOffset = Phaser.Math.Clamp(this.userZoomOffset + step, -0.15, 0.45);
        this.updateCameraLayout();
      },
    );
  }

  private updateCameraLayout(): void {
    const cam = this.cameras.main;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Fit full map width on landscape/desktop so both Bourg-d'Ouest and Port-de-la-Mer are visible;
    // zoom closer on portrait phones so icons remain comfortably thumb-tappable
    const fitX = vw / MAP_WIDTH;
    const fitY = vh / MAP_HEIGHT;
    const baseZoom = vw < 640 ? Math.max(fitY, 0.82) : Math.max(fitX, fitY * 0.88);
    cam.setZoom(Phaser.Math.Clamp(baseZoom + this.userZoomOffset, 0.45, 1.35));
  }

  public centerCameraOnColumn(instant = false): void {
    const cam = this.cameras.main;
    if (!cam) return;
    if (instant) {
      cam.centerOn(this.sim.column.x + 180, this.sim.column.y);
    } else {
      cam.pan(this.sim.column.x + 110, this.sim.column.y, 420, 'Sine.easeInOut');
    }
  }

  private redrawStaticOverlays(): void {
    if (!this.zoneGraphics || !this.roadGraphics) return;

    // 1. Fortified-Town Denial Zones (crimson/amber rings)
    this.zoneGraphics.clear();
    for (const node of MAP_NODES) {
      if (node.type === 'fortress' && node.denialRadius) {
        const r = node.denialRadius;
        this.zoneGraphics.fillStyle(0xa82626, 0.14);
        this.zoneGraphics.fillCircle(node.x, node.y, r);
        this.zoneGraphics.lineStyle(3, 0xa82626, 0.62);
        this.zoneGraphics.strokeCircle(node.x, node.y, r);
        this.zoneGraphics.lineStyle(1.5, 0xd88836, 0.45);
        this.zoneGraphics.strokeCircle(node.x, node.y, r - 10);
      }
    }

    // 2. Road Grid
    this.roadGraphics.clear();
    const currentId = this.sim.column.currentNodeId;
    const reachableIds = new Set(this.sim.getNeighbors(currentId).map((n) => n.node.id));
    const selectedId = this.sim.selectedNodeId;
    const targetId = this.sim.column.targetNodeId;

    for (const edge of ROAD_EDGES) {
      const a = this.sim.getNode(edge.from);
      const b = this.sim.getNode(edge.to);
      const isActivePath =
        (edge.from === currentId && (edge.to === selectedId || edge.to === targetId)) ||
        (edge.to === currentId && (edge.from === selectedId || edge.from === targetId));
      const isReachable =
        this.sim.column.mode === 'idle' &&
        ((edge.from === currentId && reachableIds.has(edge.to)) ||
          (edge.to === currentId && reachableIds.has(edge.from)));

      const crossesDenial = this.sim.edgeCrossesDenialZone(a, b);

      if (isActivePath) {
        this.roadGraphics.lineStyle(7, crossesDenial ? 0xc4352d : 0xdca432, 0.92);
        this.roadGraphics.beginPath();
        this.roadGraphics.moveTo(a.x, a.y);
        this.roadGraphics.lineTo(b.x, b.y);
        this.roadGraphics.strokePath();
      } else if (isReachable) {
        this.roadGraphics.lineStyle(5, crossesDenial ? 0xb63d34 : 0x5c7c40, 0.78);
        this.drawDashedLine(this.roadGraphics, a.x, a.y, b.x, b.y, 14, 8);
      } else {
        this.roadGraphics.lineStyle(3.5, 0x5a4228, 0.45);
        this.drawDashedLine(this.roadGraphics, a.x, a.y, b.x, b.y, 10, 8);
      }
    }

    // 3. Update Node Highlights & Harvest Badges
    for (const [id, vis] of this.nodeVisuals.entries()) {
      const isCurrent = id === currentId;
      const isReachable = this.sim.column.mode === 'idle' && reachableIds.has(id);
      const isSelected = id === selectedId;

      if (isSelected) {
        vis.ring.setFillStyle(0xe8bc52, 0.34);
        vis.ring.setStrokeStyle(4, 0x8f2424, 1);
        vis.ring.setVisible(true);
      } else if (isReachable) {
        const isDanger = vis.node.type === 'fortress';
        vis.ring.setFillStyle(isDanger ? 0xc23c32 : 0xdca83b, 0.2);
        vis.ring.setStrokeStyle(3, isDanger ? 0x9c2222 : 0xc89634, 0.9);
        vis.ring.setVisible(true);
      } else if (isCurrent) {
        vis.ring.setFillStyle(0x4f7d45, 0.18);
        vis.ring.setStrokeStyle(2.5, 0x3b6935, 0.85);
        vis.ring.setVisible(true);
      } else {
        vis.ring.setVisible(false);
      }

      if (vis.harvestBadge && vis.node.type === 'valley') {
        const harvested = this.sim.harvestedNodes.has(id);
        vis.harvestBadge.setVisible(!harvested);
      }
    }

    // Apply subtle seasonal tint to map background
    const season = this.sim.getSeason();
    this.mapBg.setTint(season.tintHex);
  }

  private drawDashedLine(
    g: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dashLen: number,
    gapLen: number,
  ): void {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.floor(dist / (dashLen + gapLen));
    const dx = (x2 - x1) / dist;
    const dy = (y2 - y1) / dist;

    g.beginPath();
    for (let i = 0; i <= steps; i++) {
      const start = i * (dashLen + gapLen);
      const end = Math.min(start + dashLen, dist);
      g.moveTo(x1 + dx * start, y1 + dy * start);
      g.lineTo(x1 + dx * end, y1 + dy * end);
    }
    g.strokePath();
  }

  public update(_time: number, delta: number): void {
    const dt = delta / 1000;
    this.animTime += dt;

    // Tick simulation
    this.sim.tick(dt);

    // Update Wagon Column position & subtle march animation
    const col = this.sim.column;
    const isMoving = col.mode === 'marching' || col.mode === 'dusk_march';
    const bobY = isMoving ? Math.sin(this.animTime * (col.forageSprintLegs > 0 ? 15 : 10)) * 3.5 : 0;
    this.columnContainer.setPosition(col.x, col.y + bobY);
    this.columnSprite.setFlipX(!col.facingRight);

    // Campfire glow during Defensive Halt
    if (col.mode === 'defensive_halt') {
      this.campfireGlow.setVisible(true);
      this.campfireGlow.setScale(0.92 + Math.sin(this.animTime * 12) * 0.14);
      this.columnSprite.setAlpha(0.84);
    } else {
      this.campfireGlow.setVisible(false);
      this.columnSprite.setAlpha(col.duskActive ? 0.78 : 1.0);
    }

    // Smooth twilight dusk tint
    const targetDuskAlpha = col.duskActive ? 0.34 : 0;
    const curAlpha = this.duskOverlay.fillAlpha;
    this.duskOverlay.setFillStyle(0x162240, curAlpha + (targetDuskAlpha - curAlpha) * Math.min(1, dt * 4));

    // Redraw dynamic Horse-Fodder Foraging Radius around column
    this.drawForagingRadius();

    // Update Patrol Riders & Hilltop Beacon Smoke
    this.updatePatrolAndSmoke(dt);

    // Gently keep column in view while marching
    if (isMoving && !this.isDragging) {
      const cam = this.cameras.main;
      const targetScrollX = col.x - cam.width / (2 * cam.zoom);
      const targetScrollY = col.y - cam.height / (2 * cam.zoom);
      cam.scrollX += (targetScrollX - cam.scrollX) * Math.min(1, dt * 1.8);
      cam.scrollY += (targetScrollY - cam.scrollY) * Math.min(1, dt * 1.8);
    }
  }

  private drawForagingRadius(): void {
    this.forageGraphics.clear();
    const col = this.sim.column;
    const pulse = Math.sin(this.animTime * 2.5) * 3;
    const r = col.foragingRadiusPx + pulse;

    let fillColor = 0x5c9449;
    let strokeColor = 0xd6a638;
    let fillAlpha = 0.13;

    if (col.duskActive) {
      fillColor = 0x4566a3;
      strokeColor = 0x8fb4eb;
      fillAlpha = 0.16;
    } else if (col.inDenialZone) {
      fillColor = 0xc95a2b;
      strokeColor = 0xc93228;
      fillAlpha = 0.14;
    } else if (col.forageSprintLegs > 0) {
      fillColor = 0xe5b23a;
      strokeColor = 0xfff0a8;
      fillAlpha = 0.18;
    }

    this.forageGraphics.fillStyle(fillColor, fillAlpha);
    this.forageGraphics.fillCircle(col.x, col.y, r);
    this.forageGraphics.lineStyle(3, strokeColor, 0.82);
    this.forageGraphics.strokeCircle(col.x, col.y, r);
  }

  private updatePatrolAndSmoke(dt: number): void {
    const patrol = this.sim.patrol;
    if (patrol.active) {
      const fort = this.sim.getNode(patrol.sourceFortId);
      const t = 1 - Math.max(0, patrol.etaSeconds / patrol.maxEtaSeconds);
      const px = fort.x + (this.sim.column.x - fort.x) * t;
      const py = fort.y + (this.sim.column.y - fort.y) * t;
      this.patrolSprite.setVisible(true);
      this.patrolSprite.setPosition(px, py + Math.sin(this.animTime * 14) * 2.5);
      this.patrolSprite.setFlipX(this.sim.column.x > fort.x);

      // Emit rising hilltop beacon smoke puffs
      this.smokeTimer += dt;
      if (this.smokeTimer >= 0.18) {
        this.smokeTimer = 0;
        const beacon = this.sim.getNode(patrol.beaconNodeId);
        const puff = this.add
          .circle(beacon.x + Phaser.Math.Between(-8, 8), beacon.y - 38, Phaser.Math.Between(9, 15), 0x4b4239, 0.72)
          .setDepth(18);
        this.smokePuffs.push({
          circle: puff,
          vx: Phaser.Math.FloatBetween(12, 24),
          vy: Phaser.Math.FloatBetween(-36, -24),
          life: 0,
          maxLife: 1.9,
        });
      }
    } else {
      this.patrolSprite.setVisible(false);
    }

    // Update existing smoke puffs
    for (let i = this.smokePuffs.length - 1; i >= 0; i--) {
      const p = this.smokePuffs[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.circle.destroy();
        this.smokePuffs.splice(i, 1);
      } else {
        p.circle.x += p.vx * dt;
        p.circle.y += p.vy * dt;
        const ratio = p.life / p.maxLife;
        p.circle.setScale(1 + ratio * 1.4);
        p.circle.setAlpha((1 - ratio) * 0.72);
      }
    }
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const label = this.add
      .text(x, y, text, {
        fontFamily: 'MedievalSharp, Georgia, serif',
        fontSize: '20px',
        color,
        stroke: '#241406',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(24);

    this.tweens.add({
      targets: label,
      y: y - 48,
      alpha: 0,
      duration: 1500,
      ease: 'Cubic.easeOut',
      onComplete: () => label.destroy(),
    });
  }
}
