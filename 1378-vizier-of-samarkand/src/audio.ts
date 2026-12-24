import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName = 'click' | 'tile_place' | 'caravan' | 'blizzard' | 'milestone' | 'herd';

export class AudioController {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.65,
      muteStorageKey: 'samarkand_muted',
      defaultSfxMinGapMs: 70,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/samarkand_bgm.mp3',
      click: 'assets/audio/sfx_click.wav',
      tile_place: 'assets/audio/sfx_tile_place.wav',
      caravan: 'assets/audio/sfx_caravan.wav',
      blizzard: 'assets/audio/sfx_blizzard.wav',
      milestone: 'assets/audio/sfx_milestone.wav',
      herd: 'assets/audio/sfx_herd.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playSfx(name: SfxName, volume = 0.7): void {
    this.audio.playSfx(name, { volume, jitter: 0.04 });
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
