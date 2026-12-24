import { createAudio, AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'connect'
  | 'disconnect'
  | 'beacon_lit'
  | 'signal_delivered'
  | 'raid_alert'
  | 'raid_hit'
  | 'caravan'
  | 'mist'
  | 'click';

const SFX_FILES: Record<SfxName, string> = {
  connect: 'assets/audio/sfx_connect.wav',
  disconnect: 'assets/audio/sfx_disconnect.wav',
  beacon_lit: 'assets/audio/sfx_beacon_lit.wav',
  signal_delivered: 'assets/audio/sfx_signal_delivered.wav',
  raid_alert: 'assets/audio/sfx_raid_alert.wav',
  raid_hit: 'assets/audio/sfx_raid_hit.wav',
  caravan: 'assets/audio/sfx_caravan.wav',
  mist: 'assets/audio/sfx_mist.wav',
  click: 'assets/audio/sfx_click.wav',
};

export class AudioSystem {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;
  private crackleAccum = 0;
  private noiseBuffer: AudioBuffer | null = null;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.36,
      sfxVolume: 0.72,
      muteStorageKey: 'ming_beacon_muted',
      defaultSfxMinGapMs: 55,
    });
  }

  public async unlockAndStart(): Promise<void> {
    this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      await this.audio.load({
        bgm: 'assets/audio/bgm_frontier.mp3',
        ...SFX_FILES,
      });
    }
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm('bgm', { loop: true, volume: 0.36, fadeMs: 900 });
    }
  }

  public playSfx(name: SfxName, rate = 1.0): void {
    if (!this.loaded) return;
    this.audio.playSfx(name, { rate, jitter: 0.04 });
  }

  public toggleMute(): boolean {
    return this.audio.toggleMute();
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }

  /**
   * Dynamic wood-burning & crackling ember audio that pitches higher
   * as the lowest fueled lit watchtower approaches empty.
   */
  public updateEmberCrackle(dt: number, litCount: number, lowestFuelRatio: number): void {
    if (litCount <= 0 || this.audio.isMuted()) return;
    const ctx = this.audio.context;
    const sfxGain = this.audio.sfxGain;
    if (!ctx || !sfxGain || ctx.state !== 'running') return;

    // Ensure short white-noise buffer exists
    if (!this.noiseBuffer) {
      const len = Math.floor(ctx.sampleRate * 0.09);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
      }
      this.noiseBuffer = buf;
    }

    // Crackle faster and higher-pitched when fuel runs low
    const urgency = Math.max(0, Math.min(1, 1 - lowestFuelRatio));
    const interval = 0.42 - urgency * 0.24; // 0.42s down to 0.18s
    this.crackleAccum += dt;
    if (this.crackleAccum < interval) return;
    this.crackleAccum = 0;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    // Base 900Hz -> up to 2600Hz as fuel drops
    const baseFreq = 900 + urgency * 1700 + (Math.random() - 0.5) * 320;
    filter.frequency.setValueAtTime(Math.max(400, baseFreq), now);
    filter.Q.setValueAtTime(3.2 + urgency * 3.5, now);

    const gain = ctx.createGain();
    const peak = (0.045 + Math.min(litCount, 5) * 0.008) * (1 + urgency * 0.7);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(sfxGain);

    src.start(now);
    src.stop(now + 0.08);
  }

  public dispose(): void {
    this.audio.dispose();
  }
}
