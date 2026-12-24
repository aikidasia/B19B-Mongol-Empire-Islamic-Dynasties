import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'paddle'
  | 'wagon'
  | 'dredge'
  | 'weir'
  | 'craft'
  | 'chime'
  | 'alert'
  | 'click';

export class ValleyAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.38,
      sfxVolume: 0.65,
      muteStorageKey: 'bagan_river_steward_muted',
      defaultSfxMinGapMs: 60,
    });
  }

  async unlockAndStart(): Promise<void> {
    this.mgr.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.mgr.load({
        bgm: 'assets/audio/irrawaddy_bgm.mp3',
        paddle: 'assets/audio/sfx_paddle.wav',
        wagon: 'assets/audio/sfx_wagon.wav',
        dredge: 'assets/audio/sfx_dredge.wav',
        weir: 'assets/audio/sfx_weir.wav',
        craft: 'assets/audio/sfx_craft.wav',
        chime: 'assets/audio/sfx_chime.wav',
        alert: 'assets/audio/sfx_alert.wav',
        click: 'assets/audio/sfx_click.wav',
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 900 });
    }
  }

  play(key: SfxKey, volume = 0.7): void {
    if (!this.loaded) return;
    this.mgr.playSfx(key, { volume, jitter: 0.06 });
  }

  toggleMute(): boolean {
    return this.mgr.toggleMute();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }

  dispose(): void {
    this.mgr.dispose();
  }
}
