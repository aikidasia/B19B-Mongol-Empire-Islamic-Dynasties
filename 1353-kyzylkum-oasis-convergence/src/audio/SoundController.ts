import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'click'
  | 'day_advance'
  | 'dispatch'
  | 'water'
  | 'sandstorm'
  | 'patrol'
  | 'victory'
  | 'defeat';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.65,
      muteStorageKey: 'kyzylkum_oasis_muted',
      defaultSfxMinGapMs: 60,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_desert_campaign.mp3',
      click: 'assets/audio/sfx_click.wav',
      day_advance: 'assets/audio/sfx_day_advance.wav',
      dispatch: 'assets/audio/sfx_dispatch.wav',
      water: 'assets/audio/sfx_water.wav',
      sandstorm: 'assets/audio/sfx_sandstorm.wav',
      patrol: 'assets/audio/sfx_patrol.wav',
      victory: 'assets/audio/sfx_victory.wav',
      defeat: 'assets/audio/sfx_defeat.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.32, fadeMs: 600 });
    }
  }

  public playSfx(key: SfxKey, rate = 1): void {
    this.audio.unlock();
    this.audio.playSfx(key, { rate, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    const muted = this.audio.toggleMute();
    if (!muted && !this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.32, fadeMs: 300 });
    }
    return muted;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
