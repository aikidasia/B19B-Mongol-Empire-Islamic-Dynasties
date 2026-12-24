import Phaser from 'phaser';
import { BattlefieldScene } from './scenes/BattlefieldScene';
import { HudController } from './ui/HudController';
import { siegeAudio } from './audio';
import { loadCampaignSave } from './storage';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (name: string) => any } })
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
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font ready rejects
    }
  }

  const [saveData] = await Promise.all([loadCampaignSave(), siegeAudio.preload()]);

  const battlefieldScene = new BattlefieldScene();
  const hud = new HudController(battlefieldScene, saveData);

  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#e5d5b5',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: '100%',
      height: '100%',
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      roundPixels: false,
    },
    callbacks: {
      postBoot: (bootedGame: Phaser.Game) => {
        enableTileSpriteHardwareRepeat(bootedGame);
        const canvas = bootedGame.canvas;
        if (canvas) {
          canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
          });
        }
      },
    },
    scene: [battlefieldScene],
  });

  // Expose typed window.game handle for deterministic inspection and playtesting
  window.game = {
    get state() {
      const snap = battlefieldScene.getHudSnapshot();
      return {
        screen: snap.screen,
        score: snap.score,
        lives: Math.ceil(snap.batteryHp / 34),
        stageId: snap.stageId,
        breachPct: snap.breachPct,
        tempoRemaining: Math.round(snap.tempoRemaining),
        ammo: snap.ammo,
        angleDeg: snap.angleDeg,
        powderPct: snap.powderPct,
        player: battlefieldScene.getBombardWorldPos(),
      };
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        battlefieldScene.stepSimulation(dt);
      }
    },
    pause() {
      battlefieldScene.setModalPaused(true);
    },
    resume() {
      battlefieldScene.setModalPaused(false);
    },
    startStage(stageId: number) {
      hud.launchStage(stageId);
    },
    fire() {
      battlefieldScene.fireBombard();
    },
  };

  void game;
}

void boot();
