import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey = 'parchment' | 'quill' | 'seal_stamp' | 'chime_good' | 'chime_warn' | 'click';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor(initialMuted = false) {
    this.audio = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.65,
      muted: initialMuted,
      muteStorageKey: 'chroniclers_ledger_muted',
      defaultSfxMinGapMs: 45
    });
  }

  public async unlockAndStart(): Promise<void> {
    this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.audio.load({
        bgm: 'assets/audio/scriptorium_bgm.mp3',
        parchment: 'assets/audio/parchment.wav',
        quill: 'assets/audio/quill.wav',
        seal_stamp: 'assets/audio/seal_stamp.wav',
        chime_good: 'assets/audio/chime_good.wav',
        chime_warn: 'assets/audio/chime_warn.wav',
        click: 'assets/audio/click.wav'
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.26, fadeMs: 900 });
    }
  }

  public play(key: SfxKey, rate = 1): void {
    if (!this.loaded) return;
    this.audio.playSfx(key, { rate, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    const next = this.audio.toggleMute();
    return next;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  public setMuted(m: boolean): void {
    this.audio.setMuted(m);
  }
}
