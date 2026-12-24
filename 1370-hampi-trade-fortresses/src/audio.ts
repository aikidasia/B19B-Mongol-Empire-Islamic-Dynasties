import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'click'
  | 'build'
  | 'water_flow'
  | 'silt_clear'
  | 'caravan'
  | 'alert'
  | 'festival'
  | 'victory';

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'hampi_trade_fortresses_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load({
      bgm: 'assets/audio/hampi_bgm.mp3',
      click: 'assets/audio/click.wav',
      build: 'assets/audio/build.wav',
      water_flow: 'assets/audio/water_flow.wav',
      silt_clear: 'assets/audio/silt_clear.wav',
      caravan: 'assets/audio/caravan.wav',
      alert: 'assets/audio/alert.wav',
      festival: 'assets/audio/festival.wav',
      victory: 'assets/audio/victory.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  play(name: SfxName, opts?: { volume?: number; rate?: number }): void {
    this.mgr.unlock();
    this.mgr.playSfx(name, {
      volume: opts?.volume ?? 0.75,
      rate: opts?.rate ?? 1,
      jitter: 0.04,
    });
  }

  toggleMute(): boolean {
    this.mgr.toggleMute();
    return this.mgr.isMuted();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }

  dispose(): void {
    this.mgr.dispose();
  }
}
