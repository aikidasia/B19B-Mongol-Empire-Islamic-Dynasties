import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class SoundManager {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'hakata_bay_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_hakata.mp3',
      stone_place: 'assets/audio/sfx_stone_place.wav',
      clan_assign: 'assets/audio/sfx_clan_assign.wav',
      wave_alert: 'assets/audio/sfx_wave_alert.wav',
      rough_tide: 'assets/audio/sfx_rough_tide.wav',
      arrow: 'assets/audio/sfx_arrow.wav',
      medal: 'assets/audio/sfx_medal.wav',
      ui_click: 'assets/audio/sfx_ui_click.wav',
      impact: 'assets/audio/sfx_impact.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }

  isMuted(): boolean {
    return this.audio.isMuted();
  }

  toggleMute(): boolean {
    this.audio.unlock();
    const next = this.audio.toggleMute();
    if (!next && !this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 400 });
    }
    return next;
  }

  playStonePlace(): void {
    this.audio.playSfx('stone_place', { volume: 0.85, jitter: 0.08 });
  }

  playClanAssign(): void {
    this.audio.playSfx('clan_assign', { volume: 0.8, jitter: 0.05 });
  }

  playWaveAlert(): void {
    this.audio.playSfx('wave_alert', { volume: 0.9, minGapMs: 300 });
  }

  playRoughTide(): void {
    this.audio.playSfx('rough_tide', { volume: 0.75, minGapMs: 400 });
  }

  playArrow(): void {
    this.audio.playSfx('arrow', { volume: 0.42, jitter: 0.14, minGapMs: 90 });
  }

  playMedal(): void {
    this.audio.playSfx('medal', { volume: 0.85, minGapMs: 250 });
  }

  playClick(): void {
    this.audio.playSfx('ui_click', { volume: 0.55, jitter: 0.06, minGapMs: 40 });
  }

  playImpact(): void {
    this.audio.playSfx('impact', { volume: 0.65, jitter: 0.1, minGapMs: 120 });
  }

  dispose(): void {
    this.audio.dispose();
  }
}
