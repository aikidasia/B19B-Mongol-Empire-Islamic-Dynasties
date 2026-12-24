import Phaser from 'phaser';
import { PORT_CAPACITY, totalUnits, type TradeSim } from '../sim/TradeSim';
import type { PortId, Vessel } from '../types';

const CHART_W = 2048;
const CHART_H = 1024;

interface Point {
  x: number;
  y: number;
}

// Geographically aligned normalized waypoints on red_sea_chart.png (2048x1024)
const ROUTES: Record<'dhow' | 'caravan' | 'riverboat', Point[]> = {
  dhow: [
    { x: 0.545 * CHART_W, y: 0.88 * CHART_H },
    { x: 0.495 * CHART_W, y: 0.78 * CHART_H },
    { x: 0.432 * CHART_W, y: 0.695 * CHART_H },
  ],
  caravan: [
    { x: 0.432 * CHART_W, y: 0.695 * CHART_H },
    { x: 0.365 * CHART_W, y: 0.655 * CHART_H },
    { x: 0.285 * CHART_W, y: 0.615 * CHART_H },
  ],
  riverboat: [
    { x: 0.285 * CHART_W, y: 0.615 * CHART_H },
    { x: 0.236 * CHART_W, y: 0.545 * CHART_H },
    { x: 0.214 * CHART_W, y: 0.460 * CHART_H },
    { x: 0.218 * CHART_W, y: 0.365 * CHART_H },
    { x: 0.232 * CHART_W, y: 0.285 * CHART_H },
    { x: 0.214 * CHART_W, y: 0.220 * CHART_H },
    { x: 0.178 * CHART_W, y: 0.198 * CHART_H },
  ],
};

const PORT_POS: Record<PortId, Point> = {
  aydhab: { x: 0.432 * CHART_W, y: 0.695 * CHART_H },
  qus: { x: 0.285 * CHART_W, y: 0.615 * CHART_H },
  alexandria: { x: 0.178 * CHART_W, y: 0.198 * CHART_H },
};

interface WindStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: TradeSim;
  private onPortClick!: (port: PortId) => void;

  private routeGraphics!: Phaser.GameObjects.Graphics;
  private windGraphics!: Phaser.GameObjects.Graphics;
  private pulseGraphics!: Phaser.GameObjects.Graphics;

  private portSprites = new Map<PortId, Phaser.GameObjects.Image>();
  private portBadges = new Map<PortId, Phaser.GameObjects.Text>();
  private vesselSprites = new Map<number, Phaser.GameObjects.Image>();
  private stormSprite!: Phaser.GameObjects.Image;

  private windStreaks: WindStreak[] = [];
  private animTime = 0;

  // Demo ambient vessels on Title screen
  private demoSprites: Phaser.GameObjects.Image[] = [];

  constructor(sim: TradeSim, onPortClick: (port: PortId) => void) {
    super({ key: 'MapScene' });
    this.sim = sim;
    this.onPortClick = onPortClick;
  }

  init(): void {
    this.portSprites.clear();
    this.portBadges.clear();
    this.vesselSprites.clear();
    this.demoSprites = [];
    this.animTime = 0;
  }

  preload(): void {
    this.load.image('chart_bg', 'assets/backgrounds/red_sea_chart.png');
    this.load.image('dhow', 'assets/sprites/dhow.png');
    this.load.image('caravan', 'assets/sprites/caravan.png');
    this.load.image('riverboat', 'assets/sprites/riverboat.png');
    this.load.image('port_aydhab', 'assets/sprites/port_aydhab.png');
    this.load.image('port_qus', 'assets/sprites/port_qus.png');
    this.load.image('port_alexandria', 'assets/sprites/port_alexandria.png');
    this.load.image('storm_cloud', 'assets/sprites/storm_cloud.png');
  }

  create(): void {
    // 1. Background maritime chart
    this.add.image(CHART_W / 2, CHART_H / 2, 'chart_bg').setDepth(0);

    // 2. Trade route lines + animated wind streams
    this.routeGraphics = this.add.graphics().setDepth(2);
    this.windGraphics = this.add.graphics().setDepth(3);
    this.pulseGraphics = this.add.graphics().setDepth(4);
    this.drawRoutes();

    // Initialize ambient Red Sea wind streaks
    this.windStreaks = [];
    for (let i = 0; i < 26; i++) {
      this.windStreaks.push({
        x: (0.38 + Math.random() * 0.24) * CHART_W,
        y: (0.55 + Math.random() * 0.43) * CHART_H,
        len: 28 + Math.random() * 34,
        speed: 45 + Math.random() * 40,
        alpha: 0.28 + Math.random() * 0.35,
      });
    }

    // 3. Interactive Ports
    this.createPortNode('aydhab', 'port_aydhab', 'AYDHAB', 'Red Sea Port');
    this.createPortNode('qus', 'port_qus', 'QUS', 'Nile Hub');
    this.createPortNode('alexandria', 'port_alexandria', 'ALEXANDRIA', 'Customhouse');

    // 4. Storm vortex sprite (hidden until a storm hits)
    const stormPt = this.samplePolyline(ROUTES.dhow, 0.52);
    this.stormSprite = this.add
      .image(stormPt.x, stormPt.y, 'storm_cloud')
      .setScale(0.72)
      .setAlpha(0)
      .setDepth(15);

    // 5. Demo ambient vessels for living title backdrop
    const demoDhow = this.add.image(0, 0, 'dhow').setScale(0.32).setDepth(10);
    const demoCaravan = this.add.image(0, 0, 'caravan').setScale(0.32).setDepth(10);
    const demoBoat = this.add.image(0, 0, 'riverboat').setScale(0.32).setDepth(10);
    this.demoSprites = [demoDhow, demoCaravan, demoBoat];

    // 6. Sim event hooks
    const onArrived = (payload: { vessel: Vessel; port: PortId; netDucats: number }) => {
      const pos = PORT_POS[payload.port];
      if (payload.port === 'alexandria' && payload.netDucats > 0) {
        this.spawnFloatingText(pos.x, pos.y - 54, `+${payload.netDucats} Ducats`, '#ffea94');
      } else if (payload.port === 'aydhab') {
        this.spawnFloatingText(pos.x, pos.y - 54, '+Spices Unloaded', '#d9f2ff');
      } else if (payload.port === 'qus') {
        this.spawnFloatingText(pos.x, pos.y - 54, '+Caravan Arrived', '#ffe2b8');
      }
    };

    this.sim.on('vesselArrived', onArrived);

    // 7. Responsive camera framing
    const handleResize = () => this.updateCameraFraming();
    this.updateCameraFraming();
    this.scale.on('resize', handleResize);

    this.events.once('shutdown', () => {
      this.scale.off('resize', handleResize);
      this.sim.off('vesselArrived', onArrived);
    });
  }

  private createPortNode(id: PortId, textureKey: string, title: string, subtitle: string): void {
    const pos = PORT_POS[id];
    const sprite = this.add
      .image(pos.x, pos.y, textureKey)
      .setScale(0.46)
      .setDepth(7)
      .setInteractive({ useHandCursor: true });

    sprite.on('pointerdown', () => {
      this.tweens.add({
        targets: sprite,
        scale: 0.52,
        duration: 90,
        yoyo: true,
        ease: 'Quad.easeOut',
      });
      this.onPortClick(id);
    });

    sprite.on('pointerover', () => sprite.setScale(0.49));
    sprite.on('pointerout', () => sprite.setScale(0.46));

    this.portSprites.set(id, sprite);

    // Diegetic brass nameplate below/beside port
    const labelOffsetX = id === 'aydhab' ? 74 : id === 'qus' ? -84 : 88;
    const labelOffsetY = id === 'alexandria' ? -10 : 8;

    const bg = this.add.graphics().setDepth(8);
    const pillW = 148;
    const pillH = 44;
    const bx = pos.x + labelOffsetX - pillW / 2;
    const by = pos.y + labelOffsetY - pillH / 2;

    bg.fillStyle(0x0f2c56, 0.9);
    bg.fillRoundedRect(bx, by, pillW, pillH, 9);
    bg.lineStyle(2, 0xd9a84e, 1);
    bg.strokeRoundedRect(bx, by, pillW, pillH, 9);

    this.add
      .text(pos.x + labelOffsetX, pos.y + labelOffsetY - 8, title, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#fff6dc',
      })
      .setOrigin(0.5)
      .setDepth(9);

    const stockText = this.add
      .text(pos.x + labelOffsetX, pos.y + labelOffsetY + 10, subtitle, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        color: '#f0c96e',
      })
      .setOrigin(0.5)
      .setDepth(9);

    this.portBadges.set(id, stockText);
  }

  private drawRoutes(): void {
    const g = this.routeGraphics;
    g.clear();

    // Leg 1: Red Sea Monsoon Dhow lane (cobalt-gold dashed)
    this.drawDashedPolyline(g, ROUTES.dhow, 0xf2cf7e, 4.5, 18, 12, 0.85);
    // Leg 2: Eastern Desert Camel Caravan track (ochre-ink dashed)
    this.drawDashedPolyline(g, ROUTES.caravan, 0x7c3e12, 4.5, 12, 10, 0.85);
    // Leg 3: Nile Riverboat channel (bright turquoise-gold dashed)
    this.drawDashedPolyline(g, ROUTES.riverboat, 0x79e2d0, 4.5, 16, 11, 0.88);
  }

  private drawDashedPolyline(
    g: Phaser.GameObjects.Graphics,
    pts: Point[],
    color: number,
    width: number,
    dashLen: number,
    gapLen: number,
    alpha: number
  ): void {
    g.lineStyle(width, color, alpha);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      const step = dashLen + gapLen;
      for (let d = 0; d < dist; d += step) {
        const t0 = d / dist;
        const t1 = Math.min(1, (d + dashLen) / dist);
        g.beginPath();
        g.moveTo(a.x + dx * t0, a.y + dy * t0);
        g.lineTo(a.x + dx * t1, a.y + dy * t1);
        g.strokePath();
      }
    }
  }

  private updateCameraFraming(): void {
    const cam = this.cameras.main;
    const vw = this.scale.width;
    const vh = this.scale.height;
    if (!cam || vw <= 0 || vh <= 0) return;

    const isPortrait = vh > vw;

    // Focus bounding box around the three-port trade corridor
    // Alexandria (0.178, 0.198) -> Qus (0.296, 0.682) -> Aydhab (0.458, 0.805) -> Indian Ocean entry (0.565, 0.96)
    if (isPortrait) {
      // Frame the corridor snugly on portrait phones, leaving top/bottom room for HUD
      const focusW = CHART_W * 0.54;
      const focusH = CHART_H * 0.94;
      const zoom = Math.min(vw / focusW, (vh * 0.72) / focusH);
      cam.setZoom(Math.max(0.42, Math.min(1.15, zoom)));
      cam.centerOn(CHART_W * 0.36, CHART_H * 0.56);
    } else {
      // Desktop & landscape phone: show generous sunlit chart with corridor centered slightly left of wind dial
      const focusW = CHART_W * 0.76;
      const focusH = CHART_H * 0.96;
      const zoom = Math.max(vw / CHART_W, Math.min(vw / focusW, vh / focusH));
      cam.setZoom(Math.max(0.55, Math.min(1.4, zoom)));
      cam.centerOn(CHART_W * 0.43, CHART_H * 0.53);
    }
  }

  private samplePolyline(pts: Point[], t: number): { x: number; y: number; dx: number; dy: number } {
    const clamped = Math.max(0, Math.min(1, t));
    let totalLen = 0;
    const segLens: number[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
      segLens.push(len);
      totalLen += len;
    }
    let target = clamped * totalLen;
    for (let i = 0; i < segLens.length; i++) {
      if (target <= segLens[i] || i === segLens.length - 1) {
        const localT = segLens[i] > 0 ? target / segLens[i] : 0;
        const a = pts[i];
        const b = pts[i + 1];
        return {
          x: a.x + (b.x - a.x) * localT,
          y: a.y + (b.y - a.y) * localT,
          dx: b.x - a.x,
          dy: b.y - a.y,
        };
      }
      target -= segLens[i];
    }
    const last = pts[pts.length - 1];
    return { x: last.x, y: last.y, dx: 0, dy: -1 };
  }

  private spawnFloatingText(x: number, y: number, label: string, color: string): void {
    const txt = this.add
      .text(x, y, label, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '18px',
        fontStyle: 'bold',
        color,
        stroke: '#0f2c56',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(20);

    this.tweens.add({
      targets: txt,
      y: y - 48,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.animTime += dt;

    // Step simulation
    this.sim.step(dt);

    // Animate wind currents over the Red Sea
    this.updateWindStreaks(dt);

    // Update port stock labels & tutorial highlight ring
    this.updatePortVisuals();

    // Update vessels (or demo vessels on Title screen)
    if (this.sim.screen === 'title') {
      this.updateDemoVessels();
    } else {
      for (const ds of this.demoSprites) ds.setVisible(false);
      this.syncVessels();
    }

    // Update storm vortex
    if (this.sim.activeStorm) {
      this.stormSprite.setAlpha(0.92);
      this.stormSprite.rotation += dt * 1.4;
      const s = 0.72 + Math.sin(this.animTime * 4) * 0.05;
      this.stormSprite.setScale(s);
    } else {
      this.stormSprite.setAlpha(0);
    }
  }

  private updateWindStreaks(dt: number): void {
    const g = this.windGraphics;
    g.clear();
    const rad = Phaser.Math.DegToRad(this.sim.monsoon.directionDeg - 90);
    const vx = Math.cos(rad);
    const vy = Math.sin(rad);
    const speedFactor = this.sim.monsoon.speedMultiplier;
    const color = this.sim.monsoon.phase === 'SW_MONSOON' ? 0x9bf0e1 : 0xf4cf82;

    for (const st of this.windStreaks) {
      st.x += vx * st.speed * speedFactor * dt;
      st.y += vy * st.speed * speedFactor * dt;

      // Wrap inside Red Sea corridor box
      if (st.x < CHART_W * 0.36) st.x = CHART_W * 0.62;
      if (st.x > CHART_W * 0.62) st.x = CHART_W * 0.36;
      if (st.y < CHART_H * 0.52) st.y = CHART_H * 0.97;
      if (st.y > CHART_H * 0.97) st.y = CHART_H * 0.52;

      g.lineStyle(2.5, color, st.alpha);
      g.beginPath();
      g.moveTo(st.x, st.y);
      g.lineTo(st.x - vx * st.len, st.y - vy * st.len);
      g.strokePath();
    }
  }

  private updatePortVisuals(): void {
    const aydhabTot = totalUnits(this.sim.stock.aydhab);
    const qusTot = totalUnits(this.sim.stock.qus);

    this.portBadges.get('aydhab')?.setText(`${aydhabTot}/${PORT_CAPACITY} crates`);
    this.portBadges.get('qus')?.setText(`${qusTot}/${PORT_CAPACITY} crates`);
    this.portBadges.get('alexandria')?.setText(`${this.sim.stock.alexandriaClearedSeason} cleared`);

    // Draw tutorial target pulse on map port
    const pg = this.pulseGraphics;
    pg.clear();
    if (this.sim.screen === 'playing' && !this.sim.tutorialDone) {
      let targetPort: PortId | null = null;
      if (this.sim.tutorialStep === 1) targetPort = 'aydhab';
      else if (this.sim.tutorialStep === 2) targetPort = 'aydhab';
      else if (this.sim.tutorialStep === 3) targetPort = 'qus';
      else if (this.sim.tutorialStep === 4) targetPort = 'alexandria';

      if (targetPort) {
        const pos = PORT_POS[targetPort];
        const r = 64 + Math.sin(this.animTime * 5) * 9;
        pg.lineStyle(4, 0xffdf73, 0.9);
        pg.strokeCircle(pos.x, pos.y, r);
      }
    }
  }

  private updateDemoVessels(): void {
    const [dhow, caravan, boat] = this.demoSprites;
    if (!dhow || !caravan || !boat) return;
    dhow.setVisible(true);
    caravan.setVisible(true);
    boat.setVisible(true);

    const p1 = this.samplePolyline(ROUTES.dhow, (this.animTime * 0.12) % 1);
    dhow.setPosition(p1.x, p1.y);
    dhow.setRotation(Math.atan2(p1.dy, p1.dx) + Math.PI / 2);

    const p2 = this.samplePolyline(ROUTES.caravan, (this.animTime * 0.14 + 0.3) % 1);
    caravan.setPosition(p2.x, p2.y + Math.sin(this.animTime * 7) * 2.5);

    const p3 = this.samplePolyline(ROUTES.riverboat, (this.animTime * 0.1 + 0.6) % 1);
    boat.setPosition(p3.x, p3.y);
    boat.setRotation(Math.atan2(p3.dy, p3.dx) + Math.PI / 2);
  }

  private syncVessels(): void {
    const activeIds = new Set<number>();

    for (const v of this.sim.vessels) {
      activeIds.add(v.id);
      let sprite = this.vesselSprites.get(v.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, v.kind).setScale(0.32).setDepth(12);
        this.vesselSprites.set(v.id, sprite);
      }

      const pt = this.samplePolyline(ROUTES[v.kind], v.progress);
      if (v.kind === 'caravan') {
        sprite.setPosition(pt.x, pt.y + Math.sin(this.animTime * 9 + v.id) * 2.8);
        sprite.setRotation(Math.atan2(pt.dy, pt.dx) - Math.PI); // caravan faces left natively
      } else {
        sprite.setPosition(pt.x, pt.y);
        sprite.setRotation(Math.atan2(pt.dy, pt.dx) + Math.PI / 2); // dhow & riverboat face up natively
      }
    }

    for (const [id, sprite] of this.vesselSprites.entries()) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.vesselSprites.delete(id);
      }
    }
  }
}
