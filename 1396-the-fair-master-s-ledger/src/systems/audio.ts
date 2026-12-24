import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxName =
  | 'parchment'
  | 'quill'
  | 'seal'
  | 'coin'
  | 'dial'
  | 'chime'
  | 'dispute';

const AUDIO_TRACKS: Record<string, string> = {
  bgm: 'assets/audio/fair_bgm.mp3',
  parchment: 'assets/audio/sfx_parchment.wav',
  quill: 'assets/audio/sfx_quill.wav',
  seal: 'assets/audio/sfx_seal.wav',
  coin: 'assets/audio/sfx_coin.wav',
  dial: 'assets/audio/sfx_dial.wav',
  chime: 'assets/audio/sfx_chime.wav',
  dispute: 'assets/audio/sfx_dispute.wav',
};

export class FairAudio {
  private manager: AudioManager;
  private bgmStarted = false;
  private loaded = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.28,
      sfxVolume: 0.72,
      muteStorageKey: 'fair_masters_ledger_muted',
      defaultSfxMinGapMs: 45,
    });
  }

  async init(): Promise<void> {
    if (this.loaded) return;
    this.loaded = true;
    try {
      await this.manager.load(AUDIO_TRACKS);
    } catch {
      // Non-fatal if audio fails in headless environment
    }
  }

  unlockAndStartBgm(): void {
    this.manager.unlock();
    if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.3, fadeMs: 650 });
    }
  }

  play(sfx: SfxName, rateJitter = 0.04): void {
    this.manager.unlock();
    this.manager.playSfx(sfx, {
      volume: sfx === 'dial' ? 0.52 : 0.72,
      jitter: rateJitter,
      minGapMs: sfx === 'dial' ? 35 : 55,
    });
  }

  toggleMute(): boolean {
    this.manager.unlock();
    this.manager.toggleMute();
    return this.manager.isMuted();
  }

  isMuted(): boolean {
    return this.manager.isMuted();
  }

  dispose(): void {
    this.manager.dispose();
  }
}
