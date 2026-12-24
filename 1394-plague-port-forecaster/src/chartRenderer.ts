import { ForecastResult, SimState } from './types';

export class ChartRenderer {
  private epiCanvas: HTMLCanvasElement;
  private tradeCanvas: HTMLCanvasElement;
  private epiCtx: CanvasRenderingContext2D;
  private tradeCtx: CanvasRenderingContext2D;

  constructor(epiCanvas: HTMLCanvasElement, tradeCanvas: HTMLCanvasElement) {
    this.epiCanvas = epiCanvas;
    this.tradeCanvas = tradeCanvas;
    const eCtx = epiCanvas.getContext('2d');
    const tCtx = tradeCanvas.getContext('2d');
    if (!eCtx || !tCtx) throw new Error('Could not initialize chart contexts');
    this.epiCtx = eCtx;
    this.tradeCtx = tCtx;
  }

  resize(): void {
    this.resizeCanvas(this.epiCanvas, this.epiCtx);
    this.resizeCanvas(this.tradeCanvas, this.tradeCtx);
  }

  private resizeCanvas(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
    const parent = canvas.parentElement;
    if (!parent) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, parent.clientWidth);
    const h = Math.max(1, parent.clientHeight);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  render(state: SimState, forecast: ForecastResult): void {
    this.renderEpidemicChart(state, forecast);
    this.renderTradeChart(state, forecast);
  }

  private renderEpidemicChart(state: SimState, forecast: ForecastResult): void {
    const ctx = this.epiCtx;
    const w = this.epiCanvas.clientWidth;
    const h = this.epiCanvas.clientHeight;
    if (w <= 4 || h <= 4) return;

    ctx.clearRect(0, 0, w, h);

    const pad = { top: 10, right: 10, bottom: 20, left: 34 };
    const cw = w - pad.left - pad.right;
    const ch = h - pad.top - pad.bottom;

    const hist = state.history.slice(-60);
    const totalPoints = hist.length + forecast.projectedSymptomatic.length;
    const splitX = pad.left + (cw * Math.max(1, hist.length - 1)) / Math.max(1, totalPoints - 1);

    let maxVal = 40;
    for (const p of hist) {
      maxVal = Math.max(maxVal, p.cityIncubating, p.citySymptomatic);
    }
    for (let i = 0; i < forecast.projectedSymptomatic.length; i++) {
      maxVal = Math.max(maxVal, forecast.projectedSymptomatic[i], forecast.projectedIncubating[i]);
    }
    maxVal = Math.ceil(maxVal / 20) * 20;

    // Forecast background tint
    ctx.fillStyle = 'rgba(184, 146, 86, 0.12)';
    ctx.fillRect(splitX, pad.top, pad.left + cw - splitX, ch);

    // Horizontal gridlines & Y labels
    ctx.strokeStyle = 'rgba(112, 84, 52, 0.18)';
    ctx.lineWidth = 1;
    ctx.font = '700 10px Spectral, Georgia, serif';
    ctx.fillStyle = '#6b533b';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    for (let i = 0; i <= 3; i++) {
      const y = pad.top + (ch * i) / 3;
      const val = Math.round(maxVal * (1 - i / 3));
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + cw, y);
      ctx.stroke();
      ctx.fillText(String(val), pad.left - 5, y);
    }

    // "Today" divider line
    ctx.save();
    ctx.strokeStyle = 'rgba(92, 70, 49, 0.45)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(splitX, pad.top);
    ctx.lineTo(splitX, pad.top + ch);
    ctx.stroke();
    ctx.restore();

    const xAt = (idx: number) => pad.left + (cw * idx) / Math.max(1, totalPoints - 1);
    const yAt = (val: number) => pad.top + ch - (Math.min(maxVal, Math.max(0, val)) / maxVal) * ch;

    // Historical Incubating Area + Line (Amber)
    if (hist.length > 0) {
      ctx.beginPath();
      hist.forEach((p, i) => {
        const x = xAt(i);
        const y = yAt(p.cityIncubating);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#d4831a';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Historical Symptomatic Line (Crimson)
      ctx.beginPath();
      hist.forEach((p, i) => {
        const x = xAt(i);
        const y = yAt(p.citySymptomatic);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#a82829';
      ctx.lineWidth = 2.4;
      ctx.stroke();
    }

    // Forecast Dotted Lines (Incubating + Symptomatic)
    if (hist.length > 0 && forecast.projectedSymptomatic.length > 0) {
      const last = hist[hist.length - 1];
      ctx.save();
      ctx.setLineDash([4, 4]);

      ctx.beginPath();
      ctx.moveTo(xAt(hist.length - 1), yAt(last.cityIncubating));
      forecast.projectedIncubating.forEach((val, i) => {
        ctx.lineTo(xAt(hist.length + i), yAt(val));
      });
      ctx.strokeStyle = 'rgba(212, 131, 26, 0.78)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(xAt(hist.length - 1), yAt(last.citySymptomatic));
      forecast.projectedSymptomatic.forEach((val, i) => {
        ctx.lineTo(xAt(hist.length + i), yAt(val));
      });
      ctx.strokeStyle = 'rgba(168, 40, 41, 0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    // X-axis captions
    ctx.fillStyle = '#6b533b';
    const nowX = Math.min(w - 46, Math.max(pad.left + 26, splitX));
    if (nowX > pad.left + 56) {
      ctx.textAlign = 'left';
      ctx.fillText(`Day ${hist[0]?.day ?? 1}`, pad.left, h - 8);
    }
    ctx.textAlign = 'center';
    ctx.fillText(`Now (D${state.day})`, nowX, h - 8);
    ctx.textAlign = 'right';
    ctx.fillText(`+30d Forecast`, pad.left + cw, h - 8);
  }

  private renderTradeChart(state: SimState, forecast: ForecastResult): void {
    const ctx = this.tradeCtx;
    const w = this.tradeCanvas.clientWidth;
    const h = this.tradeCanvas.clientHeight;
    if (w <= 4 || h <= 4) return;

    ctx.clearRect(0, 0, w, h);

    const pad = { top: 10, right: 10, bottom: 20, left: 34 };
    const cw = w - pad.left - pad.right;
    const ch = h - pad.top - pad.bottom;

    const hist = state.history.slice(-60);
    const totalPoints = hist.length + forecast.projectedFood.length;
    const splitX = pad.left + (cw * Math.max(1, hist.length - 1)) / Math.max(1, totalPoints - 1);

    // Forecast tint
    ctx.fillStyle = 'rgba(31, 92, 110, 0.08)';
    ctx.fillRect(splitX, pad.top, pad.left + cw - splitX, ch);

    // Gridlines 0..100%
    ctx.strokeStyle = 'rgba(112, 84, 52, 0.18)';
    ctx.lineWidth = 1;
    ctx.font = '700 10px Spectral, Georgia, serif';
    ctx.fillStyle = '#6b533b';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    for (let i = 0; i <= 2; i++) {
      const y = pad.top + (ch * i) / 2;
      const val = 100 - i * 50;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + cw, y);
      ctx.stroke();
      ctx.fillText(`${val}%`, pad.left - 4, y);
    }

    ctx.save();
    ctx.strokeStyle = 'rgba(92, 70, 49, 0.45)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(splitX, pad.top);
    ctx.lineTo(splitX, pad.top + ch);
    ctx.stroke();
    ctx.restore();

    const xAt = (idx: number) => pad.left + (cw * idx) / Math.max(1, totalPoints - 1);
    const yAt = (val: number) => pad.top + ch - (Math.min(100, Math.max(0, val)) / 100) * ch;

    if (hist.length > 0) {
      // Trade Volume (Teal)
      ctx.beginPath();
      hist.forEach((p, i) => {
        const x = xAt(i);
        const y = yAt(p.tradeVolume);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#1f5c6e';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Food Supply (Green)
      ctx.beginPath();
      hist.forEach((p, i) => {
        const x = xAt(i);
        const y = yAt(p.foodSupply);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#2a6847';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Forecast dotted lines
      const last = hist[hist.length - 1];
      ctx.save();
      ctx.setLineDash([4, 4]);

      ctx.beginPath();
      ctx.moveTo(xAt(hist.length - 1), yAt(last.tradeVolume));
      forecast.projectedTrade.forEach((val, i) => {
        ctx.lineTo(xAt(hist.length + i), yAt(val));
      });
      ctx.strokeStyle = 'rgba(31, 92, 110, 0.8)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(xAt(hist.length - 1), yAt(last.foodSupply));
      forecast.projectedFood.forEach((val, i) => {
        ctx.lineTo(xAt(hist.length + i), yAt(val));
      });
      ctx.strokeStyle = 'rgba(42, 104, 71, 0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = '#6b533b';
    ctx.textAlign = 'left';
    ctx.fillText(`Hold: ${state.policyDays}d`, pad.left, h - 7);
    ctx.textAlign = 'right';
    ctx.fillText(`+30d Projection`, pad.left + cw, h - 7);
  }
}
