import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName = 'click' | 'snap' | 'tick' | 'strain' | 'fail' | 'stamp' | 'run';

class GameAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.65,
      muteStorageKey: 'golden_horn_siegeworks_mute',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/bgm_harbor.mp3',
      click: 'assets/audio/sfx_click.wav',
      snap: 'assets/audio/sfx_snap.wav',
      tick: 'assets/audio/sfx_tick.wav',
      strain: 'assets/audio/sfx_strain.wav',
      fail: 'assets/audio/sfx_fail.wav',
      stamp: 'assets/audio/sfx_stamp.wav',
      run: 'assets/audio/sfx_run.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  public play(name: SfxName, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    this.manager.unlock();
    this.manager.playSfx(name, {
      volume: opts?.volume ?? 0.7,
      rate: opts?.rate ?? 1,
      jitter: opts?.jitter ?? 0.04,
    });
  }

  public toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const gameAudio = new GameAudio();
