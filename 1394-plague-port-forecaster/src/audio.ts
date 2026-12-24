import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'bell' | 'seal' | 'parchment' | 'alert' | 'unlock';

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.65,
      muteStorageKey: 'plague_port_forecaster_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/bgm_mediterranean.mp3',
      bell: 'assets/audio/sfx_bell.wav',
      seal: 'assets/audio/sfx_seal.wav',
      parchment: 'assets/audio/sfx_parchment.wav',
      alert: 'assets/audio/sfx_alert.wav',
      unlock: 'assets/audio/sfx_unlock.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.32, fadeMs: 600 });
    }
  }

  playSfx(key: SfxKey, volume = 0.65): void {
    this.manager.playSfx(key, { volume, jitter: 0.04 });
  }

  toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }
}
