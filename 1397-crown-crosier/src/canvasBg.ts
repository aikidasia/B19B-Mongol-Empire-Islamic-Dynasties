interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

export class TableCanvasFx {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private width = 1280;
  private height = 720;
  private time = 0;
  private motes: Mote[] = [];
  private bursts: BurstParticle[] = [];
  private warningFlash = 0;
  private rafId: number | null = null;
  private lastTs = 0;
  private paused = false;
  private onResizeBound: () => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onResizeBound = () => this.resize();
    this.resize();
    this.initMotes();
    window.addEventListener('resize', this.onResizeBound);
    this.canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
    this.startLoop();
  }

  private resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(320, window.innerWidth);
    this.height = Math.max(240, window.innerHeight);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  private initMotes(): void {
    this.motes = [];
    for (let i = 0; i < 34; i++) {
      this.motes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 8,
        vy: -4 - Math.random() * 10,
        r: 1.2 + Math.random() * 2.2,
        alpha: 0.14 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  public triggerSealBurst(): void {
    const cx = this.width * 0.62;
    const cy = this.height * 0.48;
    const colors = ['#d94343', '#e7c268', '#3ba89e', '#fff2cc'];
    for (let i = 0; i < 32; i++) {
      const angle = (Math.PI * 2 * i) / 32 + (Math.random() - 0.5) * 0.25;
      const speed = 45 + Math.random() * 125;
      this.bursts.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 0.65 + Math.random() * 0.45,
        size: 2.5 + Math.random() * 3.5,
        color: colors[i % colors.length]
      });
    }
  }

  public triggerWarningPulse(): void {
    this.warningFlash = 0.55;
  }

  public step(dt: number): void {
    const clampedDt = Math.min(Math.max(dt, 0), 0.1);
    this.time += clampedDt;
    if (this.warningFlash > 0) {
      this.warningFlash = Math.max(0, this.warningFlash - clampedDt * 1.1);
    }

    for (const m of this.motes) {
      m.x += (m.vx + Math.sin(this.time * 0.8 + m.phase) * 5) * clampedDt;
      m.y += m.vy * clampedDt;
      if (m.y < -12) {
        m.y = this.height + 12;
        m.x = Math.random() * this.width;
      }
      if (m.x < -12) m.x = this.width + 12;
      if (m.x > this.width + 12) m.x = -12;
    }

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const p = this.bursts[i];
      p.life += clampedDt;
      if (p.life >= p.maxLife) {
        this.bursts.splice(i, 1);
        continue;
      }
      p.x += p.vx * clampedDt;
      p.y += p.vy * clampedDt;
      p.vx *= 0.94;
      p.vy *= 0.94;
    }

    this.draw();
  }

  private draw(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    ctx.clearRect(0, 0, this.width, this.height);

    // Subtle warm candlelight glow at upper corners
    const flicker = 0.88 + Math.sin(this.time * 3.1) * 0.06 + Math.sin(this.time * 7.3) * 0.03;
    const drawCandle = (x: number, y: number, radius: number) => {
      const g = ctx.createRadialGradient(x, y, 4, x, y, radius);
      g.addColorStop(0, `rgba(255, 206, 118, ${0.22 * flicker})`);
      g.addColorStop(0.5, `rgba(230, 146, 54, ${0.08 * flicker})`);
      g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, this.width, this.height);
    };
    drawCandle(this.width * 0.08, this.height * 0.06, Math.max(this.width, this.height) * 0.36);
    drawCandle(this.width * 0.92, this.height * 0.06, Math.max(this.width, this.height) * 0.36);

    // Floating dust motes
    for (const m of this.motes) {
      const shimmer = 0.65 + 0.35 * Math.sin(this.time * 2.2 + m.phase);
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(247, 217, 148, ${m.alpha * shimmer})`;
      ctx.fill();
    }

    // Wax seal & ratification sparks
    for (const p of this.bursts) {
      const t = 1 - p.life / p.maxLife;
      ctx.globalAlpha = t;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * t, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Low-legitimacy / crisis warning vignette
    if (this.warningFlash > 0) {
      const vg = ctx.createRadialGradient(
        this.width / 2,
        this.height / 2,
        Math.min(this.width, this.height) * 0.25,
        this.width / 2,
        this.height / 2,
        Math.max(this.width, this.height) * 0.72
      );
      vg.addColorStop(0, 'rgba(181, 36, 36, 0)');
      vg.addColorStop(1, `rgba(181, 36, 36, ${this.warningFlash * 0.45})`);
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, this.width, this.height);
    }
  }

  private startLoop(): void {
    const tick = (ts: number) => {
      if (!this.lastTs) this.lastTs = ts;
      const dt = (ts - this.lastTs) / 1000;
      this.lastTs = ts;
      if (!this.paused) {
        this.step(dt);
      }
      this.rafId = window.requestAnimationFrame(tick);
    };
    this.rafId = window.requestAnimationFrame(tick);
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public dispose(): void {
    if (this.rafId !== null) window.cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResizeBound);
  }
}
