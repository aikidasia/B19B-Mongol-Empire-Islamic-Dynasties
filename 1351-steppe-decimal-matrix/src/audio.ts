import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';

export type SfxKey =
  | 'gate'
  | 'clack'
  | 'arban'
  | 'tribute'
  | 'promote'
  | 'tension'
  | 'ui';

const SFX_PATHS: Record<SfxKey, string> = {
  gate: 'assets/audio/sfx_gate.wav',
  clack: 'assets/audio/sfx_clack.wav',
  arban: 'assets/audio/sfx_arban.wav',
  tribute: 'assets/audio/sfx_tribute.wav',
  promote: 'assets/audio/sfx_promote.wav',
  tension: 'assets/audio/sfx_tension.wav',
  ui: 'assets/audio/sfx_ui.wav',
};

const BGM_KEY = 'steppe_bgm';
const BGM_PATH = 'assets/audio/steppe_bgm.mp3';

export class GameAudio {
  private audio: AudioManager;
  private loaded = false;
  private bgmStarted = false;

  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: 'steppe_decimal_matrix_muted',
      defaultSfxMinGapMs: 40,
    });
  }

  public unlockAndStartBgm(): void {
    this.audio.unlock();
    if (!this.loaded) {
      this.loaded = true;
      void this.audio
        .load({
          [BGM_KEY]: BGM_PATH,
          ...SFX_PATHS,
        })
        .then(() => {
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.audio.playBgm(BGM_KEY, { loop: true, fadeMs: 600 });
          }
        });
    } else if (!this.bgmStarted) {
      this.bgmStarted = true;
      this.audio.playBgm(BGM_KEY, { loop: true, fadeMs: 400 });
    }
  }

  public playSfx(key: SfxKey, opts?: { rate?: number; jitter?: number; volume?: number }): void {
    this.audio.playSfx(key, {
      jitter: opts?.jitter ?? 0.05,
      rate: opts?.rate ?? 1,
      volume: opts?.volume ?? 1,
    });
  }

  public toggleMute(): boolean {
    const next = this.audio.toggleMute();
    return next;
  }

  public isMuted(): boolean {
    return this.audio.isMuted();
  }
}
