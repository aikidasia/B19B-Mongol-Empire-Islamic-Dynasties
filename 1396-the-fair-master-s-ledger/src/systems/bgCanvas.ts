interface DustMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

export class BgCanvas {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private bgImg: HTMLImageElement;
  private bgReady = false;
  private width = 1280;
  private height = 720;
  private time = 0;
  private motes: DustMote[] = [];
  private resizeHandler: () => void;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.bgImg = new Image();
    this.bgImg.onload = () => {
      this.bgReady = true;
    };
    this.bgImg.src = 'assets/images/parchment_desk_bg.png';

    for (let i = 0; i < 28; i++) {
      this.motes.push({
        x: Math.random(),
        y: Math.random(),
        r: 1.2 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.008,
        vy: -0.004 - Math.random() * 0.008,
        alpha: 0.16 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
      });
    }

    this.resizeHandler = () => this.resize();
    window.addEventListener('resize', this.resizeHandler);
    this.resize();
  }

  resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    this.width = w;
    this.height = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  step(dt: number): void {
    this.time += dt;
    for (const m of this.motes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.y < -0.04) {
        m.y = 1.04;
        m.x = Math.random();
      }
      if (m.x < -0.04) m.x = 1.04;
      if (m.x > 1.04) m.x = -0.04;
    }
  }

  render(): void {
    const ctx = this.ctx;
    if (!ctx) return;

    const { width: w, height: h } = this;

    // Warm base fill while image loads
    ctx.fillStyle = '#2d1f14';
    ctx.fillRect(0, 0, w, h);

    if (this.bgReady && this.bgImg.naturalWidth > 0) {
      const iw = this.bgImg.naturalWidth;
      const ih = this.bgImg.naturalHeight;
      const scale = Math.max(w / iw, h / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (w - dw) * 0.5;
      const dy = (h - dh) * 0.5;
      ctx.drawImage(this.bgImg, dx, dy, dw, dh);
    }

    // Subtle warm candlelight flicker in top-right corner
    const flicker = 0.88 + 0.12 * Math.sin(this.time * 4.3) * Math.cos(this.time * 2.7);
    const cx = w * 0.86;
    const cy = h * 0.16;
    const rad = Math.max(w, h) * 0.45;
    const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, rad);
    grad.addColorStop(0, `rgba(255, 212, 128, ${0.22 * flicker})`);
    grad.addColorStop(0.45, `rgba(235, 168, 72, ${0.09 * flicker})`);
    grad.addColorStop(1, 'rgba(35, 22, 12, 0.24)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Gently drifting golden dust motes
    for (const m of this.motes) {
      const pulse = 0.55 + 0.45 * Math.sin(this.time * 1.9 + m.phase);
      ctx.beginPath();
      ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 206, 118, ${m.alpha * pulse})`;
      ctx.fill();
    }
  }

  dispose(): void {
    window.removeEventListener('resize', this.resizeHandler);
  }
}
