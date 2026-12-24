import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'ledgers_of_rumelia_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/rumelia_bgm.mp3',
      quill: 'assets/audio/sfx_quill.wav',
      coin: 'assets/audio/sfx_coin.wav',
      repair: 'assets/audio/sfx_repair.wav',
      horn: 'assets/audio/sfx_horn.wav',
      blizzard: 'assets/audio/sfx_blizzard.wav',
      season: 'assets/audio/sfx_season.wav',
      alert: 'assets/audio/sfx_alert.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public playQuill(): void {
    this.audio.unlock();
    this.audio.playSfx('quill', { volume: 0.55, jitter: 0.08 });
  }

  public playCoin(): void {
    this.audio.unlock();
    this.audio.playSfx('coin', { volume: 0.55, jitter: 0.06 });
  }

  public playRepair(): void {
    this.audio.unlock();
    this.audio.playSfx('repair', { volume: 0.72, jitter: 0.05 });
  }

  public playHorn(): void {
    this.audio.unlock();
    this.audio.playSfx('horn', { volume: 0.62, jitter: 0.03 });
  }

  public playBlizzard(): void {
    this.audio.unlock();
    this.audio.playSfx('blizzard', { volume: 0.75 });
  }

  public playSeason(): void {
    this.audio.unlock();
    this.audio.playSfx('season', { volume: 0.65 });
  }

  public playAlert(): void {
    this.audio.unlock();
    this.audio.playSfx('alert', { volume: 0.52 });
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    this.audio.toggleMute();
    return this.audio.isMuted();
  }
}
