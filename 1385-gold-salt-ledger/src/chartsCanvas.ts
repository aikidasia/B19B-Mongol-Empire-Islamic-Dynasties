import type { HistoryPoint } from './types';

function setupCanvas(canvas: HTMLCanvasElement): {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  dpr: number;
} | null {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(140, Math.round(rect.width));
  const h = Math.max(70, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (
    canvas.width !== Math.round(w * dpr) ||
    canvas.height !== Math.round(h * dpr)
  ) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h, dpr };
}

export function renderInflationChart(
  canvas: HTMLCanvasElement,
  history: HistoryPoint[],
): void {
  const setup = setupCanvas(canvas);
  if (!setup) return;
  const { ctx, w, h } = setup;

  const padL = 32;
  const padR = 10;
  const padT = 8;
  const padB = 18;
  const plotW = Math.max(40, w - padL - padR);
  const plotH = Math.max(30, h - padT - padB);
  const maxY = 30;

  const yFor = (val: number) =>
    padT + plotH - (Math.max(0, Math.min(maxY, val)) / maxY) * plotH;

  // Safe / Warning / Danger background zones
  ctx.fillStyle = 'rgba(46, 125, 107, 0.12)';
  ctx.fillRect(padL, yFor(10), plotW, yFor(0) - yFor(10));

  ctx.fillStyle = 'rgba(200, 155, 60, 0.14)';
  ctx.fillRect(padL, yFor(20), plotW, yFor(10) - yFor(20));

  ctx.fillStyle = 'rgba(184, 93, 59, 0.16)';
  ctx.fillRect(padL, yFor(30), plotW, yFor(20) - yFor(30));

  // Horizontal threshold lines & axis ticks
  ctx.font = '700 9px "SpaceMono", monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  [0, 10, 20, 30].forEach((tick) => {
    const y = yFor(tick);
    ctx.strokeStyle =
      tick === 20
        ? 'rgba(184, 93, 59, 0.45)'
        : 'rgba(46, 30, 18, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(padL + plotW, y);
    ctx.stroke();

    ctx.fillStyle = tick >= 20 ? '#9E3D22' : '#5C432D';
    ctx.fillText(`${tick}%`, padL - 4, y);
  });

  // Plot line
  if (history.length > 0) {
    const pts = history.map((pt, i) => {
      const denom = Math.max(1, history.length - 1);
      const x =
        history.length === 1
          ? padL + plotW * 0.5
          : padL + (i / denom) * plotW;
      return { x, y: yFor(pt.inflation), val: pt.inflation, cycle: pt.cycle };
    });

    // Area fill under curve
    if (pts.length > 1) {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, yFor(0));
      pts.forEach((p) => ctx.lineTo(p.x, p.y));
      ctx.lineTo(pts[pts.length - 1].x, yFor(0));
      ctx.closePath();
      ctx.fillStyle = 'rgba(184, 93, 59, 0.18)';
      ctx.fill();
    }

    ctx.beginPath();
    pts.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = '#B85D3B';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Points
    pts.forEach((p, idx) => {
      const isLast = idx === pts.length - 1;
      ctx.fillStyle =
        p.val >= 20 ? '#9E3D22' : p.val >= 10 ? '#C89B3C' : '#2E7D6B';
      ctx.beginPath();
      ctx.arc(p.x, p.y, isLast ? 4 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // X-axis start & end cycle labels
    ctx.fillStyle = '#5C432D';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`C${history[0].cycle}`, padL, padT + plotH + 4);
    ctx.textAlign = 'right';
    ctx.fillText(
      `C${history[history.length - 1].cycle}`,
      padL + plotW,
      padT + plotH + 4,
    );
  }

  ctx.restore();
}

export function renderRatioChart(
  canvas: HTMLCanvasElement,
  history: HistoryPoint[],
): void {
  const setup = setupCanvas(canvas);
  if (!setup) return;
  const { ctx, w, h } = setup;

  const padL = 34;
  const padR = 10;
  const padT = 8;
  const padB = 18;
  const plotW = Math.max(40, w - padL - padR);
  const plotH = Math.max(30, h - padT - padB);
  const minY = 0.5;
  const maxY = 1.7;

  const yFor = (val: number) =>
    padT +
    plotH -
    ((Math.max(minY, Math.min(maxY, val)) - minY) / (maxY - minY)) * plotH;

  // Ideal balance band (0.85 - 1.15)
  ctx.fillStyle = 'rgba(46, 125, 107, 0.13)';
  ctx.fillRect(padL, yFor(1.15), plotW, yFor(0.85) - yFor(1.15));

  // Ideal 1.00 dashed baseline
  ctx.save();
  ctx.strokeStyle = 'rgba(46, 125, 107, 0.65)';
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(padL, yFor(1.0));
  ctx.lineTo(padL + plotW, yFor(1.0));
  ctx.stroke();
  ctx.restore();

  // Y ticks
  ctx.font = '700 9px "SpaceMono", monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  [0.6, 1.0, 1.4].forEach((tick) => {
    const y = yFor(tick);
    ctx.fillStyle = tick === 1.0 ? '#2E7D6B' : '#5C432D';
    ctx.fillText(tick.toFixed(1), padL - 4, y);
  });

  if (history.length > 0) {
    const pts = history.map((pt, i) => {
      const denom = Math.max(1, history.length - 1);
      const x =
        history.length === 1
          ? padL + plotW * 0.5
          : padL + (i / denom) * plotW;
      return { x, y: yFor(pt.ratio), val: pt.ratio };
    });

    ctx.beginPath();
    pts.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.strokeStyle = '#B88422';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    pts.forEach((p, idx) => {
      const isLast = idx === pts.length - 1;
      ctx.fillStyle = '#8C6214';
      ctx.beginPath();
      ctx.arc(p.x, p.y, isLast ? 4 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#5C432D';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`C${history[0].cycle}`, padL, padT + plotH + 4);
    ctx.textAlign = 'right';
    ctx.fillText(
      `C${history[history.length - 1].cycle}`,
      padL + plotW,
      padT + plotH + 4,
    );
  }

  ctx.restore();
}
