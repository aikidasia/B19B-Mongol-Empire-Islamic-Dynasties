import type { Region, SimulationState, SupplyRoute } from './types';

interface WeatherParticle {
  x: number;
  y: number;
  speed: number;
  size: number;
}

export class CampaignMapRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private parchmentImg: HTMLImageElement;
  private parchmentLoaded = false;
  private animTime = 0;
  private width = 800;
  private height = 500;
  private dpr = 1;
  private particles: WeatherParticle[] = [];

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not initialize 2D map context');
    this.ctx = ctx;

    this.parchmentImg = new Image();
    this.parchmentImg.onload = () => {
      this.parchmentLoaded = true;
    };
    this.parchmentImg.src = 'assets/parchment_bg.png';

    for (let i = 0; i < 60; i++) {
      this.particles.push({
        x: Math.random(),
        y: Math.random(),
        speed: 0.25 + Math.random() * 0.45,
        size: 1.5 + Math.random() * 2.5,
      });
    }
    this.resize();
  }

  resize(): void {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    this.width = Math.max(300, Math.floor(rect.width));
    this.height = Math.max(220, Math.floor(rect.height));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  private mapX(nx: number): number {
    const padX = Math.max(46, this.width * 0.08);
    return padX + nx * (this.width - padX * 2);
  }

  private mapY(ny: number): number {
    const padTop = Math.max(66, this.height * 0.14);
    const padBot = Math.max(48, this.height * 0.11);
    return padTop + ny * (this.height - padTop - padBot);
  }

  /** Hit-test click/tap on regions first, then supply routes */
  hitTest(clientX: number, clientY: number, state: SimulationState): {
    regionId: string | null;
    routeId: string | null;
  } {
    const rect = this.canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;

    // 1. Check regions (generous 32px tap target)
    for (const r of state.regions) {
      const rx = this.mapX(r.x);
      const ry = this.mapY(r.y);
      const dist = Math.hypot(px - rx, py - ry);
      if (dist <= 34) {
        return { regionId: r.id, routeId: null };
      }
    }

    // 2. Check routes (distance to segment)
    let bestRoute: string | null = null;
    let bestDist = 18;
    for (const route of state.routes) {
      const a = state.regions.find((r) => r.id === route.from);
      const b = state.regions.find((r) => r.id === route.to);
      if (!a || !b) continue;
      const d = this.distToSegment(
        px,
        py,
        this.mapX(a.x),
        this.mapY(a.y),
        this.mapX(b.x),
        this.mapY(b.y)
      );
      if (d < bestDist) {
        bestDist = d;
        bestRoute = route.id;
      }
    }

    return { regionId: null, routeId: bestRoute };
  }

  private distToSegment(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  render(state: SimulationState, dt: number): void {
    this.animTime += dt;
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    // 1. Parchment Background
    if (this.parchmentLoaded) {
      ctx.drawImage(this.parchmentImg, 0, 0, w, h);
    } else {
      ctx.fillStyle = '#ead8b5';
      ctx.fillRect(0, 0, w, h);
    }

    // Subtle seasonal atmosphere tint
    if (state.season === 'monsoon') {
      ctx.fillStyle = 'rgba(38, 72, 102, 0.14)';
      ctx.fillRect(0, 0, w, h);
    } else if (state.season === 'winter') {
      ctx.fillStyle = 'rgba(205, 224, 240, 0.22)';
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = 'rgba(218, 178, 96, 0.07)';
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Cartographic Border & Rhumb Grid
    this.drawCartographicFrame(ctx, w, h);

    // 3. Terrain Geography (Coastline, River, Mountains, Steppe Hills)
    this.drawGeography(ctx, state);

    // 4. Supply Routes & Animated Flow Pips
    for (const route of state.routes) {
      this.drawRoute(ctx, route, state);
    }

    // 5. Imperial Regions
    for (const region of state.regions) {
      this.drawRegion(ctx, region, state);
    }

    // 6. Weather Overlay Particles (Monsoon Rain / Winter Snow)
    this.drawWeatherParticles(ctx, state, dt);
  }

  private drawCartographicFrame(ctx: CanvasRenderingContext2D, w: number, h: number): void {
    ctx.save();
    // Subtle rhumb lines
    ctx.strokeStyle = 'rgba(92, 68, 42, 0.11)';
    ctx.lineWidth = 1;
    const step = 90;
    for (let x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, h - 12);
      ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(12, y);
      ctx.lineTo(w - 12, y);
      ctx.stroke();
    }

    // Double ink cartographic border
    ctx.strokeStyle = 'rgba(74, 52, 31, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.strokeStyle = 'rgba(176, 130, 45, 0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(13, 13, w - 26, h - 26);

    // Decorative Compass Rose in bottom-right
    const cx = w - 48;
    const cy = h - 46;
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(74, 52, 31, 0.45)';
    ctx.fillStyle = 'rgba(74, 52, 31, 0.35)';
    ctx.beginPath();
    ctx.arc(0, 0, 20, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(4, -5);
      ctx.lineTo(0, 0);
      ctx.lineTo(-4, -5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.font = 'bold 10px Spectral, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(74, 52, 31, 0.72)';
    ctx.fillText('N', 0, -26);
    ctx.restore();
  }

  private drawGeography(ctx: CanvasRenderingContext2D, state: SimulationState): void {
    const w = this.width;
    const h = this.height;
    ctx.save();

    // Southern Sea Bay
    ctx.beginPath();
    ctx.moveTo(w * 0.14, h);
    ctx.bezierCurveTo(w * 0.3, h * 0.79, w * 0.62, h * 0.85, w * 0.92, h * 0.74);
    ctx.lineTo(w, h * 0.78);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = state.season === 'monsoon' ? 'rgba(37, 82, 118, 0.36)' : 'rgba(56, 108, 146, 0.28)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(40, 82, 115, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Sea wave ink lines
    ctx.strokeStyle = 'rgba(40, 82, 115, 0.28)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 5; i++) {
      const wx = w * (0.28 + i * 0.13);
      const wy = h * (0.89 + (i % 2) * 0.03);
      ctx.beginPath();
      ctx.moveTo(wx - 16, wy);
      ctx.quadraticCurveTo(wx - 8, wy - 4, wx, wy);
      ctx.quadraticCurveTo(wx + 8, wy + 4, wx + 16, wy);
      ctx.stroke();
    }

    // Winding Grand River (from Eastern Gorge -> Valeria -> Saffron Delta -> Sea)
    ctx.beginPath();
    ctx.moveTo(this.mapX(0.92), this.mapY(0.28));
    ctx.bezierCurveTo(
      this.mapX(0.72),
      this.mapY(0.42),
      this.mapX(0.55),
      this.mapY(0.46),
      this.mapX(0.47),
      this.mapY(0.48)
    );
    ctx.bezierCurveTo(
      this.mapX(0.38),
      this.mapY(0.55),
      this.mapX(0.32),
      this.mapY(0.62),
      this.mapX(0.24),
      this.mapY(0.84)
    );
    ctx.strokeStyle = state.season === 'monsoon' ? 'rgba(32, 92, 148, 0.72)' : 'rgba(54, 112, 158, 0.55)';
    ctx.lineWidth = state.season === 'monsoon' ? 11 : 7;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Western & Eastern Mountain Ranges (ink vector peaks)
    const mountainClusters = [
      { x: 0.14, y: 0.22 },
      { x: 0.19, y: 0.34 },
      { x: 0.29, y: 0.19 },
      { x: 0.36, y: 0.3 },
      { x: 0.68, y: 0.22 },
      { x: 0.85, y: 0.26 },
      { x: 0.87, y: 0.44 },
    ];
    for (const m of mountainClusters) {
      this.drawMountainPeak(ctx, this.mapX(m.x), this.mapY(m.y), state.season === 'winter');
    }

    // Steppe Grasslands / Pine tufts in the north
    const trees = [
      { x: 0.44, y: 0.17 },
      { x: 0.61, y: 0.15 },
      { x: 0.41, y: 0.62 },
      { x: 0.58, y: 0.61 },
    ];
    ctx.strokeStyle = 'rgba(52, 84, 48, 0.48)';
    ctx.lineWidth = 1.4;
    for (const t of trees) {
      const tx = this.mapX(t.x);
      const ty = this.mapY(t.y);
      ctx.beginPath();
      ctx.moveTo(tx - 6, ty + 5);
      ctx.lineTo(tx, ty - 7);
      ctx.lineTo(tx + 6, ty + 5);
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawMountainPeak(ctx: CanvasRenderingContext2D, x: number, y: number, snowy: boolean): void {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - 18, y + 10);
    ctx.lineTo(x, y - 14);
    ctx.lineTo(x + 18, y + 10);
    ctx.closePath();
    ctx.fillStyle = snowy ? 'rgba(232, 238, 244, 0.72)' : 'rgba(130, 108, 84, 0.35)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(66, 48, 32, 0.62)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Ridge shadow line
    ctx.beginPath();
    ctx.moveTo(x, y - 14);
    ctx.lineTo(x + 3, y + 10);
    ctx.strokeStyle = 'rgba(66, 48, 32, 0.35)';
    ctx.stroke();
    ctx.restore();
  }

  private drawRoute(ctx: CanvasRenderingContext2D, route: SupplyRoute, state: SimulationState): void {
    const a = state.regions.find((r) => r.id === route.from);
    const b = state.regions.find((r) => r.id === route.to);
    if (!a || !b) return;

    const x1 = this.mapX(a.x);
    const y1 = this.mapY(a.y);
    const x2 = this.mapX(b.x);
    const y2 = this.mapY(b.y);
    const isSelected = state.selectedRouteId === route.id;

    const color =
      route.status === 'crit'
        ? '#c0312b'
        : route.status === 'warn'
          ? '#c97a16'
          : '#267347';

    ctx.save();
    // Selection glow
    if (isSelected) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = 'rgba(212, 166, 74, 0.65)';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    // Base road track
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = 'rgba(54, 38, 24, 0.38)';
    ctx.lineWidth = 4 + route.upgradeLevel * 1.5;
    ctx.stroke();

    // Dashed throughput flow line
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.6 + route.upgradeLevel * 0.8;
    ctx.setLineDash(route.terrain === 'coastal' ? [6, 6] : [10, 7]);
    const flowSpeed = route.status === 'crit' ? 14 : route.status === 'warn' ? 24 : 38;
    ctx.lineDashOffset = -this.animTime * flowSpeed;
    ctx.stroke();
    ctx.setLineDash([]);

    // Midpoint throughput badge
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    ctx.fillStyle = isSelected ? '#271b11' : 'rgba(248, 239, 220, 0.92)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(mx - 24, my - 10, 48, 20, 6);
    ctx.fill();
    ctx.stroke();

    ctx.font = 'bold 10.5px Spectral, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isSelected ? '#f6dfa8' : '#231911';
    ctx.fillText(`${route.currentLoad}/${route.effectiveCapacity}`, mx, my);

    ctx.restore();
  }

  private drawRegion(ctx: CanvasRenderingContext2D, region: Region, state: SimulationState): void {
    const x = this.mapX(region.x);
    const y = this.mapY(region.y);
    const isSelected = state.selectedRegionId === region.id;
    const lowGrain = region.grain < 24;

    ctx.save();

    // Pulsing warning ring if low grain
    if (lowGrain) {
      const pulse = 24 + Math.sin(this.animTime * 5) * 4;
      ctx.beginPath();
      ctx.arc(x, y, pulse, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(192, 49, 43, 0.72)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Selected brass halo
    if (isSelected) {
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(212, 166, 74, 0.35)';
      ctx.fill();
      ctx.strokeStyle = '#d4a64a';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Heraldic Medallion Node
    ctx.beginPath();
    ctx.arc(x, y, 18, 0, Math.PI * 2);
    ctx.fillStyle = region.id === 'valeria' ? '#8e2323' : '#2f2217';
    ctx.fill();
    ctx.strokeStyle = '#e0b457';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Terrain/role icon inside medallion
    ctx.font = '15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const icon =
      region.id === 'valeria'
        ? '👑'
        : region.terrain === 'mountain'
          ? '⛰️'
          : region.terrain === 'coastal'
            ? '⚓'
            : region.terrain === 'river'
              ? '🌾'
              : '🐎';
    ctx.fillText(icon, x, y + 1);

    // Nameplate Banner below node
    ctx.font = 'bold 12.5px Spectral, serif';
    const labelW = Math.max(76, ctx.measureText(region.name).width + 16);
    ctx.fillStyle = isSelected ? '#271b11' : 'rgba(249, 241, 224, 0.94)';
    ctx.strokeStyle = isSelected ? '#d4a64a' : '#7b5d38';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.roundRect(x - labelW / 2, y + 21, labelW, 20, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isSelected ? '#f6dfa8' : '#231911';
    ctx.fillText(region.name, x, y + 31);

    // Compact Grain Bar under nameplate
    const barW = 56;
    const barX = x - barW / 2;
    const barY = y + 44;
    const ratio = Math.max(0, Math.min(1, region.grain / region.maxGrain));
    ctx.fillStyle = 'rgba(35, 25, 17, 0.72)';
    ctx.fillRect(barX, barY, barW, 5);
    ctx.fillStyle = ratio < 0.22 ? '#e04a42' : ratio < 0.45 ? '#e89b2d' : '#3cb86e';
    ctx.fillRect(barX, barY, barW * ratio, 5);

    ctx.restore();
  }

  private drawWeatherParticles(ctx: CanvasRenderingContext2D, state: SimulationState, dt: number): void {
    if (state.season === 'dry') return;
    ctx.save();
    for (const p of this.particles) {
      p.y += p.speed * dt * (state.season === 'monsoon' ? 1.4 : 0.35);
      p.x += (state.season === 'monsoon' ? -0.25 : 0.08) * dt;
      if (p.y > 1) {
        p.y = -0.02;
        p.x = Math.random();
      }
      if (p.x < 0) p.x += 1;
      if (p.x > 1) p.x -= 1;

      const px = p.x * this.width;
      const py = p.y * this.height;
      if (state.season === 'monsoon') {
        ctx.strokeStyle = 'rgba(38, 86, 130, 0.36)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 6, py + 14);
        ctx.stroke();
      } else {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }
}
