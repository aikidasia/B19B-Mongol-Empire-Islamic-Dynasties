import Phaser from 'phaser';
import { COMMAND_TENT_POS } from '../data/campaignData';
import { TacticalSimulation } from '../systems/simulation';
import { BannerState, RivalState } from '../types';

interface BannerVisual {
  container: Phaser.GameObjects.Container;
  shadow: Phaser.GameObjects.Rectangle;
  cardBg: Phaser.GameObjects.Rectangle;
  selRing: Phaser.GameObjects.Rectangle;
  windowRing: Phaser.GameObjects.Rectangle;
  emblem: Phaser.GameObjects.Image;
  nameText: Phaser.GameObjects.Text;
  orderBadge: Phaser.GameObjects.Text;
  cohesionFill: Phaser.GameObjects.Rectangle;
  commsFill: Phaser.GameObjects.Rectangle;
  warnIcon: Phaser.GameObjects.Text;
}

interface RivalVisual {
  container: Phaser.GameObjects.Container;
  cardBg: Phaser.GameObjects.Rectangle;
  emblem: Phaser.GameObjects.Image;
  nameText: Phaser.GameObjects.Text;
  strengthFill: Phaser.GameObjects.Rectangle;
}

const FACTION_COLORS: Record<string, { fill: number; border: number }> = {
  polish: { fill: 0x8f1e24, border: 0xf0c75e },
  lithuanian: { fill: 0xa63a1e, border: 0xf7d266 },
  allied: { fill: 0x224c80, border: 0xe6c15c },
};

export class BattleScene extends Phaser.Scene {
  private sim!: TacticalSimulation;
  private onStateChanged?: () => void;

  private mapImage!: Phaser.GameObjects.Image;
  private routeGfx!: Phaser.GameObjects.Graphics;
  private fogGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private tentSprite!: Phaser.GameObjects.Image;
  private tentLabel!: Phaser.GameObjects.Text;

  private bannerVisuals = new Map<string, BannerVisual>();
  private rivalVisuals = new Map<string, RivalVisual>();
  private courierSprites = new Map<number, Phaser.GameObjects.Image>();
  private calloutTexts = new Map<number, Phaser.GameObjects.Text>();

  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private mapScale = 1;
  private pulseTime = 0;

  constructor() {
    super({ key: 'BattleScene' });
  }

  init(data: { sim: TacticalSimulation; onStateChanged?: () => void }): void {
    this.sim = data.sim;
    this.onStateChanged = data.onStateChanged;
    this.bannerVisuals.clear();
    this.rivalVisuals.clear();
    this.courierSprites.clear();
    this.calloutTexts.clear();
    this.pulseTime = 0;
  }

  preload(): void {
    this.load.image('grunwald_map', 'assets/backgrounds/grunwald_map.png');
    this.load.image('command_tent', 'assets/sprites/command_tent.png');
    this.load.image('courier_horse', 'assets/sprites/courier_horse.png');
    this.load.image('emblem_polish', 'assets/sprites/emblem_polish.png');
    this.load.image('emblem_lithuanian', 'assets/sprites/emblem_lithuanian.png');
    this.load.image('emblem_allied', 'assets/sprites/emblem_allied.png');
    this.load.image('emblem_rival', 'assets/sprites/emblem_rival.png');
  }

  create(): void {
    // Background map image
    this.mapImage = this.add.image(0, 0, 'grunwald_map').setOrigin(0.5, 0.5).setDepth(0);

    // Supply road graphics layer
    this.routeGfx = this.add.graphics().setDepth(2);

    // FX graphics (clash arrows, horse pips, dash trails)
    this.fxGfx = this.add.graphics().setDepth(4);

    // Royal Command Tent
    this.tentSprite = this.add.image(0, 0, 'command_tent').setDepth(6);
    this.tentLabel = this.add
      .text(0, 0, 'ROYAL COMMAND', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        color: '#f5ebd6',
        backgroundColor: 'rgba(24,30,27,0.84)',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5, 0)
      .setDepth(7);

    // Create Allied Banner unit blocks
    for (const banner of this.sim.banners) {
      this.createBannerVisual(banner);
    }

    // Create Rival Order unit blocks
    for (const rival of this.sim.rivals) {
      this.createRivalVisual(rival);
    }

    // Morning Fog layer sits above units so fog genuinely obscures northern rivals
    this.fogGfx = this.add.graphics().setDepth(18);

    // Initial responsive layout
    this.layoutForViewport(this.scale.width, this.scale.height);

    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutForViewport(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);
    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
    });
  }

  private createBannerVisual(banner: BannerState): void {
    const palette = FACTION_COLORS[banner.faction] || FACTION_COLORS.polish;
    const container = this.add.container(0, 0).setDepth(10);

    const w = 148;
    const h = 58;

    const shadow = this.add.rectangle(3, 5, w, h, 0x000000, 0.42);
    const windowRing = this.add
      .rectangle(0, 0, w + 14, h + 14, 0xffd86b, 0)
      .setStrokeStyle(3.5, 0xffd86b, 1)
      .setVisible(false);
    const selRing = this.add
      .rectangle(0, 0, w + 8, h + 8, 0xffffff, 0)
      .setStrokeStyle(3, 0xfff5cc, 1)
      .setVisible(false);
    const cardBg = this.add
      .rectangle(0, 0, w, h, palette.fill, 0.94)
      .setStrokeStyle(2.5, palette.border, 1);

    const emblem = this.add.image(-w / 2 + 23, 0, banner.emblemKey).setDisplaySize(38, 42);

    const nameText = this.add
      .text(-w / 2 + 46, -21, banner.shortName, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#fff7e6',
      })
      .setOrigin(0, 0);

    const orderBadge = this.add
      .text(-w / 2 + 46, -5, banner.order, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '10px',
        color: '#ffe07d',
        backgroundColor: 'rgba(18,22,19,0.72)',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0, 0);

    // Cohesion bar (green/red)
    const barX = -w / 2 + 46;
    const barW = 90;
    const cohBg = this.add.rectangle(barX, 13, barW, 5, 0x161a18, 0.85).setOrigin(0, 0.5);
    const cohesionFill = this.add.rectangle(barX, 13, barW, 5, 0x6ce37e, 1).setOrigin(0, 0.5);

    // Comms / Signal bar (gold)
    const comBg = this.add.rectangle(barX, 21, barW, 4, 0x161a18, 0.85).setOrigin(0, 0.5);
    const commsFill = this.add.rectangle(barX, 21, barW, 4, 0xf2c864, 1).setOrigin(0, 0.5);

    const warnIcon = this.add
      .text(w / 2 - 4, -h / 2 - 4, '!', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '14px',
        color: '#ffffff',
        backgroundColor: '#d92b2b',
        padding: { x: 5, y: 1 },
      })
      .setOrigin(0.5, 0.5)
      .setVisible(false);

    container.add([shadow, windowRing, selRing, cardBg, emblem, nameText, orderBadge, cohBg, cohesionFill, comBg, commsFill, warnIcon]);
    container.setSize(w + 12, h + 12);
    container.setInteractive({ useHandCursor: true });
    container.on('pointerdown', () => {
      this.sim.selectBanner(banner.id);
      this.onStateChanged?.();
    });

    this.bannerVisuals.set(banner.id, {
      container,
      shadow,
      cardBg,
      selRing,
      windowRing,
      emblem,
      nameText,
      orderBadge,
      cohesionFill,
      commsFill,
      warnIcon,
    });
  }

  private createRivalVisual(rival: RivalState): void {
    const container = this.add.container(0, 0).setDepth(9);
    const w = 132;
    const h = 48;

    const shadow = this.add.rectangle(3, 4, w, h, 0x000000, 0.42);
    const cardBg = this.add
      .rectangle(0, 0, w, h, 0xeae5d9, 0.95)
      .setStrokeStyle(2.5, 0x25282a, 1);

    const emblem = this.add.image(-w / 2 + 20, 0, 'emblem_rival').setDisplaySize(32, 36);
    const nameText = this.add
      .text(-w / 2 + 40, -14, rival.name.replace('Order ', ''), {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11.5px',
        fontStyle: 'bold',
        color: '#1e1c1a',
      })
      .setOrigin(0, 0);

    const barX = -w / 2 + 40;
    const barW = 80;
    const bg = this.add.rectangle(barX, 10, barW, 5, 0x2b2b2b, 0.65).setOrigin(0, 0.5);
    const strengthFill = this.add.rectangle(barX, 10, barW, 5, 0x2c3035, 1).setOrigin(0, 0.5);

    container.add([shadow, cardBg, emblem, nameText, bg, strengthFill]);
    this.rivalVisuals.set(rival.id, {
      container,
      cardBg,
      emblem,
      nameText,
      strengthFill,
    });
  }

  private layoutForViewport(vw: number, vh: number): void {
    // Keep top/bottom safe margins so DOM HUD bars never cover the battlefield
    const isPortrait = vh > vw;
    const topPad = isPortrait ? 154 : 108;
    const bottomPad = isPortrait ? 150 : 88;
    const availW = Math.max(320, vw);
    const availH = Math.max(240, vh - topPad - bottomPad);

    // Map background fills the entire canvas cleanly (cover)
    const coverScale = Math.max(vw / 2048, vh / 1024);
    this.mapImage.setPosition(vw / 2, vh / 2);
    this.mapImage.setDisplaySize(2048 * coverScale, 1024 * coverScale);

    // Tactical playfield bounds stay inside the safe area
    const playW = isPortrait ? availW * 0.94 : Math.min(availW * 0.94, availH * 2.05);
    const playH = isPortrait ? Math.min(availH * 0.95, playW * 1.18) : Math.min(availH * 0.96, playW * 0.60);
    this.mapRect = {
      x: (vw - playW) / 2,
      y: topPad + (availH - playH) / 2,
      w: playW,
      h: playH,
    };

    // Scale unit blocks smoothly for phones vs desktop
    this.mapScale = isPortrait
      ? Phaser.Math.Clamp(playW / 690, 0.50, 0.72)
      : Phaser.Math.Clamp(Math.min(playW / 1120, playH / 540), 0.58, 1.0);

    const tentScreen = this.toScreen(COMMAND_TENT_POS.x, COMMAND_TENT_POS.y);
    const tentSize = Math.round(76 * this.mapScale);
    this.tentSprite.setPosition(tentScreen.x, tentScreen.y).setDisplaySize(tentSize, tentSize);
    this.tentLabel.setPosition(tentScreen.x, tentScreen.y + tentSize * 0.44).setScale(Math.max(0.8, this.mapScale));
  }

  private toScreen(nx: number, ny: number): { x: number; y: number } {
    return {
      x: this.mapRect.x + nx * this.mapRect.w,
      y: this.mapRect.y + ny * this.mapRect.h,
    };
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.pulseTime += dt;

    this.sim.step(dt);
    this.renderRoutesAndFx();
    this.renderBanners();
    this.renderRivals();
    this.renderCouriers();
    this.renderFog();
    this.renderCallouts();

    this.onStateChanged?.();
  }

  private renderRoutesAndFx(): void {
    this.routeGfx.clear();
    this.fxGfx.clear();

    // Draw terrain-coded supply lines from Command Tent to each Allied Banner
    for (const banner of this.sim.banners) {
      if (banner.routed) continue;
      const isSelected = this.sim.selectedBannerId === banner.id;
      const lineColor =
        banner.terrain === 'marsh' ? 0x56a39a : banner.terrain === 'woods' ? 0x9ac476 : 0xf0d692;
      const alpha = isSelected ? 0.9 : 0.42;
      const width = isSelected ? 4 * this.mapScale : 2.5 * this.mapScale;

      this.routeGfx.lineStyle(width, lineColor, alpha);
      this.routeGfx.beginPath();
      banner.waypoints.forEach((wp, idx) => {
        const pt = this.toScreen(wp.x, wp.y);
        if (idx === 0) this.routeGfx.moveTo(pt.x, pt.y);
        else this.routeGfx.lineTo(pt.x, pt.y);
      });
      this.routeGfx.strokePath();

      // Marsh bottleneck indicator dot on flank routes
      if (banner.terrain === 'marsh') {
        const mid = this.toScreen(banner.waypoints[2].x, banner.waypoints[2].y);
        this.routeGfx.fillStyle(0x284d48, 0.85);
        this.routeGfx.fillCircle(mid.x, mid.y, 7 * this.mapScale);
        this.routeGfx.lineStyle(1.5, 0x8ad6cb, 0.9);
        this.routeGfx.strokeCircle(mid.x, mid.y, 7 * this.mapScale);
      }
    }

    // Draw combat engagement lines between active rivals and target banners
    for (const r of this.sim.rivals) {
      if (!r.active || r.routed || r.hiddenInFog) continue;
      const target = this.sim.banners.find((b) => b.id === r.targetBannerId && !b.routed);
      if (!target || !target.engaged) continue;
      const p1 = this.toScreen(r.pos.x, r.pos.y);
      const p2 = this.toScreen(target.position.x, target.position.y + target.offsetY);
      const pulse = 0.45 + 0.35 * Math.sin(this.pulseTime * 9);
      this.fxGfx.lineStyle(3 * this.mapScale, 0xf25c54, pulse);
      this.fxGfx.beginPath();
      this.fxGfx.moveTo(p1.x, p1.y);
      this.fxGfx.lineTo(p2.x, p2.y);
      this.fxGfx.strokePath();
    }

    // Draw available courier horse pips beside Command Tent
    const tentPt = this.toScreen(COMMAND_TENT_POS.x, COMMAND_TENT_POS.y);
    const avail = this.sim.getAvailableCouriers();
    const total = this.sim.maxCouriers;
    for (let i = 0; i < total; i++) {
      const ox = (i - (total - 1) / 2) * 16 * this.mapScale;
      const oy = -42 * this.mapScale;
      const ready = i < avail;
      this.fxGfx.fillStyle(ready ? 0xf2c864 : 0x3b3a36, ready ? 1 : 0.65);
      this.fxGfx.fillCircle(tentPt.x + ox, tentPt.y + oy, 5.5 * this.mapScale);
      this.fxGfx.lineStyle(1.5, 0x1a1714, 0.9);
      this.fxGfx.strokeCircle(tentPt.x + ox, tentPt.y + oy, 5.5 * this.mapScale);
    }
  }

  private renderBanners(): void {
    const win = this.sim.activeWindow;
    const pulse = 0.65 + 0.35 * Math.sin(this.pulseTime * 6.5);

    for (const b of this.sim.banners) {
      const vis = this.bannerVisuals.get(b.id);
      if (!vis) continue;
      const pos = this.toScreen(b.position.x, b.position.y + b.offsetY);
      vis.container.setPosition(pos.x, pos.y);
      vis.container.setScale(this.mapScale);

      if (b.routed) {
        vis.container.setAlpha(0.35);
        vis.orderBadge.setText('ROUTED');
        vis.selRing.setVisible(false);
        vis.windowRing.setVisible(false);
        vis.warnIcon.setVisible(false);
        continue;
      }

      vis.container.setAlpha(1);
      vis.selRing.setVisible(this.sim.selectedBannerId === b.id);

      const isWindowTarget = Boolean(win && win.bannerId === b.id && !win.completed && !win.failed);
      vis.windowRing.setVisible(isWindowTarget);
      if (isWindowTarget) {
        vis.windowRing.setAlpha(pulse);
      }

      vis.orderBadge.setText(b.order);
      vis.cohesionFill.setDisplaySize(Math.max(1, 90 * (b.cohesion / 100)), 5);
      vis.cohesionFill.setFillStyle(b.cohesion > 45 ? 0x6ce37e : b.cohesion > 24 ? 0xf2c864 : 0xf05a5a);

      vis.commsFill.setDisplaySize(Math.max(1, 90 * (b.comms / 100)), 4);
      vis.commsFill.setFillStyle(b.comms > 30 ? 0xf2c864 : 0xf05a5a);

      const lowCommsOrHp = b.comms < 28 || b.cohesion < 35;
      vis.warnIcon.setVisible(lowCommsOrHp);
      if (lowCommsOrHp) {
        vis.warnIcon.setScale(0.9 + 0.18 * pulse);
      }

      if (b.lastOrderFlash > 0) {
        vis.cardBg.setStrokeStyle(3.5, 0xffffff, 1);
      } else {
        const palette = FACTION_COLORS[b.faction] || FACTION_COLORS.polish;
        vis.cardBg.setStrokeStyle(2.5, palette.border, 1);
      }
    }
  }

  private renderRivals(): void {
    for (const r of this.sim.rivals) {
      const vis = this.rivalVisuals.get(r.id);
      if (!vis) continue;
      if (!r.active || r.routed) {
        vis.container.setVisible(false);
        continue;
      }
      vis.container.setVisible(true);
      const pos = this.toScreen(r.pos.x, r.pos.y);
      vis.container.setPosition(pos.x, pos.y);
      vis.container.setScale(this.mapScale);
      vis.container.setAlpha(r.hiddenInFog ? 0.14 : 1);
      vis.strengthFill.setDisplaySize(Math.max(1, 80 * (r.strength / 100)), 5);
      vis.cardBg.setFillStyle(r.damageFlash > 0.2 ? 0xf5b5b0 : 0xeae5d9, 0.95);
    }
  }

  private renderCouriers(): void {
    const activeIds = new Set<number>();
    for (const c of this.sim.couriers) {
      activeIds.add(c.id);
      let sprite = this.courierSprites.get(c.id);
      if (!sprite) {
        sprite = this.add.image(0, 0, 'courier_horse').setDepth(14);
        this.courierSprites.set(c.id, sprite);
      }
      const pos = this.toScreen(c.pos.x, c.pos.y);
      const bob = Math.sin(this.pulseTime * (c.dashing ? 22 : 13) + c.id) * 3 * this.mapScale;
      const size = Math.round(54 * this.mapScale);
      sprite.setPosition(pos.x, pos.y + bob);
      sprite.setDisplaySize(size, size);
      sprite.setFlipX(!c.facingRight);

      if (c.dashing) {
        sprite.setTint(0xffe9a6);
        this.fxGfx.fillStyle(0xffd86b, 0.55);
        this.fxGfx.fillCircle(pos.x + (c.facingRight ? -18 : 18) * this.mapScale, pos.y + 8 * this.mapScale, 7 * this.mapScale);
      } else {
        sprite.clearTint();
      }
    }

    for (const [id, sprite] of this.courierSprites.entries()) {
      if (!activeIds.has(id)) {
        sprite.destroy();
        this.courierSprites.delete(id);
      }
    }
  }

  private renderFog(): void {
    this.fogGfx.clear();
    for (const fog of this.sim.fogBanks) {
      const c = this.toScreen(fog.x, fog.y);
      const rx = fog.rx * this.mapRect.w;
      const ry = fog.ry * this.mapRect.h;

      // Soft multi-layered morning mist cloud
      this.fogGfx.fillStyle(0xdce6df, fog.alpha * 0.45);
      this.fogGfx.fillEllipse(c.x, c.y, rx * 2.1, ry * 2.1);
      this.fogGfx.fillStyle(0xeaf2ec, fog.alpha * 0.65);
      this.fogGfx.fillEllipse(c.x - rx * 0.25, c.y - ry * 0.12, rx * 1.4, ry * 1.35);
      this.fogGfx.fillEllipse(c.x + rx * 0.28, c.y + ry * 0.1, rx * 1.35, ry * 1.25);
    }
  }

  private renderCallouts(): void {
    const activeIds = new Set<number>();
    for (const callout of this.sim.callouts) {
      activeIds.add(callout.id);
      let txt = this.calloutTexts.get(callout.id);
      if (!txt) {
        txt = this.add
          .text(0, 0, callout.text, {
            fontFamily: 'SpaceMono, monospace',
            fontSize: '13px',
            color: callout.color,
            backgroundColor: 'rgba(18,22,19,0.82)',
            padding: { x: 6, y: 3 },
          })
          .setOrigin(0.5, 0.5)
          .setDepth(24);
        this.calloutTexts.set(callout.id, txt);
      }
      const pos = this.toScreen(callout.x, callout.y);
      const progress = callout.age / callout.maxAge;
      txt.setPosition(pos.x, pos.y - progress * 30 * this.mapScale);
      txt.setAlpha(1 - Math.pow(progress, 2));
      txt.setScale(Math.max(0.85, this.mapScale));
    }

    for (const [id, txt] of this.calloutTexts.entries()) {
      if (!activeIds.has(id)) {
        txt.destroy();
        this.calloutTexts.delete(id);
      }
    }
  }
}
