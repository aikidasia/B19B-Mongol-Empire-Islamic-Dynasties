import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private rainSource: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;
  private rainBuffer: AudioBuffer | null = null;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'granite_wall_statics_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_savanna.mp3',
      place_heavy: 'assets/audio/sfx_place_heavy.wav',
      place_medium: 'assets/audio/sfx_place_medium.wav',
      place_drain: 'assets/audio/sfx_place_drain.wav',
      remove: 'assets/audio/sfx_remove.wav',
      click: 'assets/audio/sfx_click.wav',
      advisor: 'assets/audio/sfx_advisor.wav',
      rain: 'assets/audio/sfx_rain_loop.wav',
      rumble: 'assets/audio/sfx_rumble.wav',
      success: 'assets/audio/sfx_success.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
  }

  playPlace(kind: 'heavy' | 'medium' | 'drain' | 'capstone'): void {
    if (kind === 'heavy') {
      this.audio.playSfx('place_heavy', { volume: 0.8, jitter: 0.06 });
    } else if (kind === 'drain') {
      this.audio.playSfx('place_drain', { volume: 0.72, jitter: 0.06 });
    } else if (kind === 'capstone') {
      this.audio.playSfx('place_medium', { volume: 0.65, rate: 1.18, jitter: 0.05 });
    } else {
      this.audio.playSfx('place_medium', { volume: 0.72, jitter: 0.07 });
    }
  }

  playRemove(): void {
    this.audio.playSfx('remove', { volume: 0.6, jitter: 0.08 });
  }

  playClick(): void {
    this.audio.playSfx('click', { volume: 0.5, jitter: 0.04 });
  }

  playAdvisor(): void {
    this.audio.playSfx('advisor', { volume: 0.45 });
  }

  playRumble(): void {
    this.audio.playSfx('rumble', { volume: 0.85, minGapMs: 400 });
  }

  playSuccess(): void {
    this.audio.playSfx('success', { volume: 0.8 });
  }

  async startRainAmbience(): Promise<void> {
    this.stopRainAmbience();
    const ctx = this.audio.context;
    const bus = this.audio.sfxGain;
    if (!ctx || !bus) return;

    try {
      if (!this.rainBuffer) {
        const resp = await fetch('assets/audio/sfx_rain_loop.wav');
        const arr = await resp.arrayBuffer();
        this.rainBuffer = await ctx.decodeAudioData(arr);
      }
      const src = ctx.createBufferSource();
      src.buffer = this.rainBuffer;
      src.loop = true;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 0.5);

      src.connect(gain);
      gain.connect(bus);
      src.start();
      this.rainSource = src;
      this.rainGain = gain;
    } catch {
      // Fallback gracefully if audio decode is unavailable
    }
  }

  stopRainAmbience(): void {
    const ctx = this.audio.context;
    if (this.rainGain && ctx) {
      try {
        this.rainGain.gain.cancelScheduledValues(ctx.currentTime);
        this.rainGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      } catch {
        // ignore
      }
    }
    const src = this.rainSource;
    this.rainSource = null;
    this.rainGain = null;
    if (src) {
      setTimeout(() => {
        try {
          src.stop();
          src.disconnect();
        } catch {
          // ignore
        }
      }, 280);
    }
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.stopRainAmbience();
    this.audio.dispose();
  }
}
