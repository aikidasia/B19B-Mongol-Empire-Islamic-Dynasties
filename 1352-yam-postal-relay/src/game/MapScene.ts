import Phaser from 'phaser';
import { MAP_HEIGHT, MAP_WIDTH } from '../data/networkData';
import type { MapNodeState } from '../types';
import type { YamSimulation } from './simulation';

interface NodeVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  label: Phaser.GameObjects.Text;
  statusBar: Phaser.GameObjects.Graphics;
}

interface CourierVisual {
  sprite: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Arc;
}

export class MapScene extends Phaser.Scene {
  private sim!: YamSimulation;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private trailGraphics!: Phaser.GameObjects.Graphics;
  private fxGraphics!: Phaser.GameObjects.Graphics;
  private nodeVisuals = new Map<string, NodeVisual>();
  private courierVisuals = new Map<string, CourierVisual>();
  private banditIcons = new Map<string, Phaser.GameObjects.Image>();

  private isDragging = false;
  private dragMoved = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;
  private pulseTime = 0;

  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;
  private onFloatingTextBound?: (x: number, y: number, text: string, color: string) => void;
  private onArrivalBound?: (decree: unknown, courier: unknown, x: number, y: number) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public setSimulation(sim: YamSimulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('eurasia_map', 'assets/backgrounds/eurasia_map.png');
    this.load.image('city_hub', 'assets/sprites/city_hub.png');
    this.load.image('station_basic', 'assets/sprites/station_basic.png');
    this.load.image('station_reinforced', 'assets/sprites/station_reinforced.png');
    this.load.image('courier_rider', 'assets/sprites/courier_rider.png');
    this.load.image('bandit_camp', 'assets/sprites/bandit_camp.png');
  }

  public create(): void {
    this.nodeVisuals.clear();
    this.courierVisuals.clear();
    this.banditIcons.clear();
    this.pulseTime = 0;
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;

    // 1. Background Map
    const bg = this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, 'eurasia_map');
    bg.setDepth(0);

    // 2. Graphics Layers
    this.routeGraphics = this.add.graphics().setDepth(5);
    this.trailGraphics = this.add.graphics().setDepth(15);
    this.fxGraphics = this.add.graphics().setDepth(25);

    // 3. Node Sprites & Labels
    for (const node of this.sim.nodes.values()) {
      this.createNodeVisual(node);
    }

    // 4. Bandit Ambush Icons (one reusable sprite per route, hidden until active)
    for (const route of this.sim.routes.values()) {
      const a = this.sim.nodes.get(route.from)!;
      const b = this.sim.nodes.get(route.to)!;
      const icon = this.add.image((a.x + b.x) / 2, (a.y + b.y) / 2, 'bandit_camp');
      icon.setScale(0.18).setDepth(18).setVisible(false);
      this.banditIcons.set(route.id, icon);
    }

    // 5. Camera & Responsive Framing
    this.cameras.main.setBounds(140, 120, MAP_WIDTH - 240, MAP_HEIGHT - 160);
    this.resetCameraView();

    this.onResizeBound = () => this.resetCameraView();
    this.scale.on('resize', this.onResizeBound);

    // 6. Camera Pan, Zoom & Route/Node Picking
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
      if (Math.hypot(dx, dy) > 7) {
        this.dragMoved = true;
      }
      if (this.dragMoved) {
        const z = this.cameras.main.zoom;
        this.cameras.main.scrollX = this.camStartX - dx / z;
        this.cameras.main.scrollY = this.camStartY - dy / z;
      }
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      const wasDrag = this.dragMoved;
      this.isDragging = false;
      this.dragMoved = false;
      if (!wasDrag && this.sim.screen === 'playing') {
        this.handleMapTap(pointer.worldX, pointer.worldY);
      }
    });

    this.input.on(
      'wheel',
      (_pointer: Phaser.Input.Pointer, _objs: unknown, _dx: number, dy: number) => {
        const cam = this.cameras.main;
        const nextZoom = Phaser.Math.Clamp(cam.zoom - dy * 0.0008, 0.52, 1.85);
        cam.setZoom(nextZoom);
      }
    );

    // 7. Simulation VFX Listeners
    this.onFloatingTextBound = (x, y, text, color) => {
      const ft = this.add
        .text(x, y, text, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '15px',
          fontStyle: 'bold',
          color,
          stroke: '#090e18',
          strokeThickness: 4,
        })
        .setOrigin(0.5)
        .setDepth(40);
      this.tweens.add({
        targets: ft,
        y: y - 42,
        alpha: 0,
        duration: 1350,
        ease: 'Cubic.easeOut',
        onComplete: () => ft.destroy(),
      });
    };
    this.sim.on('floatingText', this.onFloatingTextBound);

    this.onArrivalBound = (_d, _c, x, y) => {
      const ring = this.add.circle(x, y, 16, 0xffe294, 0.38).setDepth(35);
      ring.setStrokeStyle(3, 0x57e0d2, 0.95);
      this.tweens.add({
        targets: ring,
        scale: 3.4,
        alpha: 0,
        duration: 750,
        ease: 'Cubic.easeOut',
        onComplete: () => ring.destroy(),
      });
    };
    this.sim.on('courierArrived', this.onArrivalBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) this.scale.off('resize', this.onResizeBound);
      if (this.onFloatingTextBound) this.sim.off('floatingText', this.onFloatingTextBound);
      if (this.onArrivalBound) this.sim.off('courierArrived', this.onArrivalBound);
    });
  }

  public resetCameraView(): void {
    if (!this.cameras?.main) return;
    const cam = this.cameras.main;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Frame the active Eurasian corridor (x: 440..1760, y: 310..790)
    const corridorW = 1360;
    const corridorH = 540;
    const zoomX = vw / corridorW;
    const zoomY = vh / corridorH;
    const targetZoom = Phaser.Math.Clamp(Math.min(zoomX, zoomY) * 0.96, 0.42, 1.35);

    cam.setZoom(targetZoom);
    cam.centerOn(1125, 555);
  }

  private createNodeVisual(node: MapNodeState): void {
    const container = this.add.container(node.x, node.y).setDepth(12);
    const ring = this.add.graphics();
    const isHub = node.kind === 'hub';
    const sprite = this.add.image(0, 0, isHub ? 'city_hub' : 'station_basic');
    sprite.setScale(isHub ? 0.27 : 0.21);
    sprite.setVisible(isHub || node.built);

    const statusBar = this.add.graphics();

    const label = this.add
      .text(0, isHub ? 42 : 34, node.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: isHub ? '17px' : '14px',
        fontStyle: 'bold',
        color: isHub ? '#ffe294' : '#e8dec8',
        backgroundColor: 'rgba(11, 17, 29, 0.78)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5, 0);

    container.add([ring, sprite, statusBar, label]);
    this.nodeVisuals.set(node.id, { container, sprite, ring, label, statusBar });
  }

  private handleMapTap(wx: number, wy: number): void {
    // 1. Check nodes first (generous tap radius for touch & mouse)
    let closestNode: string | null = null;
    let bestDist = 48;
    for (const node of this.sim.nodes.values()) {
      const d = Math.hypot(wx - node.x, wy - node.y);
      if (d < bestDist) {
        bestDist = d;
        closestNode = node.id;
      }
    }
    if (closestNode) {
      this.sim.selectNode(closestNode);
      return;
    }

    // 2. Check route midpoints / segments
    let closestRoute: string | null = null;
    let bestRouteDist = 26;
    for (const r of this.sim.routes.values()) {
      const a = this.sim.nodes.get(r.from)!;
      const b = this.sim.nodes.get(r.to)!;
      const d = pointToSegmentDist(wx, wy, a.x, a.y, b.x, b.y);
      if (d < bestRouteDist) {
        bestRouteDist = d;
        closestRoute = r.id;
      }
    }
    if (closestRoute) {
      this.sim.selectRoute(closestRoute);
      return;
    }

    this.sim.selectNode(null);
  }

  public update(_time: number, delta: number): void {
    const dt = delta / 1000;
    this.pulseTime += dt;
    this.sim.step(dt);

    this.renderRoutes();
    this.renderNodes();
    this.renderCouriers();
  }

  private renderRoutes(): void {
    const g = this.routeGraphics;
    const fx = this.fxGraphics;
    g.clear();
    fx.clear();

    // Preview path if hovering/selecting a decree
    const previewRouteIds = new Set<string>();
    if (this.sim.previewDecreeId) {
      const dec = this.sim.decrees.find((d) => d.id === this.sim.previewDecreeId);
      if (dec) {
        const res = this.sim.getPathForDecree(dec);
        if (res) {
          for (const id of res.routeIds) previewRouteIds.add(id);
        }
      }
    }

    const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 4.2);

    for (const route of this.sim.routes.values()) {
      const a = this.sim.nodes.get(route.from)!;
      const b = this.sim.nodes.get(route.to)!;

      const isSelected = this.sim.selectedRouteId === route.id;
      const isPreview = previewRouteIds.has(route.id);
      const bothStocked =
        (a.kind === 'hub' || (a.built && a.horses > 0)) &&
        (b.kind === 'hub' || (b.built && b.horses > 0));

      let color = 0x8e7c58;
      let alpha = 0.52;
      let width = 3;

      if (route.closed) {
        color = 0x5c6678;
        alpha = 0.35;
        width = 2.5;
      } else if (route.blizzard) {
        color = 0x7cc7ff;
        alpha = 0.72 + pulse * 0.25;
        width = 5;
      } else if (route.bandits) {
        color = 0xe45858;
        alpha = 0.7 + pulse * 0.25;
        width = 4.5;
      } else if (bothStocked) {
        color = 0xf0c25b;
        alpha = 0.78;
        width = 4.2;
      } else if (route.wear > 45) {
        color = 0xd98643;
        alpha = 0.65;
        width = 3.2;
      }

      if (isPreview) {
        g.lineStyle(9, 0x57e0d2, 0.26 + pulse * 0.16);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
        color = 0x57e0d2;
        alpha = 0.95;
        width = 4.5;
      } else if (isSelected) {
        g.lineStyle(9, 0xffe294, 0.32);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
      }

      // Subtle dark backing for high contrast over map terrain
      g.lineStyle(width + 2.5, 0x090e18, 0.55);
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.strokePath();

      g.lineStyle(width, color, alpha);
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.strokePath();

      // Blizzard snow particles along affected route
      if (route.blizzard) {
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        fx.fillStyle(0xd8f1ff, 0.75);
        for (let i = 0; i < 6; i++) {
          const ang = this.pulseTime * 2.2 + i * 1.05;
          const rad = 14 + (i % 3) * 10;
          fx.fillCircle(mx + Math.cos(ang) * rad, my + Math.sin(ang) * rad * 0.7, 2.6);
        }
      }

      // Bandit camp sprite toggle
      const banditSprite = this.banditIcons.get(route.id);
      if (banditSprite) {
        banditSprite.setVisible(route.bandits);
        if (route.bandits) {
          banditSprite.setScale(0.17 + pulse * 0.02);
        }
      }

      // Closed pass X marker
      if (route.closed) {
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        fx.lineStyle(3.5, 0xe45858, 0.9);
        fx.beginPath();
        fx.moveTo(mx - 8, my - 8);
        fx.lineTo(mx + 8, my + 8);
        fx.moveTo(mx + 8, my - 8);
        fx.lineTo(mx - 8, my + 8);
        fx.strokePath();
      }
    }
  }

  private renderNodes(): void {
    const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 5);
    const tutStep = this.sim.getCurrentTutorialStep();

    for (const node of this.sim.nodes.values()) {
      const vis = this.nodeVisuals.get(node.id);
      if (!vis) continue;

      const isSelected = this.sim.selectedNodeId === node.id;
      const isTutorialTarget = tutStep?.highlightNodeId === node.id;

      // Sprite texture & visibility
      if (node.kind === 'hub') {
        vis.sprite.setVisible(true);
      } else if (node.built) {
        const targetTex = node.reinforced ? 'station_reinforced' : 'station_basic';
        if (vis.sprite.texture.key !== targetTex) {
          vis.sprite.setTexture(targetTex);
        }
        vis.sprite.setVisible(true);
        vis.sprite.setScale(node.reinforced ? 0.23 : 0.21);
      } else {
        vis.sprite.setVisible(false);
      }

      // Node Glow Ring
      const r = vis.ring;
      r.clear();

      if (isTutorialTarget) {
        r.lineStyle(4, 0x57e0d2, 0.65 + pulse * 0.35);
        r.strokeCircle(0, 0, 36 + pulse * 8);
      }

      if (isSelected) {
        r.lineStyle(3.5, 0xffe294, 0.95);
        r.strokeCircle(0, 0, node.kind === 'hub' ? 40 : 32);
      }

      if (node.kind === 'hub') {
        r.fillStyle(0xf0c25b, 0.16 + pulse * 0.08);
        r.fillCircle(0, 0, 38);
      } else if (node.built) {
        const ringColor =
          node.horses <= 1 ? 0xe45858 : node.reinforced ? 0x57e0d2 : 0xf0c25b;
        r.fillStyle(ringColor, 0.16 + pulse * 0.08);
        r.fillCircle(0, 0, 30);
        r.lineStyle(2, ringColor, 0.72);
        r.strokeCircle(0, 0, 28);
      } else {
        // Empty build site waypoint
        r.fillStyle(0x131c2e, 0.85);
        r.fillCircle(0, 0, 14);
        r.lineStyle(2.2, 0xf0c25b, 0.55 + pulse * 0.3);
        r.strokeCircle(0, 0, 14);
        r.fillStyle(0xffe294, 0.85);
        r.fillCircle(0, 0, 3.5);
      }

      // Mini horse/fodder & durability bar for built sites
      const sb = vis.statusBar;
      sb.clear();
      if (node.kind === 'site' && node.built) {
        const bw = 42;
        const bx = -bw / 2;
        const by = 24;
        // Background
        sb.fillStyle(0x090e18, 0.88);
        sb.fillRoundedRect(bx - 1, by - 1, bw + 2, 7, 3);
        // Horse stock bar
        const stockPct = Phaser.Math.Clamp(node.horses / node.maxHorses, 0, 1);
        const barCol = stockPct > 0.35 ? 0x69d884 : stockPct > 0 ? 0xf0c25b : 0xe45858;
        sb.fillStyle(barCol, 1);
        sb.fillRoundedRect(bx, by, bw * stockPct, 5, 2);
      }
    }
  }

  private renderCouriers(): void {
    const tg = this.trailGraphics;
    tg.clear();

    const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 8);
    const activeIds = new Set<string>();
    for (const c of this.sim.couriers) {
      activeIds.add(c.id);

      // Glowing courier pulse trail (outer soft aura + bright inner core)
      if (c.trail.length >= 2) {
        const trailCol = c.freshHorse ? 0x57e0d2 : 0xe48a45;
        for (let i = 1; i < c.trail.length; i++) {
          const pct = i / c.trail.length;
          tg.lineStyle(4 + pct * 7, trailCol, pct * 0.34);
          tg.beginPath();
          tg.moveTo(c.trail[i - 1].x, c.trail[i - 1].y);
          tg.lineTo(c.trail[i].x, c.trail[i].y);
          tg.strokePath();

          tg.lineStyle(1.8 + pct * 3, 0xfff3c4, pct * 0.85);
          tg.beginPath();
          tg.moveTo(c.trail[i - 1].x, c.trail[i - 1].y);
          tg.lineTo(c.trail[i].x, c.trail[i].y);
          tg.strokePath();
        }
      }

      let vis = this.courierVisuals.get(c.id);
      if (!vis) {
        const glow = this.add.circle(c.x, c.y, 20, 0x57e0d2, 0.32).setDepth(19);
        const sprite = this.add.image(c.x, c.y, 'courier_rider').setScale(0.24).setDepth(20);
        vis = { sprite, glow };
        this.courierVisuals.set(c.id, vis);
      }

      vis.glow.setPosition(c.x, c.y);
      vis.glow.setScale(0.95 + pulse * 0.28);
      vis.glow.setFillStyle(c.freshHorse ? 0x57e0d2 : 0xe45858, 0.34);
      vis.sprite.setPosition(c.x, c.y);
      // Flip vertically if riding left so courier stays upright
      const goingLeft = Math.abs(c.angle) > Math.PI / 2;
      vis.sprite.setFlipY(goingLeft);
      vis.sprite.setRotation(c.angle);
    }

    // Cleanup despawned couriers
    for (const [id, vis] of this.courierVisuals.entries()) {
      if (!activeIds.has(id)) {
        vis.sprite.destroy();
        vis.glow.destroy();
        this.courierVisuals.delete(id);
      }
    }
  }
}

function pointToSegmentDist(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}
