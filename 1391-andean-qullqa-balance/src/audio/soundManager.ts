import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.32,
      sfxVolume: 0.65,
      muteStorageKey: 'andean_qullqa_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  public async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/andean_bgm.mp3',
      click: 'assets/audio/click.wav',
      knot: 'assets/audio/knot_chime.wav',
      transfer: 'assets/audio/transfer.wav',
      scale: 'assets/audio/scale_settle.wav',
      season: 'assets/audio/season_turn.wav',
      alert: 'assets/audio/alert.wav',
      victory: 'assets/audio/victory.wav',
      famine: 'assets/audio/famine.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  public playClick(): void {
    this.audio.playSfx('click', { volume: 0.55, jitter: 0.08 });
  }

  public playKnotChime(): void {
    this.audio.playSfx('knot', { volume: 0.6, jitter: 0.1 });
  }

  public playTransfer(): void {
    this.audio.playSfx('transfer', { volume: 0.55, jitter: 0.09 });
  }

  public playScaleSettle(): void {
    this.audio.playSfx('scale', { volume: 0.5, jitter: 0.06, minGapMs: 140 });
  }

  public playSeasonTurn(): void {
    this.audio.playSfx('season', { volume: 0.68, minGapMs: 250 });
  }

  public playAlert(): void {
    this.audio.playSfx('alert', { volume: 0.72, minGapMs: 300 });
  }

  public playVictory(): void {
    this.audio.playSfx('victory', { volume: 0.75 });
  }

  public playFamine(): void {
    this.audio.playSfx('famine', { volume: 0.75 });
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
