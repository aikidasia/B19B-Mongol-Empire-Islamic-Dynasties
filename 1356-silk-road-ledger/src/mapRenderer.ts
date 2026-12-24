import { CITY_HUBS, TRADE_ROUTES } from './simulation';
import type { ActiveCaravan, CityHub, FloatingPopup, GameStateSnapshot } from './types';

interface MapTransform {
  drawX: number;
  drawY: number;
  drawW: number;
  drawH: number;
}

export class SilkRoadMapRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private mapImg = new Image();
  private caravanImg = new Image();
  private mapReady = false;
  private caravanReady = false;

  private caravans: ActiveCaravan[] = [];
  private popups: FloatingPopup[] = [];
  private nextId = 1;
  private elapsed = 0;
  private raidFlashTimer = 0;
  private selectedCityId: string | null = null;
  private width = 1280;
  private height = 720;
  private transform: MapTransform = { drawX: 0, drawY: 0, drawW: 1280, drawH: 720 };

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Could not initialize 2D map canvas context.');
    }
    this.ctx = context;

    this.mapImg.onload = () => {
      this.mapReady = true;
      this.computeTransform();
    };
    this.mapImg.src = 'assets/backgrounds/silk_road_map.png';

    this.caravanImg.onload = () => {
      this.caravanReady = true;
    };
    this.caravanImg.src = 'assets/sprites/caravan_icon.png';

    this.seedCaravans();
    this.resize();
  }

  private seedCaravans(): void {
    this.caravans = [];
    TRADE_ROUTES.forEach((route, idx) => {
      // Two caravans per route moving in opposite directions for lively trade traffic
      this.caravans.push({
        id: this.nextId++,
        routeId: route.id,
        good: route.good,
        progress: (idx * 0.23) % 1,
        speed: 0.055 + idx * 0.008,
        direction: 1,
        bobPhase: idx * 1.4,
        raided: false,
      });
      this.caravans.push({
        id: this.nextId++,
        routeId: route.id,
        good: route.good,
        progress: (0.52 + idx * 0.19) % 1,
        speed: 0.048 + idx * 0.007,
        direction: -1,
        bobPhase: idx * 2.1 + 1,
        raided: false,
      });
    });
  }

  public resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.max(1, Math.floor(this.width * dpr));
    this.canvas.height = Math.max(1, Math.floor(this.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.computeTransform();
  }

  private computeTransform(): void {
    const imgW = this.mapImg.naturalWidth || 2048;
    const imgH = this.mapImg.naturalHeight || 1024;
    const scale = Math.max(this.width / imgW, this.height / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const drawX = (this.width - drawW) * 0.5;
    const drawY = (this.height - drawH) * 0.5;
    this.transform = { drawX, drawY, drawW, drawH };
  }

  private toScreen(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.transform.drawX + nx * this.transform.drawW,
      y: this.transform.drawY + ny * this.transform.drawH,
    };
  }

  public setSelectedCity(cityId: string | null): void {
    this.selectedCityId = cityId;
  }

  public pickCity(clientX: number, clientY: number): CityHub | null {
    const hitRadius = 32;
    for (const hub of CITY_HUBS) {
      const pt = this.toScreen(hub.nx, hub.ny);
      const dx = clientX - pt.x;
      const dy = clientY - pt.y;
      if (dx * dx + dy * dy <= hitRadius * hitRadius) {
        return hub;
      }
    }
    return null;
  }

  public spawnPopup(nx: number, ny: number, text: string, color = '#124c3e'): void {
    this.popups.push({
      id: this.nextId++,
      nx,
      ny,
      text,
      color,
      life: 0,
      maxLife: 2.3,
    });
  }

  public triggerMonthFeedback(
    raidOccurred: boolean,
    raidRepelled: boolean,
    tollSilver: number,
    redemptionOccurred: boolean,
    redemptionHonored: boolean
  ): void {
    if (raidOccurred && !raidRepelled) {
      this.raidFlashTimer = 1.6;
      this.spawnPopup(0.455, 0.41, 'Bandit Raid! Cargo Lost', '#b03a28');
    } else if (raidOccurred && raidRepelled) {
      this.spawnPopup(0.455, 0.41, 'Bandits Repelled! +Bonus', '#124c3e');
    } else {
      this.spawnPopup(0.62, 0.40, `+${tollSilver} Silver Collected`, '#124c3e');
    }

    if (redemptionOccurred) {
      this.spawnPopup(
        0.785,
        0.37,
        redemptionHonored ? 'Chao Redeemed!' : 'Silver Shortfall!',
        redemptionHonored ? '#1b6b57' : '#b03a28'
      );
    }
  }

  public update(dt: number, state: GameStateSnapshot): void {
    this.elapsed += dt;
    if (this.raidFlashTimer > 0) {
      this.raidFlashTimer = Math.max(0, this.raidFlashTimer - dt);
    }

    // Speed scales gently with trade volume so flourishing trade looks lively!
    const volumeScale = 0.72 + Math.min(1.6, state.lastGoods.total / 150) * 0.65;
    for (const c of this.caravans) {
      c.progress += c.speed * volumeScale * dt * c.direction;
      if (c.progress > 1) {
        c.progress = 1;
        c.direction = -1;
      } else if (c.progress < 0) {
        c.progress = 0;
        c.direction = 1;
      }
    }

    for (let i = this.popups.length - 1; i >= 0; i--) {
      this.popups[i].life += dt;
      if (this.popups[i].life >= this.popups[i].maxLife) {
        this.popups.splice(i, 1);
      }
    }
  }

  public render(state: GameStateSnapshot): void {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. Parchment Map Backdrop
    if (this.mapReady) {
      ctx.drawImage(
        this.mapImg,
        this.transform.drawX,
        this.transform.drawY,
        this.transform.drawW,
        this.transform.drawH
      );
    } else {
      ctx.fillStyle = '#efe2c6';
      ctx.fillRect(0, 0, this.width, this.height);
    }

    // Soft warm parchment vignette so HUD panels read with high contrast
    const vignette = ctx.createRadialGradient(
      this.width * 0.5,
      this.height * 0.48,
      Math.min(this.width, this.height) * 0.25,
      this.width * 0.5,
      this.height * 0.5,
      Math.max(this.width, this.height) * 0.75
    );
    vignette.addColorStop(0, 'rgba(244, 234, 213, 0.04)');
    vignette.addColorStop(1, 'rgba(34, 24, 15, 0.34)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, this.width, this.height);

    // 2. Trade Route Arcs
    const hubById = new Map(CITY_HUBS.map((h) => [h.id, h]));
    const dashOffset = -(this.elapsed * 22);

    for (const route of TRADE_ROUTES) {
      const a = hubById.get(route.from);
      const b = hubById.get(route.to);
      if (!a || !b) continue;

      const p0 = this.toScreen(a.nx, a.ny);
      const p2 = this.toScreen(b.nx, b.ny);
      const ctrl = this.toScreen((a.nx + b.nx) * 0.5, (a.ny + b.ny) * 0.5 + route.curveY);

      // Soft parchment under-glow for legibility over mountain shading
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.quadraticCurveTo(ctrl.x, ctrl.y, p2.x, p2.y);
      ctx.strokeStyle = 'rgba(249, 241, 224, 0.72)';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Main animated trade corridor
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.quadraticCurveTo(ctrl.x, ctrl.y, p2.x, p2.y);
      ctx.strokeStyle = this.raidFlashTimer > 0 ? '#b03a28' : route.color;
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 7]);
      ctx.lineDashOffset = dashOffset;
      ctx.stroke();
      ctx.restore();
    }

    // 3. Animated Caravans along routes
    const routeById = new Map(TRADE_ROUTES.map((r) => [r.id, r]));
    for (const c of this.caravans) {
      const route = routeById.get(c.routeId);
      if (!route) continue;
      const a = hubById.get(route.from);
      const b = hubById.get(route.to);
      if (!a || !b) continue;

      const p0 = this.toScreen(a.nx, a.ny);
      const p2 = this.toScreen(b.nx, b.ny);
      const ctrl = this.toScreen((a.nx + b.nx) * 0.5, (a.ny + b.ny) * 0.5 + route.curveY);

      const t = c.progress;
      const mt = 1 - t;
      const x = mt * mt * p0.x + 2 * mt * t * ctrl.x + t * t * p2.x;
      const y = mt * mt * p0.y + 2 * mt * t * ctrl.y + t * t * p2.y;

      // Tangent X determines facing direction (caravan_icon faces right)
      const dx = (2 * mt * (ctrl.x - p0.x) + 2 * t * (p2.x - ctrl.x)) * c.direction;
      const bob = Math.sin(this.elapsed * 5.2 + c.bobPhase) * 2.2;

      ctx.save();
      ctx.translate(x, y + bob - 6);
      // Soft ground shadow
      ctx.fillStyle = 'rgba(38, 28, 18, 0.25)';
      ctx.beginPath();
      ctx.ellipse(0, 14 - bob, 14, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      if (this.caravanReady) {
        const size = this.width < 680 ? 30 : 38;
        if (dx < 0) {
          ctx.scale(-1, 1);
        }
        ctx.drawImage(this.caravanImg, -size * 0.5, -size * 0.5, size, size);
      } else {
        ctx.fillStyle = route.color;
        ctx.beginPath();
        ctx.arc(0, 0, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 4. City Hub Medallions & Crisp Parchment Nameplates
    for (const hub of CITY_HUBS) {
      const pt = this.toScreen(hub.nx, hub.ny);
      const isSelected = this.selectedCityId === hub.id;
      const pulse = isSelected ? Math.sin(this.elapsed * 5) * 2.5 : 0;

      ctx.save();
      // Outer jade/gold ring
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 11 + pulse, 0, Math.PI * 2);
      ctx.fillStyle = isSelected ? '#d8a94b' : '#f9f1e0';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = isSelected ? '#124c3e' : '#1b6b57';
      ctx.stroke();

      // Inner seal dot
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#b03a28';
      ctx.fill();

      // Nameplate pill
      ctx.font = '700 14px Spectral, Georgia, serif';
      const label = hub.name;
      const textW = ctx.measureText(label).width;
      const padX = 8;
      const boxW = textW + padX * 2;
      const boxH = 22;
      const boxX = pt.x - boxW * 0.5;
      const boxY = pt.y + 15;

      ctx.fillStyle = 'rgba(249, 241, 224, 0.94)';
      ctx.strokeStyle = 'rgba(74, 53, 32, 0.45)';
      ctx.lineWidth = 1.2;
      roundRect(ctx, boxX, boxY, boxW, boxH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#261c12';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, pt.x, boxY + boxH * 0.5 + 0.5);
      ctx.restore();
    }

    // 5. Floating Event Popups
    for (const pop of this.popups) {
      const pt = this.toScreen(pop.nx, pop.ny);
      const progress = pop.life / pop.maxLife;
      const alpha = progress < 0.75 ? 1 : Math.max(0, (1 - progress) / 0.25);
      const riseY = progress * 34;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '700 15px Spectral, Georgia, serif';
      const tw = ctx.measureText(pop.text).width;
      const bw = tw + 18;
      const bh = 28;
      const bx = pt.x - bw * 0.5;
      const by = pt.y - 34 - riseY;

      ctx.fillStyle = 'rgba(250, 243, 226, 0.96)';
      ctx.strokeStyle = pop.color;
      ctx.lineWidth = 2;
      roundRect(ctx, bx, by, bw, bh, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pop.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pop.text, pt.x, by + bh * 0.5);
      ctx.restore();
    }

    // Subtle protection status watermark when inflation is high
    if (state.inflation >= 7.5) {
      ctx.save();
      ctx.fillStyle = 'rgba(176, 58, 40, 0.08)';
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.restore();
    }
  }
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
