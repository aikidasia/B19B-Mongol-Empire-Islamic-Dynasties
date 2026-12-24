import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'click'
  | 'dispatch'
  | 'wind'
  | 'hit'
  | 'deliver'
  | 'escort'
  | 'alert'
  | 'crate'
  | 'upgrade';

class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'loire_convoy_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.manager.load({
        bgm: 'assets/audio/loire_theme.mp3',
        click: 'assets/audio/sfx_click.wav',
        dispatch: 'assets/audio/sfx_dispatch.wav',
        wind: 'assets/audio/sfx_wind.wav',
        hit: 'assets/audio/sfx_hit.wav',
        deliver: 'assets/audio/sfx_deliver.wav',
        escort: 'assets/audio/sfx_escort.wav',
        alert: 'assets/audio/sfx_alert.wav',
        crate: 'assets/audio/sfx_crate.wav',
        upgrade: 'assets/audio/sfx_upgrade.wav',
      });
    } catch {
      // Non-fatal if audio decode fails in headless environments
    }
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    this.manager.playSfx(key, {
      volume: opts?.volume ?? 0.7,
      jitter: opts?.jitter ?? 0.06,
    });
  }

  public toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const gameAudio = new GameAudio();
