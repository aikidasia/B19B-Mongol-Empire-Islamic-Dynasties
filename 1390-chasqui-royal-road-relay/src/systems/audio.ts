import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/andean_bgm.mp3',
  rotate: 'assets/audio/sfx_rotate.wav',
  connect: 'assets/audio/sfx_connect.wav',
  tambo: 'assets/audio/sfx_tambo.wav',
  handoff: 'assets/audio/sfx_handoff.wav',
  repair: 'assets/audio/sfx_repair.wav',
  storm: 'assets/audio/sfx_storm.wav',
  cheer: 'assets/audio/sfx_cheer.wav',
  ui: 'assets/audio/sfx_ui.wav',
  fail: 'assets/audio/sfx_fail.wav',
};

export class GameAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'chasqui_mute_v1',
      defaultSfxMinGapMs: 45,
    });
  }

  async initAndUnlock(): Promise<void> {
    this.mgr.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.mgr.load(TRACKS);
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 500 });
    }
  }

  play(key: keyof typeof TRACKS, volume = 0.75, jitter = 0.04): void {
    if (!this.loaded) return;
    this.mgr.playSfx(key, { volume, jitter });
  }

  toggleMute(): boolean {
    const muted = this.mgr.toggleMute();
    return muted;
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
