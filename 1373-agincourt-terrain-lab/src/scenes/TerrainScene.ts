import Phaser from 'phaser';
import { ARMOR_SPECS } from '../eduContent';
import { FIELD_LENGTH_M, FURROW_BANDS, TerrainPhysicsSim } from '../physics';

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
}

interface SplashRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface BootRut {
  xM: number;
  yM: number;
  depth: number;
}

export class TerrainScene extends Phaser.Scene {
  private sim!: TerrainPhysicsSim;
  private onReadyCb?: () => void;

  private soilTile!: Phaser.GameObjects.TileSprite;
  private furrowsGfx!: Phaser.GameObjects.Graphics;
  private rutsGfx!: Phaser.GameObjects.Graphics;
  private gridGfx!: Phaser.GameObjects.Graphics;
  private unitOverlayGfx!: Phaser.GameObjects.Graphics;
  private rainGfx!: Phaser.GameObjects.Graphics;

  private leftTrees: Phaser.GameObjects.Image[] = [];
  private rightTrees: Phaser.GameObjects.Image[] = [];
  private unitSprites: Phaser.GameObjects.Image[] = [];
  private markerLabels: Phaser.GameObjects.Text[] = [];
  private corridorLabel!: Phaser.GameObjects.Text;
  private startLabel!: Phaser.GameObjects.Text;
  private finishLabel!: Phaser.GameObjects.Text;

  private rainDrops: RainDrop[] = [];
  private splashes: SplashRipple[] = [];
  private bootRuts: BootRut[] = [];
  private rutAccum = 0;

  // Responsive world-to-screen mapping
  private fieldCenterX = 640;
  private fieldBottomY = 650;
  private fieldTopY = 90;
  private pxPerMeter = 1.9;

  private resizeHandler?: () => void;

  constructor() {
    super('TerrainScene');
  }

  public bindSim(sim: TerrainPhysicsSim, onReady?: () => void): void {
    this.sim = sim;
    this.onReadyCb = onReady;
  }

  public preload(): void {
    this.load.image('soil_tile', 'assets/sprites/soil_tile.png');
    this.load.image('forest_canopy', 'assets/sprites/forest_canopy.png');
    this.load.image('unit_light', 'assets/sprites/unit_light.png');
    this.load.image('unit_medium', 'assets/sprites/unit_medium.png');
    this.load.image('unit_heavy', 'assets/sprites/unit_heavy.png');
  }

  public create(): void {
    // Reset arrays cleanly on scene restart
    this.leftTrees = [];
    this.rightTrees = [];
    this.unitSprites = [];
    this.markerLabels = [];
    this.rainDrops = [];
    this.splashes = [];
    this.bootRuts = [];

    const { width, height } = this.scale;

    // 1. Tileable plowed clay soil field
    this.soilTile = this.add.tileSprite(width * 0.5, height * 0.5, width, height, 'soil_tile');
    this.soilTile.setDepth(0);

    // 2. Deep plowing furrows + mud boot ruts + survey grid
    this.furrowsGfx = this.add.graphics().setDepth(2);
    this.rutsGfx = this.add.graphics().setDepth(3);
    this.gridGfx = this.add.graphics().setDepth(4);

    // 3. Squad unit sprites (8 soldiers)
    const spec = ARMOR_SPECS[this.sim.config.armorClass];
    for (let i = 0; i < this.sim.units.length; i++) {
      const spr = this.add.image(0, 0, spec.spriteKey).setDepth(7);
      spr.setOrigin(0.5, 0.5);
      this.unitSprites.push(spr);
    }

    this.unitOverlayGfx = this.add.graphics().setDepth(8);

    // 4. Converging forest canopy sprites along left & right flanks (2 rows deep per side)
    const treeRows = 11;
    for (let i = 0; i < treeRows * 2; i++) {
      const lt = this.add.image(0, 0, 'forest_canopy').setDepth(9);
      const rt = this.add.image(0, 0, 'forest_canopy').setDepth(9);
      lt.setAngle((i * 47) % 360);
      rt.setAngle((i * 73 + 90) % 360);
      this.leftTrees.push(lt);
      this.rightTrees.push(rt);
    }

    // 5. Cartographic survey labels
    const labelStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'VarelaLab, sans-serif',
      fontSize: '12px',
      color: '#f4efe6',
      backgroundColor: 'rgba(20, 27, 37, 0.78)',
      padding: { x: 6, y: 2 },
    };

    for (let m = 50; m <= 250; m += 50) {
      const txt = this.add.text(0, 0, `${m}m`, labelStyle).setOrigin(0.5, 0.5).setDepth(11);
      this.markerLabels.push(txt);
    }

    this.startLabel = this.add
      .text(0, 0, 'SOUTH STAGING · 0 m', {
        ...labelStyle,
        fontSize: '12px',
        color: '#e7c98f',
      })
      .setOrigin(0.5, 0.5)
      .setDepth(11);

    this.finishLabel = this.add
      .text(0, 0, 'NORTH RIDGE OBJECTIVE · 300 m', {
        ...labelStyle,
        fontSize: '12px',
        color: '#68d391',
      })
      .setOrigin(0.5, 0.5)
      .setDepth(11);

    this.corridorLabel = this.add
      .text(0, 0, 'Bottleneck: 75 m', {
        fontFamily: 'VarelaLab, sans-serif',
        fontSize: '13px',
        color: '#fefcbf',
        backgroundColor: 'rgba(20, 27, 37, 0.88)',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(12);

    // 6. Rain & puddle splash overlay
    this.rainGfx = this.add.graphics().setDepth(14);
    for (let i = 0; i < 110; i++) {
      this.rainDrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        len: 10 + Math.random() * 14,
        speed: 360 + Math.random() * 220,
      });
    }

    this.layoutViewport();
    this.resizeHandler = () => this.layoutViewport();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    this.syncVisuals(0.016);
    this.onReadyCb?.();
  }

  public clearRuts(): void {
    this.bootRuts = [];
    this.rutsGfx?.clear();
  }

  public layoutViewport(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    this.soilTile.setPosition(w * 0.5, h * 0.5);
    this.soilTile.setSize(w, h);
    this.soilTile.setTileScale(0.32, 0.32);

    // Reserve visual space for HUD panels on desktop vs mobile
    const isCompact = w <= 760 || h <= 480;
    const leftInset = isCompact ? 12 : w <= 940 ? 264 : 306;
    const rightInset = isCompact ? 138 : w <= 940 ? 156 : 182;
    const topInset = isCompact ? 74 : 92;
    const bottomInset = isCompact ? 62 : 36;

    const availW = Math.max(200, w - leftInset - rightInset);
    const availH = Math.max(200, h - topInset - bottomInset);

    this.fieldCenterX = leftInset + availW * 0.5;
    this.fieldTopY = topInset + 16;
    this.fieldBottomY = h - bottomInset - 16;

    // Fit 300m vertically and ~210m horizontally inside available playfield
    const pxPerMY = (this.fieldBottomY - this.fieldTopY) / FIELD_LENGTH_M;
    const pxPerMX = availW / 210;
    this.pxPerMeter = Math.max(0.72, Math.min(pxPerMY, pxPerMX));

    const renderedH = FIELD_LENGTH_M * this.pxPerMeter;
    const midY = (this.fieldTopY + this.fieldBottomY) * 0.5;
    this.fieldTopY = midY - renderedH * 0.5;
    this.fieldBottomY = midY + renderedH * 0.5;
  }

  private worldToScreen(xM: number, yM: number): { x: number; y: number } {
    return {
      x: this.fieldCenterX + xM * this.pxPerMeter,
      y: this.fieldBottomY - yM * this.pxPerMeter,
    };
  }

  private lerpColor(c1: number, c2: number, t: number): number {
    const clampT = Math.max(0, Math.min(1, t));
    const r1 = (c1 >> 16) & 0xff;
    const g1 = (c1 >> 8) & 0xff;
    const b1 = c1 & 0xff;
    const r2 = (c2 >> 16) & 0xff;
    const g2 = (c2 >> 8) & 0xff;
    const b2 = c2 & 0xff;
    const r = Math.round(r1 + (r2 - r1) * clampT);
    const g = Math.round(g1 + (g2 - g1) * clampT);
    const b = Math.round(b1 + (b2 - b1) * clampT);
    return (r << 16) | (g << 8) | b;
  }

  public syncVisuals(dtSec: number): void {
    if (!this.soilTile || !this.sim) return;

    const tel = this.sim.getTelemetry();
    const moistureT = Math.max(0, Math.min(1, (tel.soilMoisturePct - 15) / 80));

    // 1. Dynamic ochre -> heavy slate-gray soil color shift
    let soilTint: number;
    if (moistureT < 0.5) {
      soilTint = this.lerpColor(0xd8b168, 0x8e795c, moistureT * 2);
    } else {
      soilTint = this.lerpColor(0x8e795c, 0x3b4859, (moistureT - 0.5) * 2);
    }
    this.soilTile.setTint(soilTint);

    // 2. Deep plowing furrows (darker wet clay trenches across corridor)
    this.furrowsGfx.clear();
    for (const band of FURROW_BANDS) {
      const topY = band.yCenterM + band.depthM * 0.5;
      const botY = band.yCenterM - band.depthM * 0.5;
      const hwTop = this.sim.getCorridorHalfWidthAtY(topY);
      const hwBot = this.sim.getCorridorHalfWidthAtY(botY);

      const pTL = this.worldToScreen(-hwTop, topY);
      const pTR = this.worldToScreen(hwTop, topY);
      const pBR = this.worldToScreen(hwBot, botY);
      const pBL = this.worldToScreen(-hwBot, botY);

      const furrowColor = this.lerpColor(0x7c5c32, 0x222c38, moistureT);
      this.furrowsGfx.fillStyle(furrowColor, 0.36 + moistureT * 0.34);
      this.furrowsGfx.beginPath();
      this.furrowsGfx.moveTo(pTL.x, pTL.y);
      this.furrowsGfx.lineTo(pTR.x, pTR.y);
      this.furrowsGfx.lineTo(pBR.x, pBR.y);
      this.furrowsGfx.lineTo(pBL.x, pBL.y);
      this.furrowsGfx.closePath();
      this.furrowsGfx.fillPath();

      // Parallel plow trench lines + wet puddle sheen
      const lines = 4;
      for (let l = 1; l <= lines; l++) {
        const frac = l / (lines + 1);
        const yM = botY + band.depthM * frac;
        const hw = this.sim.getCorridorHalfWidthAtY(yM) - 2;
        const a = this.worldToScreen(-hw, yM);
        const b = this.worldToScreen(hw, yM);
        this.furrowsGfx.lineStyle(1.5, 0x1a202c, 0.32 + moistureT * 0.25);
        this.furrowsGfx.lineBetween(a.x, a.y, b.x, b.y);
        if (moistureT > 0.38) {
          this.furrowsGfx.lineStyle(1, 0x90cdf4, (moistureT - 0.35) * 0.35);
          this.furrowsGfx.lineBetween(a.x + 6, a.y + 1.5, b.x - 6, b.y + 1.5);
        }
      }
    }

    // 3. Mud boot ruts left behind advancing soldiers
    if (this.sim.running && tel.soilMoisturePct >= 28) {
      this.rutAccum += dtSec;
      if (this.rutAccum >= 0.22) {
        this.rutAccum = 0;
        for (const u of this.sim.units) {
          if (!u.finished && !u.resting && u.speedMs > 0.1) {
            this.bootRuts.push({ xM: u.xM, yM: u.yM, depth: 0.35 + moistureT * 0.55 });
          }
        }
        if (this.bootRuts.length > 260) {
          this.bootRuts.splice(0, this.bootRuts.length - 260);
        }
      }
    }
    this.rutsGfx.clear();
    for (const r of this.bootRuts) {
      const p = this.worldToScreen(r.xM, r.yM);
      this.rutsGfx.fillStyle(0x1b222c, r.depth * 0.45);
      this.rutsGfx.fillEllipse(p.x, p.y, 4.5 * this.pxPerMeter * 0.75, 2.5 * this.pxPerMeter * 0.75);
    }

    // 4. Soil-mechanics survey grid & converging woodland boundary lines
    this.gridGfx.clear();

    // Vertical grid lines inside corridor
    for (let xM = -75; xM <= 75; xM += 25) {
      this.gridGfx.lineStyle(1, 0xf4efe6, xM === 0 ? 0.18 : 0.09);
      const p1 = this.worldToScreen(xM, 0);
      const p2 = this.worldToScreen(xM, FIELD_LENGTH_M);
      this.gridGfx.lineBetween(p1.x, p1.y, p2.x, p2.y);
    }

    // Horizontal 50m survey markers
    for (let i = 0; i < this.markerLabels.length; i++) {
      const m = (i + 1) * 50;
      const hw = this.sim.getCorridorHalfWidthAtY(m);
      const left = this.worldToScreen(-hw, m);
      const right = this.worldToScreen(hw, m);
      this.gridGfx.lineStyle(1, 0xf4efe6, 0.22);
      this.gridGfx.lineBetween(left.x, left.y, right.x, right.y);
      this.markerLabels[i].setPosition(right.x - 24, left.y - 10);
    }

    // Start (0m) and Finish (300m) lines
    const sHw = this.sim.getCorridorHalfWidthAtY(0);
    const sL = this.worldToScreen(-sHw, 0);
    const sR = this.worldToScreen(sHw, 0);
    this.gridGfx.lineStyle(2.5, 0xe7c98f, 0.85);
    this.gridGfx.lineBetween(sL.x, sL.y, sR.x, sR.y);
    this.startLabel.setPosition(this.fieldCenterX, sL.y + 12);

    const fHw = this.sim.getCorridorHalfWidthAtY(FIELD_LENGTH_M);
    const fL = this.worldToScreen(-fHw, FIELD_LENGTH_M);
    const fR = this.worldToScreen(fHw, FIELD_LENGTH_M);
    this.gridGfx.lineStyle(3, 0x68d391, 0.9);
    this.gridGfx.lineBetween(fL.x, fL.y, fR.x, fR.y);
    this.finishLabel.setPosition(this.fieldCenterX, fL.y - 12);

    // Converging forest boundary lines + shaded woodland backdrop
    const samples = 24;
    const leftPts: { x: number; y: number }[] = [];
    const rightPts: { x: number; y: number }[] = [];
    for (let s = 0; s <= samples; s++) {
      const yM = (s / samples) * FIELD_LENGTH_M;
      const hw = this.sim.getCorridorHalfWidthAtY(yM);
      leftPts.push(this.worldToScreen(-hw, yM));
      rightPts.push(this.worldToScreen(hw, yM));
    }

    // Dark forest floor shade outside boundaries
    this.gridGfx.fillStyle(0x18231d, 0.58);
    this.gridGfx.beginPath();
    this.gridGfx.moveTo(0, this.scale.height);
    this.gridGfx.lineTo(0, 0);
    this.gridGfx.lineTo(leftPts[leftPts.length - 1].x, 0);
    for (let i = leftPts.length - 1; i >= 0; i--) {
      this.gridGfx.lineTo(leftPts[i].x, leftPts[i].y);
    }
    this.gridGfx.lineTo(leftPts[0].x, this.scale.height);
    this.gridGfx.closePath();
    this.gridGfx.fillPath();

    this.gridGfx.beginPath();
    this.gridGfx.moveTo(this.scale.width, this.scale.height);
    this.gridGfx.lineTo(this.scale.width, 0);
    this.gridGfx.lineTo(rightPts[rightPts.length - 1].x, 0);
    for (let i = rightPts.length - 1; i >= 0; i--) {
      this.gridGfx.lineTo(rightPts[i].x, rightPts[i].y);
    }
    this.gridGfx.lineTo(rightPts[0].x, this.scale.height);
    this.gridGfx.closePath();
    this.gridGfx.fillPath();

    // Crisp corridor boundary marker lines
    this.gridGfx.lineStyle(2.5, 0xe7c98f, 0.78);
    for (let i = 0; i < leftPts.length - 1; i++) {
      this.gridGfx.lineBetween(leftPts[i].x, leftPts[i].y, leftPts[i + 1].x, leftPts[i + 1].y);
      this.gridGfx.lineBetween(rightPts[i].x, rightPts[i].y, rightPts[i + 1].x, rightPts[i + 1].y);
    }

    // Dynamic Bottleneck width measurement arrow at y = 272m
    const bwY = 272;
    const bwHalf = this.sim.getCorridorHalfWidthAtY(bwY);
    const bwL = this.worldToScreen(-bwHalf + 2, bwY);
    const bwR = this.worldToScreen(bwHalf - 2, bwY);
    this.gridGfx.lineStyle(2, 0xfefcbf, 0.85);
    this.gridGfx.lineBetween(bwL.x, bwL.y, bwR.x, bwR.y);
    // Arrowheads
    this.gridGfx.lineBetween(bwL.x, bwL.y, bwL.x + 8, bwL.y - 5);
    this.gridGfx.lineBetween(bwL.x, bwL.y, bwL.x + 8, bwL.y + 5);
    this.gridGfx.lineBetween(bwR.x, bwR.y, bwR.x - 8, bwR.y - 5);
    this.gridGfx.lineBetween(bwR.x, bwR.y, bwR.x - 8, bwR.y + 5);
    this.corridorLabel.setText(`Bottleneck: ${Math.round(this.sim.config.corridorWidthM)} m`);
    this.corridorLabel.setPosition(this.fieldCenterX, bwL.y - 16);

    // 5. Position converging forest canopy clusters along left & right woodland edges
    const treeRows = 11;
    const treeScale = Math.max(0.14, Math.min(0.28, this.pxPerMeter * 0.135));
    for (let row = 0; row < treeRows; row++) {
      const yM = (row / (treeRows - 1)) * FIELD_LENGTH_M;
      const hw = this.sim.getCorridorHalfWidthAtY(yM);

      // Front row hugging corridor edge
      const idxA = row * 2;
      const idxB = row * 2 + 1;
      const jitter = ((row * 17) % 7) - 3;

      const lFront = this.worldToScreen(-hw - 19 - jitter, yM);
      const lBack = this.worldToScreen(-hw - 46 + jitter, yM + 6);
      const rFront = this.worldToScreen(hw + 19 + jitter, yM);
      const rBack = this.worldToScreen(hw + 46 - jitter, yM + 6);

      this.leftTrees[idxA].setPosition(lFront.x, lFront.y).setScale(treeScale);
      this.leftTrees[idxB].setPosition(lBack.x, lBack.y).setScale(treeScale * 1.15);
      this.rightTrees[idxA].setPosition(rFront.x, rFront.y).setScale(treeScale);
      this.rightTrees[idxB].setPosition(rBack.x, rBack.y).setScale(treeScale * 1.15);
    }

    // 6. Squad units + fatigue rings + mired/rest badges
    const armorSpec = ARMOR_SPECS[this.sim.config.armorClass];
    const unitScale = armorSpec.spriteScale * Math.max(0.62, Math.min(1.18, this.pxPerMeter * 0.56));
    this.unitOverlayGfx.clear();

    for (let i = 0; i < this.sim.units.length; i++) {
      const u = this.sim.units[i];
      const spr = this.unitSprites[i];
      if (!spr) continue;

      if (spr.texture.key !== armorSpec.spriteKey) {
        spr.setTexture(armorSpec.spriteKey);
      }

      const p = this.worldToScreen(u.xM, u.yM);
      const sway = !u.resting && !u.finished && this.sim.running ? Math.sin(u.stepAccum * Math.PI * 2) * 3.5 : 0;

      spr.setPosition(p.x, p.y);
      spr.setScale(unitScale);
      spr.setAngle(sway);

      // Ground contact shadow / mud puddle ring under boots
      this.unitOverlayGfx.fillStyle(0x0f151d, 0.35 + u.miredIntensity * 0.3);
      this.unitOverlayGfx.fillEllipse(p.x, p.y + 8, 22 * (unitScale / 0.17), 11 * (unitScale / 0.17));

      // Overhead compact fatigue meter bar
      const barW = 24;
      const barH = 4;
      const bx = p.x - barW * 0.5;
      const by = p.y - 20;
      this.unitOverlayGfx.fillStyle(0x111720, 0.82);
      this.unitOverlayGfx.fillRect(bx - 1, by - 1, barW + 2, barH + 2);

      const fRatio = Math.max(0, Math.min(1, u.fatigue / 100));
      const fColor = u.resting
        ? 0x63b3ed
        : fRatio > 0.75
          ? 0xf56565
          : fRatio > 0.45
            ? 0xed8936
            : 0x68d391;
      this.unitOverlayGfx.fillStyle(fColor, 1);
      this.unitOverlayGfx.fillRect(bx, by, barW * fRatio, barH);

      // Visual halo if resting or heavily mired
      if (u.resting) {
        this.unitOverlayGfx.lineStyle(2, 0x63b3ed, 0.85);
        this.unitOverlayGfx.strokeCircle(p.x, p.y, 16);
      } else if (u.miredIntensity >= 0.45 && !u.finished) {
        this.unitOverlayGfx.lineStyle(2, 0xed8936, 0.75);
        this.unitOverlayGfx.strokeCircle(p.x, p.y, 15);
      }
    }

    // 7. Animated autumn rain & puddle splashes
    this.rainGfx.clear();
    const rainNorm = Math.min(1, tel.rainfallMmHr / 28);
    if (rainNorm > 0.03) {
      const activeDrops = Math.floor(14 + rainNorm * (this.rainDrops.length - 14));
      this.rainGfx.lineStyle(1.3, 0xbee3f8, 0.18 + rainNorm * 0.42);
      for (let i = 0; i < activeDrops; i++) {
        const d = this.rainDrops[i];
        d.x -= d.speed * 0.22 * dtSec;
        d.y += d.speed * dtSec;
        if (d.y > this.scale.height + 20 || d.x < -20) {
          d.x = Math.random() * (this.scale.width + 80);
          d.y = -16 - Math.random() * 60;
          if (Math.random() < rainNorm * 0.16 && this.splashes.length < 24) {
            this.splashes.push({
              x: Math.random() * this.scale.width,
              y: Math.random() * this.scale.height,
              radius: 2,
              maxRadius: 9 + Math.random() * 8,
              alpha: 0.45,
            });
          }
        }
        this.rainGfx.lineBetween(d.x, d.y, d.x - d.len * 0.25, d.y + d.len);
      }

      // Expanding puddle ripples
      for (let i = this.splashes.length - 1; i >= 0; i--) {
        const sp = this.splashes[i];
        sp.radius += dtSec * 24;
        sp.alpha -= dtSec * 0.85;
        if (sp.alpha <= 0 || sp.radius >= sp.maxRadius) {
          this.splashes.splice(i, 1);
          continue;
        }
        this.rainGfx.lineStyle(1, 0xbee3f8, sp.alpha);
        this.rainGfx.strokeEllipse(sp.x, sp.y, sp.radius * 2, sp.radius * 1.1);
      }
    }
  }
}
