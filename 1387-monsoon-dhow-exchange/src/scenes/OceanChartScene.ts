import Phaser from 'phaser';
import { PORTS, PORT_LIST, getRouteControlPoint } from '../data/worldData';
import type { TradeSim } from '../sim/TradeSim';
import type { PortId, WindAlignment } from '../types';

interface WindStreak {
  nx: number;
  ny: number;
  len: number;
  speed: number;
  alpha: number;
}

interface PortVisual {
  portId: PortId;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
  labelBg: Phaser.GameObjects.Graphics;
  labelText: Phaser.GameObjects.Text;
  dockedBadge: Phaser.GameObjects.Text;
}

interface BeaconVisual {
  portId: PortId;
  glow: Phaser.GameObjects.Arc;
  sprite: Phaser.GameObjects.Image;
  fuelBarBg: Phaser.GameObjects.Rectangle;
  fuelBarFill: Phaser.GameObjects.Rectangle;
}

interface DhowVisual {
  id: string;
  sprite: Phaser.GameObjects.Image;
  alertRing: Phaser.GameObjects.Arc;
  label: Phaser.GameObjects.Text;
}

export class OceanChartScene extends Phaser.Scene {
  private sim!: TradeSim;
  private onPortSelected?: (portId: PortId) => void;
  private onDhowSelected?: (dhowId: string) => void;
  private onBeaconClicked?: (portId: PortId) => void;

  private chartBg!: Phaser.GameObjects.Image;
  private routeGfx!: Phaser.GameObjects.Graphics;
  private windGfx!: Phaser.GameObjects.Graphics;
  private wakeGfx!: Phaser.GameObjects.Graphics;

  private portVisuals: Map<PortId, PortVisual> = new Map();
  private beaconVisuals: Map<PortId, BeaconVisual> = new Map();
  private dhowVisuals: Map<string, DhowVisual> = new Map();
  private stormSprites: Map<string, Phaser.GameObjects.Image> = new Map();

  private windStreaks: WindStreak[] = [];
  private previewRoute: {
    originId: PortId;
    destId: PortId;
    alignment: WindAlignment;
  } | null = null;

  // Computed chart projection rectangle in screen pixels
  private chartLeft = 0;
  private chartTop = 0;
  private chartW = 1280;
  private chartH = 720;
  private uiScale = 1;
  private elapsedTime = 0;
  private readyCallback?: () => void;

  constructor() {
    super({ key: 'OceanChartScene' });
  }

  configure(opts: {
    sim: TradeSim;
    onPortSelected: (portId: PortId) => void;
    onDhowSelected: (dhowId: string) => void;
    onBeaconClicked: (portId: PortId) => void;
    onReady?: () => void;
  }): void {
    this.sim = opts.sim;
    this.onPortSelected = opts.onPortSelected;
    this.onDhowSelected = opts.onDhowSelected;
    this.onBeaconClicked = opts.onBeaconClicked;
    this.readyCallback = opts.onReady;
  }

  setPreviewRoute(
    route: { originId: PortId; destId: PortId; alignment: WindAlignment } | null
  ): void {
    this.previewRoute = route;
  }

  preload(): void {
    this.load.image('chart_bg', 'assets/backgrounds/indian_ocean_chart.png');
    this.load.image('dhow_ship', 'assets/sprites/dhow_ship.png');
    this.load.image('port_swahili', 'assets/sprites/port_swahili.png');
    this.load.image('port_foreign', 'assets/sprites/port_foreign.png');
    this.load.image('coral_beacon', 'assets/sprites/coral_beacon.png');
    this.load.image('storm_cyclone', 'assets/sprites/storm_cyclone.png');
  }

  create(): void {
    this.portVisuals.clear();
    this.beaconVisuals.clear();
    this.dhowVisuals.clear();
    this.stormSprites.clear();
    this.windStreaks = [];
    this.elapsedTime = 0;

    // 1. Background Indian Ocean Chart
    this.chartBg = this.add.image(0, 0, 'chart_bg').setOrigin(0, 0).setDepth(0);

    // 2. Animated Wind & Route Graphics
    this.windGfx = this.add.graphics().setDepth(2);
    this.routeGfx = this.add.graphics().setDepth(3);
    this.wakeGfx = this.add.graphics().setDepth(5);

    // Seed wind streaks across the Indian Ocean region
    for (let i = 0; i < 34; i++) {
      this.windStreaks.push({
        nx: 0.28 + Math.random() * 0.62,
        ny: 0.14 + Math.random() * 0.76,
        len: 0.03 + Math.random() * 0.035,
        speed: 0.045 + Math.random() * 0.035,
        alpha: 0.22 + Math.random() * 0.25,
      });
    }

    // 3. Create Ports & Coral-Stone Harbor Beacons
    for (const pid of PORT_LIST) {
      const def = PORTS[pid];
      const texKey = def.region === 'swahili' ? 'port_swahili' : 'port_foreign';

      const ring = this.add
        .circle(0, 0, 32, def.region === 'swahili' ? 0xd96b4c : 0x2ba8a8, 0.22)
        .setStrokeStyle(2.5, def.region === 'swahili' ? 0xffd27a : 0x8ef2ee, 0.9)
        .setDepth(4);

      const sprite = this.add
        .image(0, 0, texKey)
        .setDepth(6)
        .setInteractive({ useHandCursor: true });

      sprite.on('pointerdown', () => {
        this.onPortSelected?.(pid);
      });
      sprite.on('pointerover', () => {
        ring.setFillStyle(0xffd27a, 0.36);
      });
      sprite.on('pointerout', () => {
        ring.setFillStyle(def.region === 'swahili' ? 0xd96b4c : 0x2ba8a8, 0.22);
      });

      const labelBg = this.add.graphics().setDepth(9);
      const labelText = this.add
        .text(0, 0, def.name, {
          fontFamily: 'SpectralChart, Georgia, serif',
          fontSize: '15px',
          color: '#fff7e6',
          fontStyle: 'bold',
        })
        .setOrigin(0.5, 0.5)
        .setDepth(10);

      const dockedBadge = this.add
        .text(0, 0, '', {
          fontFamily: 'VarelaUI, sans-serif',
          fontSize: '12px',
          color: '#261b12',
          backgroundColor: '#ffd97d',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(11)
        .setVisible(false);

      this.portVisuals.set(pid, {
        portId: pid,
        sprite,
        ring,
        labelBg,
        labelText,
        dockedBadge,
      });

      // Swahili Coast Coral-Stone Beacons
      if (def.hasBeacon) {
        const glow = this.add
          .circle(0, 0, 34, 0xffc65c, 0.28)
          .setDepth(4);
        const beaconSprite = this.add
          .image(0, 0, 'coral_beacon')
          .setOrigin(0.5, 0.78)
          .setDepth(8)
          .setInteractive({ useHandCursor: true });

        beaconSprite.on('pointerdown', () => {
          this.onBeaconClicked?.(pid);
        });

        const fuelBarBg = this.add
          .rectangle(0, 0, 32, 5, 0x1a1410, 0.85)
          .setDepth(10);
        const fuelBarFill = this.add
          .rectangle(0, 0, 30, 3, 0xffc857, 1)
          .setOrigin(0, 0.5)
          .setDepth(11);

        this.beaconVisuals.set(pid, {
          portId: pid,
          glow,
          sprite: beaconSprite,
          fuelBarBg,
          fuelBarFill,
        });
      }
    }

    // Listen for dhow arrivals to spawn floating profit popups
    const handleArrived = (info: {
      portId: PortId;
      revenue: number;
      profit: number;
    }) => {
      const { x, y } = this.toScreen(PORTS[info.portId].nx, PORTS[info.portId].ny);
      this.spawnFloatingText(
        x,
        y - 26,
        `+${info.revenue} Dinars`,
        info.profit >= 0 ? '#ffe184' : '#ffb4a2'
      );
    };
    this.sim.on('dhowArrived', handleArrived);

    // Initial layout + resize listener
    this.layoutAll(this.scale.width, this.scale.height);
    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutAll(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);

    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      this.sim.off('dhowArrived', handleArrived);
    });

    this.readyCallback?.();
  }

  private toScreen(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.chartLeft + nx * this.chartW,
      y: this.chartTop + ny * this.chartH,
    };
  }

  private layoutAll(viewW: number, viewH: number): void {
    const texAspect = 2.0; // 2048x1024
    const safeTop = viewW < 760 ? 96 : 82;
    const safeBottom = viewW < 760 ? 70 : 68;
    const availH = Math.max(240, viewH - safeTop - safeBottom);

    // Keep active port span nx:[0.22..0.93], ny:[0.07..0.93] comfortably inside viewport
    const spanX = 0.74;
    const spanY = 0.88;
    const scaleByW = viewW / (spanX * 2048);
    const scaleByH = availH / (spanY * 1024);
    const coverScale = Math.max(viewW / 2048, viewH / 1024);

    // On landscape, fill viewport edge-to-edge cleanly;
    // on portrait phones, fit the active trade basin horizontally so every port is tappable.
    let scale: number;
    if (viewW >= viewH * 1.15) {
      scale = coverScale;
    } else {
      scale = Math.max(viewH / 1024, Math.min(scaleByW, scaleByH));
      // Keep portrait horizontal port span visible
      if (spanX * 2048 * scale > viewW * 1.05) {
        scale = viewW / (spanX * 2048);
      }
    }

    this.chartW = 2048 * scale;
    this.chartH = 1024 * scale;

    // Center the active ocean basin (nx=0.57, ny=0.50) in the safe viewport center
    const safeCenterX = viewW * 0.5;
    const safeCenterY = safeTop + availH * 0.5;
    this.chartLeft = safeCenterX - 0.57 * this.chartW;
    this.chartTop = safeCenterY - 0.50 * this.chartH;

    // Clamp so no empty black bars appear when chart is larger than viewport
    if (this.chartW >= viewW) {
      this.chartLeft = Math.min(0, Math.max(viewW - this.chartW, this.chartLeft));
    }
    if (this.chartH >= viewH) {
      this.chartTop = Math.min(0, Math.max(viewH - this.chartH, this.chartTop));
    }

    this.uiScale = Math.max(0.62, Math.min(1.15, Math.min(viewW, viewH) / 720));

    this.chartBg.setPosition(this.chartLeft, this.chartTop);
    this.chartBg.setDisplaySize(this.chartW, this.chartH);

    // Reposition ports & beacons
    for (const pid of PORT_LIST) {
      const def = PORTS[pid];
      const pv = this.portVisuals.get(pid);
      if (!pv) continue;
      const { x, y } = this.toScreen(def.nx, def.ny);
      const portPx = Math.round(54 * this.uiScale);

      pv.ring.setPosition(x, y).setRadius(portPx * 0.56);
      pv.sprite.setPosition(x, y).setDisplaySize(portPx, portPx);

      const labelY = y + portPx * 0.54 + 10;
      pv.labelText.setFontSize(`${Math.max(12, Math.round(14 * this.uiScale))}px`);
      pv.labelText.setPosition(x, labelY);

      const lw = pv.labelText.width + 14;
      const lh = pv.labelText.height + 6;
      pv.labelBg.clear();
      pv.labelBg.fillStyle(0x0b3b49, 0.88);
      pv.labelBg.lineStyle(1.5, def.region === 'swahili' ? 0xe6a94e : 0x5cd6d6, 0.95);
      pv.labelBg.fillRoundedRect(x - lw / 2, labelY - lh / 2, lw, lh, 7);
      pv.labelBg.strokeRoundedRect(x - lw / 2, labelY - lh / 2, lw, lh, 7);

      pv.dockedBadge.setPosition(x, y - portPx * 0.58);

      const bv = this.beaconVisuals.get(pid);
      if (bv) {
        const bx = x - portPx * 0.68;
        const by = y + portPx * 0.06;
        const bh = Math.round(46 * this.uiScale);
        const bw = Math.round(bh * 0.5);
        bv.glow.setPosition(bx, by - bh * 0.45);
        bv.sprite.setPosition(bx, by).setDisplaySize(bw, bh);
        bv.fuelBarBg.setPosition(bx, by + 7).setSize(30 * this.uiScale, 5);
        bv.fuelBarFill.setPosition(bx - 14 * this.uiScale, by + 7);
      }
    }
  }

  private spawnFloatingText(x: number, y: number, msg: string, color: string): void {
    const txt = this.add
      .text(x, y, msg, {
        fontFamily: 'SpectralChart, Georgia, serif',
        fontSize: '18px',
        color,
        stroke: '#0b2b36',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(20);

    this.tweens.add({
      targets: txt,
      y: y - 42,
      alpha: 0,
      duration: 1500,
      ease: 'Cubic.Out',
      onComplete: () => txt.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.elapsedTime += dt;

    // Step simulation when playing
    this.sim.step(dt);

    this.renderWindStreaks(dt);
    this.renderTradeRoutes();
    this.syncBeacons();
    this.syncPorts();
    this.syncStorms(dt);
    this.syncDhows();
  }

  private renderWindStreaks(dt: number): void {
    this.windGfx.clear();
    const { wx, wy } = this.sim.getWindVector();
    const color = this.sim.season === 'kusi' ? 0xd9fff8 : 0xffdf9e;

    for (const s of this.windStreaks) {
      s.nx += wx * s.speed * dt;
      s.ny += wy * s.speed * dt;

      if (s.nx > 0.92) s.nx = 0.28;
      if (s.nx < 0.26) s.nx = 0.90;
      if (s.ny > 0.90) s.ny = 0.14;
      if (s.ny < 0.12) s.ny = 0.88;

      const p1 = this.toScreen(s.nx, s.ny);
      const p2 = this.toScreen(s.nx + wx * s.len, s.ny + wy * s.len);

      this.windGfx.lineStyle(2, color, s.alpha);
      this.windGfx.beginPath();
      this.windGfx.moveTo(p1.x, p1.y);
      this.windGfx.lineTo(p2.x, p2.y);
      this.windGfx.strokePath();

      // Tiny arrowhead showing wind direction
      const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
      const head = 5 * this.uiScale;
      this.windGfx.beginPath();
      this.windGfx.moveTo(p2.x, p2.y);
      this.windGfx.lineTo(
        p2.x - Math.cos(ang - 0.5) * head,
        p2.y - Math.sin(ang - 0.5) * head
      );
      this.windGfx.moveTo(p2.x, p2.y);
      this.windGfx.lineTo(
        p2.x - Math.cos(ang + 0.5) * head,
        p2.y - Math.sin(ang + 0.5) * head
      );
      this.windGfx.strokePath();
    }
  }

  private drawDashedQuadratic(
    gfx: Phaser.GameObjects.Graphics,
    a: PortId,
    b: PortId,
    color: number,
    width: number,
    alpha: number
  ): void {
    const pa = PORTS[a];
    const pb = PORTS[b];
    const ctrl = getRouteControlPoint(a, b);
    const steps = 28;
    gfx.lineStyle(width, color, alpha);

    for (let i = 0; i < steps; i += 2) {
      const t0 = i / steps;
      const t1 = Math.min(1, (i + 1.15) / steps);
      const p0 = this.evalQuad(pa.nx, pa.ny, ctrl.cx, ctrl.cy, pb.nx, pb.ny, t0);
      const p1 = this.evalQuad(pa.nx, pa.ny, ctrl.cx, ctrl.cy, pb.nx, pb.ny, t1);
      gfx.beginPath();
      gfx.moveTo(p0.x, p0.y);
      gfx.lineTo(p1.x, p1.y);
      gfx.strokePath();
    }
  }

  private evalQuad(
    ax: number,
    ay: number,
    cx: number,
    cy: number,
    bx: number,
    by: number,
    t: number
  ): { x: number; y: number } {
    const u = 1 - t;
    const nx = u * u * ax + 2 * u * t * cx + t * t * bx;
    const ny = u * u * ay + 2 * u * t * cy + t * t * by;
    return this.toScreen(nx, ny);
  }

  private renderTradeRoutes(): void {
    this.routeGfx.clear();

    // Subtle iconic trade network lines
    const basePairs: [PortId, PortId][] = [
      ['kilwa', 'mombasa'],
      ['kilwa', 'sofala'],
      ['kilwa', 'aden'],
      ['kilwa', 'cambay'],
      ['kilwa', 'calicut'],
      ['mombasa', 'aden'],
      ['mombasa', 'muscat'],
      ['mombasa', 'calicut'],
      ['sofala', 'calicut'],
      ['aden', 'muscat'],
      ['muscat', 'cambay'],
      ['cambay', 'calicut'],
    ];
    for (const [a, b] of basePairs) {
      this.drawDashedQuadratic(this.routeGfx, a, b, 0xf6ecd9, 1.5, 0.28);
    }

    // Active dhow routes
    for (const dhow of this.sim.dhows) {
      if (dhow.status !== 'docked') {
        const col =
          dhow.windAlignment === 'tailwind'
            ? 0x52e0a5
            : dhow.windAlignment === 'headwind'
              ? 0xff7b66
              : 0xffd166;
        this.drawDashedQuadratic(this.routeGfx, dhow.originId, dhow.destId, col, 3, 0.75);
      }
    }

    // Preview route when dispatch drawer is open
    if (this.previewRoute) {
      const col =
        this.previewRoute.alignment === 'tailwind'
          ? 0x3ef0a0
          : this.previewRoute.alignment === 'headwind'
            ? 0xff5f4d
            : 0xffcf56;
      this.drawDashedQuadratic(
        this.routeGfx,
        this.previewRoute.originId,
        this.previewRoute.destId,
        col,
        4,
        0.95
      );
    }
  }

  private syncBeacons(): void {
    const pulse = 0.88 + 0.12 * Math.sin(this.elapsedTime * 5.2);
    for (const [pid, bv] of this.beaconVisuals) {
      const fuel = this.sim.beacons[pid];
      const frac = Math.max(0, Math.min(1, fuel / 100));
      const radius = (14 + 28 * frac + (this.sim.upgrades.lighthouse - 1) * 7) * this.uiScale * pulse;
      bv.glow.setRadius(radius);
      bv.glow.setFillStyle(fuel < 40 ? 0xff6b4a : 0xffca57, 0.08 + 0.3 * frac);
      bv.sprite.setAlpha(0.55 + 0.45 * frac);
      bv.fuelBarFill.setSize(Math.max(1, 28 * this.uiScale * frac), 3);
      bv.fuelBarFill.setFillStyle(fuel < 40 ? 0xff5a47 : 0xffd166, 1);
    }
  }

  private syncPorts(): void {
    for (const pid of PORT_LIST) {
      const pv = this.portVisuals.get(pid);
      if (!pv) continue;
      const dockedCount = this.sim.dhows.filter(
        (d) => d.status === 'docked' && d.portId === pid
      ).length;
      if (dockedCount > 0) {
        pv.dockedBadge.setText(`${dockedCount} Dhow${dockedCount > 1 ? 's' : ''}`);
        pv.dockedBadge.setVisible(true);
      } else {
        pv.dockedBadge.setVisible(false);
      }
    }
  }

  private syncStorms(dt: number): void {
    const activeIds = new Set(this.sim.storms.map((s) => s.id));
    for (const [id, sprite] of this.stormSprites) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.stormSprites.delete(id);
      }
    }

    for (const st of this.sim.storms) {
      let sprite = this.stormSprites.get(st.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, 'storm_cyclone').setDepth(12).setAlpha(0.86);
        this.stormSprites.set(st.id, sprite);
      }
      const { x, y } = this.toScreen(st.nx, st.ny);
      const size = Math.round(78 * this.uiScale);
      sprite.setPosition(x, y).setDisplaySize(size, size);
      sprite.rotation += dt * 1.15;
    }
  }

  private syncDhows(): void {
    this.wakeGfx.clear();

    for (const dhow of this.sim.dhows) {
      let dv = this.dhowVisuals.get(dhow.id);
      if (!dv) {
        const alertRing = this.add
          .circle(0, 0, 26, 0xff4d4d, 0.25)
          .setStrokeStyle(2.5, 0xff6b57, 0.95)
          .setDepth(13)
          .setVisible(false);

        const sprite = this.add
          .image(0, 0, 'dhow_ship')
          .setDepth(14)
          .setInteractive({ useHandCursor: true });

        sprite.on('pointerdown', () => {
          this.onDhowSelected?.(dhow.id);
        });

        const label = this.add
          .text(0, 0, dhow.name, {
            fontFamily: 'VarelaUI, sans-serif',
            fontSize: '11px',
            color: '#fff8e8',
            backgroundColor: 'rgba(11, 59, 73, 0.85)',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5, 0.5)
          .setDepth(15);

        dv = { id: dhow.id, sprite, alertRing, label };
        this.dhowVisuals.set(dhow.id, dv);
      }

      if (dhow.status === 'docked') {
        dv.sprite.setVisible(false);
        dv.alertRing.setVisible(false);
        dv.label.setVisible(false);
        continue;
      }

      const pos = this.sim.getDhowChartPos(dhow);
      const { x, y } = this.toScreen(pos.nx, pos.ny);
      const size = Math.round(52 * this.uiScale);

      dv.sprite.setVisible(true);
      dv.sprite.setPosition(x, y);
      dv.sprite.setDisplaySize(size, size);
      // Gentle ocean bob + facing along sea lane tangent
      const bob = Math.sin(this.elapsedTime * 4.5 + dhow.progress * 10) * 0.06;
      dv.sprite.setRotation(pos.angle + bob);

      // Subtle wake trail behind ship
      const backX = x - Math.cos(pos.angle) * (size * 0.42);
      const backY = y - Math.sin(pos.angle) * (size * 0.42);
      this.wakeGfx.lineStyle(2.5, 0xe8fffc, 0.55);
      this.wakeGfx.beginPath();
      this.wakeGfx.moveTo(x, y);
      this.wakeGfx.lineTo(backX, backY);
      this.wakeGfx.strokePath();

      dv.label.setVisible(true);
      dv.label.setPosition(x, y - size * 0.52);

      if (dhow.status === 'storm') {
        dv.alertRing.setVisible(true);
        dv.alertRing.setPosition(x, y);
        dv.alertRing.setRadius(size * (0.62 + 0.1 * Math.sin(this.elapsedTime * 8)));
      } else {
        dv.alertRing.setVisible(false);
      }
    }
  }
}
