import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'click' | 'scroll' | 'seal' | 'coin' | 'gong' | 'diplomat';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.65,
      muteStorageKey: 'archipelago_spice_envoy_mute',
      defaultSfxMinGapMs: 55,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/gamelan_bgm.mp3',
      click: 'assets/audio/sfx_click.wav',
      scroll: 'assets/audio/sfx_scroll.wav',
      seal: 'assets/audio/sfx_seal.wav',
      coin: 'assets/audio/sfx_coin.wav',
      gong: 'assets/audio/sfx_gong.wav',
      diplomat: 'assets/audio/sfx_diplomat.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  play(key: SfxKey): void {
    this.audio.unlock();
    this.audio.playSfx(key, { jitter: 0.04 });
  }

  toggleMute(): boolean {
    const muted = this.audio.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
