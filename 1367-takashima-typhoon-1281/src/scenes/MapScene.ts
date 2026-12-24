import Phaser from 'phaser';
import { WORLD_HEIGHT, WORLD_WIDTH } from '../data/concepts';
import { FleetSimulation } from '../simulation/fleetSim';
import {
  getCurrentVector,
  getTyphoonEyePosition,
  getWaterDepth,
  getWindVector,
  ISLAND_CENTER,
  ISLAND_DISPLAY_SIZE,
  SHOAL_ZONES
} from '../simulation/mapModel';
import { ShipEntity } from '../types';

interface ShipVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
  barBg: Phaser.GameObjects.Rectangle;
  barFill: Phaser.GameObjects.Rectangle;
  label: Phaser.GameObjects.Text;
  warnLabel: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private sim!: FleetSimulation;
  private weatherGraphics!: Phaser.GameObjects.Graphics;
  private vectorGraphics!: Phaser.GameObjects.Graphics;
  private cloudGraphics!: Phaser.GameObjects.Graphics;
  private compassSprite!: Phaser.GameObjects.Image;
  private isobarLabels: Phaser.GameObjects.Text[] = [];
  private shipVisuals = new Map<string, ShipVisual>();
  private visualTime = 0;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private onReadyCallback?: () => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSimulation(sim: FleetSimulation, onReady?: () => void): void {
    this.sim = sim;
    this.onReadyCallback = onReady;
  }

  public preload(): void {
    this.load.image('river_craft', 'assets/sprites/river_craft.png');
    this.load.image('seagoing_ship', 'assets/sprites/seagoing_ship.png');
    this.load.image('takashima_island', 'assets/sprites/takashima_island.png');
    this.load.image('compass_rose', 'assets/sprites/compass_rose.png');
  }

  public create(): void {
    this.visualTime = 0;
    this.shipVisuals.clear();
    this.isobarLabels = [];

    // 1. Build cached bathymetry & coastal shoal chart texture once
    this.ensureChartTexture();
    this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'chart_bg').setDepth(0);

    // 2. Dynamic weather & shelter overlays
    this.weatherGraphics = this.add.graphics().setDepth(2);

    // 3. Takashima Island sprite positioned over its bathymetry shelf
    this.add
      .image(ISLAND_CENTER.x, ISLAND_CENTER.y, 'takashima_island')
      .setDisplaySize(ISLAND_DISPLAY_SIZE, ISLAND_DISPLAY_SIZE)
      .setDepth(4);

    // Map landmark labels
    this.add
      .text(ISLAND_CENTER.x - 16, ISLAND_CENTER.y + 18, 'TAKASHIMA\nISLAND', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#edf6f9',
        align: 'center',
        stroke: '#071022',
        strokeThickness: 4
      })
      .setOrigin(0.5)
      .setDepth(5);

    this.add
      .text(588, 308, 'LEEWARD\nSHELTER COVE\n(5-7m)', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#6fffe9',
        align: 'center',
        stroke: '#071022',
        strokeThickness: 3
      })
      .setOrigin(0.5)
      .setDepth(5);

    this.add
      .text(790, 165, 'DEEP CHANNEL\n(14-20m)', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#8ecae6',
        align: 'center',
        stroke: '#071022',
        strokeThickness: 3
      })
      .setOrigin(0.5)
      .setDepth(5);

    this.add
      .text(1130, 520, 'KYUSHU\nCOAST', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#d8e2dc',
        align: 'center',
        stroke: '#071022',
        strokeThickness: 4
      })
      .setOrigin(0.5)
      .setDepth(5);

    for (const s of SHOAL_ZONES) {
      this.add
        .text(s.x, s.y, s.label, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          color: '#f4a261',
          stroke: '#071022',
          strokeThickness: 3
        })
        .setOrigin(0.5)
        .setDepth(5);
    }

    // 4. Wind vectors, current streamlines, and ship drift vectors
    this.vectorGraphics = this.add.graphics().setDepth(6);

    // 5. Ship sprites
    this.createShipVisuals();

    // 6. Storm cloud obscuration layer (Phase 3)
    this.cloudGraphics = this.add.graphics().setDepth(12);

    // 7. Isobar hPa labels pool
    for (let i = 0; i < 6; i++) {
      const txt = this.add
        .text(0, 0, '', {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '11px',
          color: '#7ef2ef',
          backgroundColor: 'rgba(11, 19, 43, 0.72)',
          padding: { x: 4, y: 2 }
        })
        .setOrigin(0.5)
        .setDepth(13);
      this.isobarLabels.push(txt);
    }

    // 8. Nautical Compass Rose in top-right chart corner (rotates when magnetic drift occurs)
    this.compassSprite = this.add
      .image(WORLD_WIDTH - 86, 118, 'compass_rose')
      .setDisplaySize(96, 96)
      .setAlpha(0.9)
      .setDepth(14);

    // Responsive camera layout
    this.layoutCamera(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    this.onReadyCallback?.();
  }

  private ensureChartTexture(): void {
    if (this.textures.exists('chart_bg')) return;

    const canvasTex = this.textures.createCanvas('chart_bg', WORLD_WIDTH, WORLD_HEIGHT);
    if (!canvasTex) return;
    const ctx = canvasTex.getContext();

    // Deep indigo ocean gradient
    const bgGrad = ctx.createLinearGradient(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    bgGrad.addColorStop(0, '#091126');
    bgGrad.addColorStop(0.5, '#0f1c3a');
    bgGrad.addColorStop(1, '#162849');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    // Bathymetry depth contours (smooth 4px sampling for crisp nautical chart aesthetic)
    const step = 4;
    for (let y = 0; y < WORLD_HEIGHT; y += step) {
      for (let x = 0; x < WORLD_WIDTH; x += step) {
        const d = getWaterDepth(x + step * 0.5, y + step * 0.5);
        if (d <= 0.1) continue;
        if (d < 4.5) {
          ctx.fillStyle = 'rgba(244, 162, 97, 0.18)';
          ctx.fillRect(x, y, step, step);
        } else if (d < 7.5) {
          ctx.fillStyle = 'rgba(91, 192, 190, 0.15)';
          ctx.fillRect(x, y, step, step);
        } else if (d < 11.5) {
          ctx.fillStyle = 'rgba(58, 80, 107, 0.14)';
          ctx.fillRect(x, y, step, step);
        }
      }
    }

    // Draw crisp dashed shoal contour rings around named shoals
    for (const s of SHOAL_ZONES) {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(s.x, s.y, s.rx, s.ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(244, 162, 97, 0.58)';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([6, 5]);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(s.x, s.y, s.rx * 0.62, s.ry * 0.62, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(231, 111, 81, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([3, 4]);
      ctx.stroke();
      ctx.restore();
    }

    // Kyushu mainland coastline polygon on far east/southeast
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(1110, 0);
    ctx.lineTo(WORLD_WIDTH, 0);
    ctx.lineTo(WORLD_WIDTH, WORLD_HEIGHT);
    ctx.lineTo(940, WORLD_HEIGHT);
    ctx.quadraticCurveTo(1010, 580, 1045, 420);
    ctx.quadraticCurveTo(1080, 260, 1098, 120);
    ctx.closePath();
    ctx.fillStyle = '#1b2d42';
    ctx.fill();
    ctx.strokeStyle = '#5bc0be';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.restore();

    // Nautical chart latitude/longitude graticule lines
    ctx.save();
    ctx.strokeStyle = 'rgba(126, 242, 239, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 100; x < WORLD_WIDTH; x += 100) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, WORLD_HEIGHT);
      ctx.stroke();
    }
    for (let y = 100; y < WORLD_HEIGHT; y += 100) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(WORLD_WIDTH, y);
      ctx.stroke();
    }
    ctx.restore();

    canvasTex.refresh();
  }

  private createShipVisuals(): void {
    for (const ship of this.sim.ships) {
      const container = this.add.container(ship.x, ship.y).setDepth(9);

      const ring = this.add.circle(0, 0, 26, 0x6fffe9, 0.08).setStrokeStyle(2, 0x6fffe9, 0.9);
      ring.setVisible(false);

      const texKey = ship.hullType === 'river_craft' ? 'river_craft' : 'seagoing_ship';
      const sprite = this.add.image(0, 0, texKey);
      // Distinct silhouette proportions: river craft wider, seagoing ship sleeker
      if (ship.hullType === 'river_craft') {
        sprite.setDisplaySize(44, 44);
      } else {
        sprite.setDisplaySize(50, 26);
      }

      const barBg = this.add.rectangle(0, -24, 34, 5, 0x071022, 0.85);
      const barFill = this.add.rectangle(-16, -24, 32, 3, 0x6fffe9, 1).setOrigin(0, 0.5);

      const shortTag = ship.hullType === 'river_craft' ? `R${ship.id.slice(-1)}` : `S${ship.id.slice(-1)}`;
      const label = this.add
        .text(0, 22, shortTag, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          color: ship.hullType === 'river_craft' ? '#f4a261' : '#7ef2ef',
          stroke: '#071022',
          strokeThickness: 3
        })
        .setOrigin(0.5);

      const warnLabel = this.add
        .text(0, -35, '', {
          fontFamily: 'ChakraPetch, sans-serif',
          fontSize: '10px',
          fontStyle: 'bold',
          color: '#ffd6cc',
          backgroundColor: 'rgba(231, 111, 81, 0.88)',
          padding: { x: 4, y: 1 }
        })
        .setOrigin(0.5)
        .setVisible(false);

      container.add([ring, sprite, barBg, barFill, label, warnLabel]);
      container.setSize(48, 48);
      container.setInteractive({ useHandCursor: true });
      container.on('pointerdown', () => {
        this.sim.selectShip(ship.id);
      });

      this.shipVisuals.set(ship.id, {
        container,
        sprite,
        ring,
        barBg,
        barFill,
        label,
        warnLabel
      });
    }
  }

  public layoutCamera(viewW: number, viewH: number): void {
    const cam = this.cameras?.main;
    if (!cam || viewW <= 0 || viewH <= 0) return;

    // Reserve breathing room for top telemetry bar and bottom command dock
    const isPortrait = viewH > viewW;
    const usableH = Math.max(220, viewH - (isPortrait ? 250 : 170));
    const usableW = Math.max(260, viewW - 16);

    const zoomX = usableW / WORLD_WIDTH;
    const zoomY = usableH / WORLD_HEIGHT;
    const zoom = Math.max(0.32, Math.min(zoomX, zoomY, 1.35));

    cam.setZoom(zoom);
    // Shift camera center slightly downward in world coords so the map sits nicely above the bottom HUD
    const verticalOffset = isPortrait ? 65 : 34;
    cam.centerOn(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.5 + verticalOffset);
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(0.05, deltaMs / 1000);
    this.visualTime += dt;

    // Step simulation (when playing and unpaused)
    this.sim.step(dt);

    // Render live meteorological layers & ship state
    this.drawWeatherLayers();
    this.updateShipVisuals();
  }

  private drawWeatherLayers(): void {
    const g = this.weatherGraphics;
    const vg = this.vectorGraphics;
    const cg = this.cloudGraphics;
    g.clear();
    vg.clear();
    cg.clear();

    const progress01 = this.sim.time / this.sim.duration;
    const eye = getTyphoonEyePosition(progress01);
    const centralP = this.sim.getInterpolatedPressure();
    const windKnots = this.sim.getInterpolatedWindKnots();
    const currentStrength = this.sim.getInterpolatedCurrentStrength();

    // 1. Leeward Shelter Cone behind Takashima Island
    const sampleWind = getWindVector(ISLAND_CENTER.x, ISLAND_CENTER.y, eye.x, eye.y, windKnots);
    const leeAngle = sampleWind.angle;
    g.fillStyle(0x6fffe9, 0.11);
    g.beginPath();
    g.moveTo(ISLAND_CENTER.x + Math.cos(leeAngle - 0.9) * 75, ISLAND_CENTER.y + Math.sin(leeAngle - 0.9) * 75);
    g.lineTo(ISLAND_CENTER.x + Math.cos(leeAngle - 0.34) * 240, ISLAND_CENTER.y + Math.sin(leeAngle - 0.34) * 240);
    g.lineTo(ISLAND_CENTER.x + Math.cos(leeAngle + 0.34) * 240, ISLAND_CENTER.y + Math.sin(leeAngle + 0.34) * 240);
    g.lineTo(ISLAND_CENTER.x + Math.cos(leeAngle + 0.9) * 75, ISLAND_CENTER.y + Math.sin(leeAngle + 0.9) * 75);
    g.closePath();
    g.fillPath();

    // 2. Glowing Isobar Rings around the approaching typhoon eye
    const ringCount = 6;
    const spacing = Math.max(92, 165 - progress01 * 55);
    for (let i = 0; i < ringCount; i++) {
      const r = 85 + i * spacing + Math.sin(this.visualTime * 1.4 - i) * 4;
      const ringPressure = Math.round(centralP + i * 7 + this.sim.barometerDriftHpa);
      const isTight = i <= 2 && progress01 > 0.35;
      const color = isTight ? 0xf4a261 : 0x5bc0be;
      const alpha = isTight ? 0.58 : 0.36;

      g.lineStyle(isTight ? 2.2 : 1.5, color, alpha);
      g.strokeCircle(eye.x, eye.y, r);

      // Position hPa label along the northeast arc of each isobar
      const lbl = this.isobarLabels[i];
      if (lbl) {
        const lx = eye.x + Math.cos(-0.72) * r;
        const ly = eye.y + Math.sin(-0.72) * r;
        const visible = lx > 55 && lx < WORLD_WIDTH - 90 && ly > 45 && ly < WORLD_HEIGHT - 45;
        lbl.setVisible(visible);
        if (visible) {
          lbl.setPosition(lx, ly);
          lbl.setText(`${ringPressure} hPa`);
          lbl.setColor(isTight ? '#f4a261' : '#7ef2ef');
        }
      }
    }

    // 3. Animated Wind-Speed Vector Arrows across chart grid
    const compassRad = (this.sim.compassErrorDeg * Math.PI) / 180;
    const animPhase = (this.visualTime * 1.8) % 1;
    for (let gx = 90; gx <= WORLD_WIDTH - 130; gx += 110) {
      for (let gy = 85; gy <= WORLD_HEIGHT - 75; gy += 95) {
        const w = getWindVector(gx, gy, eye.x, eye.y, windKnots);
        const displayAngle = w.angle + compassRad * 0.65;
        const len = Math.max(10, Math.min(38, w.speedKnots * 0.38));

        const color =
          w.speedKnots > 68 ? 0xe76f51 : w.speedKnots > 42 ? 0xf4a261 : 0x5bc0be;
        const alpha = w.shelter > 0.35 ? 0.3 : 0.72;

        const shift = (animPhase - 0.5) * 14;
        const sx = gx + Math.cos(displayAngle) * shift;
        const sy = gy + Math.sin(displayAngle) * shift;
        const ex = sx + Math.cos(displayAngle) * len;
        const ey = sy + Math.sin(displayAngle) * len;

        vg.lineStyle(1.8, color, alpha);
        vg.beginPath();
        vg.moveTo(sx, sy);
        vg.lineTo(ex, ey);
        vg.strokePath();

        // Arrowhead
        const headLen = 6;
        vg.beginPath();
        vg.moveTo(ex, ey);
        vg.lineTo(
          ex - Math.cos(displayAngle - 0.55) * headLen,
          ey - Math.sin(displayAngle - 0.55) * headLen
        );
        vg.moveTo(ex, ey);
        vg.lineTo(
          ex - Math.cos(displayAngle + 0.55) * headLen,
          ey - Math.sin(displayAngle + 0.55) * headLen
        );
        vg.strokePath();
      }
    }

    // 4. Ocean Current Streamlines (visible when toggled ON)
    if (this.sim.currentsOverlayOn) {
      const flowShift = (this.visualTime * 28) % 36;
      for (let cx = 130; cx <= WORLD_WIDTH - 160; cx += 130) {
        for (let cy = 120; cy <= WORLD_HEIGHT - 100; cy += 120) {
          const cur = getCurrentVector(cx, cy, this.sim.time, Math.max(0.35, currentStrength));
          const cAngle = Math.atan2(cur.vy, cur.vx);
          const cLen = Math.min(44, 16 + cur.speed * 1.9);
          const x0 = cx + Math.cos(cAngle) * (flowShift - 18);
          const y0 = cy + Math.sin(cAngle) * (flowShift - 18);
          const x1 = x0 + Math.cos(cAngle) * cLen;
          const y1 = y0 + Math.sin(cAngle) * cLen;

          vg.lineStyle(2.4, 0x6fffe9, 0.58);
          vg.beginPath();
          vg.moveTo(x0, y0);
          vg.lineTo(x1, y1);
          vg.strokePath();

          vg.fillStyle(0x6fffe9, 0.75);
          vg.fillCircle(x1, y1, 2.5);
        }
      }
    }

    // 5. Ship Drift Vectors & Order Target Lines
    for (const ship of this.sim.ships) {
      if (ship.status !== 'afloat') continue;

      // Dashed order path for selected ship
      if (ship.id === this.sim.selectedShipId && ship.order !== 'anchor') {
        vg.lineStyle(1.5, 0x6fffe9, 0.45);
        vg.beginPath();
        vg.moveTo(ship.x, ship.y);
        vg.lineTo(ship.targetX, ship.targetY);
        vg.strokePath();
        vg.strokeCircle(ship.targetX, ship.targetY, 7);
      }

      // Live drift vector arrow on every afloat ship
      const driftMag = Math.hypot(ship.driftVx, ship.driftVy);
      if (driftMag > 1.5) {
        const trueAngle = Math.atan2(ship.driftVy, ship.driftVx);
        const shownAngle = trueAngle + compassRad;
        const vecLen = Math.min(48, driftMag * 1.4);
        const ex = ship.x + Math.cos(shownAngle) * vecLen;
        const ey = ship.y + Math.sin(shownAngle) * vecLen;
        const vecColor = this.sim.compassNeedsAlignment ? 0xf4a261 : 0x7ef2ef;

        vg.lineStyle(2.2, vecColor, 0.85);
        vg.beginPath();
        vg.moveTo(ship.x, ship.y);
        vg.lineTo(ex, ey);
        vg.strokePath();
        vg.fillStyle(vecColor, 0.9);
        vg.fillCircle(ex, ey, 3);
      }
    }

    // 6. Phase 3 Storm Cloud Obscuration & Rain Streaks
    const phase = this.sim.getCurrentPhase();
    if (phase.cloudObscuration > 0.2) {
      const alpha = (phase.cloudObscuration - 0.15) * 0.28;
      for (let i = 0; i < 9; i++) {
        const cx = ((i * 190 + this.visualTime * 38) % (WORLD_WIDTH + 240)) - 120;
        const cy = 90 + (i % 4) * 185 + Math.sin(this.visualTime * 0.6 + i) * 24;
        cg.fillStyle(0x162442, alpha);
        cg.fillEllipse(cx, cy, 310, 125);
      }
      // Diagonal driving rain streaks
      cg.lineStyle(1.1, 0xa8dadc, alpha * 0.95);
      for (let r = 0; r < 42; r++) {
        const rx = ((r * 79 + this.visualTime * 290) % WORLD_WIDTH);
        const ry = ((r * 131 - this.visualTime * 210) % WORLD_HEIGHT + WORLD_HEIGHT) % WORLD_HEIGHT;
        cg.beginPath();
        cg.moveTo(rx, ry);
        cg.lineTo(rx + 18, ry - 14);
        cg.strokePath();
      }
    }

    // 7. Compass rose visual drift indicator
    if (this.compassSprite) {
      this.compassSprite.setRotation((this.sim.compassErrorDeg * Math.PI) / 180);
      if (this.sim.compassNeedsAlignment) {
        this.compassSprite.setTint(0xf4a261);
      } else {
        this.compassSprite.clearTint();
      }
    }
  }

  private updateShipVisuals(): void {
    for (const ship of this.sim.ships) {
      const vis = this.shipVisuals.get(ship.id);
      if (!vis) continue;

      vis.container.setPosition(ship.x, ship.y);
      vis.sprite.setRotation(ship.heading);

      const isSelected = ship.id === this.sim.selectedShipId;
      vis.ring.setVisible(isSelected && ship.status === 'afloat');
      if (isSelected) {
        const pulse = 1 + Math.sin(this.visualTime * 6) * 0.08;
        vis.ring.setScale(pulse);
      }

      // Stability bar
      const pct = Math.max(0, Math.min(1, ship.stability / 100));
      vis.barFill.setDisplaySize(32 * pct, 3);
      const barColor = pct > 0.6 ? 0x6fffe9 : pct > 0.3 ? 0xf4a261 : 0xe76f51;
      vis.barFill.setFillStyle(barColor, 1);

      if (ship.status === 'afloat') {
        vis.sprite.setAlpha(1);
        vis.sprite.clearTint();
        vis.barBg.setVisible(true);
        vis.barFill.setVisible(true);
      } else {
        vis.sprite.setAlpha(0.42);
        vis.sprite.setTint(0xe76f51);
        vis.barBg.setVisible(false);
        vis.barFill.setVisible(false);
      }

      if (ship.warningText) {
        vis.warnLabel.setText(ship.warningText);
        vis.warnLabel.setVisible(true);
      } else {
        vis.warnLabel.setVisible(false);
      }
    }
  }
}
