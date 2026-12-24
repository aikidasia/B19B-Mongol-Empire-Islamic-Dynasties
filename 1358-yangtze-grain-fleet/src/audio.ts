import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'deliver'
  | 'dispatch'
  | 'lock'
  | 'dredge'
  | 'alert'
  | 'season'
  | 'ui';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_yangtze.mp3',
  deliver: 'assets/audio/sfx_deliver.wav',
  dispatch: 'assets/audio/sfx_dispatch.wav',
  lock: 'assets/audio/sfx_lock.wav',
  dredge: 'assets/audio/sfx_dredge.wav',
  alert: 'assets/audio/sfx_alert.wav',
  season: 'assets/audio/sfx_season.wav',
  ui: 'assets/audio/sfx_ui.wav',
};

export class GameAudio {
  private readonly manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.68,
      muteStorageKey: 'yangtze_grain_fleet_muted',
      defaultSfxMinGapMs: 65,
    });
  }

  async unlockAndStart(): Promise<void> {
    this.manager.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.manager.load(TRACKS);
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  playSfx(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    if (!this.loaded) return;
    this.manager.playSfx(key, {
      volume: opts?.volume ?? 0.72,
      jitter: opts?.jitter ?? 0.04,
    });
  }

  toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  dispose(): void {
    this.manager.dispose();
  }
}
