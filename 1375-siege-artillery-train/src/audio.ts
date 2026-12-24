import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'cannon_boom'
  | 'wood_splinter'
  | 'stone_crumble'
  | 'mud_squelch'
  | 'ox_cart_creak'
  | 'gabion_place'
  | 'smoke_hiss'
  | 'ui_click'
  | 'victory_fanfare';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/siege_workshop_bgm.mp3',
  cannon_boom: 'assets/audio/cannon_boom.wav',
  wood_splinter: 'assets/audio/wood_splinter.wav',
  stone_crumble: 'assets/audio/stone_crumble.wav',
  mud_squelch: 'assets/audio/mud_squelch.wav',
  ox_cart_creak: 'assets/audio/ox_cart_creak.wav',
  gabion_place: 'assets/audio/gabion_place.wav',
  smoke_hiss: 'assets/audio/smoke_hiss.wav',
  ui_click: 'assets/audio/ui_click.wav',
  victory_fanfare: 'assets/audio/victory_fanfare.wav',
};

export class SiegeAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'siege_artillery_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.manager.load(TRACKS);
    } catch {
      // Non-fatal in headless or audio-restricted contexts
    }
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(key: SfxKey, opts?: { volume?: number; rate?: number; jitter?: number }): void {
    this.manager.unlock();
    this.manager.playSfx(key, {
      volume: opts?.volume ?? 0.85,
      rate: opts?.rate ?? 1,
      jitter: opts?.jitter ?? 0.05,
    });
  }

  public toggleMute(): boolean {
    return this.manager.toggleMute();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}

export const siegeAudio = new SiegeAudio();
