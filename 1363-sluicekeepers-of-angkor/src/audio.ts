import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class AngkorAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'angkor_sluice_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/angkor_bgm.mp3',
      sluice_open: 'assets/audio/sluice_open.wav',
      sluice_close: 'assets/audio/sluice_close.wav',
      warning_splash: 'assets/audio/warning_splash.wav',
      breach_splash: 'assets/audio/breach_splash.wav',
      harvest_chime: 'assets/audio/harvest_chime.wav',
      festival_fanfare: 'assets/audio/festival_fanfare.wav',
      ui_click: 'assets/audio/ui_click.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  public playSluice(open: boolean): void {
    this.manager.playSfx(open ? 'sluice_open' : 'sluice_close', {
      volume: 0.72,
      jitter: 0.06,
    });
  }

  public playWarningSplash(intensity: number): void {
    const vol = Math.min(0.85, 0.32 + intensity * 0.5);
    const rate = 0.92 + intensity * 0.25;
    this.manager.playSfx('warning_splash', { volume: vol, rate, minGapMs: 450 });
  }

  public playBreach(): void {
    this.manager.playSfx('breach_splash', { volume: 0.9, minGapMs: 300 });
  }

  public playHarvest(): void {
    this.manager.playSfx('harvest_chime', { volume: 0.8 });
  }

  public playFestival(): void {
    this.manager.playSfx('festival_fanfare', { volume: 0.85 });
  }

  public playClick(): void {
    this.manager.playSfx('ui_click', { volume: 0.5, jitter: 0.05 });
  }

  public toggleMute(): boolean {
    const muted = this.manager.toggleMute();
    return muted;
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}
