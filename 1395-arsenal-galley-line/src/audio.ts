import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'timber'
  | 'sail'
  | 'rations'
  | 'bell'
  | 'approve'
  | 'miss'
  | 'click'
  | 'splash';

class ShipyardAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'arsenal_galley_line_muted',
      defaultSfxMinGapMs: 45
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.mgr.load({
        bgm: 'assets/audio/venetian_theme.mp3',
        timber: 'assets/audio/sfx_timber.wav',
        sail: 'assets/audio/sfx_sail.wav',
        rations: 'assets/audio/sfx_rations.wav',
        bell: 'assets/audio/sfx_bell.wav',
        approve: 'assets/audio/sfx_approve.wav',
        miss: 'assets/audio/sfx_miss.wav',
        click: 'assets/audio/sfx_click.wav',
        splash: 'assets/audio/sfx_splash.wav'
      });
    } catch {
      // Non-fatal in headless/offline environments
    }
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.32, fadeMs: 600 });
    }
  }

  playSfx(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    this.mgr.unlock();
    this.mgr.playSfx(key, opts);
  }

  toggleMute(): boolean {
    this.mgr.unlock();
    this.mgr.toggleMute();
    return this.mgr.isMuted();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}

export const shipyardAudio = new ShipyardAudio();
