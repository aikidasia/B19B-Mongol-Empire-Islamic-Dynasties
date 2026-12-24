import Phaser from 'phaser';
import { gameAudio } from '../audio';
import { PILLAR_INFO, SAFE_MAX, SAFE_MIN, WEIGHT_DEFS } from '../data';
import { MAX_WEIGHTS_PER_PAN, sim } from '../simulation';
import { PanSide, PillarDelta, PillarId, WeightType } from '../types';

interface BeamVisual {
  id: PillarId;
  y: number;
  beamLength: number;
  currentAngle: number;
  angleVel: number;
  targetAngle: number;
  displayValue: number;
  titleText: Phaser.GameObjects.Text;
  valueText: Phaser.GameObjects.Text;
  statusText: Phaser.GameObjects.Text;
  deltaText: Phaser.GameObjects.Text;
  leftHit: Phaser.GameObjects.Zone;
  rightHit: Phaser.GameObjects.Zone;
  leftLabel: Phaser.GameObjects.Text;
  rightLabel: Phaser.GameObjects.Text;
  leftPos: { x: number; y: number };
  rightPos: { x: number; y: number };
}

interface TraySlotVisual {
  type: WeightType;
  container: Phaser.GameObjects.Container;
  bg: Phaser.GameObjects.Graphics;
  sprite: Phaser.GameObjects.Image;
  countText: Phaser.GameObjects.Text;
  nameText: Phaser.GameObjects.Text;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: number;
  r: number;
}

export class ScaleScene extends Phaser.Scene {
  private bgImage!: Phaser.GameObjects.Image;
  private fxGraphics!: Phaser.GameObjects.Graphics;
  private scaleGraphics!: Phaser.GameObjects.Graphics;
  private trayBgGraphics!: Phaser.GameObjects.Graphics;
  private beams: Record<PillarId, BeamVisual> = {} as Record<PillarId, BeamVisual>;
  private placedSprites: Phaser.GameObjects.Image[] = [];
  private traySlots: TraySlotVisual[] = [];
  private dragGhost: Phaser.GameObjects.Image | null = null;
  private draggingType: WeightType | null = null;
  private hoveredPan: { pillar: PillarId; side: PanSide } | null = null;

  private dustMotes: DustMote[] = [];
  private sparks: Spark[] = [];
  private elapsed = 0;

  // Layout metrics
  private centerX = 640;
  private pillarTopY = 140;
  private pillarBottomY = 480;
  private trayCenterY = 610;
  private trayWidth = 560;
  private trayHeight = 104;
  private panRadius = 34;

  private boundOnStateChanged = () => this.syncFromSim();
  private boundOnSelectionChanged = () => this.syncFromSim();
  private boundOnWeightPlaced = (p: { pillar: PillarId; side: PanSide }) => {
    const beam = this.beams[p.pillar];
    if (beam) {
      const pos = p.side === 'left' ? beam.leftPos : beam.rightPos;
      this.spawnSparks(pos.x, pos.y, 0xf2a03d, 14);
      beam.angleVel += p.side === 'right' ? 1.8 : -1.8;
    }
    gameAudio.playSfx('clink');
    gameAudio.playSfx('creak', { volume: 0.45 });
  };
  private boundOnWeightRemoved = () => {
    gameAudio.playSfx('rustle');
    gameAudio.playSfx('creak', { volume: 0.35 });
  };
  private boundOnSeasonResolved = () => {
    this.spawnSparks(this.centerX, (this.pillarTopY + this.pillarBottomY) * 0.5, 0xffd78a, 24);
  };
  private boundResize = (gameSize: Phaser.Structs.Size) => {
    this.layout(gameSize.width, gameSize.height);
  };

  constructor() {
    super({ key: 'ScaleScene' });
  }

  public preload(): void {
    this.load.image('desk_sandstone', 'assets/backgrounds/desk_sandstone.png');
    this.load.image('weight_grain', 'assets/sprites/weight_grain.png');
    this.load.image('weight_tax', 'assets/sprites/weight_tax.png');
    this.load.image('weight_cavalry', 'assets/sprites/weight_cavalry.png');
    this.load.image('weight_trade', 'assets/sprites/weight_trade.png');
    this.load.image('weight_granary', 'assets/sprites/weight_granary.png');
    this.load.image('royal_emblem', 'assets/sprites/royal_emblem.png');
  }

  public create(): void {
    this.placedSprites = [];
    this.traySlots = [];
    this.sparks = [];
    this.draggingType = null;
    this.hoveredPan = null;

    this.bgImage = this.add.image(0, 0, 'desk_sandstone').setOrigin(0.5).setDepth(0);
    this.fxGraphics = this.add.graphics().setDepth(1);
    this.scaleGraphics = this.add.graphics().setDepth(2);
    this.trayBgGraphics = this.add.graphics().setDepth(4);

    // Seed ambient lantern dust motes
    this.dustMotes = [];
    for (let i = 0; i < 18; i++) {
      this.dustMotes.push({
        x: Math.random() * this.scale.width,
        y: Math.random() * this.scale.height,
        vx: (Math.random() - 0.5) * 10,
        vy: -4 - Math.random() * 7,
        r: 1.5 + Math.random() * 2.2,
        alpha: 0.14 + Math.random() * 0.22,
      });
    }

    // Create the 3 beam visuals
    const ids: PillarId[] = ['food', 'tax', 'cavalry'];
    for (const id of ids) {
      const info = PILLAR_INFO[id];
      const titleText = this.add
        .text(0, 0, info.label, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#1e2436',
          backgroundColor: 'rgba(247, 235, 210, 0.88)',
          padding: { x: 8, y: 2 },
        })
        .setOrigin(0.5, 1)
        .setDepth(5);

      const valueText = this.add
        .text(0, 0, '50', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '18px',
          fontStyle: 'bold',
          color: '#1e2436',
        })
        .setOrigin(0.5)
        .setDepth(6);

      const statusText = this.add
        .text(0, 0, 'BALANCED', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#2a7b4f',
          backgroundColor: 'rgba(255, 250, 238, 0.9)',
          padding: { x: 6, y: 1 },
        })
        .setOrigin(0.5, 0)
        .setDepth(5);

      const deltaText = this.add
        .text(0, 0, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#ffffff',
          backgroundColor: '#23304c',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0, 0.5)
        .setDepth(9)
        .setVisible(false);

      const leftLabel = this.add
        .text(0, 0, '− Ease', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#4b3822',
          backgroundColor: 'rgba(247, 235, 210, 0.86)',
          padding: { x: 5, y: 1 },
        })
        .setOrigin(0.5, 0)
        .setDepth(5);

      const rightLabel = this.add
        .text(0, 0, '+ Boost', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#4b3822',
          backgroundColor: 'rgba(247, 235, 210, 0.86)',
          padding: { x: 5, y: 1 },
        })
        .setOrigin(0.5, 0)
        .setDepth(5);

      const leftHit = this.add
        .zone(0, 0, 86, 86)
        .setInteractive({ useHandCursor: true })
        .setDepth(8);
      const rightHit = this.add
        .zone(0, 0, 86, 86)
        .setInteractive({ useHandCursor: true })
        .setDepth(8);

      leftHit.on('pointerover', () => {
        this.hoveredPan = { pillar: id, side: 'left' };
      });
      leftHit.on('pointerout', () => {
        if (this.hoveredPan?.pillar === id && this.hoveredPan?.side === 'left') {
          this.hoveredPan = null;
        }
      });
      leftHit.on('pointerdown', () => this.onPanClicked(id, 'left'));

      rightHit.on('pointerover', () => {
        this.hoveredPan = { pillar: id, side: 'right' };
      });
      rightHit.on('pointerout', () => {
        if (this.hoveredPan?.pillar === id && this.hoveredPan?.side === 'right') {
          this.hoveredPan = null;
        }
      });
      rightHit.on('pointerdown', () => this.onPanClicked(id, 'right'));

      this.beams[id] = {
        id,
        y: 0,
        beamLength: 320,
        currentAngle: 0,
        angleVel: 0,
        targetAngle: 0,
        displayValue: 50,
        titleText,
        valueText,
        statusText,
        deltaText,
        leftHit,
        rightHit,
        leftLabel,
        rightLabel,
        leftPos: { x: 0, y: 0 },
        rightPos: { x: 0, y: 0 },
      };
    }

    // Pointer move & up for smooth drag-and-drop
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (this.draggingType && this.dragGhost) {
        this.dragGhost.setPosition(pointer.x, pointer.y);
        this.hoveredPan = this.findPanUnder(pointer.x, pointer.y);
      }
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (this.draggingType) {
        const dropPan = this.findPanUnder(pointer.x, pointer.y);
        const wType = this.draggingType;
        this.endDrag();
        if (dropPan) {
          sim.placeWeight(wType, dropPan.pillar, dropPan.side);
        }
      }
    });

    // Subscribe to simulation events
    sim.on('stateChanged', this.boundOnStateChanged);
    sim.on('selectionChanged', this.boundOnSelectionChanged);
    sim.on('weightPlaced', this.boundOnWeightPlaced);
    sim.on('weightRemoved', this.boundOnWeightRemoved);
    sim.on('seasonResolved', this.boundOnSeasonResolved);

    this.scale.on('resize', this.boundResize);
    this.events.once('shutdown', () => {
      sim.off('stateChanged', this.boundOnStateChanged);
      sim.off('selectionChanged', this.boundOnSelectionChanged);
      sim.off('weightPlaced', this.boundOnWeightPlaced);
      sim.off('weightRemoved', this.boundOnWeightRemoved);
      sim.off('seasonResolved', this.boundOnSeasonResolved);
      this.scale.off('resize', this.boundResize);
    });

    this.layout(this.scale.width, this.scale.height);
    this.syncFromSim();
  }

  public stepSimulation(dtSeconds: number): void {
    this.elapsed += dtSeconds;

    // Gentle idle sway on title screen, physics-driven spring tilt during gameplay
    const eff = sim.getEffectivePillars();
    const ids: PillarId[] = ['food', 'tax', 'cavalry'];

    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      const b = this.beams[id];
      if (!b) continue;

      if (sim.screen === 'title') {
        b.targetAngle = Math.sin(this.elapsed * 0.9 + i * 1.4) * 0.08;
        b.displayValue = 50;
      } else {
        const val = eff[id];
        b.displayValue += (val - b.displayValue) * Math.min(1, dtSeconds * 9);
        // Value > 50 tilts right pan down (+angle); Value < 50 tilts left pan down (-angle)
        const norm = Phaser.Math.Clamp((val - 50) / 50, -1, 1);
        b.targetAngle = norm * 0.24; // up to ~13.8 degrees
      }

      // Spring-damper physics for crisp brass scale feel
      const stiffness = 36;
      const damping = 7.2;
      const acc = (b.targetAngle - b.currentAngle) * stiffness - b.angleVel * damping;
      b.angleVel += acc * dtSeconds;
      b.currentAngle += b.angleVel * dtSeconds;
    }

    // Update dust motes
    const w = this.scale.width;
    const h = this.scale.height;
    for (const m of this.dustMotes) {
      m.x += m.vx * dtSeconds;
      m.y += m.vy * dtSeconds;
      if (m.y < -10) {
        m.y = h + 10;
        m.x = Math.random() * w;
      }
      if (m.x < -10) m.x = w + 10;
      if (m.x > w + 10) m.x = -10;
    }

    // Update sparks
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.life -= dtSeconds;
      if (s.life <= 0) {
        this.sparks.splice(i, 1);
      } else {
        s.x += s.vx * dtSeconds;
        s.y += s.vy * dtSeconds;
        s.vy += 120 * dtSeconds;
      }
    }

    this.drawFrame(eff);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  private layout(width: number, height: number): void {
    if (!this.bgImage) return;

    // Cover background cleanly
    const bgScale = Math.max(width / 2048, height / 1024);
    this.bgImage.setPosition(width / 2, height / 2).setScale(bgScale);

    const isPortrait = height > width;
    const isShort = height < 460;

    this.centerX = width / 2;
    const topSafe = isShort ? 78 : isPortrait ? 132 : 112;
    const bottomDockSpace = isShort ? 52 : isPortrait ? 64 : 58;
    this.trayHeight = isShort ? 74 : isPortrait ? 92 : 98;
    this.trayCenterY = height - bottomDockSpace - this.trayHeight / 2 - 4;

    const scaleAvailTop = topSafe + (isShort ? 8 : 16);
    const scaleAvailBottom = this.trayCenterY - this.trayHeight / 2 - (isShort ? 12 : 18);
    const availH = Math.max(160, scaleAvailBottom - scaleAvailTop);

    const beamLength = Phaser.Math.Clamp(
      width * (isPortrait ? 0.68 : 0.44),
      isPortrait ? 210 : 280,
      500
    );
    this.panRadius = isShort ? 26 : isPortrait ? 28 : 34;

    const ids: PillarId[] = ['food', 'tax', 'cavalry'];
    const rowStep = availH / 3;

    this.pillarTopY = scaleAvailTop + rowStep * 0.48;
    this.pillarBottomY = scaleAvailTop + rowStep * 2.52;

    for (let i = 0; i < ids.length; i++) {
      const b = this.beams[ids[i]];
      b.y = scaleAvailTop + rowStep * (i + 0.48);
      b.beamLength = beamLength;

      const fontSize = isShort ? '13px' : isPortrait ? '14px' : '16px';
      b.titleText.setFontSize(fontSize);
      b.titleText.setText(isPortrait ? PILLAR_INFO[ids[i]].shortLabel : PILLAR_INFO[ids[i]].label);
      b.titleText.setPosition(this.centerX, b.y - (isShort ? 28 : 37));

      b.valueText.setFontSize(isShort ? '15px' : '18px');
      b.valueText.setPosition(this.centerX, b.y);

      b.statusText.setPosition(this.centerX, b.y + (isShort ? 16 : 20));
      b.deltaText.setPosition(this.centerX + 34, b.y);

      const hitSize = Math.max(66, this.panRadius * 2.3);
      b.leftHit.setSize(hitSize, hitSize);
      b.rightHit.setSize(hitSize, hitSize);
    }

    this.rebuildTray(width);
    this.rebuildPlacedSprites();
  }

  private rebuildTray(width: number): void {
    for (const s of this.traySlots) {
      s.container.destroy();
    }
    this.traySlots = [];

    const unlocked = sim.getUnlockedWeights();
    const count = unlocked.length;
    const isShort = this.scale.height < 460;
    const slotW = Phaser.Math.Clamp(Math.floor((width - 36) / Math.max(count, 3)) - 10, 68, 114);
    const slotH = this.trayHeight - 12;
    const gap = 10;
    const totalW = count * slotW + (count - 1) * gap;
    this.trayWidth = totalW + 24;

    const startX = this.centerX - totalW / 2 + slotW / 2;

    for (let i = 0; i < count; i++) {
      const type = unlocked[i];
      const def = WEIGHT_DEFS[type];
      const sx = startX + i * (slotW + gap);
      const sy = this.trayCenterY;

      const container = this.add.container(sx, sy).setDepth(6);
      const bg = this.add.graphics();
      const spriteSize = isShort ? 36 : 48;
      const sprite = this.add
        .image(0, isShort ? -8 : -11, def.spriteKey)
        .setDisplaySize(spriteSize, spriteSize);

      const nameText = this.add
        .text(0, slotH / 2 - (isShort ? 11 : 13), def.shortName, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: isShort ? '11px' : '13px',
          fontStyle: 'bold',
          color: '#1e2436',
        })
        .setOrigin(0.5);

      const countText = this.add
        .text(slotW / 2 - 8, -slotH / 2 + 8, '×2', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fffaf0',
          backgroundColor: '#b85a14',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(1, 0);

      const hit = this.add
        .zone(0, 0, slotW, slotH)
        .setInteractive({ useHandCursor: true });

      hit.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
        if (sim.screen !== 'playing' || sim.tutorialOpen) return;
        gameAudio.unlockAndStartBgm();
        if (sim.getAvailableWeightCount(type) <= 0) {
          gameAudio.playSfx('warning', { volume: 0.4 });
          return;
        }
        gameAudio.playSfx('rustle', { volume: 0.7 });
        sim.selectWeight(sim.selectedWeight === type ? null : type);
        this.beginDrag(type, pointer.x, pointer.y);
      });

      container.add([bg, sprite, nameText, countText, hit]);

      this.traySlots.push({
        type,
        container,
        bg,
        sprite,
        countText,
        nameText,
        x: sx,
        y: sy,
        w: slotW,
        h: slotH,
      });
    }

    this.drawTrayChrome();
    this.refreshTrayCounts();
  }

  private drawTrayChrome(): void {
    this.trayBgGraphics.clear();
    if (sim.screen === 'title') return;
    const x = this.centerX - this.trayWidth / 2;
    const y = this.trayCenterY - this.trayHeight / 2;
    this.trayBgGraphics.fillStyle(0x23304c, 0.86);
    this.trayBgGraphics.fillRoundedRect(x, y, this.trayWidth, this.trayHeight, 12);
    this.trayBgGraphics.lineStyle(2, 0xc9963b, 1);
    this.trayBgGraphics.strokeRoundedRect(x, y, this.trayWidth, this.trayHeight, 12);
  }

  private refreshTrayCounts(): void {
    const visible = sim.screen !== 'title';
    this.trayBgGraphics.setVisible(visible);

    for (const slot of this.traySlots) {
      slot.container.setVisible(visible);
      const avail = sim.getAvailableWeightCount(slot.type);
      const isSelected = sim.selectedWeight === slot.type || this.draggingType === slot.type;
      slot.countText.setText(`×${avail}`);
      slot.sprite.setAlpha(avail > 0 ? 1 : 0.36);
      slot.nameText.setAlpha(avail > 0 ? 1 : 0.45);

      slot.bg.clear();
      slot.bg.fillStyle(isSelected ? 0xfff3cf : 0xf4e3be, avail > 0 ? 0.96 : 0.65);
      slot.bg.fillRoundedRect(-slot.w / 2, -slot.h / 2, slot.w, slot.h, 9);
      slot.bg.lineStyle(isSelected ? 3 : 1.5, isSelected ? 0xd97724 : 0x9b7028, 1);
      slot.bg.strokeRoundedRect(-slot.w / 2, -slot.h / 2, slot.w, slot.h, 9);
    }
  }

  private beginDrag(type: WeightType, x: number, y: number): void {
    this.endDrag();
    this.draggingType = type;
    const def = WEIGHT_DEFS[type];
    this.dragGhost = this.add
      .image(x, y, def.spriteKey)
      .setDisplaySize(54, 54)
      .setAlpha(0.92)
      .setDepth(20);
    this.refreshTrayCounts();
  }

  private endDrag(): void {
    this.draggingType = null;
    if (this.dragGhost) {
      this.dragGhost.destroy();
      this.dragGhost = null;
    }
    this.refreshTrayCounts();
  }

  private findPanUnder(x: number, y: number): { pillar: PillarId; side: PanSide } | null {
    const ids: PillarId[] = ['food', 'tax', 'cavalry'];
    const hitR = Math.max(46, this.panRadius + 16);
    for (const id of ids) {
      const b = this.beams[id];
      if (!b) continue;
      if (Phaser.Math.Distance.Between(x, y, b.leftPos.x, b.leftPos.y) <= hitR) {
        return { pillar: id, side: 'left' };
      }
      if (Phaser.Math.Distance.Between(x, y, b.rightPos.x, b.rightPos.y) <= hitR) {
        return { pillar: id, side: 'right' };
      }
    }
    return null;
  }

  private onPanClicked(pillar: PillarId, side: PanSide): void {
    if (sim.screen !== 'playing' || sim.tutorialOpen) return;
    gameAudio.unlockAndStartBgm();

    if (sim.selectedWeight) {
      const ok = sim.placeWeight(sim.selectedWeight, pillar, side);
      if (!ok) {
        gameAudio.playSfx('warning', { volume: 0.45 });
      }
      return;
    }

    // If no weight is selected, tapping a pan with weights removes the most recent weight on it
    const onPan = sim.placedWeights.filter((w) => w.pillar === pillar && w.side === side);
    if (onPan.length > 0) {
      sim.removeWeight(onPan[onPan.length - 1].uid);
    }
  }

  private syncFromSim(): void {
    // Rebuild tray if newly unlocked weights appeared
    if (this.traySlots.length !== sim.getUnlockedWeights().length) {
      this.rebuildTray(this.scale.width);
    } else {
      this.drawTrayChrome();
      this.refreshTrayCounts();
    }
    this.rebuildPlacedSprites();
  }

  private rebuildPlacedSprites(): void {
    for (const s of this.placedSprites) {
      s.destroy();
    }
    this.placedSprites = [];

    const size = this.scale.height < 460 ? 30 : 38;
    for (const w of sim.placedWeights) {
      const def = WEIGHT_DEFS[w.type];
      const img = this.add
        .image(0, 0, def.spriteKey)
        .setDisplaySize(size, size)
        .setDepth(7)
        .setInteractive({ useHandCursor: true })
        .setData('uid', w.uid)
        .setData('pillar', w.pillar)
        .setData('side', w.side);

      img.on('pointerdown', () => {
        if (sim.screen !== 'playing' || sim.tutorialOpen) return;
        const uid = img.getData('uid') as string;
        sim.removeWeight(uid);
      });
      this.placedSprites.push(img);
    }
  }

  private spawnSparks(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 110;
      this.sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 40,
        life: 0.45 + Math.random() * 0.35,
        maxLife: 0.8,
        color,
        r: 2 + Math.random() * 2.5,
      });
    }
  }

  private drawFrame(eff: Record<PillarId, number>): void {
    const g = this.scaleGraphics;
    const fx = this.fxGraphics;
    g.clear();
    fx.clear();

    // Ambient lantern dust motes
    for (const m of this.dustMotes) {
      fx.fillStyle(0xffe7a8, m.alpha);
      fx.fillCircle(m.x, m.y, m.r);
    }

    // Sparks
    for (const s of this.sparks) {
      const a = Math.max(0, s.life / s.maxLife);
      fx.fillStyle(s.color, a);
      fx.fillCircle(s.x, s.y, s.r);
    }

    // Preview delta if hovering/dragging a weight over a pan
    const activeWeight = this.draggingType ?? sim.selectedWeight;
    let previewDelta: PillarDelta | null = null;
    if (activeWeight && this.hoveredPan && sim.screen === 'playing') {
      previewDelta = sim.getPlacementDelta(activeWeight, this.hoveredPan.pillar, this.hoveredPan.side);
    }

    // Central ornate brass fulcrum spine connecting all 3 beams
    const spineTop = this.pillarTopY - 34;
    const spineBottom = this.pillarBottomY + 42;
    g.fillStyle(0x5c3c11, 0.45);
    g.fillRoundedRect(this.centerX - 10, spineTop + 4, 24, spineBottom - spineTop, 8);
    g.fillStyle(0xb8862d, 1);
    g.fillRoundedRect(this.centerX - 10, spineTop, 20, spineBottom - spineTop, 8);
    g.fillStyle(0xf2c86b, 0.7);
    g.fillRect(this.centerX - 4, spineTop + 6, 4, spineBottom - spineTop - 12);
    g.lineStyle(2, 0x5c3c11, 1);
    g.strokeRoundedRect(this.centerX - 10, spineTop, 20, spineBottom - spineTop, 8);

    // Ornate base pedestal under bottom fulcrum
    g.fillStyle(0x8e631e, 1);
    g.fillRoundedRect(this.centerX - 58, spineBottom - 6, 116, 16, 6);
    g.lineStyle(2, 0x4f330c, 1);
    g.strokeRoundedRect(this.centerX - 58, spineBottom - 6, 116, 16, 6);

    // Interconnected vertical brass linkage rods between the 3 beams (shows system coupling)
    const linkOffset = (this.beams.food?.beamLength ?? 320) * 0.27;
    g.lineStyle(3, 0x8f6621, 0.52);
    g.beginPath();
    g.moveTo(this.centerX - linkOffset, this.pillarTopY);
    g.lineTo(this.centerX - linkOffset, this.pillarBottomY);
    g.moveTo(this.centerX + linkOffset, this.pillarTopY);
    g.lineTo(this.centerX + linkOffset, this.pillarBottomY);
    g.strokePath();

    const ids: PillarId[] = ['food', 'tax', 'cavalry'];
    const chainDrop = this.scale.height < 460 ? 22 : 28;

    for (const id of ids) {
      const b = this.beams[id];
      const val = eff[id];
      const isBalanced = sim.isPillarBalanced(val);
      const isCritical = val <= 15 || val >= 85;
      const halfLen = b.beamLength / 2;
      const cos = Math.cos(b.currentAngle);
      const sin = Math.sin(b.currentAngle);

      const lx = this.centerX - halfLen * cos;
      const ly = b.y - halfLen * sin;
      const rx = this.centerX + halfLen * cos;
      const ry = b.y + halfLen * sin;

      b.leftPos = { x: lx, y: ly + chainDrop };
      b.rightPos = { x: rx, y: ry + chainDrop };
      b.leftHit.setPosition(b.leftPos.x, b.leftPos.y);
      b.rightHit.setPosition(b.rightPos.x, b.rightPos.y);
      b.leftLabel.setPosition(b.leftPos.x, b.leftPos.y + this.panRadius * 0.65);
      b.rightLabel.setPosition(b.rightPos.x, b.rightPos.y + this.panRadius * 0.65);

      // Equilibrium arc gauge behind pivot (shows 30-70 emerald safe zone)
      const gaugeR = this.scale.height < 460 ? 26 : 32;
      g.lineStyle(6, 0xb8332a, 0.45);
      g.beginPath();
      g.arc(this.centerX, b.y, gaugeR, Phaser.Math.DegToRad(-155), Phaser.Math.DegToRad(-25), false);
      g.strokePath();

      g.lineStyle(7, 0x2a7b4f, 0.85);
      g.beginPath();
      g.arc(this.centerX, b.y, gaugeR, Phaser.Math.DegToRad(-122), Phaser.Math.DegToRad(-58), false);
      g.strokePath();

      // Main brass balance beam bar
      g.lineStyle(9, 0x4f330c, 0.4);
      g.beginPath();
      g.moveTo(lx, ly + 3);
      g.lineTo(rx, ry + 3);
      g.strokePath();

      g.lineStyle(8, isBalanced ? 0xc9963b : isCritical ? 0xb8332a : 0xd97724, 1);
      g.beginPath();
      g.moveTo(lx, ly);
      g.lineTo(rx, ry);
      g.strokePath();

      g.lineStyle(2.5, 0xffe6a3, 0.85);
      g.beginPath();
      g.moveTo(lx, ly - 1.5);
      g.lineTo(rx, ry - 1.5);
      g.strokePath();

      // Brass chains & pans (Left = Ease, Right = Boost)
      this.drawPan(g, lx, ly, b.leftPos.x, b.leftPos.y, 'left', id, activeWeight !== null);
      this.drawPan(g, rx, ry, b.rightPos.x, b.rightPos.y, 'right', id, activeWeight !== null);

      // Central brass medallion housing the value
      const medR = this.scale.height < 460 ? 18 : 22;
      g.fillStyle(0xf9edd5, 1);
      g.fillCircle(this.centerX, b.y, medR);
      g.lineStyle(3, isBalanced ? 0x2a7b4f : isCritical ? 0xb8332a : 0xd97724, 1);
      g.strokeCircle(this.centerX, b.y, medR);

      // Update texts
      const showHudText = sim.screen !== 'title';
      b.titleText.setVisible(showHudText);
      b.valueText.setVisible(showHudText).setText(`${Math.round(b.displayValue)}`);
      b.valueText.setColor(isBalanced ? '#1f5e3b' : isCritical ? '#9e2119' : '#9c520d');

      const statusStr = isBalanced ? 'BALANCED' : val < SAFE_MIN ? 'LOW' : 'HIGH';
      b.statusText
        .setVisible(showHudText)
        .setText(statusStr)
        .setColor(isBalanced ? '#1f5e3b' : isCritical ? '#9e2119' : '#a85a0d');

      b.leftLabel.setVisible(showHudText);
      b.rightLabel.setVisible(showHudText);

      if (previewDelta && showHudText) {
        const d = previewDelta[id];
        if (d !== 0) {
          b.deltaText
            .setVisible(true)
            .setText(d > 0 ? `+${d}` : `${d}`)
            .setBackgroundColor(d > 0 ? '#2a7b4f' : '#b8332a');
        } else {
          b.deltaText.setVisible(false);
        }
      } else {
        b.deltaText.setVisible(false);
      }
    }

    // Position placed weight sprites neatly inside their pans
    const grouped = new Map<string, Phaser.GameObjects.Image[]>();
    for (const img of this.placedSprites) {
      const key = `${img.getData('pillar')}_${img.getData('side')}`;
      const list = grouped.get(key) ?? [];
      list.push(img);
      grouped.set(key, list);
    }
    for (const [, list] of grouped) {
      for (let i = 0; i < list.length; i++) {
        const img = list[i];
        const pillar = img.getData('pillar') as PillarId;
        const side = img.getData('side') as PanSide;
        const b = this.beams[pillar];
        if (!b) continue;
        const panPos = side === 'left' ? b.leftPos : b.rightPos;
        const offsetX = list.length === 1 ? 0 : i === 0 ? -14 : 14;
        img.setPosition(panPos.x + offsetX, panPos.y - 6);
        img.setVisible(sim.screen !== 'title');
      }
    }
  }

  private drawPan(
    g: Phaser.GameObjects.Graphics,
    tipX: number,
    tipY: number,
    panX: number,
    panY: number,
    side: PanSide,
    pillar: PillarId,
    canDrop: boolean
  ): void {
    const r = this.panRadius;
    const isHovered = this.hoveredPan?.pillar === pillar && this.hoveredPan?.side === side;
    const panCount = sim.placedWeights.filter((w) => w.pillar === pillar && w.side === side).length;
    const isFull = panCount >= MAX_WEIGHTS_PER_PAN;

    // Brass chains from beam tip to pan rim
    g.lineStyle(2, 0x7a5417, 0.9);
    g.beginPath();
    g.moveTo(tipX, tipY);
    g.lineTo(panX - r * 0.78, panY);
    g.moveTo(tipX, tipY);
    g.lineTo(panX + r * 0.78, panY);
    g.strokePath();

    // Highlight halo when dragging or weight selected
    if (canDrop && !isFull && sim.screen === 'playing') {
      g.lineStyle(isHovered ? 3.5 : 2, isHovered ? 0xf2a03d : 0x2a7b4f, isHovered ? 0.95 : 0.45);
      g.strokeEllipse(panX, panY + 2, r * 2.25, r * 0.95);
    }

    // Brass bowl pan
    g.fillStyle(isHovered && canDrop ? 0xf2b857 : 0xc79238, 1);
    g.fillEllipse(panX, panY + 3, r * 1.9, r * 0.68);
    g.lineStyle(2, 0x5c3c11, 1);
    g.strokeEllipse(panX, panY + 3, r * 1.9, r * 0.68);

    // Inner dish highlight
    g.fillStyle(0xf5dfac, 0.72);
    g.fillEllipse(panX, panY + 1, r * 1.45, r * 0.42);
  }
}
