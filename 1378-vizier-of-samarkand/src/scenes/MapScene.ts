import Phaser from 'phaser';
import { PASTURE_SITES, PLOT_DEFINITIONS } from '../data';
import type { FloatTextEvent, SamarkandSim } from '../sim';
import type { PlotId, Season, SimStateSnapshot } from '../types';

const MAP_W = 2048;
const MAP_H = 1024;

interface PlotVisual {
  id: PlotId;
  container: Phaser.GameObjects.Container;
  pad: Phaser.GameObjects.Graphics;
  pulseRing: Phaser.GameObjects.Arc;
  sprite: Phaser.GameObjects.Image;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  statusText: Phaser.GameObjects.Text;
  lastLevel: number;
}

interface PastureVisual {
  index: number;
  container: Phaser.GameObjects.Container;
  pulseRing: Phaser.GameObjects.Arc;
  sprite: Phaser.GameObjects.Image;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
}

interface WeatherParticle {
  gfx: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  phase: number;
}

const CARAVAN_ROUTES: Record<'west' | 'east' | 'south', Array<{ x: number; y: number }>> = {
  west: [
    { x: 90, y: 445 },
    { x: 350, y: 475 },
    { x: 545, y: 505 },
    { x: 645, y: 510 },
  ],
  east: [
    { x: 1960, y: 615 },
    { x: 1755, y: 555 },
    { x: 1565, y: 522 },
    { x: 1415, y: 515 },
  ],
  south: [
    { x: 985, y: 950 },
    { x: 1020, y: 860 },
    { x: 1024, y: 795 },
  ],
};

export class MapScene extends Phaser.Scene {
  private sim!: SamarkandSim;
  private onPlotClick!: (plotId: PlotId) => void;
  private onPastureClick!: (siteIndex: number) => void;
  private onCaravanClick!: () => void;

  private plotVisuals = new Map<PlotId, PlotVisual>();
  private pastureVisuals: PastureVisual[] = [];
  private caravanContainer!: Phaser.GameObjects.Container;
  private caravanSprite!: Phaser.GameObjects.Image;
  private caravanBadge!: Phaser.GameObjects.Text;
  private caravanBadgeBg!: Phaser.GameObjects.Rectangle;

  private seasonTint!: Phaser.GameObjects.Rectangle;
  private weatherParticles: WeatherParticle[] = [];
  private currentSeason: Season = 'Spring';

  private isDragging = false;
  private dragMoved = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private stateListener?: (snap: SimStateSnapshot) => void;
  private floatListener?: (ev: FloatTextEvent) => void;
  private pulseTime = 0;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindExternal(
    sim: SamarkandSim,
    handlers: {
      onPlotClick: (plotId: PlotId) => void;
      onPastureClick: (siteIndex: number) => void;
      onCaravanClick: () => void;
    }
  ): void {
    this.sim = sim;
    this.onPlotClick = handlers.onPlotClick;
    this.onPastureClick = handlers.onPastureClick;
    this.onCaravanClick = handlers.onCaravanClick;
  }

  public preload(): void {
    this.load.image('samarkand_map', 'assets/backgrounds/samarkand_map.png');
    this.load.image('madrasa', 'assets/sprites/madrasa.png');
    this.load.image('bazaar', 'assets/sprites/bazaar.png');
    this.load.image('kiln', 'assets/sprites/kiln.png');
    this.load.image('observatory', 'assets/sprites/observatory.png');
    this.load.image('caravan', 'assets/sprites/caravan.png');
    this.load.image('herd', 'assets/sprites/herd.png');
  }

  public create(): void {
    this.plotVisuals.clear();
    this.pastureVisuals = [];
    this.weatherParticles = [];
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;
    this.pulseTime = 0;

    const cam = this.cameras.main;
    cam.setBounds(0, 0, MAP_W, MAP_H);
    cam.centerOn(MAP_W / 2, MAP_H / 2 + 20);

    // Background Samarkand & Transoxiana map
    this.add.image(MAP_W / 2, MAP_H / 2, 'samarkand_map').setDepth(0);

    // Subtle seasonal atmosphere tint over the map
    this.seasonTint = this.add
      .rectangle(MAP_W / 2, MAP_H / 2, MAP_W, MAP_H, 0x0f2447, 0)
      .setDepth(18);

    // Build interactive monument plots
    (Object.keys(PLOT_DEFINITIONS) as PlotId[]).forEach((id) => {
      this.createPlotVisual(id);
    });

    // Build Transoxiana steppe pasture camps
    PASTURE_SITES.forEach((site, idx) => {
      this.createPastureVisual(idx, site.mapX, site.mapY, site.name);
    });

    // Build Silk Road caravan token
    this.createCaravanVisual();

    // Build pooled seasonal weather particles
    this.createWeatherPool();

    // Camera drag-panning for narrow/portrait viewports
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartX = cam.scrollX;
      this.camStartY = cam.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const dx = pointer.x - this.dragStartX;
      const dy = pointer.y - this.dragStartY;
      if (Math.hypot(dx, dy) > 10) {
        this.dragMoved = true;
      }
      if (this.dragMoved) {
        cam.scrollX = this.camStartX - dx / cam.zoom;
        cam.scrollY = this.camStartY - dy / cam.zoom;
      }
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    // Layout & resize handling
    this.applyResponsiveCamera(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.applyResponsiveCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    // Subscribe to simulation state
    if (this.sim) {
      this.stateListener = (snap: SimStateSnapshot) => this.syncFromState(snap);
      this.floatListener = (ev: FloatTextEvent) => this.spawnFloatingText(ev);
      this.sim.on('state', this.stateListener);
      this.sim.on('floatText', this.floatListener);
      this.syncFromState(this.sim.getSnapshot());
    }

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      if (this.sim && this.stateListener) {
        this.sim.off('state', this.stateListener);
      }
      if (this.sim && this.floatListener) {
        this.sim.off('floatText', this.floatListener);
      }
    });
  }

  private applyResponsiveCamera(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    if (viewW >= viewH) {
      // Landscape / desktop: show full Samarkand city and pastures cleanly
      const zoom = Math.max(viewW / MAP_W, viewH / MAP_H);
      cam.setZoom(zoom);
      cam.centerOn(MAP_W / 2, MAP_H / 2 + 12);
    } else {
      // Portrait phone: zoom into the central city comfortably and allow smooth drag-panning
      const zoom = Math.max((viewH / MAP_H) * 0.72, viewW / 1380);
      cam.setZoom(zoom);
      cam.centerOn(MAP_W / 2, MAP_H / 2 + 25);
    }
  }

  private createPlotVisual(id: PlotId): void {
    const def = PLOT_DEFINITIONS[id];
    const container = this.add.container(def.mapX, def.mapY).setDepth(10);

    const pulseRing = this.add
      .circle(0, 8, 72, 0xf4d03f, 0.16)
      .setStrokeStyle(4, 0xf4d03f, 0.9)
      .setVisible(false);

    const pad = this.add.graphics();
    this.drawEmptyPad(pad);

    const sprite = this.add
      .image(0, -14, def.spriteKey)
      .setOrigin(0.5, 0.56)
      .setScale(0.56)
      .setVisible(false);

    const labelBg = this.add
      .rectangle(0, 56, 178, 38, 0x0f2447, 0.9)
      .setStrokeStyle(2, 0xd4af37, 0.95);

    const labelText = this.add
      .text(0, 48, def.name, {
        fontFamily: 'SpectralBold, Georgia, serif',
        fontSize: '15px',
        color: '#F4D03F',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    const statusText = this.add
      .text(0, 65, 'Tap to Build', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '12px',
        color: '#40E0D0',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    container.add([pulseRing, pad, sprite, labelBg, labelText, statusText]);
    container.setSize(164, 150);
    container.setInteractive({ useHandCursor: true });

    container.on('pointerup', () => {
      if (this.dragMoved) return;
      this.onPlotClick?.(id);
    });
    container.on('pointerover', () => {
      labelBg.setStrokeStyle(2.5, 0x40e0d0, 1);
    });
    container.on('pointerout', () => {
      labelBg.setStrokeStyle(2, 0xd4af37, 0.95);
    });

    this.plotVisuals.set(id, {
      id,
      container,
      pad,
      pulseRing,
      sprite,
      labelBg,
      labelText,
      statusText,
      lastLevel: 0,
    });
  }

  private drawEmptyPad(gfx: Phaser.GameObjects.Graphics): void {
    gfx.clear();
    gfx.fillStyle(0x1b3b6f, 0.78);
    gfx.lineStyle(3, 0xd4af37, 0.95);
    gfx.fillRoundedRect(-58, -32, 116, 68, 12);
    gfx.strokeRoundedRect(-58, -32, 116, 68, 12);
    gfx.lineStyle(1.5, 0x40e0d0, 0.75);
    gfx.strokeRoundedRect(-50, -24, 100, 52, 8);
  }

  private createPastureVisual(index: number, x: number, y: number, name: string): void {
    const container = this.add.container(x, y).setDepth(11);

    const pulseRing = this.add
      .circle(0, 6, 82, 0x7ae582, 0.16)
      .setStrokeStyle(4, 0xf4d03f, 0.95)
      .setVisible(false);

    const sprite = this.add
      .image(0, -8, 'herd')
      .setOrigin(0.5, 0.55)
      .setScale(0.62);

    const badgeBg = this.add
      .rectangle(0, 62, 174, 34, 0x0f2447, 0.9)
      .setStrokeStyle(2, 0x2ec4b6, 0.95);

    const badgeText = this.add
      .text(0, 62, `${name.split(' ')[0]} • Herds`, {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '13px',
        color: '#F5E6C8',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    container.add([pulseRing, sprite, badgeBg, badgeText]);
    container.setSize(170, 145);
    container.setInteractive({ useHandCursor: true });

    container.on('pointerup', () => {
      if (this.dragMoved) return;
      this.onPastureClick?.(index);
    });

    this.pastureVisuals.push({
      index,
      container,
      pulseRing,
      sprite,
      badgeBg,
      badgeText,
    });
  }

  private createCaravanVisual(): void {
    this.caravanContainer = this.add.container(200, 480).setDepth(15).setVisible(false);
    this.caravanSprite = this.add.image(0, 0, 'caravan').setOrigin(0.5, 0.65).setScale(0.62);

    this.caravanBadgeBg = this.add
      .rectangle(0, -56, 152, 28, 0x0f2447, 0.94)
      .setStrokeStyle(2, 0xf4d03f, 1);

    this.caravanBadge = this.add
      .text(0, -56, 'Silk Road Caravan', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '12.5px',
        color: '#F4D03F',
        align: 'center',
      })
      .setOrigin(0.5, 0.5);

    this.caravanContainer.add([this.caravanSprite, this.caravanBadgeBg, this.caravanBadge]);
    this.caravanContainer.setSize(156, 110);
    this.caravanContainer.setInteractive({ useHandCursor: true });
    this.caravanContainer.on('pointerup', () => {
      if (this.dragMoved) return;
      this.onCaravanClick?.();
    });
  }

  private createWeatherPool(): void {
    const count = 48;
    for (let i = 0; i < count; i++) {
      const gfx = this.add
        .circle(
          Phaser.Math.Between(0, MAP_W),
          Phaser.Math.Between(0, MAP_H),
          Phaser.Math.Between(2, 5),
          0xffffff,
          0.55
        )
        .setDepth(19);
      this.weatherParticles.push({
        gfx,
        vx: Phaser.Math.FloatBetween(18, 42),
        vy: Phaser.Math.FloatBetween(20, 48),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }
    this.applySeasonAtmosphere('Spring');
  }

  private applySeasonAtmosphere(season: Season): void {
    this.currentSeason = season;
    if (!this.seasonTint) return;
    if (season === 'Spring') {
      this.seasonTint.setFillStyle(0x2ec4b6, 0.04);
      this.weatherParticles.forEach((p) => {
        p.gfx.setFillStyle(0xc8fff4, 0.45);
        p.vx = Phaser.Math.FloatBetween(10, 26);
        p.vy = Phaser.Math.FloatBetween(12, 26);
      });
    } else if (season === 'Summer') {
      this.seasonTint.setFillStyle(0xf4d03f, 0.06);
      this.weatherParticles.forEach((p) => {
        p.gfx.setFillStyle(0xffe999, 0.4);
        p.vx = Phaser.Math.FloatBetween(-8, 12);
        p.vy = Phaser.Math.FloatBetween(-12, 10);
      });
    } else if (season === 'Autumn') {
      this.seasonTint.setFillStyle(0xd47a2a, 0.1);
      this.weatherParticles.forEach((p) => {
        p.gfx.setFillStyle(0xf2a649, 0.65);
        p.vx = Phaser.Math.FloatBetween(24, 52);
        p.vy = Phaser.Math.FloatBetween(22, 46);
      });
    } else {
      // Winter Blizzard!
      this.seasonTint.setFillStyle(0x5fa8d3, 0.24);
      this.weatherParticles.forEach((p) => {
        p.gfx.setFillStyle(0xffffff, 0.85);
        p.vx = Phaser.Math.FloatBetween(95, 165);
        p.vy = Phaser.Math.FloatBetween(65, 125);
      });
    }
  }

  private syncFromState(snap: SimStateSnapshot): void {
    if (snap.season !== this.currentSeason) {
      this.applySeasonAtmosphere(snap.season);
    }

    // Update monument plots
    (Object.keys(snap.plots) as PlotId[]).forEach((pid) => {
      const pv = this.plotVisuals.get(pid);
      if (!pv) return;
      const rt = snap.plots[pid];
      const def = PLOT_DEFINITIONS[pid];

      if (rt.level > 0) {
        pv.pad.setVisible(false);
        pv.sprite.setVisible(true);
        const targetScale = 0.56 + (rt.level - 1) * 0.065;
        if (rt.level > pv.lastLevel) {
          pv.sprite.setScale(targetScale * 0.6);
          this.tweens.add({
            targets: pv.sprite,
            scale: targetScale,
            duration: 320,
            ease: 'Back.easeOut',
          });
        } else {
          pv.sprite.setScale(targetScale);
        }
        const stars = '★'.repeat(rt.level);
        const spec = def.levels[rt.level - 1];
        let yieldStr = `${stars}`;
        if (spec.tilesPerSeason > 0) {
          const t = (spec.tilesPerSeason + snap.bonuses.kilnExtra) * (rt.guildBoosted ? 2 : 1);
          yieldStr = `${stars} +${t} Tiles${rt.guildBoosted ? ' (2x!)' : ''}`;
        } else if (spec.goldPerSeason > 0) {
          yieldStr = `${stars} +${spec.goldPerSeason} Gold`;
        } else if (spec.prestigePerSeason > 0) {
          yieldStr = `${stars} +${spec.prestigePerSeason} Prestige`;
        }
        pv.statusText.setText(yieldStr).setColor('#40E0D0');
      } else {
        pv.pad.setVisible(true);
        pv.sprite.setVisible(false);
        const cost0 = def.levels[0];
        pv.statusText.setText(`Build: ${cost0.goldCost}g${cost0.tileCost > 0 ? ` ${cost0.tileCost}t` : ''}`).setColor('#F5E6C8');
      }

      pv.lastLevel = rt.level;
      pv.pulseRing.setVisible(snap.screen === 'playing' && snap.tutorialStep === 1 && pid === 'kiln');
    });

    // Update steppe pasture camps
    const safe = snap.herdReserves >= snap.winterNeed;
    this.pastureVisuals.forEach((p) => {
      p.badgeText.setText(`Herd: ${snap.herdReserves} / ${snap.winterNeed}`);
      p.badgeBg.setStrokeStyle(2, safe ? 0x38b886 : 0xe05a47, 0.95);
      p.badgeText.setColor(safe ? '#A9FBD7' : '#FFB8AC');
      p.pulseRing.setVisible(snap.screen === 'playing' && snap.tutorialStep === 2);
    });

    // Update Silk Road caravan
    if (snap.activeCaravan) {
      this.caravanContainer.setVisible(true);
      const pts = CARAVAN_ROUTES[snap.activeCaravan.route];
      const pos = this.samplePolyline(pts, snap.activeCaravan.progress);
      this.caravanContainer.setPosition(pos.x, pos.y);
      this.caravanSprite.setFlipX(snap.activeCaravan.route === 'east');
      if (snap.activeCaravan.arrived) {
        this.caravanBadge.setText('Caravan at Gate! Tap').setColor('#081C24');
        this.caravanBadgeBg.setFillStyle(0xf4d03f, 0.96);
      } else {
        this.caravanBadge.setText('Silk Road Caravan').setColor('#F4D03F');
        this.caravanBadgeBg.setFillStyle(0x0f2447, 0.92);
      }
    } else {
      this.caravanContainer.setVisible(false);
    }
  }

  private samplePolyline(pts: Array<{ x: number; y: number }>, t: number): { x: number; y: number } {
    const clamped = Phaser.Math.Clamp(t, 0, 1);
    const segs = pts.length - 1;
    const scaled = clamped * segs;
    const idx = Math.min(segs - 1, Math.floor(scaled));
    const localT = scaled - idx;
    const a = pts[idx];
    const b = pts[idx + 1];
    return {
      x: Phaser.Math.Linear(a.x, b.x, localT),
      y: Phaser.Math.Linear(a.y, b.y, localT),
    };
  }

  private spawnFloatingText(ev: FloatTextEvent): void {
    const txt = this.add
      .text(ev.mapX, ev.mapY, ev.text, {
        fontFamily: 'SpectralBold, Georgia, serif',
        fontSize: '20px',
        color: ev.color,
        stroke: '#0A162D',
        strokeThickness: 5,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(30);

    this.tweens.add({
      targets: txt,
      y: ev.mapY - 58,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.pulseTime += dt;

    // Step simulation
    if (this.sim) {
      this.sim.step(dt);
    }

    // Pulse tutorial rings & subtle caravan walk bob
    const pulseScale = 1 + Math.sin(this.pulseTime * 4.5) * 0.1;
    this.plotVisuals.forEach((pv) => {
      if (pv.pulseRing.visible) pv.pulseRing.setScale(pulseScale);
    });
    this.pastureVisuals.forEach((p) => {
      if (p.pulseRing.visible) p.pulseRing.setScale(pulseScale);
      p.sprite.y = -8 + Math.sin(this.pulseTime * 2.1 + p.index) * 2.2;
    });
    if (this.caravanContainer.visible) {
      this.caravanSprite.y = Math.sin(this.pulseTime * 6.5) * 3;
    }

    // Animate seasonal weather particles
    for (const p of this.weatherParticles) {
      p.gfx.x += (p.vx + Math.sin(this.pulseTime * 2 + p.phase) * 14) * dt;
      p.gfx.y += p.vy * dt;
      if (p.gfx.x > MAP_W + 10) p.gfx.x = -10;
      if (p.gfx.x < -10) p.gfx.x = MAP_W + 10;
      if (p.gfx.y > MAP_H + 10) p.gfx.y = -10;
      if (p.gfx.y < -10) p.gfx.y = MAP_H + 10;
    }
  }
}
