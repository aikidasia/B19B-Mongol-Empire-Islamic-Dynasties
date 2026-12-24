import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class LedgerAudio {
  private manager: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.55,
      muteStorageKey: 'silk_road_ledger_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.manager.load({
      bgm: 'assets/audio/silk_road_bgm.mp3',
      tick: 'assets/audio/sfx_tick.wav',
      silver: 'assets/audio/sfx_silver.wav',
      caravan: 'assets/audio/sfx_caravan.wav',
      stamp: 'assets/audio/sfx_stamp.wav',
      alert: 'assets/audio/sfx_alert.wav',
      fanfare: 'assets/audio/sfx_fanfare.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, fadeMs: 600 });
    }
  }

  public playSfx(name: 'tick' | 'silver' | 'caravan' | 'stamp' | 'alert' | 'fanfare', jitter = 0.04): void {
    this.manager.playSfx(name, { jitter });
  }

  public toggleMute(): boolean {
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }
}
