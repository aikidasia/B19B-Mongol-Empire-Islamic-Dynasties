import { coordKey, getCell } from './physics';
import {
  BridgeMetrics,
  BridgePiece,
  CrossingStrategy,
  GridCoord,
  ScenarioConfig,
  StressTestState,
  ToolType,
} from './types';

export interface GridTransform {
  offsetX: number;
  offsetY: number;
  cellSize: number;
  width: number;
  height: number;
}

interface StreamParticle {
  colNorm: number; // 0..1 across water
  yNorm: number; // 0..1 down canvas
  speedMult: number;
  length: number;
  alpha: number;
}

export class BlueprintRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private paperImage: HTMLImageElement | null = null;
  private paperPattern: CanvasPattern | null = null;
  private particles: StreamParticle[] = [];
  private dpr = 1;
  private viewWidth = 1280;
  private viewHeight = 720;
  public gridTransform: GridTransform = {
    offsetX: 80,
    offsetY: 90,
    cellSize: 64,
    width: 768,
    height: 512,
  };

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D canvas context');
    }
    this.ctx = ctx;

    // Seed deterministic river streamlines
    for (let i = 0; i < 64; i++) {
      this.particles.push({
        colNorm: ((i * 37) % 100) / 100,
        yNorm: ((i * 53) % 100) / 100,
        speedMult: 0.75 + ((i * 19) % 50) / 100,
        length: 22 + ((i * 13) % 28),
        alpha: 0.22 + ((i * 7) % 30) / 100,
      });
    }

    // Load subtle blueprint paper texture
    const img = new Image();
    img.src = 'assets/textures/blueprint_paper.png';
    img.onload = () => {
      this.paperImage = img;
      this.paperPattern = this.ctx.createPattern(img, 'repeat');
    };
  }

  public resize(width: number, height: number, scenario: ScenarioConfig): void {
    this.viewWidth = Math.max(320, width);
    this.viewHeight = Math.max(320, height);
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.floor(this.viewWidth * this.dpr);
    this.canvas.height = Math.floor(this.viewHeight * this.dpr);
    this.canvas.style.width = `${this.viewWidth}px`;
    this.canvas.style.height = `${this.viewHeight}px`;

    this.computeGridTransform(scenario);
  }

  public computeGridTransform(scenario: ScenarioConfig): void {
    const isPortrait = this.viewHeight > this.viewWidth * 1.05;
    const topSafe = isPortrait ? 124 : 84;
    const bottomSafe = isPortrait ? 168 : 112;
    const sideSafe = isPortrait ? 14 : 36;

    const availW = Math.max(240, this.viewWidth - sideSafe * 2);
    const availH = Math.max(180, this.viewHeight - topSafe - bottomSafe);

    const cellSize = Math.floor(Math.min(availW / scenario.cols, availH / scenario.rows));
    const gridW = cellSize * scenario.cols;
    const gridH = cellSize * scenario.rows;

    this.gridTransform = {
      offsetX: Math.floor((this.viewWidth - gridW) / 2),
      offsetY: Math.floor(topSafe + (availH - gridH) / 2),
      cellSize,
      width: gridW,
      height: gridH,
    };
  }

  public screenToGrid(clientX: number, clientY: number, scenario: ScenarioConfig): GridCoord | null {
    const rect = this.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const { offsetX, offsetY, cellSize } = this.gridTransform;
    const c = Math.floor((x - offsetX) / cellSize);
    const r = Math.floor((y - offsetY) / cellSize);
    if (c < 0 || c >= scenario.cols || r < 0 || r >= scenario.rows) return null;
    return { c, r };
  }

  public gridToCenter(c: number, r: number): { x: number; y: number } {
    const { offsetX, offsetY, cellSize } = this.gridTransform;
    return {
      x: offsetX + (c + 0.5) * cellSize,
      y: offsetY + (r + 0.5) * cellSize,
    };
  }

  public render(params: {
    time: number;
    scenario: ScenarioConfig;
    pieces: Map<string, BridgePiece>;
    metrics: BridgeMetrics;
    hoverCell: GridCoord | null;
    activeTool: ToolType;
    anchorAngle: number;
    floodSurge: boolean;
    strategy: CrossingStrategy;
    stressTest: StressTestState;
    highlightCells?: GridCoord[];
    isTitleScreen: boolean;
  }): void {
    const {
      time,
      scenario,
      pieces,
      metrics,
      hoverCell,
      activeTool,
      anchorAngle,
      floodSurge,
      strategy,
      stressTest,
      highlightCells,
      isTitleScreen,
    } = params;

    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // 1. Blueprint cyanotype backdrop
    if (this.paperPattern) {
      ctx.fillStyle = this.paperPattern;
      ctx.fillRect(0, 0, this.viewWidth, this.viewHeight);
      // Tint overlay for consistent rich navy blueprint tone
      ctx.fillStyle = 'rgba(8, 24, 44, 0.52)';
      ctx.fillRect(0, 0, this.viewWidth, this.viewHeight);
    } else {
      const bg = ctx.createLinearGradient(0, 0, 0, this.viewHeight);
      bg.addColorStop(0, '#0a1f36');
      bg.addColorStop(1, '#071628');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, this.viewWidth, this.viewHeight);
    }

    // Subtle full-viewport drafting sub-grid
    this.drawBackdropGrid(ctx, time);

    // 2. Drafting board frame & coordinate rulers
    this.drawBoardFrame(ctx, scenario);

    // 3. Terrain cells (banks, water channel, rocky foundations, flank-ford)
    const activeFlood = floodSurge || stressTest.floodActive;
    this.drawTerrain(ctx, scenario, time, activeFlood, strategy);

    // 4. Animated river current vectors & streamlines
    this.drawCurrentVectors(ctx, scenario, time, activeFlood, stressTest);

    // 5. Pulsing tutorial / target guide highlights
    if (highlightCells && highlightCells.length > 0 && !isTitleScreen) {
      this.drawTutorialHighlights(ctx, highlightCells, time);
    }

    // 6. Placed bridge elements: cables, pontoons, truss & prefab spans with color-coded stress zones
    this.drawBridgePieces(ctx, scenario, pieces, metrics, time, stressTest);

    // 7. Animated supply wagons & flank-ford scouts during stress test
    if (stressTest.active || stressTest.finished) {
      this.drawConvoys(ctx, stressTest);
    }

    // 8. Hover preview & live anchor protractor
    if (hoverCell && !isTitleScreen && !stressTest.active) {
      this.drawHoverPreview(ctx, scenario, hoverCell, activeTool, anchorAngle, pieces, time);
    }

    // 9. Weak-point pulse callout on failed stress test
    if (stressTest.finished && !stressTest.passed && stressTest.failedCoord) {
      this.drawFailureMarker(ctx, stressTest.failedCoord, time);
    }

    // 10. Compass rose & scale bar in bottom-left of drafting board
    this.drawCompassRose(ctx, time);

    ctx.restore();
  }

  private drawBackdropGrid(ctx: CanvasRenderingContext2D, time: number): void {
    const step = 32;
    ctx.strokeStyle = 'rgba(94, 184, 255, 0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x < this.viewWidth; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, this.viewHeight);
    }
    for (let y = 0; y < this.viewHeight; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(this.viewWidth, y + 0.5);
    }
    ctx.stroke();

    // Subtle pulsing drafting radar scanline across the blueprint
    const scanY = ((time * 28) % (this.viewHeight + 120)) - 60;
    const grad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
    grad.addColorStop(0, 'rgba(72, 198, 255, 0)');
    grad.addColorStop(0.5, 'rgba(72, 198, 255, 0.045)');
    grad.addColorStop(1, 'rgba(72, 198, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, scanY - 40, this.viewWidth, 80);
  }

  private drawBoardFrame(ctx: CanvasRenderingContext2D, scenario: ScenarioConfig): void {
    const { offsetX, offsetY, width, height, cellSize } = this.gridTransform;
    const pad = 10;

    // Outer technical border
    ctx.strokeStyle = 'rgba(130, 210, 255, 0.38)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(offsetX - pad, offsetY - pad, width + pad * 2, height + pad * 2);

    // Corner ticks
    const tick = 12;
    ctx.strokeStyle = 'rgba(175, 232, 255, 0.8)';
    ctx.lineWidth = 2;
    const corners = [
      [offsetX - pad, offsetY - pad, 1, 1],
      [offsetX + width + pad, offsetY - pad, -1, 1],
      [offsetX - pad, offsetY + height + pad, 1, -1],
      [offsetX + width + pad, offsetY + height + pad, -1, -1],
    ];
    for (const [cx, cy, dx, dy] of corners) {
      ctx.beginPath();
      ctx.moveTo(cx, cy + dy * tick);
      ctx.lineTo(cx, cy);
      ctx.lineTo(cx + dx * tick, cy);
      ctx.stroke();
    }

    // Column & row ruler labels
    ctx.fillStyle = 'rgba(165, 218, 255, 0.65)';
    ctx.font = `700 ${Math.max(9, Math.min(11, Math.floor(cellSize * 0.19)))}px "SpaceMono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    for (let c = 0; c < scenario.cols; c++) {
      ctx.fillText(`C${c}`, offsetX + (c + 0.5) * cellSize, offsetY - 12);
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let r = 0; r < scenario.rows; r++) {
      ctx.fillText(`R${r}`, offsetX - 13, offsetY + (r + 0.5) * cellSize);
    }
  }

  private drawTerrain(
    ctx: CanvasRenderingContext2D,
    scenario: ScenarioConfig,
    time: number,
    floodActive: boolean,
    strategy: CrossingStrategy
  ): void {
    const { offsetX, offsetY, cellSize } = this.gridTransform;

    for (const cell of scenario.cells) {
      const x = offsetX + cell.c * cellSize;
      const y = offsetY + cell.r * cellSize;

      if (cell.terrain === 'bank_west' || cell.terrain === 'bank_east') {
        // Architectural topographic riverbank
        ctx.fillStyle = 'rgba(26, 56, 78, 0.85)';
        ctx.fillRect(x, y, cellSize, cellSize);

        // Diagonal drafting hatch lines
        ctx.save();
        ctx.beginPath();
        ctx.rect(x, y, cellSize, cellSize);
        ctx.clip();
        ctx.strokeStyle = 'rgba(140, 205, 240, 0.16)';
        ctx.lineWidth = 1;
        const step = Math.max(8, cellSize * 0.22);
        ctx.beginPath();
        for (let d = -cellSize; d < cellSize * 2; d += step) {
          ctx.moveTo(x + d, y);
          ctx.lineTo(x + d - cellSize, y + cellSize);
        }
        ctx.stroke();
        ctx.restore();
      } else if (cell.terrain === 'ford') {
        // Shallow flank-ford shoal
        const highlightFord = scenario.supportsStrategy && strategy === 'split_ford';
        ctx.fillStyle = highlightFord
          ? 'rgba(56, 152, 165, 0.52)'
          : 'rgba(34, 96, 128, 0.45)';
        ctx.fillRect(x, y, cellSize, cellSize);

        // Stippled gravel shoal dots
        ctx.fillStyle = highlightFord
          ? 'rgba(180, 248, 255, 0.55)'
          : 'rgba(140, 210, 235, 0.32)';
        for (let i = 0; i < 6; i++) {
          const px = x + ((i * 17 + cell.c * 11) % Math.max(8, cellSize - 10)) + 5;
          const py = y + ((i * 23 + cell.r * 13) % Math.max(8, cellSize - 10)) + 5;
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // River water shaded by depth & flood state
        const depthNorm = Math.min(1, cell.depth / 4.2);
        const rCol = floodActive ? 14 : 9;
        const gCol = Math.round((floodActive ? 68 : 48) + (1 - depthNorm) * 28);
        const bCol = Math.round((floodActive ? 128 : 96) + (1 - depthNorm) * 34);
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, 0.78)`;
        ctx.fillRect(x, y, cellSize, cellSize);
      }

      // Crisp blueprint cell grid line
      ctx.strokeStyle = 'rgba(120, 200, 255, 0.2)';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);

      // Rocky riverbed foundation marker
      if (cell.terrain === 'rock') {
        const cx = x + cellSize / 2;
        const cy = y + cellSize / 2;
        const rad = cellSize * 0.27;
        const pulse = 0.85 + 0.15 * Math.sin(time * 2.5 + cell.c);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = 'rgba(168, 224, 255, 0.16)';
        ctx.strokeStyle = `rgba(182, 238, 255, ${0.72 * pulse})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, -rad);
        ctx.lineTo(rad, 0);
        ctx.lineTo(0, rad);
        ctx.lineTo(-rad, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Inner rock anchor dot
        ctx.fillStyle = '#bae6fd';
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (cellSize >= 44) {
          ctx.fillStyle = 'rgba(206, 240, 255, 0.82)';
          ctx.font = `700 ${Math.max(8, Math.floor(cellSize * 0.15))}px "SpaceMono", monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'top';
          ctx.fillText('ROCK', 0, rad + 2);
        }
        ctx.restore();
      }

      // Bank Abutment stone markers (W / E)
      if (cell.isAbutment) {
        const cx = x + cellSize / 2;
        const cy = y + cellSize / 2;
        const s = cellSize * 0.36;

        ctx.fillStyle = 'rgba(245, 198, 92, 0.22)';
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.2;
        ctx.fillRect(cx - s, cy - s, s * 2, s * 2);
        ctx.strokeRect(cx - s, cy - s, s * 2, s * 2);

        ctx.fillStyle = '#fef3c7';
        ctx.font = `700 ${Math.max(12, Math.floor(cellSize * 0.3))}px "SpaceMono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(cell.isAbutment === 'west' ? 'W' : 'E', cx, cy + 1);
      }
    }

    // Bank shoreline crisp double line
    let minWaterC = scenario.cols;
    let maxWaterC = -1;
    for (const cell of scenario.cells) {
      if (cell.terrain !== 'bank_west' && cell.terrain !== 'bank_east') {
        if (cell.c < minWaterC) minWaterC = cell.c;
        if (cell.c > maxWaterC) maxWaterC = cell.c;
      }
    }
    if (minWaterC <= maxWaterC) {
      const leftEdge = offsetX + minWaterC * cellSize;
      const rightEdge = offsetX + (maxWaterC + 1) * cellSize;
      ctx.strokeStyle = 'rgba(180, 234, 255, 0.65)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(leftEdge, offsetY);
      ctx.lineTo(leftEdge, offsetY + scenario.rows * cellSize);
      ctx.moveTo(rightEdge, offsetY);
      ctx.lineTo(rightEdge, offsetY + scenario.rows * cellSize);
      ctx.stroke();
    }

    // Flank-Ford dashed tactical path in Scenario 3
    if (scenario.fordPath && scenario.fordPath.length > 1) {
      const activeFord = strategy === 'split_ford';
      ctx.save();
      ctx.strokeStyle = activeFord ? 'rgba(94, 242, 214, 0.88)' : 'rgba(120, 210, 230, 0.4)';
      ctx.lineWidth = activeFord ? 3 : 1.8;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      scenario.fordPath.forEach((pt, idx) => {
        const pos = this.gridToCenter(pt.c, pt.r);
        if (idx === 0) ctx.moveTo(pos.x, pos.y);
        else ctx.lineTo(pos.x, pos.y);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // Label
      const midPt = scenario.fordPath[Math.floor(scenario.fordPath.length / 2)];
      const mPos = this.gridToCenter(midPt.c, midPt.r);
      ctx.fillStyle = activeFord ? '#5eead4' : 'rgba(165, 224, 240, 0.72)';
      ctx.font = `700 ${Math.max(9, Math.floor(cellSize * 0.17))}px "SpaceMono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(activeFord ? 'FLANK-FORD ACTIVE' : 'SHALLOW FORD', mPos.x, mPos.y - cellSize * 0.25);
      ctx.restore();
    }
  }

  private drawCurrentVectors(
    ctx: CanvasRenderingContext2D,
    scenario: ScenarioConfig,
    time: number,
    floodActive: boolean,
    stressTest: StressTestState
  ): void {
    const { offsetX, offsetY, cellSize, height } = this.gridTransform;
    const floodMult = floodActive && scenario.supportsFloodSurge ? scenario.floodMultiplier : 1.0;

    // Find water horizontal bounds
    let minWaterC = scenario.cols;
    let maxWaterC = -1;
    for (const cell of scenario.cells) {
      if (cell.terrain !== 'bank_west' && cell.terrain !== 'bank_east') {
        if (cell.c < minWaterC) minWaterC = cell.c;
        if (cell.c > maxWaterC) maxWaterC = cell.c;
      }
    }
    const waterX = offsetX + minWaterC * cellSize;
    const waterW = (maxWaterC - minWaterC + 1) * cellSize;

    // 1. Animated streamlines flowing North -> South
    ctx.save();
    ctx.beginPath();
    ctx.rect(waterX, offsetY, waterW, height);
    ctx.clip();

    for (const p of this.particles) {
      const px = waterX + p.colNorm * waterW;
      const speedPx = (26 + scenario.baseCurrentSpeed * 18) * floodMult * p.speedMult;
      const py = offsetY + ((p.yNorm * height + time * speedPx) % (height + p.length)) - p.length * 0.5;
      const len = p.length * (floodActive ? 1.45 : 1.0);

      const grad = ctx.createLinearGradient(px, py, px, py + len);
      grad.addColorStop(0, 'rgba(96, 210, 255, 0)');
      grad.addColorStop(0.5, floodActive ? `rgba(125, 232, 255, ${p.alpha * 1.4})` : `rgba(110, 205, 255, ${p.alpha})`);
      grad.addColorStop(1, 'rgba(96, 210, 255, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = floodActive ? 2.1 : 1.4;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, py + len);
      ctx.stroke();
    }

    // Flood surge wave crest sweeping down the river during stress test
    if (stressTest.active && stressTest.floodActive) {
      const waveY = offsetY + stressTest.floodWaveProgress * height;
      const waveGrad = ctx.createLinearGradient(0, waveY - 36, 0, waveY + 18);
      waveGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      waveGrad.addColorStop(0.65, 'rgba(125, 235, 255, 0.36)');
      waveGrad.addColorStop(1, 'rgba(224, 247, 255, 0)');
      ctx.fillStyle = waveGrad;
      ctx.fillRect(waterX, waveY - 36, waterW, 54);
    }
    ctx.restore();

    // 2. Crisp vector arrows on alternating river cells showing local flow velocity
    for (const cell of scenario.cells) {
      if (cell.currentSpeed <= 0) continue;
      if ((cell.c + cell.r) % 2 !== 0) continue;

      const cx = offsetX + (cell.c + 0.5) * cellSize;
      const cy = offsetY + (cell.r + 0.5) * cellSize;
      const v = cell.currentSpeed * floodMult;
      const arrowLen = Math.min(cellSize * 0.42, (10 + v * 4.2) * (cellSize / 58));
      const bob = Math.sin(time * (2.6 + v * 0.5) - cell.r * 0.7) * 2.5;

      ctx.save();
      ctx.strokeStyle = floodActive
        ? 'rgba(147, 235, 255, 0.62)'
        : 'rgba(110, 198, 255, 0.42)';
      ctx.fillStyle = ctx.strokeStyle;
      ctx.lineWidth = 1.4;

      const y0 = cy - arrowLen * 0.5 + bob;
      const y1 = cy + arrowLen * 0.5 + bob;
      ctx.beginPath();
      ctx.moveTo(cx, y0);
      ctx.lineTo(cx, y1);
      ctx.stroke();

      // Arrowhead
      const head = Math.max(3.5, cellSize * 0.08);
      ctx.beginPath();
      ctx.moveTo(cx, y1 + 1);
      ctx.lineTo(cx - head, y1 - head);
      ctx.lineTo(cx + head, y1 - head);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  private drawTutorialHighlights(
    ctx: CanvasRenderingContext2D,
    cells: GridCoord[],
    time: number
  ): void {
    const { offsetX, offsetY, cellSize } = this.gridTransform;
    const pulse = 0.5 + 0.5 * Math.sin(time * 4.2);

    ctx.save();
    for (const coord of cells) {
      const x = offsetX + coord.c * cellSize;
      const y = offsetY + coord.r * cellSize;
      ctx.fillStyle = `rgba(56, 224, 255, ${0.12 + 0.14 * pulse})`;
      ctx.fillRect(x + 2, y + 2, cellSize - 4, cellSize - 4);
      ctx.strokeStyle = `rgba(125, 240, 255, ${0.55 + 0.4 * pulse})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(x + 3, y + 3, cellSize - 6, cellSize - 6);
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  private stressColor(zone: 'safe' | 'moderate' | 'critical'): {
    stroke: string;
    fill: string;
    glow: string;
  } {
    if (zone === 'critical') {
      return {
        stroke: '#ff5c5c',
        fill: 'rgba(255, 76, 76, 0.28)',
        glow: 'rgba(255, 68, 68, 0.55)',
      };
    }
    if (zone === 'moderate') {
      return {
        stroke: '#fbbf24',
        fill: 'rgba(251, 191, 36, 0.24)',
        glow: 'rgba(251, 191, 36, 0.45)',
      };
    }
    return {
      stroke: '#34d399',
      fill: 'rgba(52, 211, 153, 0.22)',
      glow: 'rgba(52, 211, 153, 0.35)',
    };
  }

  private drawBridgePieces(
    ctx: CanvasRenderingContext2D,
    scenario: ScenarioConfig,
    pieces: Map<string, BridgePiece>,
    metrics: BridgeMetrics,
    time: number,
    stressTest: StressTestState
  ): void {
    const { offsetX, offsetY, cellSize } = this.gridTransform;

    // Pass 1: Upstream Anchor Cables (rendered underneath pontoons)
    for (const [key, piece] of pieces.entries()) {
      if (!piece.hasCable) continue;
      const cx = offsetX + (piece.c + 0.5) * cellSize;
      const cy = offsetY + (piece.r + 0.5) * cellSize;
      const st = metrics.stresses.get(key);
      const colors = this.stressColor(st?.zone ?? 'safe');

      const rad = (piece.cableAngle * Math.PI) / 180;
      const len = cellSize * 1.15;
      const dx = Math.sin(rad) * len;
      const dy = -Math.cos(rad) * len; // upstream (north)

      ctx.save();
      // Dual V-shaped upstream anchor cables for crisp engineering symmetry
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy - cellSize * 0.22);
      ctx.lineTo(cx - dx * 0.55, cy + dy);
      ctx.moveTo(cx, cy - cellSize * 0.22);
      ctx.lineTo(cx + dx * 0.55, cy + dy);
      ctx.stroke();

      // Upstream anchor stake markers
      ctx.fillStyle = '#e0f2fe';
      for (const sx of [cx - dx * 0.55, cx + dx * 0.55]) {
        ctx.beginPath();
        ctx.arc(sx, cy + dy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Angle arc readout
      if (cellSize >= 44) {
        ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
        ctx.font = `700 ${Math.max(8, Math.floor(cellSize * 0.16))}px "SpaceMono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`${piece.cableAngle}°`, cx, cy + dy - 4);
      }
      ctx.restore();
    }

    // Pass 2: Pontoon Supports
    for (const [key, piece] of pieces.entries()) {
      if (!piece.hasPontoon) continue;
      const cx = offsetX + (piece.c + 0.5) * cellSize;
      const cy = offsetY + (piece.r + 0.5) * cellSize;
      const st = metrics.stresses.get(key);
      const colors = this.stressColor(st?.zone ?? 'safe');

      // Subtle downstream drift visual offset
      const driftPx = st ? Math.min(7, st.driftStress * 4.5) : 0;
      const bob = Math.sin(time * 3.1 + piece.c) * 1.2;

      ctx.save();
      ctx.translate(cx, cy + driftPx + bob);

      // Boat/pontoon hull oriented north-south into the current
      const hw = cellSize * 0.24;
      const hh = cellSize * 0.42;
      ctx.fillStyle = colors.fill;
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -hh);
      ctx.quadraticCurveTo(hw, -hh * 0.45, hw, hh * 0.55);
      ctx.lineTo(hw * 0.65, hh);
      ctx.lineTo(-hw * 0.65, hh);
      ctx.lineTo(-hw, hh * 0.55);
      ctx.quadraticCurveTo(-hw, -hh * 0.45, 0, -hh);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Internal timber cross-ribs
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.65)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-hw * 0.75, -hh * 0.15);
      ctx.lineTo(hw * 0.75, -hh * 0.15);
      ctx.moveTo(-hw * 0.75, hh * 0.35);
      ctx.lineTo(hw * 0.75, hh * 0.35);
      ctx.stroke();

      ctx.restore();
    }

    // Pass 3: Truss & Prefabricated Span Sections
    for (const [key, piece] of pieces.entries()) {
      if (piece.spanType === 'none') continue;
      const x = offsetX + piece.c * cellSize;
      const y = offsetY + piece.r * cellSize;
      const st = metrics.stresses.get(key);
      const colors = this.stressColor(st?.zone ?? 'safe');
      const isPrefab = piece.spanType === 'prefab';
      const pad = Math.max(4, cellSize * 0.12);
      const strainShake =
        stressTest.active && st && st.zone === 'critical'
          ? Math.sin(time * 42 + piece.c) * 1.6
          : 0;

      ctx.save();
      ctx.translate(0, strainShake);

      // Stress-tinted deck rectangle
      ctx.fillStyle = colors.fill;
      ctx.fillRect(x + 2, y + pad, cellSize - 4, cellSize - pad * 2);

      // Outer structural truss rails
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = isPrefab ? 3.2 : 2.2;
      ctx.strokeRect(x + 2, y + pad, cellSize - 4, cellSize - pad * 2);

      // Geometric Warren / X-truss triangles inside the span
      ctx.strokeStyle = isPrefab ? '#e0f2fe' : colors.stroke;
      ctx.lineWidth = isPrefab ? 1.8 : 1.3;
      const topY = y + pad;
      const botY = y + cellSize - pad;
      const midX = x + cellSize * 0.5;
      ctx.beginPath();
      ctx.moveTo(x + 2, botY);
      ctx.lineTo(midX, topY);
      ctx.lineTo(x + cellSize - 2, botY);
      if (isPrefab) {
        // Double-reinforced cross-bracing for Prefab Spans
        ctx.moveTo(x + 2, topY);
        ctx.lineTo(midX, botY);
        ctx.lineTo(x + cellSize - 2, topY);
      }
      ctx.stroke();

      // Gusset joint dots
      ctx.fillStyle = '#f8fafc';
      const joints = [
        [x + 4, topY],
        [x + cellSize - 4, topY],
        [x + 4, botY],
        [x + cellSize - 4, botY],
        [midX, topY],
      ];
      for (const [jx, jy] of joints) {
        ctx.beginPath();
        ctx.arc(jx, jy, isPrefab ? 2.4 : 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vertical neighbor truss connectors if bridge turns North/South
      const north = pieces.get(coordKey(piece.c, piece.r - 1));
      const south = pieces.get(coordKey(piece.c, piece.r + 1));
      if (north && north.spanType !== 'none') {
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x + pad, y);
        ctx.lineTo(x + pad, topY);
        ctx.moveTo(x + cellSize - pad, y);
        ctx.lineTo(x + cellSize - pad, topY);
        ctx.stroke();
      }
      if (south && south.spanType !== 'none') {
        ctx.strokeStyle = colors.stroke;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(x + pad, botY);
        ctx.lineTo(x + pad, y + cellSize);
        ctx.moveTo(x + cellSize - pad, botY);
        ctx.lineTo(x + cellSize - pad, y + cellSize);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  private drawConvoys(ctx: CanvasRenderingContext2D, stressTest: StressTestState): void {
    const { cellSize } = this.gridTransform;
    for (const unit of stressTest.convoys) {
      const pos = this.gridToCenter(unit.x, unit.y);
      ctx.save();
      ctx.translate(pos.x, pos.y);
      ctx.rotate(unit.angle);

      if (unit.kind === 'wagon') {
        const w = cellSize * 0.44;
        const h = cellSize * 0.26;
        // Blueprint supply wagon icon
        ctx.fillStyle = unit.stalled ? '#ef4444' : '#fef08a';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.6;
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        // Wagon ribs
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
        ctx.beginPath();
        ctx.moveTo(-w * 0.16, -h / 2);
        ctx.lineTo(-w * 0.16, h / 2);
        ctx.moveTo(w * 0.16, -h / 2);
        ctx.lineTo(w * 0.16, h / 2);
        ctx.stroke();

        // Weight tag above wagon
        ctx.rotate(-unit.angle);
        ctx.fillStyle = '#fef9c3';
        ctx.font = `700 ${Math.max(9, Math.floor(cellSize * 0.17))}px "SpaceMono", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`${unit.weightTons}t`, 0, -h / 2 - 4);
      } else {
        // Flank-ford scout chevron
        const r = cellSize * 0.16;
        ctx.fillStyle = '#5eead4';
        ctx.strokeStyle = '#042f2e';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(r, 0);
        ctx.lineTo(-r * 0.7, -r * 0.7);
        ctx.lineTo(-r * 0.35, 0);
        ctx.lineTo(-r * 0.7, r * 0.7);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  private drawHoverPreview(
    ctx: CanvasRenderingContext2D,
    scenario: ScenarioConfig,
    hover: GridCoord,
    tool: ToolType,
    anchorAngle: number,
    pieces: Map<string, BridgePiece>,
    time: number
  ): void {
    const cell = getCell(scenario, hover.c, hover.r);
    if (!cell) return;
    const { offsetX, offsetY, cellSize } = this.gridTransform;
    const x = offsetX + hover.c * cellSize;
    const y = offsetY + hover.r * cellSize;
    const isWater = cell.terrain !== 'bank_west' && cell.terrain !== 'bank_east';
    const existing = pieces.get(coordKey(hover.c, hover.r));

    let valid = false;
    if (tool === 'erase') {
      valid = Boolean(existing);
    } else if (tool === 'pontoon') {
      valid = isWater;
    } else if (tool === 'truss' || tool === 'prefab') {
      valid = isWater;
    } else if (tool === 'cable') {
      valid = Boolean(existing && existing.hasPontoon);
    }

    const pulse = 0.65 + 0.35 * Math.sin(time * 6);
    ctx.save();
    ctx.strokeStyle = valid
      ? `rgba(125, 240, 255, ${0.85 * pulse})`
      : 'rgba(248, 113, 113, 0.75)';
    ctx.fillStyle = valid ? 'rgba(56, 189, 248, 0.16)' : 'rgba(248, 113, 113, 0.12)';
    ctx.lineWidth = 2;
    ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);
    ctx.strokeRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

    // Protractor arc preview when placing Anchor Cable
    if (tool === 'cable' && valid) {
      const cx = x + cellSize / 2;
      const cy = y + cellSize / 2;
      const rad = (anchorAngle * Math.PI) / 180;
      const len = cellSize * 1.15;
      ctx.strokeStyle = 'rgba(125, 240, 255, 0.75)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(cx, cy - cellSize * 0.22);
      ctx.lineTo(cx - Math.sin(rad) * len * 0.55, cy - Math.cos(rad) * len);
      ctx.moveTo(cx, cy - cellSize * 0.22);
      ctx.lineTo(cx + Math.sin(rad) * len * 0.55, cy - Math.cos(rad) * len);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  private drawFailureMarker(ctx: CanvasRenderingContext2D, coord: GridCoord, time: number): void {
    const pos = this.gridToCenter(coord.c, coord.r);
    const { cellSize } = this.gridTransform;
    const pulse = 1 + 0.18 * Math.sin(time * 8);

    ctx.save();
    ctx.strokeStyle = '#ff5c5c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, cellSize * 0.45 * pulse, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ff5c5c';
    ctx.font = '700 11px "SpaceMono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText('WEAK POINT', pos.x, pos.y - cellSize * 0.52);
    ctx.restore();
  }

  private drawCompassRose(ctx: CanvasRenderingContext2D, time: number): void {
    const { offsetX, offsetY, height } = this.gridTransform;
    if (offsetX < 92) return;
    const cx = offsetX - 58;
    const cy = offsetY + height - 28;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(148, 214, 255, 0.48)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.stroke();

    // North pointer
    ctx.fillStyle = 'rgba(125, 226, 255, 0.85)';
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.lineTo(4, -2);
    ctx.lineTo(0, -5);
    ctx.lineTo(-4, -2);
    ctx.closePath();
    ctx.fill();

    // Flow indicator arrow pointing South
    ctx.fillStyle = `rgba(56, 189, 248, ${0.55 + 0.25 * Math.sin(time * 2.5)})`;
    ctx.font = '700 9px "SpaceMono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('N', 0, -28);
    ctx.fillText('FLOW', 0, 21);
    ctx.restore();
  }
}
