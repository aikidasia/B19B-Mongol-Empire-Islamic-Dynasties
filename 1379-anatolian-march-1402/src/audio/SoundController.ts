import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'anatolia1402_muted',
      defaultSfxMinGapMs: 60,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/anatolian_theme.mp3',
      click: 'assets/audio/click.wav',
      march: 'assets/audio/march.wav',
      capture: 'assets/audio/capture.wav',
      dust_storm: 'assets/audio/dust_storm.wav',
      advisor: 'assets/audio/advisor.wav',
      warning: 'assets/audio/warning.wav',
      victory: 'assets/audio/victory.wav',
      defeat: 'assets/audio/defeat.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(key: string): void {
    if (!this.audio.isMuted()) {
      this.audio.playSfx(key, { jitter: 0.04 });
    }
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    const muted = this.audio.toggleMute();
    if (!muted && !this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
    }
    return muted;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
