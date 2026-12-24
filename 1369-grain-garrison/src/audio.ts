import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'clink'
  | 'creak'
  | 'rustle'
  | 'horn'
  | 'decree'
  | 'season'
  | 'warning'
  | 'click';

class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.75,
      muteStorageKey: 'grain_garrison_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load({
      bgm_court: 'assets/audio/bgm_court.mp3',
      clink: 'assets/audio/sfx_clink.wav',
      creak: 'assets/audio/sfx_creak.wav',
      rustle: 'assets/audio/sfx_rustle.wav',
      horn: 'assets/audio/sfx_horn.wav',
      decree: 'assets/audio/sfx_decree.wav',
      season: 'assets/audio/sfx_season.wav',
      warning: 'assets/audio/sfx_warning.wav',
      click: 'assets/audio/sfx_click.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm_court', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public playSfx(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    this.mgr.playSfx(key, {
      volume: opts?.volume ?? 0.85,
      jitter: opts?.jitter ?? 0.05,
    });
  }

  public toggleMute(): boolean {
    return this.mgr.toggleMute();
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }

  public dispose(): void {
    this.mgr.dispose();
  }
}

export const gameAudio = new GameAudio();
