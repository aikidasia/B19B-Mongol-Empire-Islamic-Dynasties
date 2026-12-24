import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.65,
      muteStorageKey: 'tenochtitlan_waterworks_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_texcoco.mp3',
      place: 'assets/audio/sfx_place.wav',
      water: 'assets/audio/sfx_water.wav',
      canoe: 'assets/audio/sfx_canoe.wav',
      flood: 'assets/audio/sfx_flood.wav',
      season: 'assets/audio/sfx_season.wav',
      ui: 'assets/audio/sfx_ui.wav',
      demolish: 'assets/audio/sfx_demolish.wav',
      victory: 'assets/audio/sfx_victory.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(
    name: 'place' | 'water' | 'canoe' | 'flood' | 'season' | 'ui' | 'demolish' | 'victory',
    volume = 0.65,
  ): void {
    this.audio.unlock();
    this.audio.playSfx(name, { volume, jitter: 0.05 });
  }

  public toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    if (!muted && this.bgmStarted) {
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 250 });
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
