import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'wagon_place'
  | 'chain_lock'
  | 'crossbow_fire'
  | 'cannon_fire'
  | 'hit_enemy'
  | 'hit_armor'
  | 'repair_hammer'
  | 'horn_charge'
  | 'ui_click'
  | 'wave_clear';

class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.65,
      muteStorageKey: 'wagenburg_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.mgr.load({
        bgm: 'assets/audio/bgm_wagenburg.mp3',
        wagon_place: 'assets/audio/wagon_place.wav',
        chain_lock: 'assets/audio/chain_lock.wav',
        crossbow_fire: 'assets/audio/crossbow_fire.wav',
        cannon_fire: 'assets/audio/cannon_fire.wav',
        hit_enemy: 'assets/audio/hit_enemy.wav',
        hit_armor: 'assets/audio/hit_armor.wav',
        repair_hammer: 'assets/audio/repair_hammer.wav',
        horn_charge: 'assets/audio/horn_charge.wav',
        ui_click: 'assets/audio/ui_click.wav',
        wave_clear: 'assets/audio/wave_clear.wav',
      });
    } catch {
      // Ignore load issues in restricted/headless environments
    }
  }

  public unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 600 });
    }
  }

  public play(key: SfxKey, opts?: { volume?: number; jitter?: number }): void {
    this.mgr.unlock();
    this.mgr.playSfx(key, {
      volume: opts?.volume ?? 0.75,
      jitter: opts?.jitter ?? 0.06,
    });
  }

  public toggleMute(): boolean {
    const muted = this.mgr.toggleMute();
    if (!muted && !this.bgmStarted) {
      this.unlockAndStartBgm();
    }
    return muted;
  }

  public isMuted(): boolean {
    return this.mgr.isMuted();
  }
}

export const gameAudio = new GameAudio();
