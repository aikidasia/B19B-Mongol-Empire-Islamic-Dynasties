import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'click'
  | 'barge'
  | 'caravan'
  | 'page'
  | 'well'
  | 'festival'
  | 'alert'
  | 'victory';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;
  private windBuffer: AudioBuffer | null = null;
  private windSource: AudioBufferSourceNode | null = null;
  private windGain: GainNode | null = null;
  private sandstormActive = false;
  private pulseTime = 0;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.72,
      muteStorageKey: 'sankore_supply_steward_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_timbuktu.mp3',
      wind: 'assets/audio/amb_sandstorm_wind.mp3',
      click: 'assets/audio/sfx_click.wav',
      barge: 'assets/audio/sfx_barge.wav',
      caravan: 'assets/audio/sfx_caravan.wav',
      page: 'assets/audio/sfx_page.wav',
      well: 'assets/audio/sfx_well.wav',
      festival: 'assets/audio/sfx_festival.wav',
      alert: 'assets/audio/sfx_alert.wav',
      victory: 'assets/audio/sfx_victory.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 700 });
    }
    if (this.sandstormActive) {
      this.ensureWindLoop();
    }
  }

  playSfx(key: SfxKey, rate = 1): void {
    this.audio.unlock();
    this.audio.playSfx(key, {
      rate,
      jitter: 0.04,
      volume: key === 'click' ? 0.5 : 0.75,
    });
  }

  setSandstormActive(active: boolean): void {
    this.sandstormActive = active;
    if (active) {
      this.ensureWindLoop();
    } else if (this.windGain && this.audio.context) {
      const now = this.audio.context.currentTime;
      this.windGain.gain.cancelScheduledValues(now);
      this.windGain.gain.setTargetAtTime(0.0001, now, 0.35);
    }
  }

  update(dt: number): void {
    if (!this.sandstormActive || !this.windGain || !this.audio.context) return;
    this.pulseTime += dt;
    // Gentle pulsing Saharan wind swell (period ~4.8s)
    const pulse = 0.24 + 0.14 * Math.sin(this.pulseTime * 1.3) + 0.06 * Math.sin(this.pulseTime * 2.9);
    const target = this.audio.isMuted() ? 0.0001 : Math.max(0.08, pulse);
    this.windGain.gain.setTargetAtTime(target, this.audio.context.currentTime, 0.12);
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  private async ensureWindLoop(): Promise<void> {
    const ctx = this.audio.context;
    const bgmGain = this.audio.bgmGain;
    if (!ctx || !bgmGain) return;
    if (this.windSource && this.windGain) {
      this.windGain.gain.setTargetAtTime(0.26, ctx.currentTime, 0.4);
      return;
    }
    try {
      if (!this.windBuffer) {
        const res = await fetch('assets/audio/amb_sandstorm_wind.mp3');
        if (!res.ok) return;
        const arr = await res.arrayBuffer();
        this.windBuffer = await ctx.decodeAudioData(arr);
      }
      if (!this.sandstormActive || this.windSource) return;
      const src = ctx.createBufferSource();
      src.buffer = this.windBuffer;
      src.loop = true;
      const gain = ctx.createGain();
      gain.gain.value = 0.0001;
      src.connect(gain);
      gain.connect(bgmGain);
      src.start();
      gain.gain.setTargetAtTime(0.28, ctx.currentTime, 0.5);
      this.windSource = src;
      this.windGain = gain;
    } catch {
      // Non-fatal if audio decode is unavailable in headless mode
    }
  }

  dispose(): void {
    try {
      this.windSource?.stop();
    } catch {
      // ignore
    }
    this.windSource = null;
    this.windGain = null;
    this.audio.dispose();
  }
}
