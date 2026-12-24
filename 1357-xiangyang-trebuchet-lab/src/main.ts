import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { ARM_TIERS, ASTROLABE_TIERS, SLING_TIERS, STAGES } from './data';
import { GameAudio } from './audio';
import { TrebuchetScene } from './scenes/TrebuchetScene';
import { DEFAULT_SAVE, bindAutoSave, hydrateSave, persistSave, resetRunSave } from './storage';
import { GameScreen, SaveData, ShotOutcome, StageConfig, TrebuchetParams } from './types';
import { UIController } from './ui';

async function bootstrap(): Promise<void> {
  // Wait for bundled Spectral fonts before rendering Canvas text
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const eventsBus = new EventEmitter();
  const audio = new GameAudio();
  void audio.init();

  const hydrated = await hydrateSave();
  let save: SaveData = hydrated.save;
  let highScore = hydrated.highScore;
  let screen: GameScreen = 'title';
  let params: TrebuchetParams = { massKg: 420, slingM: 3.6, angleDeg: 44 };
  let scene: TrebuchetScene | null = null;
  let stageClearTimeout: number | null = null;

  const ui = new UIController({
    onStartNew: () => {
      audio.unlockAndStartBgm();
      save = structuredClone(DEFAULT_SAVE);
      void resetRunSave();
      enterStage(0);
    },
    onContinue: () => {
      audio.unlockAndStartBgm();
      enterStage(save.currentStageIndex);
    },
    onParamsChange: (next) => {
      params = { ...next };
      scene?.setParams(params);
      audio.play('ratchet', { volume: 0.25, jitter: 0.08, minGapMs: 65 });
    },
    onLaunch: () => {
      audio.unlockAndStartBgm();
      if (!scene) return;
      if (scene.fire()) {
        ui.setLaunchingDisabled(true);
      }
    },
    onBuyUpgrade: (kind) => {
      let cost = 0;
      if (kind === 'arm' && save.upgrades.armTier < ARM_TIERS.length - 1) {
        cost = ARM_TIERS[save.upgrades.armTier + 1].cost;
        if (save.engineeringPoints < cost) return;
        save.engineeringPoints -= cost;
        save.upgrades.armTier += 1;
      } else if (kind === 'astrolabe' && save.upgrades.astrolabeTier < ASTROLABE_TIERS.length - 1) {
        cost = ASTROLABE_TIERS[save.upgrades.astrolabeTier + 1].cost;
        if (save.engineeringPoints < cost) return;
        save.engineeringPoints -= cost;
        save.upgrades.astrolabeTier += 1;
      } else if (kind === 'sling' && save.upgrades.slingTier < SLING_TIERS.length - 1) {
        cost = SLING_TIERS[save.upgrades.slingTier + 1].cost;
        if (save.engineeringPoints < cost) return;
        save.engineeringPoints -= cost;
        save.upgrades.slingTier += 1;
      } else {
        return;
      }
      audio.play('chime', { volume: 0.75 });
      scene?.setUpgrades(save.upgrades);
      ui.setUpgrades(save.upgrades);
      ui.renderUpgradeCards(save);
      syncHudFromScene();
      void persistSave(save, highScore);
    },
    onNextStage: () => {
      const nextIdx = save.currentStageIndex + 1;
      if (nextIdx >= STAGES.length) {
        save.currentStageIndex = 0;
        enterStage(0);
      } else {
        enterStage(nextIdx);
      }
    },
    onRetryStage: () => {
      enterStage(save.currentStageIndex);
    },
    onOpenWorkshop: () => {
      if (!scene || scene.isFiring()) return;
      screen = 'workshop';
      ui.setScreen('workshop');
      scene.setPaused(true);
      ui.openWorkshopModal({
        mode: 'browse',
        stage: scene.getStageConfig(),
        save,
      });
    },
    onCloseWorkshop: () => {
      if (!scene) return;
      if (scene.getShotsLeft() <= 0 && scene.getTargetsRemaining() > 0) {
        enterStage(save.currentStageIndex);
        return;
      }
      screen = 'playing';
      ui.setScreen('playing');
      scene.setPaused(false);
    },
    onToggleMute: () => audio.toggleMute(),
    onWizardDismiss: (wizardId) => {
      if (!save.seenWizards.includes(wizardId)) {
        save.seenWizards.push(wizardId);
        void persistSave(save, highScore);
      }
      scene?.setPaused(false);
    },
    onTutorialComplete: () => {
      save.tutorialCompleted = true;
      void persistSave(save, highScore);
    },
    onUiClick: () => {
      audio.unlockAndStartBgm();
      audio.play('click', { volume: 0.6 });
    },
  });

  ui.updateMuteLabel(audio.isMuted());
  ui.setContinueAvailable(hydrated.hasExistingProgress, save.currentStageIndex + 1);
  ui.setScreen('title');

  const unsubAutoSave = bindAutoSave(() => ({ save, highScore }));

  function syncHudFromScene(): void {
    if (!scene) return;
    const cfg = scene.getStageConfig();
    ui.updateHud({
      stageIndex: save.currentStageIndex,
      stage: cfg,
      targetsRemaining: scene.getTargetsRemaining(),
      targetsTotal: cfg.targets.length,
      shotsLeft: scene.getShotsLeft(),
      windMs: scene.getWindMs(),
      engineeringPoints: save.engineeringPoints,
    });
  }

  function enterStage(stageIndex: number): void {
    if (stageClearTimeout !== null) {
      window.clearTimeout(stageClearTimeout);
      stageClearTimeout = null;
    }
    save.currentStageIndex = Math.max(0, Math.min(STAGES.length - 1, stageIndex));
    save.unlockedStageIndex = Math.max(save.unlockedStageIndex, save.currentStageIndex);
    screen = 'playing';
    ui.setScreen('playing');
    ui.setUpgrades(save.upgrades);
    ui.setLaunchingDisabled(false);

    if (scene) {
      scene.setPaused(false);
      scene.loadStage(save.currentStageIndex, save.upgrades);
      scene.setParams(params);
    }
    ui.setParamsFromExternal(params);
    syncHudFromScene();

    const cfg = STAGES[save.currentStageIndex];
    if (save.currentStageIndex === 0 && !save.tutorialCompleted) {
      ui.startTutorial();
    } else if (cfg.conceptWizardId && !save.seenWizards.includes(cfg.conceptWizardId)) {
      scene?.setPaused(true);
      ui.showWizard(cfg.conceptWizardId);
    }

    void persistSave(save, highScore);
  }

  eventsBus.on('scene-ready', () => {
    scene = game.scene.getScene('TrebuchetScene') as TrebuchetScene;
    scene.setParams(params);
    scene.setUpgrades(save.upgrades);
    scene.setPaused(screen !== 'playing');
    syncHudFromScene();
  });

  eventsBus.on('params-changed-from-world', (next: TrebuchetParams) => {
    params = { ...next };
    ui.setParamsFromExternal(params);
  });

  eventsBus.on(
    'hud-sync',
    (payload: {
      stageIndex: number;
      stage: StageConfig;
      targetsRemaining: number;
      targetsTotal: number;
      shotsLeft: number;
      windMs: number;
    }) => {
      ui.updateHud({ ...payload, engineeringPoints: save.engineeringPoints });
    }
  );

  eventsBus.on('shot-outcome', (outcome: ShotOutcome) => {
    ui.setLaunchingDisabled(false);
    if (outcome.pointsAwarded > 0) {
      save.engineeringPoints += outcome.pointsAwarded;
      save.totalScore += outcome.pointsAwarded;
      highScore = Math.max(highScore, save.totalScore);
      syncHudFromScene();
    }

    if (!scene) return;
    const remaining = scene.getTargetsRemaining();
    const shotsLeft = scene.getShotsLeft();

    if (remaining === 0) {
      // Bonus Engineering Points for unused stones
      const bonus = shotsLeft * 25;
      if (bonus > 0) {
        save.engineeringPoints += bonus;
        save.totalScore += bonus;
        highScore = Math.max(highScore, save.totalScore);
      }
      audio.play('chime', { volume: 0.85 });
      const isFinalStage = save.currentStageIndex >= STAGES.length - 1;
      void persistSave(save, highScore);

      stageClearTimeout = window.setTimeout(() => {
        if (!scene) return;
        screen = isFinalStage ? 'victory' : 'workshop';
        ui.setScreen(screen);
        scene.setPaused(true);
        ui.openWorkshopModal({
          mode: isFinalStage ? 'victory' : 'stage_clear',
          stage: scene.getStageConfig(),
          save,
          lastOutcome: outcome,
        });
      }, 950);
    } else if (shotsLeft <= 0 && !outcome.overloaded) {
      void persistSave(save, highScore);
      stageClearTimeout = window.setTimeout(() => {
        if (!scene) return;
        screen = 'gameover';
        ui.setScreen('gameover');
        scene.setPaused(true);
        ui.openWorkshopModal({
          mode: 'out_of_stones',
          stage: scene.getStageConfig(),
          save,
          lastOutcome: outcome,
        });
      }, 950);
    }
  });

  // Hardware gamepad polling (optional controller support)
  let prevFireButton = false;
  window.setInterval(() => {
    if (screen !== 'playing' || !scene || scene.isFiring()) return;
    const pads = navigator.getGamepads?.() ?? [];
    const pad = pads[0];
    if (!pad) return;
    const axX = pad.axes[0] ?? 0;
    const axY = pad.axes[1] ?? 0;
    let changed = false;
    if (Math.abs(axX) > 0.25) {
      params.massKg = Math.max(150, Math.min(2200, Math.round((params.massKg + axX * 15) / 10) * 10));
      changed = true;
    }
    if (Math.abs(axY) > 0.25) {
      params.angleDeg = Math.max(22, Math.min(64, Math.round(params.angleDeg - axY * 1.2)));
      changed = true;
    }
    if (changed) {
      scene.setParams(params);
      ui.setParamsFromExternal(params);
    }
    const firePressed = Boolean(pad.buttons[0]?.pressed);
    if (firePressed && !prevFireButton) {
      if (scene.fire()) ui.setLaunchingDisabled(true);
    }
    prevFireButton = firePressed;
  }, 60);

  // Boot Phaser 4 game
  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-container',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#f4e7cd',
    scale: {
      mode: Phaser.Scale.RESIZE,
      autoCenter: Phaser.Scale.NO_CENTER,
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    scene: [TrebuchetScene],
  };

  const game = new Phaser.Game(config);
  game.scene.start('TrebuchetScene', { eventsBus, audio });

  // Handle WebGL context loss gracefully
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });

  // Expose deterministic window.game handle for automated inspection & playtesting
  window.game = {
    get state() {
      const pos = scene ? scene.getTrebuchetScreenPos() : { x: 120, y: 500 };
      return {
        screen: screen === 'workshop' || screen === 'victory' ? 'gameover' : screen,
        score: save.totalScore,
        lives: scene ? scene.getShotsLeft() : 5,
        stage: save.currentStageIndex + 1,
        engineeringPoints: save.engineeringPoints,
        targetsRemaining: scene ? scene.getTargetsRemaining() : 1,
        windMs: scene ? scene.getWindMs() : 0,
        params: { ...params },
        upgrades: { ...save.upgrades },
        isFiring: scene ? scene.isFiring() : false,
        player: pos,
      };
    },
    sim(seconds: number) {
      if (!scene) return;
      const steps = Math.max(1, Math.ceil(seconds / (1 / 60)));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
      }
    },
    pause() {
      scene?.setPaused(true);
    },
    resume() {
      scene?.setPaused(false);
    },
    setParams(partial: Partial<TrebuchetParams>) {
      params = { ...params, ...partial };
      scene?.setParams(params);
      ui.setParamsFromExternal(params);
    },
    fire() {
      if (scene?.fire()) ui.setLaunchingDisabled(true);
    },
    startStage(idx: number) {
      enterStage(idx);
    },
  };

  window.addEventListener('beforeunload', () => {
    unsubAutoSave();
    audio.dispose();
  });
}

void bootstrap();
