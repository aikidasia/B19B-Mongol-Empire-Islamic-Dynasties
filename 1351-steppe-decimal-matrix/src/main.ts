import Phaser from 'phaser';
import { GameAudio } from './audio';
import { MatrixScene } from './scenes/MatrixScene';
import { MatrixSim } from './sim/matrixSim';
import { UIOverlay } from './ui/overlay';

/**
 * Enable continuous hardware-repeated UVs on TileSprites so WebGL1 trilinear
 * mipmapping does not flash 1-2px seams at tile borders.
 */
function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => unknown } })?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite') as
    | { _renderOptions: { wrapFrame: boolean } }
    | undefined;
  const texturer = nodes?.getNode?.('TexturerTileSprite') as
    | {
        _hwRepeatPatched?: boolean;
        run: (ctx: unknown, go: { isCropped: boolean }, el: unknown) => void;
        frame?: {
          source?: { glTexture?: { wrapS: number; wrapT: number } };
          u0: number;
          v0: number;
          u1: number;
          v1: number;
        };
        uvMatrix: { quad: number[] };
      }
    | undefined;
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (ctx, go, el) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

async function boot(): Promise<void> {
  // Ensure offline Spectral fonts are ready before Phaser renders canvas text
  try {
    await document.fonts.ready;
  } catch {
    // Proceed cleanly if Font Loading API is unavailable
  }

  const audio = new GameAudio();
  const sim = new MatrixSim();
  const ui = new UIOverlay(sim, audio);
  const scene = new MatrixScene();

  const selectBin = (bin: 0 | 1 | 2) => {
    if (sim.screen !== 'playing') return;
    audio.unlockAndStartBgm();
    audio.playSfx('gate');
    sim.selectBin(bin);
  };

  const toggleGate = (gate: 1 | 2) => {
    if (sim.screen !== 'playing') return;
    audio.unlockAndStartBgm();
    audio.playSfx('gate');
    sim.toggleGate(gate);
  };

  scene.bindExternal(sim, {
    onGateClick: toggleGate,
    onBinClick: selectBin,
  });

  // Keyboard shortcuts (1, 2, 3, Arrow keys, Space, P)
  window.addEventListener('keydown', (ev) => {
    if (sim.screen !== 'playing') return;
    if (ev.key === '1') {
      selectBin(0);
    } else if (ev.key === '2') {
      selectBin(1);
    } else if (ev.key === '3') {
      selectBin(2);
    } else if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') {
      ev.preventDefault();
      const next = ((sim.activeBin + 2) % 3) as 0 | 1 | 2;
      selectBin(next);
    } else if (ev.key === 'ArrowDown' || ev.key === 'ArrowRight' || ev.key === ' ') {
      ev.preventDefault();
      const next = ((sim.activeBin + 1) % 3) as 0 | 1 | 2;
      selectBin(next);
    } else if (ev.key.toLowerCase() === 'p' || ev.key === 'Escape') {
      sim.setPaused(!sim.paused);
    }
  });

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#DFD2B5',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: (g) => {
        enableTileSpriteHardwareRepeat(g);
        g.canvas?.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          sim.setPaused(true);
        });
      },
    },
    scene: [scene],
  });

  // Smooth HUD timer sync on each Phaser post-step
  game.events.on('poststep', () => {
    ui.updateTick();
  });

  // Expose deterministic debug/playtest handle
  window.game = {
    get state() {
      return sim.getSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sim.step(dt);
      }
      ui.updateTick();
    },
    pause() {
      sim.setPaused(true);
    },
    resume() {
      sim.setPaused(false);
    },
    selectBin(binIndex: 0 | 1 | 2) {
      selectBin(binIndex);
    },
    toggleGate(gateIndex: 1 | 2) {
      toggleGate(gateIndex);
    },
    startShift(skipTutorial = false) {
      document.getElementById('title-overlay')?.classList.add('hidden');
      document.getElementById('summary-modal')?.classList.add('hidden');
      sim.startShift(!skipTutorial);
    },
    skipTutorial() {
      sim.skipTutorial();
    },
  };
}

void boot();
