import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class LabAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;
  private rainCooldown = 0;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.58,
      muteStorageKey: 'agincourt_terrain_lab_muted',
      defaultSfxMinGapMs: 65,
    });
  }

  public async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: 'assets/audio/bgm_agincourt.mp3',
      rain: 'assets/audio/rain_loop.wav',
      mud_step: 'assets/audio/mud_step.wav',
      armor_clank: 'assets/audio/armor_clank.wav',
      ui_click: 'assets/audio/ui_click.wav',
      concept_chime: 'assets/audio/concept_chime.wav',
      rest_breath: 'assets/audio/rest_breath.wav',
      trial_complete: 'assets/audio/trial_complete.wav',
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 600 });
    }
  }

  public updateRainAmbience(dtSec: number, rainfallMmHr: number): void {
    if (!this.bgmStarted || this.audio.isMuted()) return;
    this.rainCooldown -= dtSec;
    if (rainfallMmHr >= 2 && this.rainCooldown <= 0) {
      const intensity = Math.min(1, rainfallMmHr / 28);
      this.audio.playSfx('rain', {
        volume: 0.08 + intensity * 0.28,
        rate: 0.94 + intensity * 0.14,
        minGapMs: 2200,
      });
      this.rainCooldown = 2.65;
    }
  }

  public playClick(): void {
    this.audio.unlock();
    this.audio.playSfx('ui_click', { volume: 0.45, jitter: 0.06 });
  }

  public playMudStep(moisturePct: number): void {
    const wet = Math.max(0.2, Math.min(1, moisturePct / 95));
    this.audio.playSfx('mud_step', {
      volume: 0.24 + wet * 0.34,
      rate: 0.85 + (1 - wet) * 0.22,
      jitter: 0.1,
      minGapMs: 260,
    });
  }

  public playArmorClank(heavy: boolean): void {
    this.audio.playSfx('armor_clank', {
      volume: heavy ? 0.38 : 0.22,
      rate: heavy ? 0.88 : 1.08,
      jitter: 0.08,
      minGapMs: 420,
    });
  }

  public playConceptChime(): void {
    this.audio.playSfx('concept_chime', { volume: 0.55 });
  }

  public playRestCue(): void {
    this.audio.playSfx('rest_breath', { volume: 0.45 });
  }

  public playTrialComplete(): void {
    this.audio.playSfx('trial_complete', { volume: 0.6 });
  }

  public toggleMute(): boolean {
    this.audio.unlock();
    return this.audio.toggleMute();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
