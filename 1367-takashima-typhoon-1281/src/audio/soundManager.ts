import { createAudio } from '@pillowfort/web-kit/audio';

export class SoundManager {
  private audio = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.65,
    muteStorageKey: 'takashima_1281_muted',
    defaultSfxMinGapMs: 80
  });
  private loaded = false;
  private bgmStarted = false;

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/typhoon_ambient.mp3',
      ui_click: 'assets/audio/ui_click.wav',
      warning_bell: 'assets/audio/warning_bell.wav',
      calibrate: 'assets/audio/calibrate.wav',
      wind_gust: 'assets/audio/wind_gust.wav',
      shoal_crunch: 'assets/audio/shoal_crunch.wav',
      capsize_splash: 'assets/audio/capsize_splash.wav',
      popup_chime: 'assets/audio/popup_chime.wav'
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
    this.audio.playSfx(key);
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
