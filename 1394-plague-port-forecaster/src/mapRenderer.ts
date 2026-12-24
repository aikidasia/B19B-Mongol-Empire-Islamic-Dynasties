import { LAZARETTO_POS, ORIGIN_PORTS, PORTS, RAGUSA_POS } from './data';
import { getPortCurrentRisk, getShipMapPos } from './simulation';
import { Ship, SimState } from './types';

interface ViewportRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export class MapRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private mapImg = new Image();
  private shipImg = new Image();
  private mapLoaded = false;
  private shipLoaded = false;
  private rect: ViewportRect = { x: 0, y: 0, w: 1, h: 1 };
  private time = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not initialize 2D map context');
    this.ctx = ctx;

    this.mapImg.src = 'assets/backgrounds/mediterranean_map.png';
    this.mapImg.onload = () => {
      this.mapLoaded = true;
    };

    this.shipImg.src = 'assets/sprites/merchant_ship.png';
    this.shipImg.onload = () => {
      this.shipLoaded = true;
    };
  }

  resize(): void {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, parent.clientWidth);
    const h = Math.max(1, parent.clientHeight);
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Compute cover/fit rect so Mediterranean map fills cleanly without distortion
    const imgAspect = 2.0; // 2048x1024
    const viewAspect = w / h;
    if (viewAspect > imgAspect) {
      const drawW = w;
      const drawH = w / imgAspect;
      this.rect = { x: 0, y: (h - drawH) * 0.42, w: drawW, h: drawH };
    } else {
      const drawH = h;
      const drawW = h * imgAspect;
      // Bias horizontal framing slightly toward center-right (Adriatic + Eastern Med)
      this.rect = { x: (w - drawW) * 0.52, y: 0, w: drawW, h: drawH };
    }
  }

  private uvToCanvas(u: number, v: number): { x: number; y: number } {
    return {
      x: this.rect.x + u * this.rect.w,
      y: this.rect.y + v * this.rect.h,
    };
  }

  /** Hit-test click/tap in canvas CSS pixels against ships */
  pickShipAt(cssX: number, cssY: number, ships: Ship[]): Ship | null {
    let best: Ship | null = null;
    let bestDist = 32; // generous touch hit radius
    for (const ship of ships) {
      if (ship.status === 'cleared' || ship.status === 'turned_away') continue;
      const uv = getShipMapPos(ship);
      const pt = this.uvToCanvas(uv.u, uv.v);
      const d = Math.hypot(cssX - pt.x, cssY - pt.y);
      if (d < bestDist) {
        bestDist = d;
        best = ship;
      }
    }
    return best;
  }

  render(state: SimState, dtSeconds: number): void {
    this.time += dtSeconds;
    const ctx = this.ctx;
    const w = this.canvas.clientWidth;
    const h = this.canvas.clientHeight;
    if (w <= 0 || h <= 0) return;

    ctx.clearRect(0, 0, w, h);

    // 1. Background Mediterranean Portolan Map
    if (this.mapLoaded) {
      ctx.drawImage(this.mapImg, this.rect.x, this.rect.y, this.rect.w, this.rect.h);
    } else {
      ctx.fillStyle = '#5c7a82';
      ctx.fillRect(0, 0, w, h);
    }

    // Subtle aged parchment vignette around map edges
    const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.35, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(34, 22, 12, 0.28)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    const hasRiskAlerts = state.unlockedWorkflows.includes('origin_alerts');

    // 2. Maritime Shipping Lanes
    ctx.save();
    for (const portId of ORIGIN_PORTS) {
      const port = PORTS[portId];
      const risk = getPortCurrentRisk(portId, state.day);
      ctx.beginPath();
      port.routeToRagusa.forEach((pt, idx) => {
        const c = this.uvToCanvas(pt.u, pt.v);
        if (idx === 0) ctx.moveTo(c.x, c.y);
        else ctx.lineTo(c.x, c.y);
      });

      if (hasRiskAlerts && risk >= 0.52) {
        ctx.strokeStyle = 'rgba(176, 44, 45, 0.78)';
        ctx.lineWidth = 2.6;
      } else if (hasRiskAlerts && risk >= 0.34) {
        ctx.strokeStyle = 'rgba(196, 122, 24, 0.72)';
        ctx.lineWidth = 2.2;
      } else {
        ctx.strokeStyle = 'rgba(44, 31, 20, 0.42)';
        ctx.lineWidth = 1.8;
      }
      ctx.setLineDash([7, 6]);
      ctx.lineDashOffset = -this.time * 14;
      ctx.stroke();
    }
    ctx.restore();

    // 3. Lazaretto Quarantine Anchorage Ring (offshore Ragusa)
    const laz = this.uvToCanvas(LAZARETTO_POS.u, LAZARETTO_POS.v);
    ctx.save();
    ctx.beginPath();
    ctx.arc(laz.x, laz.y, 24 + Math.sin(this.time * 2) * 1.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(201, 123, 30, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(184, 107, 20, 0.75)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.restore();

    // 4. Origin Port Markers & Labels
    for (const portId of ORIGIN_PORTS) {
      const port = PORTS[portId];
      const pt = this.uvToCanvas(port.pos.u, port.pos.v);
      const risk = getPortCurrentRisk(portId, state.day);

      let pinColor = '#2a5f70';
      if (hasRiskAlerts) {
        pinColor = risk >= 0.52 ? '#a6292a' : risk >= 0.34 ? '#c47b19' : '#2d6a4f';
      }

      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = pinColor;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fbf3e0';
      ctx.stroke();

      this.drawPortLabel(pt.x, pt.y - 11, port.name, hasRiskAlerts && risk >= 0.52 ? '#9e2a2b' : '#2a1d12');
    }

    // 5. Ragusa (Dubrovnik) Home Port Marker
    const rag = this.uvToCanvas(RAGUSA_POS.u, RAGUSA_POS.v);
    const pulse = 10 + Math.sin(this.time * 3.2) * 3;
    ctx.beginPath();
    ctx.arc(rag.x, rag.y, pulse, 0, Math.PI * 2);
    ctx.fillStyle = state.citySymptomatic > 20 ? 'rgba(168, 40, 41, 0.28)' : 'rgba(194, 142, 44, 0.28)';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(rag.x, rag.y, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = state.citySymptomatic > 20 ? '#9e2a2b' : '#b88324';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#fff8e8';
    ctx.stroke();

    this.drawPortLabel(rag.x + 6, rag.y - 14, 'RAGUSA (Dubrovnik)', '#7a1f20', true);

    // 6. Merchant Ships
    for (const ship of state.ships) {
      this.drawShip(ship, ship.id === state.selectedShipId);
    }

    // 7. Floating Callouts
    for (const c of state.callouts) {
      const pt = this.uvToCanvas(c.u, c.v);
      const t = c.life / c.maxLife;
      const alpha = t < 0.7 ? 1 : Math.max(0, 1 - (t - 0.7) / 0.3);
      const yOff = -22 - t * 24;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = '700 12.5px Spectral, Georgia, serif';
      const tw = ctx.measureText(c.text).width;
      ctx.fillStyle = 'rgba(250, 243, 227, 0.94)';
      ctx.strokeStyle = c.color;
      ctx.lineWidth = 1.5;
      this.roundRect(pt.x - tw / 2 - 7, pt.y + yOff - 11, tw + 14, 20, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = c.color;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(c.text, pt.x, pt.y + yOff - 1);
      ctx.restore();
    }
  }

  private drawShip(ship: Ship, selected: boolean): void {
    const ctx = this.ctx;
    const uv = getShipMapPos(ship);
    const pt = this.uvToCanvas(uv.u, uv.v);
    const bob = Math.sin(this.time * 2.8 + ship.id * 1.7) * 2.0;

    let ringColor = '#1f5c6e'; // sailing
    if (ship.symptomsDetected) ringColor = '#b52829';
    else if (ship.status === 'quarantine') ringColor = '#c97b1e';
    else if (ship.status === 'cleared') ringColor = '#2a6847';
    else if (ship.status === 'turned_away') ringColor = '#6b5b4b';

    ctx.save();
    if (ship.status === 'cleared' || ship.status === 'turned_away') {
      ctx.globalAlpha = Math.max(0.15, 1 - ship.departTimer / 1.8);
    }

    // Status halo ring
    ctx.beginPath();
    ctx.arc(pt.x, pt.y + bob, selected ? 20 : 15, 0, Math.PI * 2);
    ctx.fillStyle = selected ? 'rgba(255, 248, 232, 0.92)' : 'rgba(250, 242, 224, 0.78)';
    ctx.fill();
    ctx.lineWidth = selected ? 3 : 2;
    ctx.strokeStyle = ringColor;
    ctx.stroke();

    // Ship raster sprite
    const size = selected ? 34 : 28;
    if (this.shipLoaded) {
      ctx.drawImage(this.shipImg, pt.x - size / 2, pt.y + bob - size / 2 - 1, size, size);
    } else {
      ctx.fillStyle = '#6c4928';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y + bob, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Quarantine day badge or alert badge
    if (ship.status === 'quarantine' || ship.symptomsDetected) {
      const label = ship.symptomsDetected ? '!' : `${ship.daysHeld}d`;
      ctx.font = '700 10.5px Spectral, Georgia, serif';
      const bw = Math.max(18, ctx.measureText(label).width + 8);
      ctx.fillStyle = ship.symptomsDetected ? '#9e2a2b' : '#b86b14';
      this.roundRect(pt.x + 8, pt.y + bob - 19, bw, 15, 7);
      ctx.fill();
      ctx.fillStyle = '#fffaf0';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, pt.x + 8 + bw / 2, pt.y + bob - 11.5);
    }

    ctx.restore();
  }

  private drawPortLabel(x: number, y: number, text: string, color: string, bold = false): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = `${bold ? '700 12.5px' : '700 11.5px'} Spectral, Georgia, serif`;
    const tw = ctx.measureText(text).width;
    const padX = 6;
    const rx = Math.max(6, Math.min(this.canvas.clientWidth - tw - padX * 2 - 6, x - tw / 2 - padX));
    const ry = Math.max(6, y - 10);

    ctx.fillStyle = 'rgba(250, 243, 227, 0.9)';
    ctx.strokeStyle = 'rgba(112, 84, 52, 0.55)';
    ctx.lineWidth = 1;
    this.roundRect(rx, ry, tw + padX * 2, 18, 4);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, rx + padX, ry + 9.5);
    ctx.restore();
  }

  private roundRect(x: number, y: number, w: number, h: number, r: number): void {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
}
