import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class GameAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.72,
      muteStorageKey: 'xiangyang_trebuchet_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_xiangyang.mp3',
      click: 'assets/audio/sfx_click.wav',
      ratchet: 'assets/audio/sfx_ratchet.wav',
      drop: 'assets/audio/sfx_drop.wav',
      whoosh: 'assets/audio/sfx_whoosh.wav',
      impact_stone: 'assets/audio/sfx_impact_stone.wav',
      impact_wood: 'assets/audio/sfx_impact_wood.wav',
      splash: 'assets/audio/sfx_splash.wav',
      snap: 'assets/audio/sfx_snap.wav',
      chime: 'assets/audio/sfx_chime.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 900 });
    }
  }

  play(key: string, opts?: { volume?: number; rate?: number; jitter?: number; minGapMs?: number }): void {
    this.audio.playSfx(key, opts);
  }

  toggleMute(): boolean {
    return this.audio.toggleMute();
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  dispose(): void {
    this.audio.dispose();
  }
}
