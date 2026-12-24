import Phaser from 'phaser';
import {
  findSeaLane,
  getConnectedPortIds,
  LANDMASSES,
  PORT_MAP,
  PORTS,
  SEA_LANES,
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from '../data/ports';
import { GameSimulation, getMonsoonInfo } from '../systems/simulation';
import { PortData, SeaLane } from '../types';

interface WindParticle {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  phase: number;
}

interface PortNodeVisual {
  port: PortData;
  container: Phaser.GameObjects.Container;
  outerRing: Phaser.GameObjects.Arc;
  innerDot: Phaser.GameObjects.Arc;
  sealIcon: Phaser.GameObjects.Image;
  pulseRing: Phaser.GameObjects.Arc;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
}

export class ChartScene extends Phaser.Scene {
  private sim!: GameSimulation;
  private portNodes = new Map<string, PortNodeVisual>();
  private lanesGraphics!: Phaser.GameObjects.Graphics;
  private windGraphics!: Phaser.GameObjects.Graphics;
  private wakeGraphics!: Phaser.GameObjects.Graphics;
  private shipSprite!: Phaser.GameObjects.Image;
  private shipMarker!: Phaser.GameObjects.Arc;
  private windParticles: WindParticle[] = [];
  private wakeTrail: Array<{ x: number; y: number; alpha: number }> = [];

  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;
  private dragMoved = false;
  private bobTime = 0;
  private stateListener?: () => void;
  private resizeListener?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'ChartScene' });
  }

  public bindSimulation(sim: GameSimulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('silk_chart_bg', 'assets/backgrounds/silk_chart_bg.png');
    this.load.image('treasure_ship', 'assets/sprites/treasure_ship.png');
    this.load.image('compass_rose', 'assets/sprites/compass_rose.png');
    this.load.image('vermilion_seal', 'assets/sprites/vermilion_seal.png');
  }

  public create(): void {
    this.portNodes.clear();
    this.wakeTrail = [];
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;
    this.bobTime = 0;

    // 1. Aged silk parchment chart base
    const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'silk_chart_bg');
    bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
    bg.setDepth(0);

    // Subtle Ming celadon-teal ocean watercolor wash so sea vs. parchment land reads crisply
    const seaTint = this.add.rectangle(
      WORLD_WIDTH / 2,
      WORLD_HEIGHT / 2,
      WORLD_WIDTH,
      WORLD_HEIGHT,
      0x4e847c,
      0.27,
    );
    seaTint.setDepth(1);

    // 2. Decorative rhumb lines & Ming compass roses
    this.drawRhumbLinesAndCompasses();

    // 3. Ink-wash landmasses & region calligraphy
    this.drawLandmasses();

    // 4. Dynamic graphics layers
    this.windGraphics = this.add.graphics().setDepth(5);
    this.lanesGraphics = this.add.graphics().setDepth(6);
    this.wakeGraphics = this.add.graphics().setDepth(8);

    // Seed animated monsoon wind streamlines across the ocean latitudes
    this.windParticles = [];
    for (let i = 0; i < 64; i++) {
      this.windParticles.push({
        x: Math.random() * WORLD_WIDTH,
        y: 520 + Math.random() * (WORLD_HEIGHT - 580),
        len: 36 + Math.random() * 44,
        speed: 38 + Math.random() * 34,
        alpha: 0.18 + Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 5. All 32 interactive port nodes
    this.createPortNodes();

    // 6. Animated Treasure Fleet token
    const startPort = PORT_MAP[this.sim.state.currentPortId] ?? PORTS[0];
    this.shipMarker = this.add
      .circle(startPort.x, startPort.y + 8, 22, 0xb82e24, 0.22)
      .setStrokeStyle(2, 0xb82e24, 0.85)
      .setDepth(13);

    this.shipSprite = this.add
      .image(startPort.x, startPort.y - 10, 'treasure_ship')
      .setScale(0.36)
      .setFlipX(true) // Initially facing West from Nanjing toward Indian Ocean
      .setDepth(15);

    // 7. Camera setup & smooth pan/zoom controls
    const cam = this.cameras.main;
    cam.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    this.applyResponsiveZoom(this.scale.width, this.scale.height);
    this.centerOnPort('fuzhou', true);

    this.setupCameraInput();

    // 8. Sync listeners
    this.stateListener = () => this.refreshChartVisuals();
    this.sim.on('stateChanged', this.stateListener);

    this.resizeListener = (gameSize: Phaser.Structs.Size) => {
      this.applyResponsiveZoom(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeListener);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.stateListener) this.sim.off('stateChanged', this.stateListener);
      if (this.resizeListener) this.scale.off('resize', this.resizeListener);
    });

    this.refreshChartVisuals();
  }

  private drawRhumbLinesAndCompasses(): void {
    const g = this.add.graphics().setDepth(2);
    const centers = [
      { x: 1475, y: 1030, r: 95 },
      { x: 850, y: 890, r: 105 },
    ];

    g.lineStyle(1, 0x5c432e, 0.14);
    for (const c of centers) {
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2;
        g.beginPath();
        g.moveTo(c.x, c.y);
        g.lineTo(c.x + Math.cos(angle) * 1800, c.y + Math.sin(angle) * 1800);
        g.strokePath();
      }
      const rose = this.add.image(c.x, c.y, 'compass_rose').setDepth(3);
      rose.setDisplaySize(c.r * 2, c.r * 2);
      rose.setAlpha(0.68);
    }

    // Subtle longitude/latitude grid hairlines
    g.lineStyle(1, 0x5c432e, 0.08);
    for (let x = 200; x < WORLD_WIDTH; x += 260) {
      g.lineBetween(x, 0, x, WORLD_HEIGHT);
    }
    for (let y = 200; y < WORLD_HEIGHT; y += 220) {
      g.lineBetween(0, y, WORLD_WIDTH, y);
    }
  }

  private drawLandmasses(): void {
    const g = this.add.graphics().setDepth(4);

    for (const land of LANDMASSES) {
      const pts = land.points.map(([x, y]) => new Phaser.Math.Vector2(x, y));

      // Soft coastal watercolor halo
      g.lineStyle(14, 0x4b7770, 0.14);
      g.strokePoints(pts, true);

      // Aged warm parchment-ochre landmass fill
      g.fillStyle(0xe8d5ad, 0.96);
      g.fillPoints(pts, true);

      // Crisp Ming ink-wash coastline outline
      g.lineStyle(2.5, 0x432f21, 0.82);
      g.strokePoints(pts, true);

      // Subtle inner ink highlight
      g.lineStyle(1, 0x8f6b47, 0.34);
      g.strokePoints(pts, true);

      if (land.labelPos) {
        this.add
          .text(land.labelPos.x, land.labelPos.y, land.name, {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '20px',
            fontStyle: 'bold',
            color: '#5a402c',
            letterSpacing: 4,
          })
          .setOrigin(0.5)
          .setAlpha(0.72)
          .setDepth(5);
      }
    }

    // Add Indochina label & subtle ink-wash mountain arcs on continents
    this.add
      .text(1845, 535, 'INDOCHINA & SIAM', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#5a402c',
        letterSpacing: 3,
      })
      .setOrigin(0.5)
      .setAlpha(0.68)
      .setDepth(5);

    const mountainClusters: Array<[number, number]> = [
      [2160, 290], [2280, 260], [1820, 410], [1220, 290], [1160, 500],
      [620, 220], [540, 430], [190, 680], [160, 940],
    ];
    g.lineStyle(1.6, 0x6b5038, 0.34);
    for (const [mx, my] of mountainClusters) {
      g.beginPath();
      g.moveTo(mx - 36, my + 12);
      g.lineTo(mx - 14, my - 12);
      g.lineTo(mx + 4, my + 6);
      g.lineTo(mx + 22, my - 16);
      g.lineTo(mx + 44, my + 12);
      g.strokePath();
    }

    // Ocean calligraphy labels
    const seas = [
      { x: 2150, y: 740, text: 'SOUTH CHINA SEA' },
      { x: 1410, y: 675, text: 'BAY OF BENGAL' },
      { x: 875, y: 660, text: 'ARABIAN SEA' },
      { x: 1050, y: 1120, text: 'WESTERN INDIAN OCEAN' },
    ];
    for (const s of seas) {
      this.add
        .text(s.x, s.y, s.text, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '18px',
          fontStyle: 'italic',
          color: '#254a44',
        })
        .setOrigin(0.5)
        .setAlpha(0.66)
        .setDepth(5);
    }
  }

  private createPortNodes(): void {
    for (const port of PORTS) {
      const container = this.add.container(port.x, port.y).setDepth(10);

      const pulseRing = this.add
        .circle(0, 0, 18, 0xb82e24, 0.16)
        .setStrokeStyle(2, 0xb82e24, 0.85)
        .setVisible(false);

      const waterColor =
        port.water === 'abundant'
          ? 0x286a62
          : port.water === 'moderate'
            ? 0xb88428
            : 0xb82e24;

      const radius = port.isHome || port.isMajorHub || port.hasTributeSeal ? 10 : 7.5;
      const outerRing = this.add
        .circle(0, 0, radius, 0xf7ebd2, 1)
        .setStrokeStyle(2.8, waterColor, 1);

      const innerDot = this.add.circle(0, 0, radius * 0.48, waterColor, 1);

      // Vermilion chop seal stamp (visible when tribute seal is collected!)
      const sealIcon = this.add
        .image(15, -14, 'vermilion_seal')
        .setDisplaySize(22, 22)
        .setVisible(false);

      // Legible ink nameplate
      const labelY = port.y > 1050 ? -22 : 20;
      const labelText = this.add
        .text(0, labelY, port.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: port.isMajorHub || port.isHome || port.isEastAfricaGoal ? '14px' : '12.5px',
          fontStyle: port.isMajorHub || port.isHome ? 'bold' : 'normal',
          color: '#2b1d14',
        })
        .setOrigin(0.5);

      const labelBg = this.add
        .rectangle(0, labelY, labelText.width + 10, labelText.height + 3, 0xf6ebd4, 0.88)
        .setStrokeStyle(1, 0x5c432e, 0.34);

      container.add([pulseRing, outerRing, innerDot, sealIcon, labelBg, labelText]);

      // Generous interactive hit area for touch and mouse
      const hitZone = this.add
        .circle(0, 0, 24, 0xffffff, 0.001)
        .setInteractive({ useHandCursor: true });
      container.add(hitZone);

      hitZone.on('pointerup', () => {
        if (this.dragMoved) return;
        this.sim.selectPort(port.id);
      });

      this.portNodes.set(port.id, {
        port,
        container,
        outerRing,
        innerDot,
        sealIcon,
        pulseRing,
        labelBg,
        labelText,
      });
    }
  }

  private setupCameraInput(): void {
    const cam = this.cameras.main;

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartX = cam.scrollX;
      this.camStartY = cam.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const dx = pointer.x - this.dragStartX;
      const dy = pointer.y - this.dragStartY;
      if (Math.hypot(dx, dy) > 8) {
        this.dragMoved = true;
      }
      if (this.dragMoved) {
        cam.scrollX = this.camStartX - dx / cam.zoom;
        cam.scrollY = this.camStartY - dy / cam.zoom;
      }
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    this.input.on(
      'wheel',
      (_pointer: Phaser.Input.Pointer, _gos: unknown, _dx: number, deltaY: number) => {
        const step = deltaY > 0 ? -0.1 : 0.1;
        this.zoomBy(step);
      },
    );
  }

  private applyResponsiveZoom(width: number, height: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const minFit = Math.max(width / WORLD_WIDTH, height / WORLD_HEIGHT);
    const defaultZoom = width < 760 ? Math.max(minFit, 0.65) : Math.max(minFit, 0.72);
    cam.setZoom(Phaser.Math.Clamp(defaultZoom, Math.max(0.45, minFit), 1.55));
  }

  public zoomBy(delta: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const minFit = Math.max(this.scale.width / WORLD_WIDTH, this.scale.height / WORLD_HEIGHT);
    const next = Phaser.Math.Clamp(cam.zoom + delta, Math.max(0.45, minFit), 1.6);
    cam.zoomTo(next, 180, 'Sine.easeOut');
  }

  public centerOnPort(portId: string, instant = false): void {
    const port = PORT_MAP[portId];
    const cam = this.cameras.main;
    if (!port || !cam) return;
    // Slight rightward target offset shifts the port left of the right-hand Port Drawer
    const offsetX = this.scale.width >= 760 ? 180 : 0;
    const offsetY = 120;
    if (instant) {
      cam.centerOn(port.x + offsetX, port.y + offsetY);
    } else {
      cam.pan(port.x + offsetX, port.y + offsetY, 420, 'Sine.easeInOut');
    }
  }

  public centerOnFleet(): void {
    const cam = this.cameras.main;
    if (!cam || !this.shipSprite) return;
    cam.pan(this.shipSprite.x, this.shipSprite.y, 380, 'Sine.easeInOut');
  }

  public getShipPosition(): { x: number; y: number } {
    return {
      x: Math.round(this.shipSprite?.x ?? 0),
      y: Math.round(this.shipSprite?.y ?? 0),
    };
  }

  private getCurvePoints(lane: SeaLane): Phaser.Curves.QuadraticBezier {
    const a = PORT_MAP[lane.from];
    const b = PORT_MAP[lane.to];
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.max(1, Math.hypot(dx, dy));
    const offset = lane.curveOffset ?? 20;
    const cx = mx - (dy / len) * offset;
    const cy = my + (dx / len) * offset;
    return new Phaser.Curves.QuadraticBezier(
      new Phaser.Math.Vector2(a.x, a.y),
      new Phaser.Math.Vector2(cx, cy),
      new Phaser.Math.Vector2(b.x, b.y),
    );
  }

  public refreshChartVisuals(): void {
    if (!this.lanesGraphics || !this.sim) return;
    const st = this.sim.state;
    const connected = new Set(getConnectedPortIds(st.currentPortId));

    // Redraw sea lanes
    this.lanesGraphics.clear();
    for (const lane of SEA_LANES) {
      const curve = this.getCurvePoints(lane);
      const isReachable =
        lane.from === st.currentPortId || lane.to === st.currentPortId;
      const isSelectedPreview =
        isReachable &&
        (lane.from === st.selectedPortId || lane.to === st.selectedPortId);
      const isActiveVoyage =
        st.activeVoyage &&
        ((lane.from === st.activeVoyage.fromId && lane.to === st.activeVoyage.toId) ||
          (lane.to === st.activeVoyage.fromId && lane.from === st.activeVoyage.toId));

      if (isActiveVoyage || isSelectedPreview) {
        this.lanesGraphics.lineStyle(3.6, 0xb82e24, 0.85);
      } else if (isReachable) {
        this.lanesGraphics.lineStyle(2.4, 0x286a62, 0.62);
      } else {
        this.lanesGraphics.lineStyle(1.4, 0x5c432e, 0.28);
      }

      // Draw dotted/dashed nautical line along curve
      const pts = curve.getPoints(22);
      for (let i = 0; i < pts.length - 1; i++) {
        if (!isActiveVoyage && !isSelectedPreview && i % 2 === 1) continue;
        this.lanesGraphics.lineBetween(pts[i].x, pts[i].y, pts[i + 1].x, pts[i + 1].y);
      }
    }

    // Update port node states
    for (const [id, node] of this.portNodes) {
      const isSelected = id === st.selectedPortId;
      const isCurrent = id === st.currentPortId;
      const isSealed = st.tributeSeals.includes(id);
      const isTutorialTarget =
        st.tutorialStep === 1 && (id === 'fuzhou' || id === 'taicang');

      node.sealIcon.setVisible(isSealed);
      node.pulseRing.setVisible(isSelected || isTutorialTarget);
      node.outerRing.setFillStyle(
        isCurrent ? 0xf9d88c : isSelected ? 0xfce7e1 : 0xf7ebd2,
        1,
      );

      if (isSelected || isCurrent || connected.has(id)) {
        node.labelBg.setAlpha(0.95);
        node.labelText.setAlpha(1);
      } else {
        node.labelBg.setAlpha(0.76);
        node.labelText.setAlpha(0.84);
      }
    }

    // Sync ship position when docked
    if (!st.activeVoyage) {
      const p = PORT_MAP[st.currentPortId];
      if (p) {
        this.shipSprite.setPosition(p.x, p.y - 10);
        this.shipMarker.setPosition(p.x, p.y + 6);
      }
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.bobTime += dt;

    // Advance simulation clock
    this.sim.update(dt);

    // Update animated monsoon wind streams
    this.updateWindParticles(dt);

    // Animate Treasure Ship along active sea lane or gentle harbor bob
    const v = this.sim.state.activeVoyage;
    if (v) {
      const lane = findSeaLane(v.fromId, v.toId);
      if (lane) {
        const curve = this.getCurvePoints(lane);
        const t = lane.from === v.fromId ? v.progress : 1 - v.progress;
        const pos = curve.getPoint(Phaser.Math.Clamp(t, 0, 1));
        const prevX = this.shipSprite.x;
        const bob = Math.sin(this.bobTime * 5.2) * 2.5;
        this.shipSprite.setPosition(pos.x, pos.y - 10 + bob);
        this.shipMarker.setPosition(pos.x, pos.y + 6);

        if (Math.abs(pos.x - prevX) > 0.05) {
          this.shipSprite.setFlipX(pos.x < prevX);
        }

        // Add wake trail dot
        if (Math.random() < 0.45) {
          this.wakeTrail.push({ x: pos.x, y: pos.y + 4, alpha: 0.55 });
        }
      }
    } else {
      const p = PORT_MAP[this.sim.state.currentPortId];
      if (p) {
        const bob = Math.sin(this.bobTime * 2.6) * 2.2;
        this.shipSprite.setPosition(p.x, p.y - 10 + bob);
        this.shipMarker.setPosition(p.x, p.y + 6);
      }
    }

    // Pulse selected port ring
    const pulseScale = 1 + Math.sin(this.bobTime * 4.2) * 0.16;
    const selNode = this.portNodes.get(this.sim.state.selectedPortId);
    if (selNode) {
      selNode.pulseRing.setScale(pulseScale);
    }

    // Render wake ripples
    this.wakeGraphics.clear();
    for (let i = this.wakeTrail.length - 1; i >= 0; i--) {
      const w = this.wakeTrail[i];
      w.alpha -= dt * 0.55;
      if (w.alpha <= 0) {
        this.wakeTrail.splice(i, 1);
      } else {
        this.wakeGraphics.fillStyle(0xffffff, w.alpha * 0.65);
        this.wakeGraphics.fillCircle(w.x, w.y, 3.2);
      }
    }
  }

  private updateWindParticles(dt: number): void {
    const monsoon = getMonsoonInfo(this.sim.state.month);
    const color =
      monsoon.type === 'NE_MONSOON'
        ? 0x266c66
        : monsoon.type === 'SW_MONSOON'
          ? 0xb87c24
          : 0x7b6a56;

    this.windGraphics.clear();
    for (const p of this.windParticles) {
      const vx = monsoon.type === 'TRANSITION' ? Math.cos(this.bobTime + p.phase) * 14 : monsoon.vx * p.speed;
      const vy = monsoon.type === 'TRANSITION' ? Math.sin(this.bobTime + p.phase) * 14 : monsoon.vy * p.speed;

      p.x += vx * dt;
      p.y += vy * dt;

      if (p.x < 80) p.x = WORLD_WIDTH - 80;
      if (p.x > WORLD_WIDTH - 80) p.x = 80;
      if (p.y < 500) p.y = WORLD_HEIGHT - 60;
      if (p.y > WORLD_HEIGHT - 60) p.y = 500;

      const tailX = p.x - (monsoon.type === 'TRANSITION' ? 14 : monsoon.vx * p.len);
      const tailY = p.y - (monsoon.type === 'TRANSITION' ? 8 : monsoon.vy * p.len);

      this.windGraphics.lineStyle(2, color, p.alpha);
      this.windGraphics.lineBetween(tailX, tailY, p.x, p.y);
      // Small directional arrowhead tip
      this.windGraphics.fillStyle(color, p.alpha * 1.2);
      this.windGraphics.fillCircle(p.x, p.y, 2.1);
    }
  }
}
