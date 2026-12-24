import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'click'
  | 'march'
  | 'forage'
  | 'beacon'
  | 'campfire'
  | 'dusk'
  | 'alert'
  | 'victory'
  | 'defeat';

const AUDIO_TRACKS: Record<string, string> = {
  bgm: 'assets/audio/medieval_bgm.mp3',
  click: 'assets/audio/sfx_click.wav',
  march: 'assets/audio/sfx_march.wav',
  forage: 'assets/audio/sfx_forage.wav',
  beacon: 'assets/audio/sfx_beacon.wav',
  campfire: 'assets/audio/sfx_campfire.wav',
  dusk: 'assets/audio/sfx_dusk.wav',
  alert: 'assets/audio/sfx_alert.wav',
  victory: 'assets/audio/sfx_victory.wav',
  defeat: 'assets/audio/sfx_defeat.wav',
};

export class CampaignAudio {
  private readonly manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'tapestry_attrition_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.manager.load(AUDIO_TRACKS);
    } catch {
      // Non-fatal in headless/offline environments
    }
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(key: SfxKey, volume = 0.7): void {
    this.manager.playSfx(key, { volume, jitter: 0.04 });
  }

  public toggleMute(): boolean {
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
