import Phaser from 'phaser';
import {
  CONVERGENCE_POINT,
  getColumnPosition,
  RIVER_BOOMS,
  RIVER_FORTRESSES,
} from '../data/campaignData';
import { CampaignEngine } from '../simulation/CampaignEngine';
import { CampaignSnapshot, ColumnId, Vec2 } from '../types';

interface ColumnVisual {
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Graphics;
  sprite: Phaser.GameObjects.Image;
  badgeBg: Phaser.GameObjects.Graphics;
  label: Phaser.GameObjects.Text;
  targetX: number;
  targetY: number;
}

interface OasisVisual {
  container: Phaser.GameObjects.Container;
  ripple: Phaser.GameObjects.Arc;
  sprite: Phaser.GameObjects.Image;
  label: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private engine!: CampaignEngine;
  private snapshot!: CampaignSnapshot;

  private mapImage!: Phaser.GameObjects.Image;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private boomGraphics!: Phaser.GameObjects.Graphics;
  private stormGraphics!: Phaser.GameObjects.Graphics;
  private convergenceGlow!: Phaser.GameObjects.Arc;
  private convergenceLabel!: Phaser.GameObjects.Text;
  private compassRose!: Phaser.GameObjects.Image;

  private columnVisuals = new Map<ColumnId, ColumnVisual>();
  private oasisVisuals = new Map<string, OasisVisual>();
  private patrolSprites = new Map<string, Phaser.GameObjects.Container>();
  private dispatchSprites = new Map<string, Phaser.GameObjects.Image>();
  private fortressSprites: Phaser.GameObjects.Container[] = [];

  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private elapsed = 0;

  private onEngineChange = (snap: CampaignSnapshot) => {
    this.snapshot = snap;
    this.syncVisuals(false);
  };

  private onWaterRefill = (payload: { columnId: ColumnId; oasisId: string; amount: number }) => {
    const oasis = this.snapshot?.oases.find((o) => o.id === payload.oasisId);
    if (!oasis) return;
    const p = this.toScreen(oasis.pos);
    const txt = this.add
      .text(p.x, p.y - 24, `+${payload.amount} Water`, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '13px',
        color: '#8CE7FF',
        stroke: '#122644',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(60);

    this.tweens.add({
      targets: txt,
      y: p.y - 58,
      alpha: 0,
      duration: 1100,
      ease: 'Cubic.Out',
      onComplete: () => txt.destroy(),
    });
  };

  private onResize = () => {
    this.updateLayout();
    this.syncVisuals(true);
  };

  constructor() {
    super('MapScene');
  }

  public bindEngine(engine: CampaignEngine): void {
    this.engine = engine;
  }

  public preload(): void {
    this.load.image('kyzylkum_map', 'assets/backgrounds/kyzylkum_map.png');
    this.load.image('column_marker', 'assets/sprites/column_marker.png');
    this.load.image('oasis_marker', 'assets/sprites/oasis_marker.png');
    this.load.image('fortress_river', 'assets/sprites/fortress_river.png');
    this.load.image('scout_rider', 'assets/sprites/scout_rider.png');
    this.load.image('patrol_marker', 'assets/sprites/patrol_marker.png');
    this.load.image('compass_rose', 'assets/sprites/compass_rose.png');
  }

  public create(): void {
    if (!this.engine) {
      throw new Error('MapScene requires CampaignEngine bound before boot');
    }
    this.snapshot = this.engine.getSnapshot();

    // Base map image
    this.mapImage = this.add.image(0, 0, 'kyzylkum_map').setOrigin(0, 0).setDepth(0);

    // Vector layers for routes, iron river booms, and sandstorms
    this.routeGraphics = this.add.graphics().setDepth(10);
    this.boomGraphics = this.add.graphics().setDepth(15);
    this.stormGraphics = this.add.graphics().setDepth(42);

    // Convergence Crossing Beacon
    this.convergenceGlow = this.add
      .circle(0, 0, 26, 0xd4af37, 0.28)
      .setStrokeStyle(3, 0xfff0b8, 0.95)
      .setDepth(18);

    this.convergenceLabel = this.add
      .text(0, 0, 'CONVERGENCE\nCROSSING', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '11px',
        color: '#FFF6D8',
        backgroundColor: '#122644',
        padding: { x: 6, y: 3 },
        align: 'center',
      })
      .setOrigin(0.5, 0)
      .setDepth(28);

    // River Fortresses (interactive to show River Boom info)
    this.fortressSprites = [];
    for (const fort of RIVER_FORTRESSES) {
      const c = this.add.container(0, 0).setDepth(22);
      const img = this.add
        .image(0, 0, 'fortress_river')
        .setScale(fort.main ? 0.3 : 0.21)
        .setInteractive({ useHandCursor: true });
      img.on('pointerdown', () => {
        if (this.snapshot.screen === 'playing') {
          this.engine.triggerConceptPopup('river_boom', true);
        }
      });
      const lbl = this.add
        .text(0, fort.main ? 36 : 26, fort.name, {
          fontFamily: 'Spectral, serif',
          fontStyle: 'bold',
          fontSize: fort.main ? '12px' : '11px',
          color: '#FFF4D4',
          stroke: '#122644',
          strokeThickness: 3,
        })
        .setOrigin(0.5, 0);
      c.add([img, lbl]);
      c.setData('pos', fort.pos);
      this.fortressSprites.push(c);
    }

    // Oases
    this.oasisVisuals.clear();
    for (const oasis of this.snapshot.oases) {
      const c = this.add.container(0, 0).setDepth(24);
      const ripple = this.add
        .circle(0, 2, 22, 0x47b5ff, 0.2)
        .setStrokeStyle(2, 0x7ad7ff, 0.75);
      const sprite = this.add
        .image(0, 0, 'oasis_marker')
        .setScale(0.21)
        .setInteractive({ useHandCursor: true });
      sprite.on('pointerdown', () => {
        if (this.snapshot.screen === 'playing') {
          this.engine.selectColumn(oasis.columnId);
        }
      });
      const label = this.add
        .text(0, 22, '', {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '10px',
          color: '#E6F9FF',
          backgroundColor: 'rgba(18,38,68,0.85)',
          padding: { x: 4, y: 2 },
        })
        .setOrigin(0.5, 0);
      c.add([ripple, sprite, label]);
      this.oasisVisuals.set(oasis.id, { container: c, ripple, sprite, label });
    }

    // Border Patrols
    this.patrolSprites.clear();
    for (const patrol of this.snapshot.patrols) {
      const c = this.add.container(0, 0).setDepth(30);
      const aura = this.add
        .circle(0, 0, 24, 0xb83227, 0.16)
        .setStrokeStyle(1.5, 0xff7b6e, 0.65);
      const img = this.add
        .image(0, 0, 'patrol_marker')
        .setScale(0.17)
        .setInteractive({ useHandCursor: true });
      img.on('pointerdown', () => {
        if (this.snapshot.screen === 'playing') {
          this.engine.triggerConceptPopup('border_patrol', true);
        }
      });
      c.add([aura, img]);
      this.patrolSprites.set(patrol.id, c);
    }

    // Three Independent Columns
    this.columnVisuals.clear();
    for (const col of this.snapshot.columns) {
      const c = this.add.container(0, 0).setDepth(35);
      const ring = this.add.graphics();
      const sprite = this.add
        .image(0, 0, 'column_marker')
        .setScale(0.22)
        .setInteractive({ useHandCursor: true });
      sprite.on('pointerdown', () => {
        if (this.snapshot.screen === 'playing') {
          this.engine.selectColumn(col.id);
        }
      });
      const badgeBg = this.add.graphics();
      const label = this.add
        .text(0, 27, col.shortName, {
          fontFamily: 'SpaceMono, monospace',
          fontSize: '11px',
          color: '#FFF7E2',
          stroke: '#122644',
          strokeThickness: 3,
        })
        .setOrigin(0.5, 0);

      c.add([ring, sprite, badgeBg, label]);
      this.columnVisuals.set(col.id, {
        container: c,
        ring,
        sprite,
        badgeBg,
        label,
        targetX: 0,
        targetY: 0,
      });
    }

    // Ornate Compass Rose in bottom-left of map play area
    this.compassRose = this.add
      .image(0, 0, 'compass_rose')
      .setScale(0.32)
      .setAlpha(0.88)
      .setDepth(20);

    // Subscribe to engine & resize events
    this.engine.on('change', this.onEngineChange);
    this.engine.on('waterRefill', this.onWaterRefill);
    this.scale.on('resize', this.onResize);

    this.events.once('shutdown', () => {
      this.engine.off('change', this.onEngineChange);
      this.engine.off('waterRefill', this.onWaterRefill);
      this.scale.off('resize', this.onResize);
    });

    this.updateLayout();
    this.syncVisuals(true);
  }

  private updateLayout(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    // Reserve top & bottom HUD bands so the playable map sits cleanly in view
    const isShort = h < 480;
    const isNarrow = w < 720;
    const topMargin = isShort ? 44 : 56;
    const bottomMargin = isShort ? 104 : isNarrow ? 166 : 148;

    const availW = Math.max(320, w);
    const availH = Math.max(180, h - topMargin - bottomMargin);

    // Cover full canvas with map background while keeping normalized play coordinates inside visible area
    const mapAspect = 2048 / 1024;
    let bgW = w;
    let bgH = bgW / mapAspect;
    if (bgH < h) {
      bgH = h;
      bgW = bgH * mapAspect;
    }
    this.mapImage.setDisplaySize(bgW, bgH);
    this.mapImage.setPosition((w - bgW) * 0.5, (h - bgH) * 0.5);

    // Playable map coordinate box (keeps routes/oases/river inside visible window above timeline)
    const padX = Math.max(18, availW * 0.025);
    const padY = Math.max(10, availH * 0.04);
    this.mapRect = {
      x: padX,
      y: topMargin + padY,
      w: availW - padX * 2,
      h: availH - padY * 2,
    };

    // Position compass rose cleanly in lower-left of visible map
    const compassScale = Math.min(0.34, Math.max(0.18, Math.min(availW, availH) / 1400));
    this.compassRose
      .setScale(compassScale)
      .setPosition(this.mapRect.x + 42, this.mapRect.y + this.mapRect.h - 36);

    // Position convergence marker
    const conv = this.toScreen(CONVERGENCE_POINT);
    this.convergenceGlow.setPosition(conv.x, conv.y);
    this.convergenceLabel.setPosition(conv.x, conv.y + 24);

    // Position fortresses
    const fortScaleFactor = Math.min(1, Math.max(0.62, availW / 1100));
    for (const c of this.fortressSprites) {
      const pos = c.getData('pos') as Vec2;
      const p = this.toScreen(pos);
      c.setPosition(p.x, p.y).setScale(fortScaleFactor);
    }
  }

  private toScreen(v: Vec2): { x: number; y: number } {
    return {
      x: this.mapRect.x + v.x * this.mapRect.w,
      y: this.mapRect.y + v.y * this.mapRect.h,
    };
  }

  private syncVisuals(snapImmediate: boolean): void {
    if (!this.snapshot) return;

    const unitScale = Math.min(1, Math.max(0.68, this.mapRect.w / 1080));

    // 1. Draw desert routes
    this.routeGraphics.clear();
    for (const col of this.snapshot.columns) {
      const isSelected = col.id === this.snapshot.selectedColumnId;
      const pts = col.waypoints.map((wp) => this.toScreen(wp));

      // Base dashed parchment-ink route
      this.routeGraphics.lineStyle(isSelected ? 4 : 2.5, 0x1a365d, isSelected ? 0.85 : 0.45);
      this.drawDashedPath(this.routeGraphics, pts, 10, 7);

      // Colored highlight along route
      this.routeGraphics.lineStyle(isSelected ? 3 : 2, col.colorHex, isSelected ? 0.95 : 0.65);
      this.drawDashedPath(this.routeGraphics, pts, 8, 9);
    }

    // 2. Draw River Booms & Iron Chain Barriers across the river
    this.boomGraphics.clear();
    for (const boom of RIVER_BOOMS) {
      const a = this.toScreen(boom.a);
      const b = this.toScreen(boom.b);
      this.boomGraphics.lineStyle(6, 0x24190e, 0.9);
      this.boomGraphics.lineBetween(a.x, a.y, b.x, b.y);
      this.boomGraphics.lineStyle(3, 0xd4af37, 0.95);
      this.drawDashedPath(this.boomGraphics, [a, b], 7, 5);
      // Anchor posts
      this.boomGraphics.fillStyle(0xb83227, 1);
      this.boomGraphics.fillCircle(a.x, a.y, 5);
      this.boomGraphics.fillCircle(b.x, b.y, 5);
    }

    // 3. Update Oases
    for (const oasis of this.snapshot.oases) {
      const vis = this.oasisVisuals.get(oasis.id);
      if (!vis) continue;
      const p = this.toScreen(oasis.pos);
      vis.container.setPosition(p.x, p.y).setScale(unitScale);
      const waterText = oasis.scouted
        ? `${Math.round(oasis.remainingWater)}w`
        : '?w';
      vis.label.setText(`${oasis.name.split(' ')[0]} ${waterText}`);
      vis.sprite.setAlpha(oasis.remainingWater > 0 ? 1 : 0.45);
      vis.ripple.setVisible(oasis.remainingWater > 0);
    }

    // 4. Update Border Patrols
    for (const patrol of this.snapshot.patrols) {
      const c = this.patrolSprites.get(patrol.id);
      if (!c) continue;
      const p = this.toScreen(patrol.pos);
      if (snapImmediate) {
        c.setPosition(p.x, p.y).setScale(unitScale);
      } else {
        c.setScale(unitScale);
        this.tweens.add({
          targets: c,
          x: p.x,
          y: p.y,
          duration: 420,
          ease: 'Sine.InOut',
        });
      }
    }

    // 5. Update Columns
    for (const col of this.snapshot.columns) {
      const vis = this.columnVisuals.get(col.id);
      if (!vis) continue;
      const p = this.toScreen(getColumnPosition(col));
      vis.targetX = p.x;
      vis.targetY = p.y;
      vis.container.setScale(unitScale);

      if (snapImmediate) {
        vis.container.setPosition(p.x, p.y);
      } else {
        this.tweens.add({
          targets: vis.container,
          x: p.x,
          y: p.y,
          duration: 460,
          ease: 'Cubic.Out',
        });
      }

      const isSelected = col.id === this.snapshot.selectedColumnId;
      vis.ring.clear();
      if (isSelected) {
        vis.ring.lineStyle(4, 0xfff3c4, 0.98);
        vis.ring.strokeCircle(0, 0, 32);
      }
      vis.ring.lineStyle(3, col.colorHex, 0.95);
      vis.ring.strokeCircle(0, 0, 27);

      const waterColor = col.water < 30 ? '#FF8E82' : '#9EE8FF';
      vis.label.setText(`${col.shortName} ${Math.round(col.water)}%`);
      vis.label.setColor(waterColor);
    }

    // 6. Update Active Scout Dispatch Riders
    const activeIds = new Set<string>();
    for (const disp of this.snapshot.dispatches) {
      if (disp.status !== 'en_route') continue;
      activeIds.add(disp.id);
      let rider = this.dispatchSprites.get(disp.id);
      const from = this.toScreen(disp.fromPos);
      const to = this.toScreen(disp.toPos);
      if (!rider) {
        rider = this.add.image(from.x, from.y, 'scout_rider').setDepth(40);
        this.dispatchSprites.set(disp.id, rider);
      }
      rider.setScale(0.2 * unitScale);
      rider.setFlipX(to.x < from.x);
      this.tweens.add({
        targets: rider,
        x: (from.x + to.x) * 0.5,
        y: (from.y + to.y) * 0.5,
        duration: 500,
        ease: 'Quad.Out',
      });
    }
    for (const [id, spr] of this.dispatchSprites.entries()) {
      if (!activeIds.has(id)) {
        spr.destroy();
        this.dispatchSprites.delete(id);
      }
    }
  }

  private drawDashedPath(
    g: Phaser.GameObjects.Graphics,
    pts: Array<{ x: number; y: number }>,
    dashLen: number,
    gapLen: number
  ): void {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 0.1) continue;
      const ux = dx / dist;
      const uy = dy / dist;
      let cursor = 0;
      while (cursor < dist) {
        const end = Math.min(dist, cursor + dashLen);
        g.lineBetween(a.x + ux * cursor, a.y + uy * cursor, a.x + ux * end, a.y + uy * end);
        cursor += dashLen + gapLen;
      }
    }
  }

  public update(_time: number, delta: number): void {
    this.elapsed += delta * 0.001;

    // Gentle pulse on Convergence Crossing beacon
    const pulse = 1 + Math.sin(this.elapsed * 3.0) * 0.1;
    this.convergenceGlow.setScale(pulse);

    // Subtle oasis ripple animation
    for (const vis of this.oasisVisuals.values()) {
      if (vis.ripple.visible) {
        const s = 0.92 + Math.sin(this.elapsed * 2.4) * 0.12;
        vis.ripple.setScale(s);
      }
    }

    // Animated sandstorm clouds (warning or active)
    this.stormGraphics.clear();
    if (this.snapshot) {
      for (const storm of this.snapshot.sandstorms) {
        const isActive = this.snapshot.day >= storm.startDay && this.snapshot.day <= storm.endDay;
        const isWarning = this.snapshot.day === storm.warningDay;
        if (!isActive && !isWarning) continue;

        const c = this.toScreen(storm.center);
        const r = storm.radius * this.mapRect.w;
        const driftX = Math.sin(this.elapsed * 1.4) * 8;
        const driftY = Math.cos(this.elapsed * 1.1) * 5;

        this.stormGraphics.fillStyle(isActive ? 0xc97a1d : 0xe6c280, isActive ? 0.34 : 0.16);
        this.stormGraphics.fillCircle(c.x + driftX, c.y + driftY, r);
        this.stormGraphics.lineStyle(isActive ? 3 : 2, isActive ? 0xffb347 : 0xf4e4bc, isActive ? 0.85 : 0.6);
        this.stormGraphics.strokeCircle(c.x + driftX, c.y + driftY, r);

        if (isActive) {
          // Swirling inner dust arcs
          this.stormGraphics.lineStyle(2, 0xf4e4bc, 0.45);
          for (let k = 0; k < 3; k++) {
            const ang = this.elapsed * 1.8 + k * 2.1;
            const sr = r * (0.35 + k * 0.2);
            this.stormGraphics.beginPath();
            this.stormGraphics.arc(c.x + driftX, c.y + driftY, sr, ang, ang + 1.4);
            this.stormGraphics.strokePath();
          }
        }
      }
    }
  }
}
