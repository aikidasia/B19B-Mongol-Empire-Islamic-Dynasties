import Phaser from 'phaser';
import { NODE_METADATA, TUTORIAL_STEPS } from '../data/education';
import { FeedbackEvent, GameSim } from '../sim/GameSim';
import { FerryRouteId, NodeId, SimSnapshot } from '../types';

const MAP_W = 2048;
const MAP_H = 1024;

interface NodeVisual {
  id: NodeId;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  halo: Phaser.GameObjects.Arc;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  worldX: number;
  worldY: number;
}

interface RainStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
}

interface IceFloe {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: GameSim;
  private nodeVisuals = new Map<NodeId, NodeVisual>();
  private ferrySprites = new Map<number, Phaser.GameObjects.Container>();
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private weatherGraphics!: Phaser.GameObjects.Graphics;
  private fogOverlay!: Phaser.GameObjects.Rectangle;

  private rainStreaks: RainStreak[] = [];
  private iceFloes: IceFloe[] = [];
  private pulseTime = 0;

  private northCurve!: Phaser.Curves.QuadraticBezier;
  private southCurve!: Phaser.Curves.QuadraticBezier;

  private onFeedbackBound!: (ev: FeedbackEvent) => void;
  private onResizeBound!: (gameSize: Phaser.Structs.Size) => void;

  constructor(sim: GameSim) {
    super({ key: 'MapScene' });
    this.sim = sim;
  }

  public init(data?: { sim?: GameSim }): void {
    if (data?.sim) {
      this.sim = data.sim;
    }
    this.nodeVisuals.clear();
    this.ferrySprites.clear();
    this.rainStreaks = [];
    this.iceFloes = [];
    this.pulseTime = 0;
  }

  public preload(): void {
    this.load.image('ganghwa_map', 'assets/backgrounds/ganghwa_map.png');
    this.load.image('ferry_ship', 'assets/sprites/ferry_ship.png');
    this.load.image('node_dock', 'assets/sprites/node_dock.png');
    this.load.image('node_saltpan', 'assets/sprites/node_saltpan.png');
    this.load.image('node_workshop', 'assets/sprites/node_workshop.png');
    this.load.image('node_granary', 'assets/sprites/node_granary.png');
    this.load.image('node_court', 'assets/sprites/node_court.png');
    this.load.image('mainland_port', 'assets/sprites/mainland_port.png');
  }

  public create(): void {
    // Base map image
    const bg = this.add.image(MAP_W / 2, MAP_H / 2, 'ganghwa_map').setOrigin(0.5, 0.5).setDepth(0);
    bg.setInteractive();
    bg.on('pointerdown', () => {
      if (this.sim.screen === 'playing' && !this.sim.activeConcept) {
        this.sim.selectNode(null);
      }
    });

    // Maritime ferry sea-lane curves between Ganghwa Ferry Dock and Mainland Grain Depot
    const dockMeta = NODE_METADATA.dock;
    const mainlandMeta = NODE_METADATA.mainland;
    const p0 = new Phaser.Math.Vector2(dockMeta.nx * MAP_W + 46, dockMeta.ny * MAP_H);
    const p2 = new Phaser.Math.Vector2(mainlandMeta.nx * MAP_W - 60, mainlandMeta.ny * MAP_H);

    this.northCurve = new Phaser.Curves.QuadraticBezier(
      p0,
      new Phaser.Math.Vector2(0.68 * MAP_W, 0.37 * MAP_H),
      p2
    );
    this.southCurve = new Phaser.Curves.QuadraticBezier(
      p0,
      new Phaser.Math.Vector2(0.68 * MAP_W, 0.72 * MAP_H),
      p2
    );

    this.routeGraphics = this.add.graphics().setDepth(5);

    // Create interactive map nodes
    const nodeIds: NodeId[] = ['court', 'workshop', 'granary', 'saltpan', 'dock', 'mainland'];
    for (const id of nodeIds) {
      this.createNodeVisual(id);
    }

    // Weather layers
    this.weatherGraphics = this.add.graphics().setDepth(40);
    this.fogOverlay = this.add
      .rectangle(MAP_W / 2, MAP_H / 2, MAP_W, MAP_H, 0xd9e6df, 0)
      .setDepth(35);

    // Seed rain streaks and ice floes
    for (let i = 0; i < 90; i++) {
      this.rainStreaks.push({
        x: Math.random() * MAP_W,
        y: Math.random() * MAP_H,
        len: 26 + Math.random() * 26,
        speed: 680 + Math.random() * 280
      });
    }
    for (let i = 0; i < 24; i++) {
      this.iceFloes.push({
        x: 0.56 * MAP_W + Math.random() * 0.25 * MAP_W,
        y: Math.random() * MAP_H,
        r: 9 + Math.random() * 14,
        vy: 14 + Math.random() * 16,
        vx: -4 + Math.random() * 8
      });
    }

    // Feedback listener
    this.onFeedbackBound = (ev: FeedbackEvent) => this.spawnFloatingFeedback(ev);
    this.sim.on('feedback', this.onFeedbackBound);

    // Responsive camera layout
    this.layoutCamera(this.scale.width, this.scale.height);
    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      this.sim.off('feedback', this.onFeedbackBound);
      this.scale.off('resize', this.onResizeBound);
    });
  }

  private createNodeVisual(id: NodeId): void {
    const meta = NODE_METADATA[id];
    const worldX = meta.nx * MAP_W;
    const worldY = meta.ny * MAP_H;

    const container = this.add.container(worldX, worldY).setDepth(15);

    // Subtle ink-ground shadow ellipse
    const shadow = this.add.ellipse(0, 42, 136, 46, 0x1a1e1d, 0.26);
    container.add(shadow);

    // Selection / tutorial highlight halo
    const halo = this.add.circle(0, 8, 78, 0xa3c1ad, 0.0).setStrokeStyle(5, 0x2e6a5e, 0);
    container.add(halo);

    // Building sprite (256x256 source, scaled cleanly with mipmaps)
    const sprite = this.add.image(0, 0, meta.spriteKey).setScale(0.62).setOrigin(0.5, 0.55);
    container.add(sprite);

    // Ink-parchment nameplate below building
    const labelBg = this.add
      .rectangle(0, 68, 152, 28, 0xf4efe6, 0.94)
      .setStrokeStyle(2, 0x1a1e1d, 0.92);
    const labelText = this.add
      .text(0, 68, meta.shortName, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#1A1E1D'
      })
      .setOrigin(0.5, 0.5);
    container.add([labelBg, labelText]);

    // Dynamic status badge above building (Salt Ready!, Halted!, etc.)
    const badgeBg = this.add
      .rectangle(0, -68, 136, 26, 0x2e6a5e, 0.95)
      .setStrokeStyle(2, 0xf4efe6, 0.9)
      .setVisible(false);
    const badgeText = this.add
      .text(0, -68, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#F4EFE6'
      })
      .setOrigin(0.5, 0.5)
      .setVisible(false);
    container.add([badgeBg, badgeText]);

    // Interactive hit area
    const hitZone = this.add.zone(0, 4, 168, 168).setInteractive({ useHandCursor: true });
    container.add(hitZone);

    hitZone.on('pointerover', () => {
      if (this.sim.screen !== 'playing') return;
      sprite.setScale(0.67);
    });
    hitZone.on('pointerout', () => {
      sprite.setScale(0.62);
    });
    hitZone.on('pointerdown', (_pointer: Phaser.Input.Pointer, _lx: number, _ly: number, event: Phaser.Types.Input.EventData) => {
      event.stopPropagation();
      if (this.sim.screen === 'playing' && !this.sim.activeConcept) {
        this.sim.selectNode(id);
      }
    });

    this.nodeVisuals.set(id, {
      id,
      container,
      sprite,
      halo,
      badgeBg,
      badgeText,
      worldX,
      worldY
    });
  }

  private layoutCamera(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam || viewW <= 0 || viewH <= 0) return;

    // Cover full height so there are never letterbox gaps, while keeping island + strait + mainland framed
    const coverH = viewH / MAP_H;
    const fitPlayableW = viewW / (viewW < viewH ? 1320 : 1780);
    const zoom = Math.max(coverH, Math.min(viewW / MAP_W, fitPlayableW));

    cam.setZoom(Math.max(0.32, zoom));
    cam.centerOn(MAP_W * 0.515, MAP_H * 0.50);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.pulseTime += dt;

    // Advance simulation during live play
    this.sim.step(dt);

    const snap = this.sim.getSnapshot();
    this.renderSeaLanes(snap);
    this.renderNodes(snap);
    this.renderFerries(snap);
    this.renderWeather(snap, dt);
  }

  private renderSeaLanes(snap: SimSnapshot): void {
    const g = this.routeGraphics;
    g.clear();

    const drawDashedCurve = (
      curve: Phaser.Curves.QuadraticBezier,
      color: number,
      alpha: number,
      route: FerryRouteId
    ) => {
      const steps = 28;
      g.lineStyle(4, color, alpha);
      for (let i = 0; i < steps; i += 2) {
        const t1 = (i + (this.pulseTime * 0.7) % 2) / steps;
        const t2 = Math.min(1, t1 + 0.045);
        if (t1 >= 1) continue;
        const p1 = curve.getPoint(Math.min(1, t1));
        const p2 = curve.getPoint(t2);
        g.beginPath();
        g.moveTo(p1.x, p1.y);
        g.lineTo(p2.x, p2.y);
        g.strokePath();
      }

      // Midpoint buoy marker
      const mid = curve.getPoint(0.5);
      const isRisky =
        (snap.weather === 'monsoon' || snap.weather === 'ice') && route === 'south';
      g.fillStyle(isRisky ? 0xb54a35 : 0xf4efe6, 0.92);
      g.lineStyle(2.5, 0x1a1e1d, 0.9);
      g.fillCircle(mid.x, mid.y, 7);
      g.strokeCircle(mid.x, mid.y, 7);
    };

    const northColor = snap.weather === 'clear' ? 0x1a1e1d : 0x5c4a24;
    const southColor =
      snap.weather === 'monsoon' || snap.weather === 'ice' ? 0xb54a35 : 0x2c3331;

    drawDashedCurve(this.northCurve, northColor, 0.65, 'north');
    drawDashedCurve(this.southCurve, southColor, 0.65, 'south');
  }

  private renderNodes(snap: SimSnapshot): void {
    const tutFocus =
      snap.tutorialActive && TUTORIAL_STEPS[snap.tutorialStep]
        ? TUTORIAL_STEPS[snap.tutorialStep].focusNode
        : null;

    const pulse = 0.5 + 0.5 * Math.sin(this.pulseTime * 5.2);

    for (const [id, vis] of this.nodeVisuals.entries()) {
      const isSelected = snap.selectedNode === id;
      const isTut = tutFocus === id;

      if (isTut) {
        vis.halo.setFillStyle(0xe3a74a, 0.16 + pulse * 0.18);
        vis.halo.setStrokeStyle(6, 0xd4872c, 0.7 + pulse * 0.3);
        vis.halo.setScale(0.95 + pulse * 0.12);
      } else if (isSelected) {
        vis.halo.setFillStyle(0xa3c1ad, 0.25);
        vis.halo.setStrokeStyle(5, 0x2e6a5e, 0.95);
        vis.halo.setScale(1.0);
      } else {
        vis.halo.setFillStyle(0xa3c1ad, 0);
        vis.halo.setStrokeStyle(0, 0x2e6a5e, 0);
      }

      // Contextual status badges above nodes
      let badgeLabel = '';
      let badgeColor = 0x2e6a5e;

      if (id === 'saltpan' && snap.saltCharge >= 80) {
        badgeLabel = 'Salt Ready!';
        badgeColor = 0x2e6a5e;
      } else if (id === 'workshop' && snap.supplies <= 0) {
        badgeLabel = 'Halted! Restock';
        badgeColor = 0xb54a35;
      } else if (id === 'workshop' && snap.supplies < 20) {
        badgeLabel = 'Low Supplies';
        badgeColor = 0xb88635;
      } else if (id === 'workshop' && !snap.metalTypeUnlocked && snap.archive >= 25 && snap.silver >= 45) {
        badgeLabel = 'Metal Type Ready!';
        badgeColor = 0x2e6a5e;
      } else if (id === 'granary' && snap.food < 30) {
        badgeLabel = 'Low Food!';
        badgeColor = 0xb54a35;
      } else if (id === 'court' && snap.unrest >= 55) {
        badgeLabel = 'High Unrest!';
        badgeColor = 0xb54a35;
      } else if (id === 'dock' && snap.ferries.length > 0) {
        badgeLabel = `${snap.ferries.length} Sailing`;
        badgeColor = 0x3b584d;
      }

      if (badgeLabel) {
        vis.badgeBg.setVisible(true).setFillStyle(badgeColor, 0.95);
        vis.badgeText.setVisible(true).setText(badgeLabel);
        vis.badgeBg.setSize(Math.max(118, vis.badgeText.width + 20), 26);
      } else {
        vis.badgeBg.setVisible(false);
        vis.badgeText.setVisible(false);
      }
    }
  }

  private renderFerries(snap: SimSnapshot): void {
    const activeIds = new Set<number>();

    for (const ferry of snap.ferries) {
      activeIds.add(ferry.id);
      let container = this.ferrySprites.get(ferry.id);
      if (!container) {
        container = this.add.container(0, 0).setDepth(25);
        const ship = this.add.image(0, 0, 'ferry_ship').setScale(0.42);
        const tag = this.add
          .text(0, -34, 'Grain', {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '14px',
            fontStyle: 'bold',
            color: '#F4EFE6',
            backgroundColor: '#1A1E1D',
            padding: { x: 5, y: 2 }
          })
          .setOrigin(0.5, 0.5);
        container.add([ship, tag]);
        container.setData('ship', ship);
        container.setData('tag', tag);
        this.ferrySprites.set(ferry.id, container);
      }

      const curve = ferry.route === 'north' ? this.northCurve : this.southCurve;
      const t = ferry.phase === 'outbound' ? ferry.progress : 1 - ferry.progress;
      const clampedT = Phaser.Math.Clamp(t, 0, 1);
      const pos = curve.getPoint(clampedT);
      const tangent = curve.getTangent(clampedT);
      let angle = Math.atan2(tangent.y, tangent.x);
      if (ferry.phase === 'inbound') {
        angle += Math.PI;
      }

      container.setPosition(pos.x, pos.y + Math.sin(this.pulseTime * 4 + ferry.id) * 3);
      const ship = container.getData('ship') as Phaser.GameObjects.Image;
      const tag = container.getData('tag') as Phaser.GameObjects.Text;
      ship.setRotation(angle);
      tag.setText(ferry.phase === 'outbound' ? 'To Port' : `+${ferry.grainLoad} Food`);
    }

    // Remove completed or failed ferries
    for (const [id, container] of this.ferrySprites.entries()) {
      if (!activeIds.has(id)) {
        container.destroy();
        this.ferrySprites.delete(id);
      }
    }
  }

  private renderWeather(snap: SimSnapshot, dt: number): void {
    const g = this.weatherGraphics;
    g.clear();

    // Smooth coastal fog alpha
    const targetFog = snap.weather === 'fog' ? 0.34 : snap.weather === 'monsoon' ? 0.14 : 0;
    this.fogOverlay.fillAlpha = Phaser.Math.Linear(this.fogOverlay.fillAlpha, targetFog, Math.min(1, dt * 3));

    if (snap.weather === 'monsoon') {
      g.lineStyle(2.5, 0xd8e8e2, 0.6);
      for (const r of this.rainStreaks) {
        r.x -= r.speed * 0.28 * dt;
        r.y += r.speed * dt;
        if (r.y > MAP_H + 40) {
          r.y = -30;
          r.x = Math.random() * (MAP_W + 240);
        }
        g.beginPath();
        g.moveTo(r.x, r.y);
        g.lineTo(r.x - r.len * 0.28, r.y + r.len);
        g.strokePath();
      }
    } else if (snap.weather === 'ice') {
      for (const floe of this.iceFloes) {
        floe.y += floe.vy * dt;
        floe.x += floe.vx * dt;
        if (floe.y > MAP_H + 30) {
          floe.y = -25;
          floe.x = 0.56 * MAP_W + Math.random() * 0.24 * MAP_W;
        }
        g.fillStyle(0xe8f3f1, 0.85);
        g.lineStyle(2, 0x5c7f7c, 0.75);
        g.fillEllipse(floe.x, floe.y, floe.r * 2.1, floe.r * 1.25);
        g.strokeEllipse(floe.x, floe.y, floe.r * 2.1, floe.r * 1.25);
      }
    }
  }

  private spawnFloatingFeedback(ev: FeedbackEvent): void {
    const vis = this.nodeVisuals.get(ev.nodeId);
    if (!vis) return;

    const txt = this.add
      .text(vis.worldX, vis.worldY - 76, ev.text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '21px',
        fontStyle: 'bold',
        color: ev.color,
        backgroundColor: '#F4EFE6',
        padding: { x: 8, y: 4 }
      })
      .setOrigin(0.5, 0.5)
      .setDepth(60);

    this.tweens.add({
      targets: txt,
      y: vis.worldY - 140,
      alpha: 0,
      duration: 1850,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy()
    });
  }
}
