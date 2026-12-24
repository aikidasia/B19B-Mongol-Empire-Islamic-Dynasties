import {
  COL_LABELS,
  GRID_COLS,
  GRID_ROWS,
  RIVER_CENTERLINE,
  coordToLabel,
  getTerrain,
} from './mapData';
import type { SteppeSimulation } from './simulation';
import type { GridCoord, InteractionMode, Unit } from './types';

export interface MapLayout {
  originX: number;
  originY: number;
  cellSize: number;
  boardW: number;
  boardH: number;
}

export class CartographyRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private parchmentImg: HTMLImageElement | null = null;
  private width = 1280;
  private height = 720;
  private dpr = 1;

  public layout: MapLayout = {
    originX: 40,
    originY: 64,
    cellSize: 64,
    boardW: 640,
    boardH: 512,
  };

  public hoverTile: GridCoord | null = null;
  public interactionMode: InteractionMode = 'march';

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('2D canvas context unavailable');
    this.ctx = ctx;

    const img = new Image();
    img.src = 'assets/textures/parchment_bg.png';
    img.onload = () => {
      this.parchmentImg = img;
    };

    this.resize();
  }

  public resize(): void {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
    this.computeLayout();
  }

  private computeLayout(): void {
    const isNarrow = this.width <= 760;
    const isShortLandscape = this.height <= 460 && this.width >= 560;
    const topMargin = isNarrow ? 64 : isShortLandscape ? 54 : 74;
    const bottomMargin = isNarrow ? Math.round(this.height * 0.45) : 26;
    const leftMargin = 34;
    const rightMargin = isNarrow ? 20 : isShortLandscape ? 274 : 316;

    const availW = Math.max(200, this.width - leftMargin - rightMargin);
    const availH = Math.max(180, this.height - topMargin - bottomMargin);

    const cellSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
    const boardW = cellSize * GRID_COLS;
    const boardH = cellSize * GRID_ROWS;
    const originX = Math.round(leftMargin + (availW - boardW) * 0.5);
    const originY = Math.round(topMargin + (availH - boardH) * 0.5);

    this.layout = { originX, originY, cellSize, boardW, boardH };
  }

  public screenToGrid(clientX: number, clientY: number): GridCoord | null {
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const col = Math.floor((x - this.layout.originX) / this.layout.cellSize);
    const row = Math.floor((y - this.layout.originY) / this.layout.cellSize);
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
    return { col, row };
  }

  private tileCenter(col: number, row: number): { x: number; y: number } {
    return {
      x: this.layout.originX + (col + 0.5) * this.layout.cellSize,
      y: this.layout.originY + (row + 0.5) * this.layout.cellSize,
    };
  }

  public render(sim: SteppeSimulation): void {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // 1. Parchment backdrop
    this.drawParchment(ctx);

    // 2. Map frame & subtle decorative cartography border
    this.drawMapFrame(ctx);

    // 3. Terrain features (contours, river, fords, shelter groves)
    this.drawTerrain(ctx);

    // 4. Coordinate grid lines & A1-J8 labels
    this.drawGrid(ctx);

    // 5. Reachable highlight tiles when playing in march mode
    const selected = sim.getUnit(sim.selectedUnitId);
    if (sim.screen === 'playing' && selected && selected.side === 'ally') {
      if (this.interactionMode === 'march') {
        this.drawReachableTiles(ctx, sim, selected);
      }
      this.drawCommLink(ctx, sim, selected);
    }

    // 6. Translucent Visibility Cones (Enemy known cones first, then Allied cones)
    for (const m of sim.intelMarkers) {
      if (m.isLive && !m.isDecoy) {
        const enemy = sim.getUnit(m.enemyId);
        if (enemy) this.drawVisibilityCone(ctx, sim, enemy, 'rgba(166, 61, 45, 0.14)', 'rgba(166, 61, 45, 0.45)');
      }
    }
    for (const ally of sim.getAllies()) {
      const isSel = ally.id === sim.selectedUnitId;
      this.drawVisibilityCone(
        ctx,
        sim,
        ally,
        isSel ? 'rgba(36, 92, 107, 0.22)' : 'rgba(36, 92, 107, 0.13)',
        isSel ? 'rgba(36, 92, 107, 0.72)' : 'rgba(36, 92, 107, 0.36)',
      );
    }

    // 7. Dashed scout trails & plotted orders
    for (const ally of sim.getAllies()) {
      this.drawTrail(ctx, ally.trail, 'rgba(36, 92, 107, 0.65)');
      if (ally.plannedOrder?.type === 'march' && ally.plannedOrder.target) {
        this.drawPlannedOrder(ctx, ally, ally.plannedOrder.target, ally.plannedOrder.deliverOnDay > sim.day);
      }
    }

    // 8. Enemy Intel Markers (live & fog-of-war uncertain markers)
    for (const m of sim.intelMarkers) {
      this.drawIntelMarker(ctx, sim, m);
    }

    // 9. Allied Coalition Units
    for (const ally of sim.getAllies()) {
      this.drawAllyUnit(ctx, sim, ally, ally.id === sim.selectedUnitId);
    }

    // 10. Animated Courier Flights
    for (const cf of sim.courierFlights) {
      this.drawCourierFlight(ctx, cf);
    }

    // 11. Hover coordinate reticle
    if (this.hoverTile && sim.screen === 'playing') {
      this.drawHoverReticle(ctx, this.hoverTile);
    }

    // 12. Subtle Weather overlay (Wind / Storm squalls) & Compass Rose
    this.drawWeatherOverlay(ctx, sim);
    this.drawCompassRose(ctx);

    ctx.restore();
  }

  private drawParchment(ctx: CanvasRenderingContext2D): void {
    if (this.parchmentImg && this.parchmentImg.complete && this.parchmentImg.naturalWidth > 0) {
      const pat = ctx.createPattern(this.parchmentImg, 'repeat');
      if (pat) {
        ctx.fillStyle = pat;
        ctx.fillRect(0, 0, this.width, this.height);
      }
    } else {
      ctx.fillStyle = '#e8dcc0';
      ctx.fillRect(0, 0, this.width, this.height);
    }

    // Soft warm cartographer vignette
    const grad = ctx.createRadialGradient(
      this.width * 0.45,
      this.height * 0.5,
      Math.min(this.width, this.height) * 0.25,
      this.width * 0.5,
      this.height * 0.5,
      Math.max(this.width, this.height) * 0.78,
    );
    grad.addColorStop(0, 'rgba(255, 250, 236, 0.08)');
    grad.addColorStop(1, 'rgba(66, 48, 26, 0.22)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  private drawMapFrame(ctx: CanvasRenderingContext2D): void {
    const { originX, originY, boardW, boardH } = this.layout;
    ctx.save();
    ctx.fillStyle = 'rgba(248, 240, 221, 0.48)';
    ctx.fillRect(originX, originY, boardW, boardH);

    ctx.strokeStyle = 'rgba(62, 46, 28, 0.65)';
    ctx.lineWidth = 2;
    ctx.strokeRect(originX, originY, boardW, boardH);
    ctx.strokeStyle = 'rgba(62, 46, 28, 0.25)';
    ctx.lineWidth = 1;
    ctx.strokeRect(originX - 4, originY - 4, boardW + 8, boardH + 8);
    ctx.restore();
  }

  private drawTerrain(ctx: CanvasRenderingContext2D): void {
    const { originX, originY, cellSize } = this.layout;

    // Topographic ridge contours & shelter groves
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = getTerrain(c, r);
        const cx = originX + (c + 0.5) * cellSize;
        const cy = originY + (r + 0.5) * cellSize;

        if (t === 'ridge') {
          ctx.save();
          // Layered elevation contour ovals
          ctx.fillStyle = 'rgba(155, 126, 86, 0.16)';
          ctx.beginPath();
          ctx.ellipse(cx, cy, cellSize * 0.44, cellSize * 0.36, -0.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(110, 84, 52, 0.52)';
          ctx.lineWidth = 1.2;
          for (const scale of [0.42, 0.28, 0.14]) {
            ctx.beginPath();
            ctx.ellipse(cx, cy, cellSize * scale, cellSize * scale * 0.78, -0.2, 0, Math.PI * 2);
            ctx.stroke();
          }
          // Subtle ridge chevron
          ctx.fillStyle = 'rgba(92, 68, 40, 0.68)';
          ctx.font = `700 ${Math.max(10, Math.round(cellSize * 0.2))}px SpaceMono, monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('▲', cx, cy);
          ctx.restore();
        } else if (t === 'shelter') {
          ctx.save();
          ctx.fillStyle = 'rgba(68, 114, 72, 0.15)';
          ctx.beginPath();
          ctx.arc(cx, cy, cellSize * 0.4, 0, Math.PI * 2);
          ctx.fill();
          // Minimalist tree grove dots
          ctx.fillStyle = 'rgba(54, 96, 58, 0.68)';
          const offsets = [
            [-0.14, -0.1],
            [0.14, -0.06],
            [0, 0.14],
          ];
          for (const [ox, oy] of offsets) {
            ctx.beginPath();
            ctx.arc(cx + ox * cellSize, cy + oy * cellSize, cellSize * 0.1, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }
    }

    // Winding Pontic Steppe River clipped to map frame
    ctx.save();
    ctx.beginPath();
    ctx.rect(originX, originY, this.layout.boardW, this.layout.boardH);
    ctx.clip();

    const pts = RIVER_CENTERLINE.map((p) => ({
      x: originX + p.x * cellSize,
      y: originY + p.y * cellSize,
    }));

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    // Riverbank outer wash
    ctx.strokeStyle = 'rgba(84, 134, 152, 0.25)';
    ctx.lineWidth = cellSize * 0.56;
    this.traceSmoothPath(ctx, pts);
    ctx.stroke();

    // River main channel
    ctx.strokeStyle = 'rgba(72, 126, 146, 0.56)';
    ctx.lineWidth = cellSize * 0.34;
    this.traceSmoothPath(ctx, pts);
    ctx.stroke();

    // Crisp cartographic inner water line
    ctx.strokeStyle = 'rgba(232, 244, 248, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 6]);
    this.traceSmoothPath(ctx, pts);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Draw shallow Ford crossings on top of river
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (getTerrain(c, r) === 'ford') {
          const { x, y } = this.tileCenter(c, r);
          ctx.save();
          ctx.strokeStyle = '#6e4e2c';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x - cellSize * 0.26, y - cellSize * 0.12);
          ctx.lineTo(x + cellSize * 0.26, y - cellSize * 0.12);
          ctx.moveTo(x - cellSize * 0.26, y + cellSize * 0.12);
          ctx.lineTo(x + cellSize * 0.26, y + cellSize * 0.12);
          ctx.stroke();
          ctx.fillStyle = '#5a3d1e';
          ctx.font = `700 ${Math.max(9, Math.round(cellSize * 0.16))}px SpaceMono, monospace`;
          ctx.textAlign = 'center';
          ctx.fillText('FORD', x, y + cellSize * 0.36);
          ctx.restore();
        }
      }
    }
  }

  private traceSmoothPath(ctx: CanvasRenderingContext2D, pts: Array<{ x: number; y: number }>): void {
    if (pts.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) * 0.5;
      const my = (pts[i].y + pts[i + 1].y) * 0.5;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
  }

  private drawGrid(ctx: CanvasRenderingContext2D): void {
    const { originX, originY, cellSize, boardW, boardH } = this.layout;
    ctx.save();
    ctx.strokeStyle = 'rgba(74, 58, 38, 0.18)';
    ctx.lineWidth = 1;

    for (let c = 1; c < GRID_COLS; c++) {
      const x = originX + c * cellSize;
      ctx.beginPath();
      ctx.moveTo(x, originY);
      ctx.lineTo(x, originY + boardH);
      ctx.stroke();
    }
    for (let r = 1; r < GRID_ROWS; r++) {
      const y = originY + r * cellSize;
      ctx.beginPath();
      ctx.moveTo(originX, y);
      ctx.lineTo(originX + boardW, y);
      ctx.stroke();
    }

    // Coordinate labels A-J and 1-8
    ctx.fillStyle = 'rgba(62, 46, 28, 0.85)';
    ctx.font = `700 ${Math.max(10, Math.min(13, Math.round(cellSize * 0.22)))}px SpaceMono, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let c = 0; c < GRID_COLS; c++) {
      const x = originX + (c + 0.5) * cellSize;
      ctx.fillText(COL_LABELS[c], x, originY - 12);
    }
    for (let r = 0; r < GRID_ROWS; r++) {
      const y = originY + (r + 0.5) * cellSize;
      ctx.fillText(String(r + 1), originX - 15, y);
    }
    ctx.restore();
  }

  private drawReachableTiles(ctx: CanvasRenderingContext2D, sim: SteppeSimulation, u: Unit): void {
    const tiles = sim.getReachableTiles(u);
    const { originX, originY, cellSize } = this.layout;
    ctx.save();
    for (const t of tiles) {
      const x = originX + t.col * cellSize;
      const y = originY + t.row * cellSize;
      ctx.fillStyle = 'rgba(60, 110, 71, 0.14)';
      ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
      ctx.strokeStyle = 'rgba(60, 110, 71, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(x + 2.5, y + 2.5, cellSize - 5, cellSize - 5);
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  private drawCommLink(ctx: CanvasRenderingContext2D, sim: SteppeSimulation, selected: Unit): void {
    if (selected.id === 'center') return;
    const hq = sim.getCenterHQ();
    const p1 = this.tileCenter(hq.renderX, hq.renderY);
    const p2 = this.tileCenter(selected.renderX, selected.renderY);
    const lag = sim.getCommLagDays(selected);

    ctx.save();
    ctx.strokeStyle = lag === 0 ? 'rgba(60, 110, 71, 0.5)' : lag === 1 ? 'rgba(165, 114, 32, 0.7)' : 'rgba(166, 61, 45, 0.78)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw midpoint lag pill only when units are spaced far enough not to overlap unit labels
    const distTiles = Math.hypot(selected.renderX - hq.renderX, selected.renderY - hq.renderY);
    if (distTiles >= 1.8) {
      const mx = (p1.x + p2.x) * 0.5;
      const my = (p1.y + p2.y) * 0.5;
      const label = lag === 0 ? '0d SYNC' : `${lag}d LAG`;
      ctx.font = '700 10px SpaceMono, monospace';
      const tw = ctx.measureText(label).width + 10;
      ctx.fillStyle = 'rgba(246, 238, 219, 0.94)';
      ctx.fillRect(mx - tw * 0.5, my - 8, tw, 16);
      ctx.strokeStyle = lag === 0 ? '#3c6e47' : lag === 1 ? '#a57220' : '#a63d2d';
      ctx.lineWidth = 1;
      ctx.strokeRect(mx - tw * 0.5, my - 8, tw, 16);
      ctx.fillStyle = lag === 0 ? '#3c6e47' : lag === 1 ? '#8c5c0e' : '#a63d2d';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, mx, my);
    }
    ctx.restore();
  }

  private drawVisibilityCone(
    ctx: CanvasRenderingContext2D,
    sim: SteppeSimulation,
    u: Unit,
    fillStyle: string,
    strokeStyle: string,
  ): void {
    const { x, y } = this.tileCenter(u.renderX, u.renderY);
    const radius = sim.getUnitSightRange(u) * this.layout.cellSize;
    const centerRad = (u.facingDeg * Math.PI) / 180;
    const halfRad = (u.coneHalfAngleDeg * Math.PI) / 180;

    ctx.save();
    ctx.beginPath();
    ctx.rect(this.layout.originX, this.layout.originY, this.layout.boardW, this.layout.boardH);
    ctx.clip();

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, radius, centerRad - halfRad, centerRad + halfRad);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();

    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([6, 4]);
    ctx.stroke();

    // Inner range radar arc
    ctx.beginPath();
    ctx.arc(x, y, radius * 0.55, centerRad - halfRad, centerRad + halfRad);
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = 0.8;
    ctx.setLineDash([2, 4]);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.restore();
  }

  private drawTrail(ctx: CanvasRenderingContext2D, trail: GridCoord[], color: string): void {
    if (trail.length < 2) return;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    for (let i = 0; i < trail.length; i++) {
      const p = this.tileCenter(trail[i].col, trail[i].row);
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  private drawPlannedOrder(ctx: CanvasRenderingContext2D, u: Unit, target: GridCoord, delayed: boolean): void {
    const p1 = this.tileCenter(u.renderX, u.renderY);
    const p2 = this.tileCenter(target.col, target.row);
    ctx.save();
    ctx.strokeStyle = delayed ? '#a57220' : '#245c6b';
    ctx.lineWidth = 2.5;
    ctx.setLineDash(delayed ? [4, 4] : [8, 4]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Arrowhead
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    const headLen = 10;
    ctx.fillStyle = delayed ? '#a57220' : '#245c6b';
    ctx.beginPath();
    ctx.moveTo(p2.x, p2.y);
    ctx.lineTo(p2.x - headLen * Math.cos(angle - 0.45), p2.y - headLen * Math.sin(angle - 0.45));
    ctx.lineTo(p2.x - headLen * Math.cos(angle + 0.45), p2.y - headLen * Math.sin(angle + 0.45));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private drawAllyUnit(ctx: CanvasRenderingContext2D, sim: SteppeSimulation, u: Unit, isSelected: boolean): void {
    const { x, y } = this.tileCenter(u.renderX, u.renderY);
    const r = Math.max(12, this.layout.cellSize * 0.28);

    ctx.save();
    if (isSelected) {
      const pulse = 1 + Math.sin(sim.animTime * 5) * 0.08;
      ctx.strokeStyle = '#245c6b';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(x, y, r * 1.38 * pulse, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Minimalist historical military block/shield icon
    ctx.fillStyle = u.sheltered ? '#3c6e47' : '#245c6b';
    ctx.strokeStyle = '#fdf8eb';
    ctx.lineWidth = 2;

    if (u.role === 'vanguard') {
      // Diamond spearhead
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + r, y);
      ctx.lineTo(x, y + r);
      ctx.lineTo(x - r, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (u.role === 'center') {
      // Command square banner
      ctx.fillRect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
      ctx.strokeRect(x - r * 0.9, y - r * 0.9, r * 1.8, r * 1.8);
    } else {
      // Rear supply circle
      ctx.beginPath();
      ctx.arc(x, y, r * 0.92, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Role letter
    ctx.fillStyle = '#fdf8eb';
    ctx.font = `700 ${Math.max(10, Math.round(r * 0.85))}px SpaceMono, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const glyph = u.role === 'vanguard' ? 'V' : u.role === 'center' ? 'HQ' : 'R';
    ctx.fillText(glyph, x, y + 0.5);

    // Compact label pill below unit
    ctx.font = '700 10px SpaceMono, monospace';
    const tag = `${u.name.split(' ')[0]} ${u.strength}%`;
    const tw = ctx.measureText(tag).width + 8;
    ctx.fillStyle = 'rgba(246, 238, 219, 0.9)';
    ctx.fillRect(x - tw * 0.5, y + r + 3, tw, 14);
    ctx.fillStyle = '#2b2318';
    ctx.fillText(tag, x, y + r + 10);
    ctx.restore();
  }

  private drawIntelMarker(
    ctx: CanvasRenderingContext2D,
    sim: SteppeSimulation,
    m: { col: number; row: number; headingDeg: number; spottedDay: number; isLive: boolean; isDecoy?: boolean },
  ): void {
    const { x, y } = this.tileCenter(m.col, m.row);
    const r = Math.max(10, this.layout.cellSize * 0.25);

    ctx.save();
    ctx.globalAlpha = m.isLive ? 1 : 0.72;

    // Heading vector arrow
    const rad = (m.headingDeg * Math.PI) / 180;
    const ax = x + Math.cos(rad) * r * 1.9;
    const ay = y + Math.sin(rad) * r * 1.9;
    ctx.strokeStyle = '#a63d2d';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(ax, ay);
    ctx.stroke();

    // Marker diamond
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x - r, y);
    ctx.closePath();

    if (m.isLive) {
      ctx.fillStyle = '#a63d2d';
      ctx.fill();
      ctx.strokeStyle = '#fdf8eb';
      ctx.lineWidth = 1.8;
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(246, 238, 219, 0.88)';
      ctx.fill();
      ctx.strokeStyle = '#a63d2d';
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 2]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.fillStyle = m.isLive ? '#fdf8eb' : '#a63d2d';
    ctx.font = `700 ${Math.max(10, Math.round(r * 0.9))}px SpaceMono, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(m.isLive ? '!' : '?', x, y + 0.5);

    const age = sim.day - m.spottedDay;
    const sub = m.isDecoy ? 'DECOY?' : m.isLive ? 'LIVE' : `${age}d ago`;
    ctx.font = '700 9px SpaceMono, monospace';
    ctx.fillStyle = '#8b2b1d';
    ctx.fillText(sub, x, y + r + 9);
    ctx.restore();
  }

  private drawCourierFlight(
    ctx: CanvasRenderingContext2D,
    cf: { fromCol: number; fromRow: number; toCol: number; toRow: number; progress: number; intercepted: boolean },
  ): void {
    const p1 = this.tileCenter(cf.fromCol, cf.fromRow);
    const p2 = this.tileCenter(cf.toCol, cf.toRow);
    const ctrlX = (p1.x + p2.x) * 0.5;
    const ctrlY = Math.min(p1.y, p2.y) - 36;

    ctx.save();
    ctx.strokeStyle = cf.intercepted ? '#a63d2d' : '#a57220';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.quadraticCurveTo(ctrlX, ctrlY, p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);

    const t = cf.intercepted ? Math.min(0.55, cf.progress) : cf.progress;
    const inv = 1 - t;
    const bx = inv * inv * p1.x + 2 * inv * t * ctrlX + t * t * p2.x;
    const by = inv * inv * p1.y + 2 * inv * t * ctrlY + t * t * p2.y;

    ctx.fillStyle = cf.intercepted ? '#a63d2d' : '#2b2318';
    ctx.beginPath();
    ctx.arc(bx, by, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawHoverReticle(ctx: CanvasRenderingContext2D, tile: GridCoord): void {
    const { originX, originY, cellSize } = this.layout;
    const x = originX + tile.col * cellSize;
    const y = originY + tile.row * cellSize;
    ctx.save();
    ctx.strokeStyle = 'rgba(43, 35, 24, 0.7)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

    ctx.fillStyle = 'rgba(43, 35, 24, 0.85)';
    ctx.font = '700 10px SpaceMono, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(coordToLabel(tile.col, tile.row), x + 4, y + 3);
    ctx.restore();
  }

  private drawWeatherOverlay(ctx: CanvasRenderingContext2D, sim: SteppeSimulation): void {
    if (sim.weather === 'clear') return;
    const { originX, originY, boardW, boardH } = this.layout;
    ctx.save();
    ctx.beginPath();
    ctx.rect(originX, originY, boardW, boardH);
    ctx.clip();

    if (sim.weather === 'storm') {
      ctx.fillStyle = 'rgba(48, 58, 66, 0.16)';
      ctx.fillRect(originX, originY, boardW, boardH);
    }

    const count = sim.weather === 'storm' ? 38 : 14;
    ctx.strokeStyle = sim.weather === 'storm' ? 'rgba(65, 82, 96, 0.42)' : 'rgba(130, 114, 86, 0.28)';
    ctx.lineWidth = sim.weather === 'storm' ? 1.5 : 1;
    const speed = sim.weather === 'storm' ? 180 : 75;

    for (let i = 0; i < count; i++) {
      const rx = ((i * 97 + sim.animTime * speed) % (boardW + 60)) - 30;
      const ry = ((i * 53 + sim.animTime * speed * 0.45) % (boardH + 40)) - 20;
      ctx.beginPath();
      ctx.moveTo(originX + rx, originY + ry);
      ctx.lineTo(originX + rx + 22, originY + ry + 11);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawCompassRose(ctx: CanvasRenderingContext2D): void {
    const cx = this.layout.originX + 24;
    const cy = this.layout.originY + 24;
    if (this.layout.cellSize < 34) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(62, 46, 28, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy - 15);
    ctx.lineTo(cx, cy + 15);
    ctx.moveTo(cx - 15, cy);
    ctx.lineTo(cx + 15, cy);
    ctx.stroke();
    ctx.fillStyle = '#2b2318';
    ctx.font = '700 9px SpaceMono, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', cx, cy - 19);
    ctx.restore();
  }
}
