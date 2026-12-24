import Phaser from 'phaser';
import { MapScene } from './scenes/MapScene';
import { GameAudio } from './systems/audio';
import { bindAutoSave, hydrateSave } from './systems/storage';
import { GameHud } from './ui/hud';

async function boot(): Promise<void> {
  // Wait for bundled offline OFL fonts before rendering canvas text
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue with fallback fonts if font promise rejects
    }
  }

  const save = await hydrateSave();
  const audio = new GameAudio();

  let activeScene: MapScene | null = null;

  const hud = new GameHud(
    {
      onStartGame: () => {
        activeScene?.startGameFromTitle();
      },
      onSelectTool: (mode) => {
        activeScene?.setToolMode(mode);
      },
      onSendRunner: () => {
        activeScene?.trySendRunner();
      },
      onSelectRegion: (idx) => {
        activeScene?.selectRegion(idx);
      },
      onToggleMute: () => {
        void audio.initAndUnlock();
        return audio.toggleMute();
      },
      onModalClosed: () => {
        activeScene?.setModalPaused(false);
      },
      onUiClick: () => {
        void audio.initAndUnlock();
        audio.play('ui', 0.65);
      },
    },
    () => activeScene?.getCurrentSave() ?? save
  );

  hud.setMutedVisual(audio.isMuted());

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#131d33',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [],
  };

  const game = new Phaser.Game(config);
  const services = { audio, hud, save };

  game.events.once(Phaser.Core.Events.READY, () => {
    game.registry.set('services', services);
    const scene = game.scene.add('MapScene', MapScene, true, services) as MapScene;
    activeScene = scene;
  });

  // Auto-save on tab close / periodic interval
  bindAutoSave(() => activeScene?.getCurrentSave() ?? save);

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (ev) => {
    ev.preventDefault();
  });
}

void boot();
