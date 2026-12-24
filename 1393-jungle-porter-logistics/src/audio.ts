import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const SFX_URLS: Record<string, string> = {
  click: 'assets/audio/sfx_click.wav',
  waypoint: 'assets/audio/sfx_waypoint.wav',
  staging: 'assets/audio/sfx_staging.wav',
  sacbe: 'assets/audio/sfx_sacbe.wav',
  dispatch: 'assets/audio/sfx_dispatch.wav',
  step: 'assets/audio/sfx_step.wav',
  success: 'assets/audio/sfx_success.wav',
  fail: 'assets/audio/sfx_fail.wav',
};

const BGM_KEY = 'peten_bgm';
const BGM_URL = 'assets/audio/peten_ambient.mp3';

export class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'maya_logistics_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public unlockAndStart(): void {
    this.manager.unlock();
    if (!this.loadingPromise) {
      this.loadingPromise = this.manager
        .load({ [BGM_KEY]: BGM_URL, ...SFX_URLS })
        .then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.manager.playBgm(BGM_KEY, { loop: true, volume: 0.34, fadeMs: 900 });
          }
        })
        .catch(() => {
          // Audio load failure should never break gameplay
        });
    } else if (this.loaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm(BGM_KEY, { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(
    key: keyof typeof SFX_URLS,
    opts?: { volume?: number; rate?: number; jitter?: number },
  ): void {
    if (!this.loaded) return;
    this.manager.playSfx(key, opts);
  }

  public toggleMute(): boolean {
    this.manager.unlock();
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }

  public dispose(): void {
    this.manager.dispose();
  }
}
