import { createAudio } from '@pillowfort/web-kit/audio';

export class SoundEngine {
  private audio = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.72,
    muteStorageKey: 'imperial_supply_muted',
  });
  private bgmLoaded = false;
  private bgmStarted = false;

  async initOnGesture(): Promise<void> {
    this.audio.unlock();
    if (!this.bgmLoaded) {
      this.bgmLoaded = true;
      try {
        await this.audio.load({ bgm: 'assets/audio/bgm_imperial.mp3' });
      } catch {
        // Fallback silently if audio decode fails in headless browser
      }
    }
    if (!this.bgmStarted && !this.audio.isMuted()) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.32, fadeMs: 600 });
    }
  }

  toggleMute(): boolean {
    this.audio.unlock();
    const muted = this.audio.toggleMute();
    if (!muted && this.bgmLoaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.32, fadeMs: 400 });
    }
    return muted;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  private getNodes(): { ctx: AudioContext; out: GainNode } | null {
    if (this.audio.isMuted()) return null;
    const ctx = this.audio.context;
    const out = this.audio.sfxGain;
    if (!ctx || !out) return null;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return { ctx, out };
  }

  /** Crisp parchment rustle for switching tabs or opening scrolls */
  playTabSwitch(): void {
    const nodes = this.getNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const dur = 0.14;
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.sin((i / data.length) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.4;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(950, now + dur);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(now);
  }

  /** Metallic coin clink for treasury upgrades and trade */
  playCoinClink(): void {
    const nodes = this.getNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const freqs = [1568, 2349, 3136];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.025);
      g.gain.setValueAtTime(0.14 / (idx + 1), now + idx * 0.025);
      g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.025 + 0.24);
      osc.connect(g);
      g.connect(out);
      osc.start(now + idx * 0.025);
      osc.stop(now + idx * 0.025 + 0.26);
    });
  }

  /** Tactile wax seal stamp thud for signing treaties & advancing seasons */
  playWaxSeal(): void {
    const nodes = this.getNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(155, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
    g.gain.setValueAtTime(0.42, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g);
    g.connect(out);
    osc.start(now);
    osc.stop(now + 0.18);

    // Subtle crisp stamp click
    const click = ctx.createOscillator();
    const cg = ctx.createGain();
    click.type = 'triangle';
    click.frequency.setValueAtTime(640, now + 0.02);
    click.frequency.exponentialRampToValueAtTime(220, now + 0.07);
    cg.gain.setValueAtTime(0.14, now + 0.02);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    click.connect(cg);
    cg.connect(out);
    click.start(now + 0.02);
    click.stop(now + 0.09);
  }

  /** Warm brass horn chord for era transitions and victory */
  playEraHorn(): void {
    const nodes = this.getNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const notes = [220, 329.63, 440]; // A3, E4, A4 fifth chord
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now + i * 0.06);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(750, now + i * 0.06);
      filter.frequency.linearRampToValueAtTime(1350, now + i * 0.06 + 0.25);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.85);
      g.gain.setValueAtTime(0.001, now + i * 0.06);
      g.gain.linearRampToValueAtTime(0.12, now + i * 0.06 + 0.14);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
      osc.connect(filter);
      filter.connect(g);
      g.connect(out);
      osc.start(now + i * 0.06);
      osc.stop(now + 0.98);
    });
  }

  /** Resonant bronze bell chime for weather alerts and concept pop-ups */
  playWeatherAlert(): void {
    const nodes = this.getNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    [523.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.13 / (i + 1), now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.65);
      osc.connect(g);
      g.connect(out);
      osc.start(now);
      osc.stop(now + 0.68);
    });
  }

  /** Soft grain pour for food shipments */
  playGrainPour(): void {
    const nodes = this.getNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const dur = 0.22;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.sin((i / d.length) * Math.PI) * 0.35;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filt = ctx.createBiquadFilter();
    filt.type = 'highpass';
    filt.frequency.value = 1800;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.24, now);
    g.gain.exponentialRampToValueAtTime(0.01, now + dur);
    src.connect(filt);
    filt.connect(g);
    g.connect(out);
    src.start(now);
  }

  playError(): void {
    const nodes = this.getNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.linearRampToValueAtTime(135, now + 0.12);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(g);
    g.connect(out);
    osc.start(now);
    osc.stop(now + 0.15);
  }
}
