import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class LedgerAudio {
  private manager: AudioManager;
  private bgmLoaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.55,
      muteStorageKey: 'gold_salt_ledger_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async init(): Promise<void> {
    try {
      const res = await this.manager.load({
        bgm: 'assets/audio/desert_oud_bgm.mp3',
      });
      this.bgmLoaded = res.loaded.includes('bgm');
    } catch {
      this.bgmLoaded = false;
    }
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (this.bgmLoaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  toggleMute(): boolean {
    this.manager.unlock();
    const muted = this.manager.toggleMute();
    if (!muted && this.bgmLoaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 500 });
    }
    return muted;
  }

  private getSfxBus(): { ctx: AudioContext; gain: GainNode } | null {
    if (this.manager.isMuted()) return null;
    this.manager.unlock();
    const ctx = this.manager.context;
    const gain = this.manager.sfxGain;
    if (!ctx || !gain) return null;
    return { ctx, gain };
  }

  /** Crisp parchment/quill ledger click */
  playClick(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, gain } = bus;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);

    env.gain.setValueAtTime(0.16, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(env);
    env.connect(gain);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  /** Warm metallic gold coin clink */
  playCoin(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, gain } = bus;
    const now = ctx.currentTime;

    [1318.5, 1760].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      const start = now + i * 0.055;
      osc.frequency.setValueAtTime(freq, start);
      env.gain.setValueAtTime(0.14, start);
      env.gain.exponentialRampToValueAtTime(0.001, start + 0.22);
      osc.connect(env);
      env.connect(gain);
      osc.start(start);
      osc.stop(start + 0.24);
    });
  }

  /** Gentle brass caravan bell when advancing a trade cycle */
  playCaravanBell(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, gain } = bus;
    const now = ctx.currentTime;

    const freqs = [659.25, 987.77, 1318.5];
    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      env.gain.setValueAtTime(0.12 / (idx + 1), now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.connect(env);
      env.connect(gain);
      osc.start(now);
      osc.stop(now + 0.48);
    });
  }

  /** Soft howling desert wind gust for sandstorms */
  playSandstorm(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, gain } = bus;
    const now = ctx.currentTime;
    const duration = 0.75;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.exponentialRampToValueAtTime(780, now + 0.32);
    filter.frequency.exponentialRampToValueAtTime(260, now + duration);
    filter.Q.value = 3.2;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.01, now);
    env.gain.linearRampToValueAtTime(0.28, now + 0.22);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(env);
    env.connect(gain);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  }

  /** Warm kora-like arpeggio chime for Hajj / Victory */
  playCelebration(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, gain } = bus;
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.09;
      osc.frequency.setValueAtTime(freq, t);
      env.gain.setValueAtTime(0.16, t);
      env.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
      osc.connect(env);
      env.connect(gain);
      osc.start(t);
      osc.stop(t + 0.45);
    });
  }

  /** Low solemn gong for inflation warning / defeat */
  playWarning(): void {
    const bus = this.getSfxBus();
    if (!bus) return;
    const { ctx, gain } = bus;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(145, now + 0.35);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 600;

    env.gain.setValueAtTime(0.14, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    osc.connect(filter);
    filter.connect(env);
    env.connect(gain);
    osc.start(now);
    osc.stop(now + 0.4);
  }
}
