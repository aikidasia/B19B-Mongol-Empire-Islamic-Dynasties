import { createAudio } from '@pillowfort/web-kit/audio';

const audioManager = createAudio({
  bgmVolume: 0.28,
  sfxVolume: 0.65,
  muteStorageKey: 'runnymede_charter_muted',
  defaultSfxMinGapMs: 40,
});

let loaded = false;
let bgmStarted = false;

const TRACKS: Record<string, string> = {
  bgm: 'assets/audio/runnymede_ambient.mp3',
  rustle: 'assets/audio/parchment_rustle.wav',
  inspect: 'assets/audio/lens_inspect.wav',
  stamp: 'assets/audio/wax_stamp.wav',
  success: 'assets/audio/chime_success.wav',
  error: 'assets/audio/chime_error.wav',
  popup: 'assets/audio/popup_chime.wav',
  quill: 'assets/audio/quill_scratch.wav',
};

export async function initAudioOnGesture(): Promise<void> {
  audioManager.unlock();
  if (!loaded) {
    loaded = true;
    try {
      await audioManager.load(TRACKS);
    } catch {
      // Gracefully continue if an audio decode fails in headless environments
    }
  }
  if (!bgmStarted) {
    bgmStarted = true;
    audioManager.playBgm('bgm', { loop: true, volume: 0.26, fadeMs: 600 });
  }
}

export function playSfx(
  key: 'rustle' | 'inspect' | 'stamp' | 'success' | 'error' | 'popup' | 'quill'
): void {
  if (!loaded) return;
  audioManager.playSfx(key, { jitter: 0.04 });
}

export function toggleMute(): boolean {
  audioManager.toggleMute();
  return audioManager.isMuted();
}

export function isMuted(): boolean {
  return audioManager.isMuted();
}
