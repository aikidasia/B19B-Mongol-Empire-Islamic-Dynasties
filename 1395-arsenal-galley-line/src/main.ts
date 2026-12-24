import Phaser from 'phaser';
import { ArsenalScene } from './scenes/ArsenalScene';
import { StationIndex } from './types';
import { UIController } from './ui';

/**
 * Phaser 4 TileSprite hardware-repeat patch to prevent 1-2px UV seams when
 * LINEAR_MIPMAP_LINEAR trilinear mipmapping is active.
 */
function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => any } })
    ?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (this: any, ctx: any, go: any, el: any) {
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
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Ignore font load errors and continue booting
    }
  }

  const arsenalScene = new ArsenalScene();

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#e5d8bf',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR'
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat
    },
    scene: [arsenalScene]
  });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
    arsenalScene.pauseGame();
  });

  new UIController(arsenalScene);

  // Expose deterministic debug & playtest handle
  window.game = {
    get state() {
      const shift = arsenalScene.getCurrentShift();
      return {
        screen: arsenalScene.screen,
        score: arsenalScene.score,
        lives: arsenalScene.lives,
        shift: shift.id,
        completed: arsenalScene.completed,
        quota: shift.quota,
        streak: arsenalScene.streak,
        activeGalleys: arsenalScene.getActiveGalleyCount(),
        player: arsenalScene.getLeadGalleyPosition()
      };
    },
    sim(seconds: number) {
      arsenalScene.sim(seconds);
    },
    pause() {
      arsenalScene.pauseGame();
    },
    resume() {
      arsenalScene.resumeGame();
    },
    startShift(shiftIndex = 0) {
      arsenalScene.startShift(shiftIndex);
    },
    dispatchStation(stationIdx: StationIndex) {
      return arsenalScene.dispatchStation(stationIdx);
    },
    triggerPreStageCart() {
      return arsenalScene.triggerPreStageCart();
    },
    toggleSpeed() {
      arsenalScene.toggleSpeed();
    }
  };
}

void boot();
