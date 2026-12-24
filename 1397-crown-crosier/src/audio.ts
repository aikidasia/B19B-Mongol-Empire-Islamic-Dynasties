import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'parchment' | 'quill' | 'seal' | 'chime' | 'warning' | 'click';

class TreatyAudio {
  private manager: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'crown_crosier_muted',
      defaultSfxMinGapMs: 45
    });
  }

  public unlockAndStart(): void {
    this.manager.unlock();
    if (!this.loaded && !this.loadingPromise) {
      this.loadingPromise = this.manager
        .load({
          bgm: 'assets/audio/bgm_chamber.mp3',
          parchment: 'assets/audio/sfx_parchment.wav',
          quill: 'assets/audio/sfx_quill.wav',
          seal: 'assets/audio/sfx_seal.wav',
          chime: 'assets/audio/sfx_chime.wav',
          warning: 'assets/audio/sfx_warning.wav',
          click: 'assets/audio/sfx_click.wav'
        })
        .then(() => {
          this.loaded = true;
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 650 });
          }
        })
        .catch(() => {
          // Graceful no-op if audio decoding is unavailable in headless mode
        });
    } else if (this.loaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 650 });
    }
  }

  public play(key: SfxKey): void {
    this.unlockAndStart();
    if (!this.loaded) return;
    const jitter = key === 'quill' || key === 'parchment' ? 0.06 : 0.02;
    this.manager.playSfx(key, { jitter });
  }

  public toggleMute(): boolean {
    this.unlockAndStart();
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const treatyAudio = new TreatyAudio();
