import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'bell_arrival'
  | 'dispatch'
  | 'build'
  | 'restock'
  | 'upgrade'
  | 'alert'
  | 'click';

export class RelayAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'yam_relay_muted',
      defaultSfxMinGapMs: 60,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm_steppe: 'assets/audio/bgm_steppe.mp3',
      bell_arrival: 'assets/audio/sfx_bell_arrival.wav',
      dispatch: 'assets/audio/sfx_dispatch.wav',
      build: 'assets/audio/sfx_build.wav',
      restock: 'assets/audio/sfx_restock.wav',
      upgrade: 'assets/audio/sfx_upgrade.wav',
      alert: 'assets/audio/sfx_alert.wav',
      click: 'assets/audio/sfx_click.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm_steppe', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public playSfx(key: SfxKey, volume = 0.72): void {
    this.manager.unlock();
    this.manager.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    const next = this.manager.toggleMute();
    return next;
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}
