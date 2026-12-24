import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_joseon.mp3',
  rotate: 'assets/audio/sfx_rotate.wav',
  ignite: 'assets/audio/sfx_ignite.wav',
  chime: 'assets/audio/sfx_chime.wav',
  grain: 'assets/audio/sfx_grain.wav',
  fog: 'assets/audio/sfx_fog.wav',
  raid: 'assets/audio/sfx_raid.wav',
  ui: 'assets/audio/sfx_ui.wav',
  victory: 'assets/audio/sfx_victory.wav',
};

export class AudioSystem {
  private mgr: AudioManager;
  private loaded = false;
  private loadingPromise: Promise<void> | null = null;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.62,
      muteStorageKey: 'beacons_of_joseon_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.loadingPromise) {
      this.loadingPromise = this.mgr.load(TRACKS).then(() => {
        this.loaded = true;
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
        }
      });
    } else if (this.loaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  public toggleMute(): boolean {
    this.mgr.unlock();
    const muted = this.mgr.toggleMute();
    if (!muted) {
      this.unlockAndStartBgm();
    }
    return muted;
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }

  public playRotate(): void {
    if (this.loaded) this.mgr.playSfx('rotate', { volume: 0.65, jitter: 0.08 });
  }

  public playIgnite(): void {
    if (this.loaded) this.mgr.playSfx('ignite', { volume: 0.55, jitter: 0.06 });
  }

  public playChime(): void {
    if (this.loaded) this.mgr.playSfx('chime', { volume: 0.72, jitter: 0.03 });
  }

  public playGrain(): void {
    if (this.loaded) this.mgr.playSfx('grain', { volume: 0.65, jitter: 0.05 });
  }

  public playFog(): void {
    if (this.loaded) this.mgr.playSfx('fog', { volume: 0.55 });
  }

  public playRaid(): void {
    if (this.loaded) this.mgr.playSfx('raid', { volume: 0.65 });
  }

  public playUi(): void {
    if (this.loaded) this.mgr.playSfx('ui', { volume: 0.45, jitter: 0.05 });
  }

  public playVictory(): void {
    if (this.loaded) this.mgr.playSfx('victory', { volume: 0.75 });
  }
}
