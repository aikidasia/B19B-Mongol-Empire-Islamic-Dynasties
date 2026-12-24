import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'click'
  | 'plant'
  | 'harvest'
  | 'amole'
  | 'caravan'
  | 'monsoon'
  | 'archive'
  | 'jubilee'
  | 'alert';

export class HighlandAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'amole_highlands_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/highland_bgm.mp3',
      click: 'assets/audio/click.wav',
      plant: 'assets/audio/plant.wav',
      harvest: 'assets/audio/harvest.wav',
      amole: 'assets/audio/amole.wav',
      caravan: 'assets/audio/caravan.wav',
      monsoon: 'assets/audio/monsoon.wav',
      archive: 'assets/audio/archive.wav',
      jubilee: 'assets/audio/jubilee.wav',
      alert: 'assets/audio/alert.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  play(key: SfxKey, rate = 1.0): void {
    this.audio.playSfx(key, { rate, jitter: 0.04 });
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
