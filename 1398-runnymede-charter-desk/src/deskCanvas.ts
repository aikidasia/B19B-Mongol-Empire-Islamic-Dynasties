interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
}

interface DustMote {
  x: number;
  y: number;
  r: number;
  speedX: number;
  speedY: number;
  phase: number;
}

export class DeskCanvas {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bgImg: HTMLImageElement;
  private quillImg: HTMLImageElement;
  private bgReady = false;
  private quillReady = false;
  private width = 1280;
  private height = 720;
  private dpr = 1;
  private elapsed = 0;
  private shakeTime = 0;
  private shakeMag = 0;
  private motes: DustMote[] = [];
  private particles: Particle[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D canvas context');
    }
    this.ctx = ctx;

    this.bgImg = new Image();
    this.bgImg.onload = () => {
      this.bgReady = true;
    };
    this.bgImg.src = 'assets/backgrounds/oak_desk.png';

    this.quillImg = new Image();
    this.quillImg.onload = () => {
      this.quillReady = true;
    };
    this.quillImg.src = 'assets/sprites/quill_inkwell.png';

    this.initMotes();
    this.resize();
  }

  private initMotes(): void {
    this.motes = [];
    for (let i = 0; i < 26; i++) {
      this.motes.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.2 + Math.random() * 2.2,
        speedX: 0.004 + Math.random() * 0.008,
        speedY: -0.003 - Math.random() * 0.007,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  public resize(): void {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth || 1280;
    this.height = window.innerHeight || 720;
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  public spawnStampBurst(screenX?: number, screenY?: number): void {
    const cx = screenX ?? this.width * 0.5;
    const cy = screenY ?? this.height * 0.55;
    this.shakeTime = 0.24;
    this.shakeMag = 5.5;
    const colors = ['#c42828', '#e5b857', '#f7e4b2', '#9b1d1d'];
    for (let i = 0; i < 28; i++) {
      const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.25;
      const speed = 75 + Math.random() * 190;
      this.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 25,
        size: 3 + Math.random() * 4.5,
        alpha: 1,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.35,
        color: colors[i % colors.length],
      });
    }
  }

  public spawnInspectSparkle(screenX?: number, screenY?: number): void {
    const cx = screenX ?? this.width * 0.32;
    const cy = screenY ?? this.height * 0.48;
    const colors = ['#f2d58a', '#fff6dc', '#d4a64a'];
    for (let i = 0; i < 14; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 35 + Math.random() * 95;
      this.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 15,
        size: 2 + Math.random() * 3,
        alpha: 1,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.25,
        color: colors[i % colors.length],
      });
    }
  }

  public step(dt: number): void {
    const safeDt = Math.min(Math.max(dt, 0), 0.1);
    this.elapsed += safeDt;

    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - safeDt);
    }

    for (const m of this.motes) {
      m.x = (m.x + m.speedX * safeDt + 1) % 1;
      m.y = (m.y + m.speedY * safeDt + 1) % 1;
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += safeDt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * safeDt;
      p.y += p.vy * safeDt;
      p.vy += 180 * safeDt;
      p.alpha = 1 - p.life / p.maxLife;
    }
  }

  public render(): void {
    const ctx = this.ctx;
    ctx.save();

    if (this.shakeTime > 0) {
      const decay = this.shakeTime / 0.24;
      const ox = (Math.random() - 0.5) * this.shakeMag * decay;
      const oy = (Math.random() - 0.5) * this.shakeMag * decay;
      ctx.translate(ox, oy);
    }

    // 1. Oak desk backdrop (cover fit)
    if (this.bgReady) {
      const imgRatio = this.bgImg.width / this.bgImg.height;
      const viewRatio = this.width / this.height;
      let drawW = this.width;
      let drawH = this.height;
      let offsetX = 0;
      let offsetY = 0;
      if (viewRatio > imgRatio) {
        drawH = this.width / imgRatio;
        offsetY = (this.height - drawH) * 0.5;
      } else {
        drawW = this.height * imgRatio;
        offsetX = (this.width - drawW) * 0.5;
      }
      ctx.drawImage(this.bgImg, offsetX, offsetY, drawW, drawH);
    } else {
      const fallbackGrad = ctx.createLinearGradient(0, 0, this.width, this.height);
      fallbackGrad.addColorStop(0, '#5a361d');
      fallbackGrad.addColorStop(0.5, '#3b2213');
      fallbackGrad.addColorStop(1, '#1d1008');
      ctx.fillStyle = fallbackGrad;
      ctx.fillRect(0, 0, this.width, this.height);
    }

    // 2. Subtle decorative quill & inkwell prop in bottom-left desk margin on desktop
    if (this.quillReady && this.width >= 960 && this.height >= 540) {
      ctx.save();
      ctx.globalAlpha = 0.82;
      const propSize = Math.min(130, this.width * 0.1);
      ctx.drawImage(this.quillImg, 16, this.height - propSize - 10, propSize, propSize);
      ctx.restore();
    }

    // 3. Warm breathing candlelight glow from top-left
    const flicker = 0.92 + 0.08 * Math.sin(this.elapsed * 3.1) * Math.cos(this.elapsed * 1.9);
    const candleGrad = ctx.createRadialGradient(
      this.width * 0.16,
      this.height * 0.12,
      20,
      this.width * 0.25,
      this.height * 0.28,
      Math.max(this.width, this.height) * 0.85
    );
    candleGrad.addColorStop(0, `rgba(255, 198, 108, ${0.18 * flicker})`);
    candleGrad.addColorStop(0.45, `rgba(214, 140, 56, ${0.06 * flicker})`);
    candleGrad.addColorStop(1, 'rgba(12, 6, 3, 0.42)');
    ctx.fillStyle = candleGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // 4. Floating candlelight dust motes
    for (const m of this.motes) {
      const alpha = 0.12 + 0.16 * (0.5 + 0.5 * Math.sin(this.elapsed * 1.8 + m.phase));
      ctx.fillStyle = `rgba(255, 224, 155, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(m.x * this.width, m.y * this.height, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Tactile bursts (wax stamp & lens sparkles)
    for (const p of this.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }
}
