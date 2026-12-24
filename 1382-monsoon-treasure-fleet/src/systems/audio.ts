import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'scroll'
  | 'seal'
  | 'bell'
  | 'trade'
  | 'weather'
  | 'parley'
  | 'victory';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_voyage.mp3',
  scroll: 'assets/audio/scroll_unroll.wav',
  seal: 'assets/audio/seal_stamp.wav',
  bell: 'assets/audio/ship_bell.wav',
  trade: 'assets/audio/trade_chime.wav',
  weather: 'assets/audio/weather_alert.wav',
  parley: 'assets/audio/parley_gong.wav',
  victory: 'assets/audio/victory_fanfare.wav',
};

export class GameAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'mtf_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async unlockAndStart(): Promise<void> {
    try {
      await this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load(TRACKS);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
      }
    } catch {
      // Non-fatal in headless or audio-restricted environments
    }
  }

  public play(key: SfxKey): void {
    if (!this.loaded) return;
    try {
      this.audio.playSfx(key, { jitter: 0.04 });
    } catch {
      // Ignore if audio context not yet unlocked
    }
  }

  public toggleMute(): boolean {
    return this.audio.toggleMute();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
