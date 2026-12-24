import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class TacticalAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.38,
      sfxVolume: 0.72,
      muteStorageKey: 'grunwald_signal_muted',
      defaultSfxMinGapMs: 65,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/grunwald_theme.mp3',
      click: 'assets/audio/sfx_click.wav',
      gallop: 'assets/audio/sfx_gallop.wav',
      dash: 'assets/audio/sfx_dash.wav',
      horn: 'assets/audio/sfx_horn.wav',
      fog: 'assets/audio/sfx_fog.wav',
      clash: 'assets/audio/sfx_clash.wav',
      victory: 'assets/audio/sfx_victory.wav',
      defeat: 'assets/audio/sfx_defeat.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.38, fadeMs: 600 });
    }
  }

  playClick(): void {
    this.audio.playSfx('click', { volume: 0.55, jitter: 0.08 });
  }

  playGallop(): void {
    this.audio.playSfx('gallop', { volume: 0.65, jitter: 0.06 });
  }

  playDash(): void {
    this.audio.playSfx('dash', { volume: 0.78 });
  }

  playHorn(): void {
    this.audio.playSfx('horn', { volume: 0.68, jitter: 0.04 });
  }

  playFog(): void {
    this.audio.playSfx('fog', { volume: 0.5 });
  }

  playClash(): void {
    this.audio.playSfx('clash', { volume: 0.35, minGapMs: 700, jitter: 0.12 });
  }

  playVictory(): void {
    this.audio.playSfx('victory', { volume: 0.85 });
  }

  playDefeat(): void {
    this.audio.playSfx('defeat', { volume: 0.8 });
  }

  toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    if (!muted) {
      this.unlockAndStartBgm();
    }
    return muted;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }
}
