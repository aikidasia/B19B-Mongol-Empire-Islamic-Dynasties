import { HUBS, HUB_ORDER, ROUTES } from './content';
import type { GameState, HubId, RouteConfig } from './types';

interface CaravanSpriteAgent {
  route: RouteConfig;
  t: number; // 0..1 progress along route
  speed: number;
  direction: 1 | -1;
  bobOffset: number;
}

interface FloatingPop {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

function quadPoint(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number,
): { x: number; y: number; dx: number } {
  const u = 1 - t;
  const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
  const y = u * u * y0 + 2 * u * t * cy + t * t * y1;
  const dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx);
  return { x, y, dx };
}

export class SaharaMapCanvas {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private mapImg = new Image();
  private caravanImg = new Image();
  private hubImg = new Image();
  private imagesReady = { map: false, caravan: false, hub: false };

  private caravans: CaravanSpriteAgent[] = [];
  private pops: FloatingPop[] = [];
  private dust: DustParticle[] = [];
  private animTime = 0;
  private width = 640;
  private height = 360;
  private dpr = 1;
  private onSelectHub: (hubId: HubId | null) => void;

  constructor(
    canvas: HTMLCanvasElement,
    onSelectHub: (hubId: HubId | null) => void,
  ) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D context unavailable for map canvas');
    this.ctx = ctx;
    this.onSelectHub = onSelectHub;

    this.loadAssets();
    this.seedCaravans();
    this.seedDust();
    this.bindPointer();
  }

  private loadAssets(): void {
    this.mapImg.onload = () => {
      this.imagesReady.map = true;
    };
    this.mapImg.src = 'assets/backgrounds/sahara_map.png';

    this.caravanImg.onload = () => {
      this.imagesReady.caravan = true;
    };
    this.caravanImg.src = 'assets/sprites/camel_caravan.png';

    this.hubImg.onload = () => {
      this.imagesReady.hub = true;
    };
    this.hubImg.src = 'assets/sprites/hub_citadel.png';
  }

  private seedCaravans(): void {
    this.caravans = [];
    ROUTES.forEach((route, idx) => {
      // Two caravans per route moving smoothly
      for (let i = 0; i < 2; i++) {
        this.caravans.push({
          route,
          t: (i * 0.5 + idx * 0.17) % 1,
          speed: 0.085 + (idx % 3) * 0.012,
          direction: i === 0 ? 1 : -1,
          bobOffset: (idx + i) * 1.9,
        });
      }
    });
  }

  private seedDust(): void {
    this.dust = [];
    for (let i = 0; i < 36; i++) {
      this.dust.push({
        x: Math.random(),
        y: Math.random(),
        vx: 0.18 + Math.random() * 0.22,
        vy: 0.04 + Math.random() * 0.07,
        r: 10 + Math.random() * 22,
        alpha: 0.16 + Math.random() * 0.22,
      });
    }
  }

  private bindPointer(): void {
    this.canvas.addEventListener('pointerdown', (ev) => {
      const rect = this.canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const mx = ev.clientX - rect.left;
      const my = ev.clientY - rect.top;
      const hitRadius = Math.max(28, Math.min(rect.width, rect.height) * 0.095);

      let found: HubId | null = null;
      for (const hubId of HUB_ORDER) {
        const cfg = HUBS[hubId];
        const hx = cfg.nx * rect.width;
        const hy = cfg.ny * rect.height;
        const dist = Math.hypot(mx - hx, my - hy);
        if (dist <= hitRadius) {
          found = hubId;
          break;
        }
      }
      this.onSelectHub(found);
    });
  }

  resize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(160, Math.round(rect.height));
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (
      this.canvas.width !== Math.round(w * this.dpr) ||
      this.canvas.height !== Math.round(h * this.dpr)
    ) {
      this.canvas.width = Math.round(w * this.dpr);
      this.canvas.height = Math.round(h * this.dpr);
    }
    this.width = w;
    this.height = h;
  }

  spawnCycleBurst(state: GameState): void {
    // Spawn crisp floating gold/salt arrival numbers over Timbuktu, Gao, and Niani
    const targets: Array<{ hub: HubId; text: string; color: string }> = [
      {
        hub: 'timbuktu',
        text: `+${Math.round(state.lastReport.tollRevenue * 0.55)}M Toll`,
        color: '#8C6214',
      },
      {
        hub: 'gao',
        text:
          state.lastReport.gradualReleased > 0
            ? `Hajj +${state.lastReport.gradualReleased}M`
            : `+${Math.round(state.lastReport.tollRevenue * 0.45)}M Toll`,
        color: '#2E7D6B',
      },
      {
        hub: 'niani',
        text: `${state.caravanVolume} Caravans`,
        color: '#2E1E12',
      },
    ];

    targets.forEach((item, idx) => {
      const cfg = HUBS[item.hub];
      this.pops.push({
        x: cfg.nx,
        y: cfg.ny - 0.08 - idx * 0.01,
        text: item.text,
        color: item.color,
        life: 0,
        maxLife: 1.85,
      });
    });
  }

  update(dt: number, state: GameState): void {
    const safeDt = Math.min(dt, 0.1);
    this.animTime += safeDt;

    const volumeFactor = Math.max(0.35, state.caravanVolume / 24);
    for (const c of this.caravans) {
      const isStormRoute =
        state.sandstorm.active &&
        !state.sandstorm.mitigated &&
        state.sandstorm.routeId === c.route.id;
      const speedMult = isStormRoute ? 0.28 : volumeFactor;
      c.t += c.speed * speedMult * safeDt;
      if (c.t >= 1) {
        c.t -= 1;
      }
    }

    // Update floating labels
    for (let i = this.pops.length - 1; i >= 0; i--) {
      this.pops[i].life += safeDt;
      this.pops[i].y -= safeDt * 0.032;
      if (this.pops[i].life >= this.pops[i].maxLife) {
        this.pops.splice(i, 1);
      }
    }

    // Update sandstorm dust
    if (state.sandstorm.active) {
      for (const p of this.dust) {
        p.x += p.vx * safeDt;
        p.y += p.vy * safeDt;
        if (p.x > 1.1) p.x = -0.1;
        if (p.y > 1.1) p.y = -0.1;
      }
    }
  }

  render(state: GameState): void {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // 1. Parchment map backdrop (cover fill)
    if (this.imagesReady.map) {
      const imgAspect = this.mapImg.width / this.mapImg.height;
      const canvasAspect = w / h;
      let drawW = w;
      let drawH = h;
      let ox = 0;
      let oy = 0;
      if (canvasAspect > imgAspect) {
        drawH = w / imgAspect;
        oy = (h - drawH) * 0.5;
      } else {
        drawW = h * imgAspect;
        ox = (w - drawW) * 0.5;
      }
      ctx.drawImage(this.mapImg, ox, oy, drawW, drawH);
      // Warm parchment wash to keep route graphics crisp
      ctx.fillStyle = 'rgba(244, 231, 206, 0.14)';
      ctx.fillRect(0, 0, w, h);
    } else {
      ctx.fillStyle = '#E8D5B0';
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Trade Route Curves
    for (const route of ROUTES) {
      const from = HUBS[route.from];
      const to = HUBS[route.to];
      const x0 = from.nx * w;
      const y0 = from.ny * h;
      const x1 = to.nx * w;
      const y1 = to.ny * h;
      const cx = ((from.nx + to.nx) * 0.5 + route.curveDx) * w;
      const cy = ((from.ny + to.ny) * 0.5 + route.curveDy) * h;

      const isStorm =
        state.sandstorm.active && state.sandstorm.routeId === route.id;
      const isMitigated = isStorm && state.sandstorm.mitigated;

      // Soft under-glow path
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.lineWidth = isStorm && !isMitigated ? 8 : 6;
      ctx.strokeStyle =
        isStorm && !isMitigated
          ? 'rgba(184, 93, 59, 0.42)'
          : route.cargo === 'salt'
            ? 'rgba(46, 125, 107, 0.28)'
            : 'rgba(200, 155, 60, 0.34)';
      ctx.stroke();

      // Animated dashed caravan flow line
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(cx, cy, x1, y1);
      ctx.lineWidth = 2.6;
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = -this.animTime * (isStorm && !isMitigated ? 10 : 28);
      ctx.strokeStyle =
        isStorm && !isMitigated
          ? '#B85D3B'
          : route.cargo === 'salt'
            ? '#2E7D6B'
            : '#A6781E';
      ctx.stroke();
      ctx.restore();
    }

    // 3. Animated Camel Caravans
    const caravanSize = Math.max(24, Math.min(40, w * 0.058));
    for (const c of this.caravans) {
      const from = HUBS[c.route.from];
      const to = HUBS[c.route.to];
      const tVal = c.direction === 1 ? c.t : 1 - c.t;
      const x0 = from.nx * w;
      const y0 = from.ny * h;
      const x1 = to.nx * w;
      const y1 = to.ny * h;
      const cx = ((from.nx + to.nx) * 0.5 + c.route.curveDx) * w;
      const cy = ((from.ny + to.ny) * 0.5 + c.route.curveDy) * h;

      const pt = quadPoint(x0, y0, cx, cy, x1, y1, tVal);
      const bob = Math.sin(this.animTime * 7 + c.bobOffset) * 1.6;
      const movingLeft = (c.direction === 1 ? pt.dx : -pt.dx) < 0;

      ctx.save();
      ctx.translate(pt.x, pt.y + bob);

      // Subtle shadow under caravan
      ctx.fillStyle = 'rgba(46, 30, 18, 0.22)';
      ctx.beginPath();
      ctx.ellipse(0, caravanSize * 0.26, caravanSize * 0.38, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();

      if (this.imagesReady.caravan) {
        if (movingLeft) ctx.scale(-1, 1);
        ctx.drawImage(
          this.caravanImg,
          -caravanSize * 0.5,
          -caravanSize * 0.55,
          caravanSize,
          caravanSize,
        );
      } else {
        ctx.fillStyle = c.route.cargo === 'salt' ? '#2E7D6B' : '#C89B3C';
        ctx.beginPath();
        ctx.arc(0, 0, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 4. Sandstorm Dust Overlay on affected route
    if (state.sandstorm.active && state.sandstorm.routeId) {
      const route = ROUTES.find((r) => r.id === state.sandstorm.routeId);
      if (route) {
        const from = HUBS[route.from];
        const to = HUBS[route.to];
        const mx = ((from.nx + to.nx) * 0.5 + route.curveDx * 0.5) * w;
        const my = ((from.ny + to.ny) * 0.5 + route.curveDy * 0.5) * h;
        const stormR = Math.max(54, w * 0.14);

        ctx.save();
        const alphaMult = state.sandstorm.mitigated ? 0.35 : 0.88;
        const grad = ctx.createRadialGradient(mx, my, 8, mx, my, stormR);
        grad.addColorStop(0, `rgba(184, 93, 59, ${0.42 * alphaMult})`);
        grad.addColorStop(0.65, `rgba(214, 152, 86, ${0.26 * alphaMult})`);
        grad.addColorStop(1, 'rgba(214, 152, 86, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(mx, my, stormR, 0, Math.PI * 2);
        ctx.fill();

        // Swirling wind particles around the storm center
        for (let i = 0; i < 14; i++) {
          const p = this.dust[i];
          const px = mx + (p.x - 0.5) * stormR * 1.5;
          const py = my + (p.y - 0.5) * stormR * 1.1;
          ctx.fillStyle = `rgba(196, 128, 66, ${p.alpha * alphaMult})`;
          ctx.beginPath();
          ctx.ellipse(px, py, p.r * 0.7, p.r * 0.3, -0.25, 0, Math.PI * 2);
          ctx.fill();
        }

        // Storm badge
        const badgeText = state.sandstorm.mitigated
          ? 'RELIEF GUIDES ACTIVE'
          : 'SANDSTORM DELAY';
        ctx.font = '700 10px "SpaceMono", monospace';
        const tw = ctx.measureText(badgeText).width + 14;
        ctx.fillStyle = state.sandstorm.mitigated ? '#2E7D6B' : '#9E3D22';
        this.roundRect(ctx, mx - tw / 2, my - 11, tw, 20, 6);
        ctx.fill();
        ctx.fillStyle = '#FDF6E7';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, mx, my - 1);
        ctx.restore();
      }
    }

    // 5. Hub Landmarks & Nameplates
    const hubSize = Math.max(32, Math.min(48, w * 0.072));
    for (const hubId of HUB_ORDER) {
      const cfg = HUBS[hubId];
      const hubState = state.hubs[hubId];
      const hx = cfg.nx * w;
      const hy = cfg.ny * h;
      const selected = state.selectedHubId === hubId;

      ctx.save();

      // Selection ring
      if (selected) {
        ctx.strokeStyle = '#C89B3C';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(hx, hy, hubSize * 0.62, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Soft parchment medallion under citadel
      ctx.fillStyle =
        cfg.role === 'salt_mine'
          ? 'rgba(46, 125, 107, 0.24)'
          : cfg.role === 'gold_field'
            ? 'rgba(229, 185, 78, 0.32)'
            : 'rgba(244, 231, 206, 0.72)';
      ctx.beginPath();
      ctx.arc(hx, hy, hubSize * 0.52, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(46, 30, 18, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      if (this.imagesReady.hub) {
        ctx.drawImage(
          this.hubImg,
          hx - hubSize * 0.48,
          hy - hubSize * 0.52,
          hubSize * 0.96,
          hubSize * 0.96,
        );
      }

      // Toll station mini badge
      if (cfg.isTollStation) {
        ctx.fillStyle = '#2E1E12';
        this.roundRect(ctx, hx + hubSize * 0.26, hy - hubSize * 0.5, 34, 15, 4);
        ctx.fill();
        ctx.fillStyle = '#E5B94E';
        ctx.font = '700 9px "SpaceMono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${state.tariffRate}%`, hx + hubSize * 0.26 + 17, hy - hubSize * 0.5 + 7.5);
      }

      // Crisp Parchment Nameplate below hub
      const label = cfg.name;
      ctx.font = '700 12px "Spectral", Georgia, serif';
      const lw = Math.max(66, ctx.measureText(label).width + 16);
      const plateY = hy + hubSize * 0.44;

      ctx.fillStyle = selected ? '#2E1E12' : 'rgba(248, 238, 217, 0.94)';
      ctx.strokeStyle = selected ? '#E5B94E' : '#8C6214';
      ctx.lineWidth = 1.25;
      this.roundRect(ctx, hx - lw / 2, plateY, lw, 20, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = selected ? '#F8EED9' : '#2E1E12';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, hx, plateY + 10);

      // Tiny Gold / Salt stock micro-bars under nameplate
      const barW = lw - 10;
      const bx = hx - barW / 2;
      const by = plateY + 22;
      const goldFrac = Math.min(1, hubState.goldStock / 380);
      const saltFrac = Math.min(1, hubState.saltStock / 380);

      ctx.fillStyle = 'rgba(46, 30, 18, 0.25)';
      ctx.fillRect(bx, by, barW, 3);
      ctx.fillStyle = '#C89B3C';
      ctx.fillRect(bx, by, barW * goldFrac, 3);

      ctx.fillStyle = 'rgba(46, 30, 18, 0.25)';
      ctx.fillRect(bx, by + 4, barW, 3);
      ctx.fillStyle = '#2E7D6B';
      ctx.fillRect(bx, by + 4, barW * saltFrac, 3);

      ctx.restore();
    }

    // 6. Floating Cycle Arrival Numbers
    for (const pop of this.pops) {
      const alpha = Math.max(0, 1 - pop.life / pop.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '700 12px "SpaceMono", monospace';
      const tw = ctx.measureText(pop.text).width + 12;
      const px = pop.x * w;
      const py = pop.y * h;
      ctx.fillStyle = 'rgba(248, 238, 217, 0.92)';
      this.roundRect(ctx, px - tw / 2, py - 10, tw, 20, 6);
      ctx.fill();
      ctx.fillStyle = pop.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pop.text, px, py);
      ctx.restore();
    }

    ctx.restore();
  }

  private roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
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
}
