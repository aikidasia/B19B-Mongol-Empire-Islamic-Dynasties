import Phaser from 'phaser';
import type { ScenarioId, SimulationEval } from './types';
import { getScenarioById } from './scenarios';
import { gameAudio } from './audio';

export interface SceneCallbacks {
  onReady: () => void;
  onTestComplete: (passed: boolean, reason: string | null) => void;
}

interface ParticleDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: number;
  size: number;
}

export class HarborScene extends Phaser.Scene {
  private callbacks: SceneCallbacks | null = null;
  private bg!: Phaser.GameObjects.Image;
  private waterGfx!: Phaser.GameObjects.Graphics;
  private structGfx!: Phaser.GameObjects.Graphics;
  private vectorGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;

  private towerA!: Phaser.GameObjects.Image;
  private towerB!: Phaser.GameObjects.Image;
  private galley!: Phaser.GameObjects.Image;
  private pontoons: Phaser.GameObjects.Image[] = [];
  private stampSprite!: Phaser.GameObjects.Image;
  private stampGlowRing!: Phaser.GameObjects.Graphics;
  private vectorLabels: Phaser.GameObjects.Text[] = [];

  private currentScenario: ScenarioId = 'chain';
  private sliderValues: Record<string, number> = {};
  private lastEval: SimulationEval | null = null;
  private simTime = 0;

  // Test animation state
  private testActive = false;
  private testProgress = 0;
  private testPassed = false;
  private testReason: string | null = null;
  private testResultFired = false;
  private stampAnim = 0; // 0 = hidden, 0..1+ = showing
  private shakeIntensity = 0;
  private lastStrainSfxTime = -10;
  private particles: ParticleDot[] = [];

  // Cached focal stage coordinates
  private stageCx = 480;
  private stageCy = 360;
  private stageScale = 1;

  constructor() {
    super({ key: 'HarborScene' });
  }

  public setCallbacks(cb: SceneCallbacks): void {
    this.callbacks = cb;
  }

  public preload(): void {
    this.load.image('harbor_bg', 'assets/backgrounds/harbor_blueprint.png');
    this.load.image('galley', 'assets/sprites/galley.png');
    this.load.image('tower', 'assets/sprites/tower.png');
    this.load.image('pontoon', 'assets/sprites/pontoon.png');
    this.load.image('approved_stamp', 'assets/sprites/approved_stamp.png');
  }

  public create(): void {
    // Reset per-run state cleanly
    this.pontoons = [];
    this.vectorLabels = [];
    this.particles = [];
    this.testActive = false;
    this.testProgress = 0;
    this.stampAnim = 0;
    this.shakeIntensity = 0;

    this.bg = this.add.image(0, 0, 'harbor_bg').setOrigin(0.5, 0.5).setDepth(0);
    this.waterGfx = this.add.graphics().setDepth(2);
    this.structGfx = this.add.graphics().setDepth(5);

    this.towerA = this.add.image(0, 0, 'tower').setDepth(8);
    this.towerB = this.add.image(0, 0, 'tower').setDepth(8);
    this.galley = this.add.image(0, 0, 'galley').setDepth(12);

    // Pre-create pool of 12 pontoon sprites
    for (let i = 0; i < 12; i++) {
      const p = this.add.image(0, 0, 'pontoon').setDepth(9).setVisible(false);
      this.pontoons.push(p);
    }

    this.vectorGfx = this.add.graphics().setDepth(15);
    this.fxGfx = this.add.graphics().setDepth(18);

    // Pre-create 4 reusable canvas vector callout labels
    for (let i = 0; i < 4; i++) {
      const txt = this.add
        .text(0, 0, '', {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '12px',
          color: '#ffffff',
          backgroundColor: 'rgba(13, 34, 52, 0.86)',
          padding: { x: 6, y: 3 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(16)
        .setVisible(false);
      this.vectorLabels.push(txt);
    }

    this.stampGlowRing = this.add.graphics().setDepth(22);
    this.stampSprite = this.add
      .image(0, 0, 'approved_stamp')
      .setDepth(23)
      .setVisible(false)
      .setAlpha(0);

    this.handleResize(this.scale.gameSize);
    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.scale.off('resize', this.handleResize, this);
    });

    // Apply initial default scenario
    this.setScenarioState('chain', this.getDefaultValues('chain'));
    this.callbacks?.onReady();
  }

  private getDefaultValues(id: ScenarioId): Record<string, number> {
    const sc = getScenarioById(id);
    const out: Record<string, number> = {};
    for (const s of sc.sliders) out[s.id] = s.defaultValue;
    return out;
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    const w = Math.max(320, gameSize.width);
    const h = Math.max(240, gameSize.height);

    // Cover-scale background without distortion
    const bgScale = Math.max(w / 2048, h / 1024);
    this.bg.setPosition(w * 0.5, h * 0.5).setScale(bgScale);

    // Compute clear focal zone away from workbench panel
    const isNarrow = w <= 860;
    if (isNarrow) {
      this.stageCx = w * 0.5;
      this.stageCy = h * 0.31;
      this.stageScale = Math.min(w / 720, h / 760);
    } else {
      // Reserve ~385px on right for workbench, ~70px on top for HUD
      const usableW = Math.max(420, w - 390);
      this.stageCx = usableW * 0.52;
      this.stageCy = Math.max(220, 62 + (h - 62) * 0.52);
      this.stageScale = Math.min(usableW / 760, (h - 80) / 560);
    }
    this.stageScale = Phaser.Math.Clamp(this.stageScale, 0.58, 1.35);
  }

  public setScenarioState(id: ScenarioId, values: Record<string, number>): void {
    const changedScenario = this.currentScenario !== id;
    this.currentScenario = id;
    this.sliderValues = { ...values };
    const scenario = getScenarioById(id);
    this.lastEval = scenario.evaluate(this.sliderValues);

    if (changedScenario) {
      this.testActive = false;
      this.testProgress = 0;
      this.stampAnim = 0;
      this.stampSprite.setVisible(false);
      this.stampGlowRing.clear();
      this.particles = [];
    }

    // Play subtle metallic strain creak if player pushes strain into danger zone
    if (this.lastEval.strainRatio > 0.96 && this.simTime - this.lastStrainSfxTime > 1.2) {
      this.lastStrainSfxTime = this.simTime;
      gameAudio.play('strain', { volume: 0.35 });
    }
  }

  public startLoadTest(formulaValid: boolean): void {
    const scenario = getScenarioById(this.currentScenario);
    this.lastEval = scenario.evaluate(this.sliderValues);

    this.testActive = true;
    this.testProgress = 0;
    this.testResultFired = false;
    this.stampAnim = 0;
    this.stampSprite.setVisible(false);
    this.stampGlowRing.clear();

    if (!formulaValid) {
      this.testPassed = false;
      this.testReason = 'Assemble the complete physics formula in Step 1 before running the load test!';
    } else {
      this.testPassed = this.lastEval.isSafe;
      this.testReason = this.lastEval.failureReason;
    }

    gameAudio.play('run', { volume: 0.75 });
  }

  public isTestRunning(): boolean {
    return this.testActive;
  }

  public getStageFocalPoint(): { x: number; y: number } {
    return { x: Math.round(this.stageCx), y: Math.round(this.stageCy) };
  }

  public advanceSimulation(seconds: number): void {
    const dt = Math.min(Math.max(seconds, 0), 0.1);
    this.simTime += dt;
    this.updateInternal(dt);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.simTime += dt;
    this.updateInternal(dt);
  }

  private updateInternal(dt: number): void {
    // Update test timeline
    if (this.testActive) {
      this.testProgress += dt * 0.52; // ~1.9s test run
      if (this.testProgress >= 1.0 && !this.testResultFired) {
        this.testResultFired = true;
        this.testActive = false;
        if (this.testPassed) {
          this.stampAnim = 0.01;
          gameAudio.play('stamp', { volume: 0.85 });
          this.spawnParticles(this.stageCx, this.stageCy, 0x38c6ff, 26, 170);
          this.spawnParticles(this.stageCx, this.stageCy, 0x7ee0ff, 14, 110);
        } else {
          this.shakeIntensity = 10;
          gameAudio.play('fail', { volume: 0.85 });
          this.spawnParticles(this.stageCx, this.stageCy, 0xff6b4a, 22, 160);
        }
        this.callbacks?.onTestComplete(this.testPassed, this.testReason);
      }
    }

    if (this.stampAnim > 0) {
      this.stampAnim += dt * 2.2;
    }

    if (this.shakeIntensity > 0) {
      this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 24);
    }

    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.94;
      p.vy *= 0.94;
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }

    this.renderScene();
  }

  private spawnParticles(x: number, y: number, color: number, count: number, speed: number): void {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = speed * (0.45 + Math.random() * 0.75);
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.55 + Math.random() * 0.45,
        maxLife: 1.0,
        color,
        size: 2.5 + Math.random() * 3.5,
      });
    }
  }

  private strainColor(ratio: number): number {
    if (ratio <= 0.72) return 0x22c58b; // Safe emerald
    if (ratio <= 0.88) return 0xf59e0b; // Caution amber
    return 0xef4444; // Danger red
  }

  private renderScene(): void {
    this.waterGfx.clear();
    this.structGfx.clear();
    this.vectorGfx.clear();
    this.fxGfx.clear();
    for (const lbl of this.vectorLabels) lbl.setVisible(false);

    // Subtle structural jitter when strain > 0.9 or during failure shake
    const strain = this.lastEval?.strainRatio ?? 0.5;
    const liveJitter = strain > 0.92 ? (strain - 0.92) * 14 : 0;
    const totalShake = this.shakeIntensity + Math.min(liveJitter, 4.5);
    const jx = totalShake > 0 ? Math.sin(this.simTime * 55) * totalShake : 0;
    const jy = totalShake > 0 ? Math.cos(this.simTime * 47) * totalShake * 0.7 : 0;

    const cx = this.stageCx + jx;
    const cy = this.stageCy + jy;
    const s = this.stageScale;

    // Draw subtle animated water ripples & blueprint drafting rings
    this.drawHarborAtmosphere(cx, cy, s);

    if (this.currentScenario === 'chain') {
      this.renderChainScenario(cx, cy, s, strain);
    } else if (this.currentScenario === 'slipway') {
      this.renderSlipwayScenario(cx, cy, s, strain);
    } else {
      this.renderPontoonScenario(cx, cy, s, strain);
    }

    // Draw particles
    for (const p of this.particles) {
      const alpha = Phaser.Math.Clamp(p.life / p.maxLife, 0, 1);
      this.fxGfx.fillStyle(p.color, alpha);
      this.fxGfx.fillCircle(p.x, p.y, p.size * (0.4 + alpha * 0.6));
    }

    // Draw Glowing Blue Architectural Schematic Stamp on success
    this.renderApprovalStamp(this.stageCx, this.stageCy, s);
  }

  private drawHarborAtmosphere(cx: number, cy: number, s: number): void {
    // Soft water current shimmer lines
    this.waterGfx.lineStyle(1.5, 0x9de6ff, 0.22);
    for (let i = 0; i < 7; i++) {
      const offset = ((this.simTime * 22 + i * 75) % 440) - 220;
      const rx = cx + offset * s;
      const ry = cy + (i - 3) * 34 * s;
      this.waterGfx.beginPath();
      this.waterGfx.moveTo(rx - 26 * s, ry);
      this.waterGfx.lineTo(rx + 26 * s, ry + Math.sin(this.simTime * 2 + i) * 3 * s);
      this.waterGfx.strokePath();
    }

    // Subtle blueprint compass calibration arc
    this.waterGfx.lineStyle(1, 0x7ee0ff, 0.2);
    this.waterGfx.strokeCircle(cx, cy, 215 * s);
  }

  private renderChainScenario(cx: number, cy: number, s: number, strain: number): void {
    const v = this.lastEval?.visuals ?? { sagDeg: 8, buoys: 6, thick: 6, tooLoose: 0 };
    const sagDeg = v.sagDeg ?? 8;
    const buoys = Math.round(v.buoys ?? 6);
    const thick = v.thick ?? 6;
    const tooLoose = (v.tooLoose ?? 0) > 0;

    // Hide pontoons
    for (const p of this.pontoons) p.setVisible(false);

    // Place north & south fortified stone anchor towers
    const topX = cx + 45 * s;
    const topY = cy - 165 * s;
    const botX = cx + 45 * s;
    const botY = cy + 165 * s;

    this.towerA.setVisible(true).setPosition(topX, topY).setScale(0.36 * s);
    this.towerB.setVisible(true).setPosition(botX, botY).setScale(0.36 * s);

    // Catenary sag bends rightward (into the harbor) based on sag angle
    const sagDepth = (22 + sagDeg * 3.1) * s;
    const snapped = !this.testPassed && this.testResultFired && !tooLoose;
    const chainColor = this.strainColor(strain);

    // Draw iron boom chain links along quadratic Bezier
    const steps = 22;
    const midX = topX + sagDepth;
    const midY = (topY + botY) * 0.5;
    const linkWidth = (3 + thick * 0.45) * s;

    if (!snapped) {
      // Glowing blueprint tension aura behind chain
      this.structGfx.lineStyle(linkWidth + 6 * s, chainColor, 0.28);
      this.drawQuadraticCurve(this.structGfx, topX, topY, midX, midY, botX, botY, steps);

      // Dark forged iron chain core
      this.structGfx.lineStyle(linkWidth, 0x222933, 0.95);
      this.drawQuadraticCurve(this.structGfx, topX, topY, midX, midY, botX, botY, steps);

      // Individual iron chain links + floating log buoys
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        const pt = this.quadPoint(topX, topY, midX, midY, botX, botY, t);
        this.structGfx.lineStyle(1.6 * s, 0xd8dee6, 0.65);
        this.structGfx.strokeCircle(pt.x, pt.y, linkWidth * 0.42);
      }

      for (let b = 1; b <= buoys; b++) {
        const t = b / (buoys + 1);
        const pt = this.quadPoint(topX, topY, midX, midY, botX, botY, t);
        const bob = Math.sin(this.simTime * 3.2 + b) * 2.5 * s;
        this.structGfx.fillStyle(0xb97b38, 1);
        this.structGfx.lineStyle(1.5, 0x3b2410, 0.9);
        this.structGfx.fillRoundedRect(pt.x - 10 * s, pt.y - 5 * s + bob, 20 * s, 10 * s, 4 * s);
        this.structGfx.strokeRoundedRect(pt.x - 10 * s, pt.y - 5 * s + bob, 20 * s, 10 * s, 4 * s);
      }
    } else {
      // Snapped chain hanging loose from both towers!
      this.structGfx.lineStyle(linkWidth, 0xef4444, 0.9);
      this.structGfx.lineBetween(topX, topY, topX + 55 * s, topY + 90 * s);
      this.structGfx.lineBetween(botX, botY, botX + 55 * s, botY - 90 * s);
    }

    // Position approaching war galley
    let galleyX = cx - 175 * s + Math.sin(this.simTime * 1.6) * 8 * s;
    const galleyY = cy + Math.cos(this.simTime * 2.1) * 4 * s;
    if (this.testActive || this.testResultFired) {
      const p = this.testActive ? this.testProgress : 1;
      if (this.testPassed) {
        // Surges to chain, impacts, then bounces back safely!
        const impactT = Math.min(p / 0.6, 1);
        const bounceT = Math.max(0, (p - 0.6) / 0.4);
        galleyX = Phaser.Math.Linear(cx - 185 * s, cx - 20 * s, impactT) - bounceT * 52 * s;
      } else {
        // Breaches straight through the harbor mouth!
        galleyX = Phaser.Math.Linear(cx - 185 * s, cx + 195 * s, p);
      }
    }
    this.galley
      .setVisible(true)
      .setPosition(galleyX, galleyY)
      .setRotation(0)
      .setScale(0.42 * s);

    // Draw live tension vectors from both towers
    const vecLen = Phaser.Math.Clamp(42 + strain * 65, 45, 115) * s;
    this.drawVectorArrow(topX, topY, topX + vecLen * 0.45, topY + vecLen * 0.72, chainColor, 3.5 * s);
    this.drawVectorArrow(botX, botY, botX + vecLen * 0.45, botY - vecLen * 0.72, chainColor, 3.5 * s);

    // Labels
    this.showLabel(0, topX + 74 * s, topY + 26 * s, `T = ${Math.round(v.tension ?? 0)} kN`);
    this.showLabel(1, midX + 34 * s, midY, `θ = ${Math.round(sagDeg)}°`);
  }

  private renderSlipwayScenario(cx: number, cy: number, s: number, strain: number): void {
    const v = this.lastEval?.visuals ?? { deg: 20, mu: 0.36, teams: 10, requiredForce: 280, teamCapacity: 160 };
    const deg = v.deg ?? 20;
    const mu = v.mu ?? 0.36;

    for (const p of this.pontoons) p.setVisible(false);
    this.towerB.setVisible(false);

    // Draw wooden greased-timber slipway rails angled upward-right
    const angleRad = -(deg * Math.PI) / 180;
    const halfLen = 205 * s;
    const dx = Math.cos(angleRad) * halfLen;
    const dy = Math.sin(angleRad) * halfLen;
    const startX = cx - dx;
    const startY = cy - dy;
    const endX = cx + dx;
    const endY = cy + dy;

    const nx = -Math.sin(angleRad);
    const ny = Math.cos(angleRad);

    // Timber roadbed backing
    this.structGfx.lineStyle(54 * s, 0x6b4b2a, 0.65);
    this.structGfx.lineBetween(startX, startY, endX, endY);

    // Cross-tie wooden sleepers
    const ties = 16;
    this.structGfx.lineStyle(5 * s, 0x8b5e34, 0.92);
    for (let i = 0; i <= ties; i++) {
      const t = i / ties;
      const px = Phaser.Math.Linear(startX, endX, t);
      const py = Phaser.Math.Linear(startY, endY, t);
      this.structGfx.lineBetween(px - nx * 24 * s, py - ny * 24 * s, px + nx * 24 * s, py + ny * 24 * s);
    }

    // Parallel oak slipway rails + tallow grease sheen (brighter cyan-gold sheen when friction μ is low)
    const greaseAlpha = Phaser.Math.Clamp(1 - (mu - 0.06) / 0.38, 0.1, 1);
    const railOffset = 15 * s;
    for (const sign of [-1, 1]) {
      const ox = nx * railOffset * sign;
      const oy = ny * railOffset * sign;
      this.structGfx.lineStyle(6 * s, 0x3b2614, 0.95);
      this.structGfx.lineBetween(startX + ox, startY + oy, endX + ox, endY + oy);
      this.structGfx.lineStyle(2.8 * s, 0x7ee0ff, 0.25 + greaseAlpha * 0.65);
      this.structGfx.lineBetween(startX + ox, startY + oy, endX + ox, endY + oy);
    }

    // Winch capstan tower at top of hill
    this.towerA.setVisible(true).setPosition(endX + Math.cos(angleRad) * 28 * s, endY + Math.sin(angleRad) * 28 * s).setScale(0.32 * s);

    // Galley progress along slipway
    let shipT = 0.26;
    if (this.testActive || this.testResultFired) {
      const p = this.testActive ? this.testProgress : 1;
      if (this.testPassed) {
        shipT = Phaser.Math.Linear(0.22, 0.9, p);
      } else {
        // Struggles uphill to 0.48, then slips back!
        shipT = p < 0.55 ? Phaser.Math.Linear(0.22, 0.48, p / 0.55) : Phaser.Math.Linear(0.48, 0.18, (p - 0.55) / 0.45);
      }
    }
    const shipX = Phaser.Math.Linear(startX, endX, shipT);
    const shipY = Phaser.Math.Linear(startY, endY, shipT);

    // Haul cables from galley prow to capstan winch
    const ropeColor = this.strainColor(strain);
    this.structGfx.lineStyle(3 * s, ropeColor, 0.92);
    this.structGfx.lineBetween(shipX, shipY, this.towerA.x, this.towerA.y);

    this.galley
      .setVisible(true)
      .setPosition(shipX, shipY)
      .setRotation(angleRad)
      .setScale(0.42 * s);

    // Force Vectors: Winch Pull (uphill) vs Gravity + Friction (downhill)
    const ux = Math.cos(angleRad);
    const uy = Math.sin(angleRad);
    const pullLen = Phaser.Math.Clamp(((v.teamCapacity ?? 160) / 350) * 110, 42, 110) * s;
    const resistLen = Phaser.Math.Clamp(((v.requiredForce ?? 260) / 350) * 110, 42, 115) * s;

    this.drawVectorArrow(shipX, shipY, shipX + ux * pullLen, shipY + uy * pullLen, 0x38c6ff, 3.8 * s);
    this.drawVectorArrow(shipX, shipY, shipX - ux * resistLen, shipY - uy * resistLen, ropeColor, 3.8 * s);

    this.showLabel(0, shipX + ux * (pullLen + 22 * s), shipY + uy * (pullLen + 22 * s) - 18 * s, `Winch ${Math.round(v.teamCapacity ?? 0)} kN`);
    this.showLabel(1, shipX - ux * (resistLen * 0.7), shipY - uy * (resistLen * 0.7) + 28 * s, `Drag ${Math.round(v.requiredForce ?? 0)} kN`);
    this.showLabel(2, startX + 30 * s, startY + 34 * s, `Slope ${Math.round(deg)}° · μ=${mu.toFixed(2)}`);
  }

  private renderPontoonScenario(cx: number, cy: number, s: number, strain: number): void {
    const v = this.lastEval?.visuals ?? { n: 5, hullW: 2.25, deckCm: 14, buoyStrain: 1.0, spanStrain: 1.0 };
    const n = Phaser.Math.Clamp(Math.round(v.n ?? 5), 4, 12);
    const hullW = v.hullW ?? 2.25;
    const deckCm = v.deckCm ?? 14;
    const buoyStrain = v.buoyStrain ?? 1.0;

    this.towerA.setVisible(true).setPosition(cx - 225 * s, cy).setScale(0.32 * s);
    this.towerB.setVisible(true).setPosition(cx + 225 * s, cy).setScale(0.32 * s);
    this.galley.setVisible(false);

    const spanLeft = cx - 190 * s;
    const spanRight = cx + 190 * s;

    // Convoy cannon carriage X position
    let convoyT = 0.06;
    if (this.testActive || this.testResultFired) {
      const p = this.testActive ? this.testProgress : 1;
      convoyT = this.testPassed ? Phaser.Math.Linear(0.06, 0.94, p) : Phaser.Math.Linear(0.06, 0.52, p);
    }
    const convoyX = Phaser.Math.Linear(spanLeft, spanRight, convoyT);

    // Position N pontoons evenly across the harbor span
    for (let i = 0; i < this.pontoons.length; i++) {
      const pSprite = this.pontoons[i];
      if (i < n) {
        const t = (i + 0.5) / n;
        const px = Phaser.Math.Linear(spanLeft, spanRight, t);
        const distToConvoy = Math.abs(px - convoyX) / (120 * s);
        const dip = Math.max(0, 1 - distToConvoy) * Math.min(buoyStrain, 1.4) * 14 * s;
        const bob = Math.sin(this.simTime * 2.8 + i * 0.9) * 2.5 * s;
        const py = cy + bob + dip;

        const scaleX = (0.18 + (hullW - 2.0) * 0.048) * s;
        const scaleY = 0.34 * s;
        pSprite.setVisible(true).setPosition(px, py).setScale(scaleX, scaleY);

        // Draw upward buoyancy arrow & downward load arrow on middle pontoons
        if (i === Math.floor(n / 2) || i === Math.floor(n / 2) - 1) {
          this.drawVectorArrow(px, py + 54 * s, px, py + 18 * s, 0x38c6ff, 3 * s);
          this.drawVectorArrow(px, py - 52 * s, px, py - 18 * s, this.strainColor(strain), 3 * s);
        }
      } else {
        pSprite.setVisible(false);
      }
    }

    // Timber roadway bridge deck spanning across all pontoons
    const deckH = (16 + deckCm * 0.55) * s;
    const deckColor = this.strainColor(strain);
    this.structGfx.fillStyle(0x9a6b39, 0.94);
    this.structGfx.lineStyle(2.5 * s, deckColor, 0.95);
    this.structGfx.fillRect(spanLeft - 14 * s, cy - deckH * 0.5, spanRight - spanLeft + 28 * s, deckH);
    this.structGfx.strokeRect(spanLeft - 14 * s, cy - deckH * 0.5, spanRight - spanLeft + 28 * s, deckH);

    // Plank lines across deck
    this.structGfx.lineStyle(1, 0x4b2f14, 0.55);
    for (let x = spanLeft; x <= spanRight; x += 14 * s) {
      this.structGfx.lineBetween(x, cy - deckH * 0.5, x, cy + deckH * 0.5);
    }

    // Draw heavy bronze siege cannon carriage crossing the pontoon deck
    const carriageDip = (!this.testPassed && this.testResultFired) ? 14 * s : 0;
    const carriageY = cy + carriageDip;
    this.structGfx.fillStyle(0x3a2a1d, 1);
    this.structGfx.fillRoundedRect(convoyX - 24 * s, carriageY - 12 * s, 48 * s, 24 * s, 4 * s);
    this.structGfx.fillStyle(0xc88d3a, 1);
    this.structGfx.fillRoundedRect(convoyX - 16 * s, carriageY - 6 * s, 38 * s, 12 * s, 5 * s);
    this.structGfx.lineStyle(2, 0xffe4a1, 0.9);
    this.structGfx.strokeRoundedRect(convoyX - 16 * s, carriageY - 6 * s, 38 * s, 12 * s, 5 * s);

    this.showLabel(0, cx, cy - 68 * s, `Load/Boat: ${Math.round(v.loadPerPontoon ?? 0)} kN`);
    this.showLabel(1, cx, cy + 72 * s, `Buoyancy: ${Math.round(v.buoyancyCap ?? 0)} kN`);
  }

  private renderApprovalStamp(cx: number, cy: number, s: number): void {
    this.stampGlowRing.clear();
    if (this.stampAnim <= 0) {
      this.stampSprite.setVisible(false);
      return;
    }

    const t = Math.min(this.stampAnim, 1);
    // Crisp overshoot slam-in curve
    const scale = Phaser.Math.Linear(1.8, 0.72, t) * s;
    const alpha = Phaser.Math.Clamp(t * 1.4, 0, 0.95);
    const pulse = 1 + Math.sin(this.simTime * 4) * 0.03;

    this.stampSprite
      .setVisible(true)
      .setPosition(cx, cy)
      .setScale(scale * pulse)
      .setAlpha(alpha)
      .setRotation(-0.14);

    // Luminous blue architectural schematic glow rings
    const ringRadius = (92 + Math.min(this.stampAnim, 1.5) * 32) * s;
    const ringAlpha = Math.max(0.18, 0.65 - this.stampAnim * 0.12);
    this.stampGlowRing.lineStyle(3 * s, 0x38c6ff, ringAlpha);
    this.stampGlowRing.strokeCircle(cx, cy, ringRadius);
    this.stampGlowRing.lineStyle(1.5 * s, 0x9de6ff, ringAlpha * 0.75);
    this.stampGlowRing.strokeCircle(cx, cy, ringRadius + 10 * s);
  }

  private drawQuadraticCurve(
    g: Phaser.GameObjects.Graphics,
    x0: number,
    y0: number,
    cx: number,
    cy: number,
    x1: number,
    y1: number,
    steps: number,
  ): void {
    g.beginPath();
    g.moveTo(x0, y0);
    for (let i = 1; i <= steps; i++) {
      const pt = this.quadPoint(x0, y0, cx, cy, x1, y1, i / steps);
      g.lineTo(pt.x, pt.y);
    }
    g.strokePath();
  }

  private quadPoint(
    x0: number,
    y0: number,
    cx: number,
    cy: number,
    x1: number,
    y1: number,
    t: number,
  ): { x: number; y: number } {
    const u = 1 - t;
    return {
      x: u * u * x0 + 2 * u * t * cx + t * t * x1,
      y: u * u * y0 + 2 * u * t * cy + t * t * y1,
    };
  }

  private drawVectorArrow(
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    color: number,
    width: number,
  ): void {
    const ang = Math.atan2(y1 - y0, x1 - x0);
    const headLen = 11 * this.stageScale;
    this.vectorGfx.lineStyle(width, color, 0.95);
    this.vectorGfx.lineBetween(x0, y0, x1, y1);
    this.vectorGfx.fillStyle(color, 0.98);
    this.vectorGfx.fillTriangle(
      x1,
      y1,
      x1 - Math.cos(ang - 0.45) * headLen,
      y1 - Math.sin(ang - 0.45) * headLen,
      x1 - Math.cos(ang + 0.45) * headLen,
      y1 - Math.sin(ang + 0.45) * headLen,
    );
  }

  private showLabel(idx: number, x: number, y: number, text: string): void {
    const lbl = this.vectorLabels[idx];
    if (!lbl) return;
    lbl.setText(text).setPosition(x, y).setVisible(true);
  }
}
