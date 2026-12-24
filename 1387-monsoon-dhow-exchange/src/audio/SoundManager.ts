import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const AUDIO_TRACKS: Record<string, string> = {
  bgm: 'assets/audio/bgm_monsoon.mp3',
  click: 'assets/audio/sfx_click.wav',
  depart: 'assets/audio/sfx_depart.wav',
  arrive: 'assets/audio/sfx_arrive.wav',
  wind_shift: 'assets/audio/sfx_wind_shift.wav',
  storm: 'assets/audio/sfx_storm.wav',
  beacon: 'assets/audio/sfx_beacon.wav',
  upgrade: 'assets/audio/sfx_upgrade.wav',
  fair: 'assets/audio/sfx_fair.wav',
};

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.7,
      muteStorageKey: 'monsoon_dhow_muted',
      defaultSfxMinGapMs: 60,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.audio.load(AUDIO_TRACKS);
    } catch {
      // Safe fallback if browser blocks early decode
    }
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  playSfx(key: string): void {
    if (!AUDIO_TRACKS[key]) return;
    this.audio.playSfx(key, { jitter: 0.04 });
  }

  toggleMute(): boolean {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
