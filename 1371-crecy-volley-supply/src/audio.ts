import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export class CrecyAudio {
  private mgr: AudioManager;
  private loaded = false;
  private bgmStarted = false;
  private rainSource: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;
  private rainBuffer: AudioBuffer | null = null;
  private rainActive = false;

  constructor() {
    this.mgr = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.62,
      muteStorageKey: 'crecy_volley_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async preload(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    await this.mgr.load({
      bgm: 'assets/audio/crecy_bgm.mp3',
      bow_twang: 'assets/audio/sfx_bow_twang.wav',
      arrow_whoosh: 'assets/audio/sfx_arrow_whoosh.wav',
      impact_armor: 'assets/audio/sfx_impact_armor.wav',
      impact_wood: 'assets/audio/sfx_impact_wood.wav',
      wagon_supply: 'assets/audio/sfx_wagon_supply.wav',
      tent_deploy: 'assets/audio/sfx_tent_deploy.wav',
      medal: 'assets/audio/sfx_medal.wav',
      ui_click: 'assets/audio/sfx_ui_click.wav',
      rain: 'assets/audio/sfx_rain.wav',
    });
  }

  unlockAndStartBgm(): void {
    this.mgr.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.mgr.playBgm('bgm', { loop: true, volume: 0.34, fadeMs: 600 });
    }
    this.ensureRainBufferLoaded();
  }

  private async ensureRainBufferLoaded(): Promise<void> {
    if (this.rainBuffer || !this.mgr.context) return;
    try {
      const resp = await fetch('assets/audio/sfx_rain.wav');
      if (!resp.ok) return;
      const arr = await resp.arrayBuffer();
      this.rainBuffer = await this.mgr.context.decodeAudioData(arr);
      if (this.rainActive) {
        this.startRainLoop();
      }
    } catch {
      // Ignore rain buffer decode errors in headless environments
    }
  }

  setRainAmbience(active: boolean): void {
    if (this.rainActive === active) return;
    this.rainActive = active;
    if (active) {
      this.startRainLoop();
    } else {
      this.stopRainLoop();
    }
  }

  private startRainLoop(): void {
    if (!this.mgr.context || !this.mgr.sfxGain || !this.rainBuffer) return;
    if (this.rainSource) return;
    const ctx = this.mgr.context;
    const src = ctx.createBufferSource();
    src.buffer = this.rainBuffer;
    src.loop = true;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, ctx.currentTime);
    g.gain.linearRampToValueAtTime(0.42, ctx.currentTime + 0.8);
    src.connect(g);
    g.connect(this.mgr.sfxGain);
    src.start();
    this.rainSource = src;
    this.rainGain = g;
  }

  private stopRainLoop(): void {
    if (!this.rainSource || !this.rainGain || !this.mgr.context) return;
    const ctx = this.mgr.context;
    const src = this.rainSource;
    const g = this.rainGain;
    this.rainSource = null;
    this.rainGain = null;
    try {
      g.gain.cancelScheduledValues(ctx.currentTime);
      g.gain.setValueAtTime(g.gain.value, ctx.currentTime);
      g.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      src.stop(ctx.currentTime + 0.5);
    } catch {
      // Already stopped
    }
  }

  playBowVolley(): void {
    this.mgr.playSfx('bow_twang', { volume: 0.72, jitter: 0.08 });
    setTimeout(() => {
      this.mgr.playSfx('arrow_whoosh', { volume: 0.45, jitter: 0.1 });
    }, 80);
  }

  playArmorHit(): void {
    this.mgr.playSfx('impact_armor', { volume: 0.6, jitter: 0.1, minGapMs: 70 });
  }

  playStakeHit(): void {
    this.mgr.playSfx('impact_wood', { volume: 0.65, jitter: 0.08, minGapMs: 120 });
  }

  playSupplyArrival(): void {
    this.mgr.playSfx('wagon_supply', { volume: 0.35, jitter: 0.06, minGapMs: 300 });
  }

  playTentDeploy(): void {
    this.mgr.playSfx('tent_deploy', { volume: 0.75 });
  }

  playMedal(): void {
    this.mgr.playSfx('medal', { volume: 0.75 });
  }

  playClick(): void {
    this.mgr.playSfx('ui_click', { volume: 0.45, jitter: 0.05 });
  }

  toggleMute(): boolean {
    this.mgr.toggleMute();
    return this.mgr.isMuted();
  }

  isMuted(): boolean {
    return this.mgr.isMuted();
  }
}
