interface DustMote {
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
  r: number;
  color: string;
  life: number;
  maxLife: number;
}

export class DeskAmbient {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bgImg: HTMLImageElement;
  private bgLoaded = false;
  private width = 1280;
  private height = 720;
  private dpr = 1;
  private time = 0;
  private paused = false;
  private rafId = 0;
  private lastTs = 0;
  private motes: DustMote[] = [];
  private bursts: BurstParticle[] = [];
  private resizeHandler: () => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D context for desk canvas');
    }
    this.ctx = ctx;

    this.bgImg = new Image();
    this.bgImg.onload = () => {
      this.bgLoaded = true;
    };
    this.bgImg.src = 'assets/backgrounds/scriptorium_desk.png';

    this.resizeHandler = () => this.resize();
    window.addEventListener('resize', this.resizeHandler);
    this.resize();
    this.seedMotes();
  }

  private seedMotes(): void {
    this.motes = [];
    for (let i = 0; i < 28; i++) {
      this.motes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 9,
        vy: -3 - Math.random() * 8,
        r: 1.2 + Math.random() * 2.2,
        alpha: 0.16 + Math.random() * 0.34,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  public resize(): void {
    this.width = Math.max(320, window.innerWidth);
    this.height = Math.max(240, window.innerHeight);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  public spawnBurst(clientX: number, clientY: number, color: string, count = 18): void {
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const speed = 45 + Math.random() * 115;
      this.bursts.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 20,
        r: 2.2 + Math.random() * 3.5,
        color,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.35
      });
    }
  }

  public start(): void {
    if (this.rafId) return;
    this.lastTs = performance.now();
    const tick = (ts: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
      this.lastTs = ts;
      if (!this.paused) {
        this.step(dt);
      }
      this.render();
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  public step(dt: number): void {
    this.time += dt;
    for (const m of this.motes) {
      m.x += (m.vx + Math.sin(this.time * 0.7 + m.phase) * 5) * dt;
      m.y += m.vy * dt;
      if (m.y < -12) {
        m.y = this.height + 10;
        m.x = Math.random() * this.width;
      }
      if (m.x < -12) m.x = this.width + 10;
      if (m.x > this.width + 12) m.x = -10;
    }

    for (let i = this.bursts.length - 1; i >= 0; i--) {
      const p = this.bursts[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.bursts.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 120 * dt;
      p.vx *= 0.96;
    }
  }

  public render(): void {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.fillStyle = '#23150c';
    ctx.fillRect(0, 0, w, h);

    if (this.bgLoaded && this.bgImg.naturalWidth > 0) {
      const imgAspect = this.bgImg.naturalWidth / this.bgImg.naturalHeight;
      const canvasAspect = w / h;
      let dw = w;
      let dh = h;
      let dx = 0;
      let dy = 0;
      if (canvasAspect > imgAspect) {
        dw = w;
        dh = w / imgAspect;
        dy = (h - dh) * 0.5;
      } else {
        dh = h;
        dw = h * imgAspect;
        dx = (w - dw) * 0.5;
      }
      ctx.drawImage(this.bgImg, dx, dy, dw, dh);
    }

    // Subtle warm flickering candlelight glow from top-left and center
    const flicker = 0.88 + Math.sin(this.time * 3.1) * 0.05 + Math.sin(this.time * 7.3) * 0.03;
    const glow = ctx.createRadialGradient(
      w * 0.5,
      h * 0.35,
      w * 0.04,
      w * 0.5,
      h * 0.45,
      Math.max(w, h) * 0.72
    );
    glow.addColorStop(0, `rgba(255, 206, 128, ${0.13 * flicker})`);
    glow.addColorStop(0.55, `rgba(180, 110, 42, ${0.04 * flicker})`);
    glow.addColorStop(1, 'rgba(14, 7, 3, 0.55)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    // Floating candlelit parchment dust motes
    for (const m of this.motes) {
      const pulse = 0.65 + 0.35 * Math.sin(this.time * 1.8 + m.phase);
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 224, 162, ${m.alpha * pulse})`;
      ctx.fill();
    }

    // Wax & gold stamp bursts
    for (const p of this.bursts) {
      const t = 1 - p.life / p.maxLife;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * t, 0, Math.PI * 2);
      ctx.globalAlpha = Math.max(0, t);
      ctx.fillStyle = p.color;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  public setPaused(p: boolean): void {
    this.paused = p;
  }

  public dispose(): void {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.resizeHandler);
  }
}
