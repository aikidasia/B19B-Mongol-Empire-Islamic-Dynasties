import Phaser from 'phaser';
import { AndeanSimulation } from '../sim/simulation';
import { GameStateSnapshot, ResourceType, TierId, TransferEventPayload, WeatherType } from '../types';

interface CloudItem {
  gfx: Phaser.GameObjects.Ellipse;
  speed: number;
  baseY: number;
}

interface WeatherMote {
  gfx: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  phase: number;
}

export class AndeanScene extends Phaser.Scene {
  private sim!: AndeanSimulation;
  private bg!: Phaser.GameObjects.Image;
  private weatherOverlay!: Phaser.GameObjects.Rectangle;

  // Balance Scale Fulcrum visual assembly
  private scaleRoot!: Phaser.GameObjects.Container;
  private fulcrumSprite!: Phaser.GameObjects.Image;
  private beamContainer!: Phaser.GameObjects.Container;
  private beamSprite!: Phaser.GameObjects.Image;
  private leftPanContainer!: Phaser.GameObjects.Container;
  private rightPanContainer!: Phaser.GameObjects.Container;
  private leftPanValueText!: Phaser.GameObjects.Text;
  private rightPanValueText!: Phaser.GameObjects.Text;
  private needleGfx!: Phaser.GameObjects.Graphics;

  // Swaying decorative Khipu cords (left & right frame accents)
  private khipuGfx!: Phaser.GameObjects.Graphics;

  // Ambient clouds and weather motes
  private clouds: CloudItem[] = [];
  private weatherMotes: WeatherMote[] = [];

  // Smooth spring state for balance beam tilt
  private currentTilt = 0;
  private targetTilt = 0;
  private tiltVelocity = 0;
  private simClock = 0;
  private currentWeather: WeatherType = 'clear';
  private lastSnapshot: GameStateSnapshot | null = null;
  private boundOnState!: (snap: GameStateSnapshot) => void;
  private boundOnTransfer!: (payload: TransferEventPayload) => void;
  private boundOnResize!: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super('AndeanScene');
  }

  public init(data: { sim: AndeanSimulation }): void {
    this.sim = data.sim;
    this.currentTilt = 0;
    this.targetTilt = 0;
    this.tiltVelocity = 0;
    this.simClock = 0;
    this.clouds = [];
    this.weatherMotes = [];
  }

  public preload(): void {
    this.load.image('bg_terraces', 'assets/backgrounds/andean_terraces.png');
    this.load.image('scale_fulcrum', 'assets/sprites/scale_fulcrum.png');
    this.load.image('scale_beam', 'assets/sprites/scale_beam.png');
    this.load.image('maize_icon', 'assets/sprites/maize_icon.png');
    this.load.image('chuno_icon', 'assets/sprites/chuno_icon.png');
    this.load.image('wool_icon', 'assets/sprites/wool_icon.png');
    this.load.image('qullqa_depot', 'assets/sprites/qullqa_depot.png');
  }

  public create(): void {
    const { width, height } = this.scale;

    // 1. Andean terraced mountain backdrop
    this.bg = this.add.image(width / 2, height / 2, 'bg_terraces').setDepth(0);

    // 2. Soft drifting mountain clouds
    for (let i = 0; i < 5; i++) {
      const cx = (width / 5) * i + 60;
      const cy = height * (0.09 + (i % 3) * 0.055);
      const ell = this.add
        .ellipse(cx, cy, 130 + (i % 2) * 55, 28 + (i % 3) * 8, 0xfff3dc, 0.22)
        .setDepth(1);
      this.clouds.push({ gfx: ell, speed: 6 + i * 2.2, baseY: cy });
    }

    // 3. Subtle weather atmospheric tint layer
    this.weatherOverlay = this.add
      .rectangle(width / 2, height / 2, width, height, 0x000000, 0)
      .setDepth(2);

    // 4. Weather particles (snowflakes on frost, warm dust on El Nino drought)
    for (let i = 0; i < 28; i++) {
      const mote = this.add
        .circle(
          Phaser.Math.Between(0, width),
          Phaser.Math.Between(0, height),
          Phaser.Math.Between(2, 4),
          0xffffff,
          0,
        )
        .setDepth(3);
      this.weatherMotes.push({
        gfx: mote,
        vx: Phaser.Math.FloatBetween(-18, 18),
        vy: Phaser.Math.FloatBetween(18, 48),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // 5. Swaying Khipu knotted-cord graphic layer
    this.khipuGfx = this.add.graphics().setDepth(4);

    // 6. Central Balance Scale Fulcrum Assembly
    this.scaleRoot = this.add.container(width / 2, height * 0.34).setDepth(6);

    // Carved Inca stone pedestal fulcrum
    this.fulcrumSprite = this.add
      .image(0, 56, 'scale_fulcrum')
      .setOrigin(0.5, 0.5)
      .setScale(0.32);
    this.scaleRoot.add(this.fulcrumSprite);

    // Equilibrium needle & arc above pivot
    this.needleGfx = this.add.graphics();
    this.scaleRoot.add(this.needleGfx);

    // Tilting beam container pivoted at the fulcrum cradle notch
    this.beamContainer = this.add.container(0, -2);
    this.beamSprite = this.add
      .image(0, 0, 'scale_beam')
      .setOrigin(0.5, 0.5)
      .setScale(0.58);
    this.beamContainer.add(this.beamSprite);
    this.scaleRoot.add(this.beamContainer);

    // Left Pan: Imperial Supply & Reserves
    this.leftPanContainer = this.createScalePan(-134, 48, 'SUPPLY', 0x4caf73);
    this.leftPanValueText = this.leftPanContainer.getData('valueText') as Phaser.GameObjects.Text;
    this.scaleRoot.add(this.leftPanContainer);

    // Right Pan: Provincial Demand
    this.rightPanContainer = this.createScalePan(134, 48, 'DEMAND', 0xd95d39);
    this.rightPanValueText = this.rightPanContainer.getData('valueText') as Phaser.GameObjects.Text;
    this.scaleRoot.add(this.rightPanContainer);

    // Bind simulation listeners
    this.boundOnState = (snap) => this.applyState(snap);
    this.boundOnTransfer = (payload) => this.spawnTransferArc(payload);
    this.sim.on('stateChanged', this.boundOnState);
    this.sim.on('transfer', this.boundOnTransfer);

    this.boundOnResize = (gameSize) => this.layoutScene(gameSize.width, gameSize.height);
    this.scale.on('resize', this.boundOnResize);

    this.events.once('shutdown', () => {
      this.sim.off('stateChanged', this.boundOnState);
      this.sim.off('transfer', this.boundOnTransfer);
      this.scale.off('resize', this.boundOnResize);
    });

    this.layoutScene(width, height);
    this.applyState(this.sim.getSnapshot());
  }

  private createScalePan(
    x: number,
    y: number,
    label: string,
    accentHex: number,
  ): Phaser.GameObjects.Container {
    const c = this.add.container(x, y);

    // Woven cord lines connecting to beam end
    const cords = this.add.graphics();
    cords.lineStyle(2.2, 0xe8c47a, 0.92);
    cords.beginPath();
    cords.moveTo(0, -48);
    cords.lineTo(-34, -4);
    cords.moveTo(0, -48);
    cords.lineTo(34, -4);
    cords.strokePath();
    c.add(cords);

    // Golden-stone pan bowl
    const bowl = this.add.graphics();
    bowl.fillStyle(0x2d1d12, 0.92);
    bowl.lineStyle(2.5, accentHex, 0.95);
    bowl.fillRoundedRect(-44, -6, 88, 42, 10);
    bowl.strokeRoundedRect(-44, -6, 88, 42, 10);
    c.add(bowl);

    const lbl = this.add
      .text(0, 4, label, {
        fontFamily: 'VarelaBody, sans-serif',
        fontSize: '10px',
        color: '#e5d4ba',
        fontStyle: 'bold',
      })
      .setOrigin(0.5, 0.5);
    c.add(lbl);

    const val = this.add
      .text(0, 21, '0', {
        fontFamily: 'SpectralDisplay, Georgia, serif',
        fontSize: '18px',
        color: '#ffe08a',
        fontStyle: 'bold',
      })
      .setOrigin(0.5, 0.5);
    c.add(val);

    c.setData('valueText', val);
    return c;
  }

  private layoutScene(width: number, height: number): void {
    if (!this.bg || !this.scaleRoot) return;

    // Cover-fit background preserving aspect ratio
    const bgScale = Math.max(width / this.bg.width, height / this.bg.height);
    this.bg.setPosition(width / 2, height / 2).setScale(bgScale);

    this.weatherOverlay.setPosition(width / 2, height / 2).setSize(width, height);

    const isPortrait = height > width;
    const isShortLandscape = height < 460 && width > height;

    // Position the central Balance Scale Fulcrum cleanly in the open mountain vista
    let scaleY = height * 0.375;
    let scaleFactor = Math.min(1.0, Math.max(0.66, Math.min(width / 1080, height / 640)));

    if (isPortrait) {
      scaleY = height * 0.25;
      scaleFactor = Math.min(0.82, width / 440);
    } else if (isShortLandscape) {
      scaleY = height * 0.32;
      scaleFactor = Math.min(0.62, height / 490);
    }

    this.scaleRoot.setPosition(width / 2, scaleY).setScale(scaleFactor);
  }

  private applyState(snap: GameStateSnapshot): void {
    this.lastSnapshot = snap;
    this.currentWeather = snap.weather;

    // Positive tiltNormalized = healthy surplus (left supply pan slightly heavier/lower or balanced)
    // Negative tiltNormalized = deficit (right demand pan sinks down into warning!)
    // Beam angle in radians: negative angle lowers left pan, positive angle lowers right pan.
    this.targetTilt = Phaser.Math.Clamp(-snap.projection.tiltNormalized * 0.28, -0.26, 0.32);

    if (this.leftPanValueText && this.rightPanValueText) {
      this.leftPanValueText.setText(`${snap.projection.totalSupply}`);
      this.rightPanValueText.setText(`${snap.projection.totalDemand}`);
    }

    // Weather tint
    if (this.weatherOverlay) {
      if (snap.weather === 'drought') {
        this.weatherOverlay.setFillStyle(0xd96b27, 0.16);
      } else if (snap.weather === 'frost') {
        this.weatherOverlay.setFillStyle(0x7cb8e8, 0.18);
      } else if (snap.weather === 'severe_elnino') {
        this.weatherOverlay.setFillStyle(0xb8472a, 0.2);
      } else {
        this.weatherOverlay.setFillStyle(0x000000, 0);
      }
    }
  }

  private spawnTransferArc(payload: TransferEventPayload): void {
    const { width, height } = this.scale;
    const isPortrait = height > width;

    const getTierPos = (id: TierId): { x: number; y: number } => {
      if (isPortrait) {
        const yMap: Record<TierId, number> = {
          puna: height * 0.48,
          suni: height * 0.62,
          quechua: height * 0.76,
        };
        return { x: width * 0.5, y: yMap[id] };
      }
      const xMap: Record<TierId, number> = {
        puna: width * 0.18,
        suni: width * 0.5,
        quechua: width * 0.82,
      };
      return { x: xMap[id], y: height * 0.7 };
    };

    const keyMap: Record<ResourceType, string> = {
      maize: 'maize_icon',
      chuno: 'chuno_icon',
      wool: 'wool_icon',
    };

    const fromPt = getTierPos(payload.from);
    const toPt = getTierPos(payload.to);

    const token = this.add
      .image(fromPt.x, fromPt.y, keyMap[payload.resource])
      .setScale(0.18)
      .setDepth(15);

    const midX = (fromPt.x + toPt.x) / 2;
    const midY = Math.min(fromPt.y, toPt.y) - 75;

    this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: 420,
      ease: 'Cubic.easeInOut',
      onUpdate: (tw) => {
        const t = tw.getValue() ?? 0;
        const inv = 1 - t;
        token.x = inv * inv * fromPt.x + 2 * inv * t * midX + t * t * toPt.x;
        token.y = inv * inv * fromPt.y + 2 * inv * t * midY + t * t * toPt.y;
        token.setScale(0.18 + Math.sin(t * Math.PI) * 0.08);
      },
      onComplete: () => {
        token.destroy();
      },
    });
  }

  public stepSimulation(dtSeconds: number): void {
    const dt = Math.min(0.05, Math.max(0.001, dtSeconds));
    this.simClock += dt;

    // 1. Spring-damped balance beam physics
    const stiffness = 26;
    const damping = 5.5;
    const subtleBreath = Math.sin(this.simClock * 1.6) * 0.012;
    const force = (this.targetTilt + subtleBreath - this.currentTilt) * stiffness;
    this.tiltVelocity = (this.tiltVelocity + force * dt) * Math.exp(-damping * dt);
    this.currentTilt += this.tiltVelocity * dt;

    if (this.beamContainer) {
      this.beamContainer.rotation = this.currentTilt;

      // Keep hanging pans vertical at the beam ends
      const armLen = 136;
      const cos = Math.cos(this.currentTilt);
      const sin = Math.sin(this.currentTilt);
      this.leftPanContainer.setPosition(-armLen * cos, -2 - armLen * sin + 48);
      this.rightPanContainer.setPosition(armLen * cos, -2 + armLen * sin + 48);
    }

    // 2. Redraw equilibrium arc & needle
    this.drawFulcrumNeedle();

    // 3. Animate clouds
    const { width, height } = this.scale;
    for (const c of this.clouds) {
      c.gfx.x += c.speed * dt;
      if (c.gfx.x > width + 120) {
        c.gfx.x = -120;
      }
    }

    // 4. Animate weather particles
    const showSnow = this.currentWeather === 'frost' || this.currentWeather === 'severe_elnino';
    const showDust = this.currentWeather === 'drought';
    for (const m of this.weatherMotes) {
      if (!showSnow && !showDust) {
        m.gfx.setAlpha(0);
        continue;
      }
      m.gfx.setFillStyle(showSnow ? 0xeaf6ff : 0xf2b56b, showSnow ? 0.65 : 0.4);
      m.gfx.x += (m.vx + Math.sin(this.simClock * 2 + m.phase) * 14) * dt;
      m.gfx.y += (showSnow ? m.vy : -m.vy * 0.35) * dt;
      if (m.gfx.y > height + 10) m.gfx.y = -10;
      if (m.gfx.y < -10) m.gfx.y = height + 10;
      if (m.gfx.x > width + 10) m.gfx.x = -10;
      if (m.gfx.x < -10) m.gfx.x = width + 10;
    }

    // 5. Draw swaying decorative Khipu knotted cords on left & right edges
    this.drawKhipuCords(width, height);
  }

  private drawFulcrumNeedle(): void {
    if (!this.needleGfx) return;
    this.needleGfx.clear();

    // Semicircular stability gauge behind pivot
    this.needleGfx.lineStyle(5, 0x26180f, 0.7);
    this.needleGfx.beginPath();
    this.needleGfx.arc(0, -14, 54, Phaser.Math.DegToRad(205), Phaser.Math.DegToRad(335), false);
    this.needleGfx.strokePath();

    // Green safe zone in center, amber/red on right (deficit side)
    this.needleGfx.lineStyle(4, 0x4caf73, 0.9);
    this.needleGfx.beginPath();
    this.needleGfx.arc(0, -14, 54, Phaser.Math.DegToRad(235), Phaser.Math.DegToRad(295), false);
    this.needleGfx.strokePath();

    this.needleGfx.lineStyle(4, 0xe85046, 0.9);
    this.needleGfx.beginPath();
    this.needleGfx.arc(0, -14, 54, Phaser.Math.DegToRad(298), Phaser.Math.DegToRad(335), false);
    this.needleGfx.strokePath();

    // Pointer needle aligned with beam tilt
    const needleAngle = -Math.PI / 2 + this.currentTilt * 1.85;
    const nx = Math.cos(needleAngle) * 48;
    const ny = -14 + Math.sin(needleAngle) * 48;

    this.needleGfx.lineStyle(3.5, 0xffe08a, 1);
    this.needleGfx.beginPath();
    this.needleGfx.moveTo(0, -14);
    this.needleGfx.lineTo(nx, ny);
    this.needleGfx.strokePath();

    this.needleGfx.fillStyle(0xffe08a, 1);
    this.needleGfx.fillCircle(0, -14, 5);
  }

  private drawKhipuCords(width: number, height: number): void {
    if (!this.khipuGfx || !this.lastSnapshot) return;
    this.khipuGfx.clear();
    if (width < 760 || height < 440) return; // Keep narrow/phone viewports uncluttered

    const snap = this.lastSnapshot;
    const totalMaize =
      snap.tiers.puna.stock.maize + snap.tiers.suni.stock.maize + snap.tiers.quechua.stock.maize;
    const totalChuno =
      snap.tiers.puna.stock.chuno + snap.tiers.suni.stock.chuno + snap.tiers.quechua.stock.chuno;
    const totalWool =
      snap.tiers.puna.stock.wool + snap.tiers.suni.stock.wool + snap.tiers.quechua.stock.wool;

    const cords = [
      { x: 34, color: 0xf0c05a, knots: Math.min(12, totalMaize) },
      { x: 52, color: 0xe6dcc8, knots: Math.min(12, totalChuno) },
      { x: 70, color: 0xd95d39, knots: Math.min(12, totalWool) },
    ];

    const topY = 74;
    // Main horizontal khipu cord bar
    this.khipuGfx.lineStyle(3.5, 0xc79b52, 0.85);
    this.khipuGfx.beginPath();
    this.khipuGfx.moveTo(22, topY);
    this.khipuGfx.lineTo(82, topY);
    this.khipuGfx.strokePath();

    cords.forEach((cord, idx) => {
      const sway = Math.sin(this.simClock * 1.4 + idx * 0.9) * 5;
      const len = 95 + cord.knots * 6;
      this.khipuGfx.lineStyle(2.2, cord.color, 0.85);
      this.khipuGfx.beginPath();
      this.khipuGfx.moveTo(cord.x, topY);
      this.khipuGfx.lineTo(cord.x + sway, topY + len);
      this.khipuGfx.strokePath();

      // Draw individual knots representing stored units
      this.khipuGfx.fillStyle(cord.color, 0.95);
      for (let k = 0; k < cord.knots; k++) {
        const frac = (k + 1) / (cord.knots + 1);
        const kx = cord.x + sway * frac;
        const ky = topY + len * frac;
        this.khipuGfx.fillCircle(kx, ky, 3.6);
      }
    });
  }

  public update(_time: number, delta: number): void {
    this.stepSimulation(delta / 1000);
  }
}
