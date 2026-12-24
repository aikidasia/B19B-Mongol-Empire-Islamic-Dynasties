import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.72,
      muteStorageKey: 'chola_monsoon_muted',
      defaultSfxMinGapMs: 80,
    });
  }

  public async unlockAndLoad(): Promise<void> {
    this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.audio.load({
        bgm: 'assets/audio/monsoon_bgm.mp3',
        sail_unfurl: 'assets/audio/sail_unfurl.wav',
        water_refill: 'assets/audio/water_refill.wav',
        wind_gust: 'assets/audio/wind_gust.wav',
        alert_chime: 'assets/audio/alert_chime.wav',
        hull_scrape: 'assets/audio/hull_scrape.wav',
        port_fanfare: 'assets/audio/port_fanfare.wav',
        ui_click: 'assets/audio/ui_click.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 600 });
    }
  }

  public playSailUnfurl(): void {
    this.audio.playSfx('sail_unfurl', { volume: 0.65, jitter: 0.06, minGapMs: 180 });
  }

  public playWaterRefill(): void {
    this.audio.playSfx('water_refill', { volume: 0.65, jitter: 0.05, minGapMs: 700 });
  }

  public playWindGust(): void {
    this.audio.playSfx('wind_gust', { volume: 0.5, jitter: 0.08, minGapMs: 900 });
  }

  public playAlertChime(): void {
    this.audio.playSfx('alert_chime', { volume: 0.7, minGapMs: 600 });
  }

  public playHullScrape(): void {
    this.audio.playSfx('hull_scrape', { volume: 0.72, jitter: 0.07, minGapMs: 450 });
  }

  public playPortFanfare(): void {
    this.audio.playSfx('port_fanfare', { volume: 0.78, minGapMs: 500 });
  }

  public playUiClick(): void {
    this.audio.playSfx('ui_click', { volume: 0.5, jitter: 0.04, minGapMs: 60 });
  }

  public toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    return muted;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
