import Phaser from 'phaser';
import { FloatTextEvent, HampiSimulation, LANDMARKS, samplePolyline } from '../sim';
import { AqueductId, RouteId, SimSnapshot } from '../types';

export type MapSelection =
  | { kind: 'site'; id: string }
  | { kind: 'aqueduct'; id: AqueductId }
  | { kind: 'road'; id: RouteId }
  | { kind: 'sluice' }
  | { kind: 'port' };

const WORLD_W = 2048;
const WORLD_H = 1024;

interface SiteVisual {
  id: string;
  basePlate: Phaser.GameObjects.Arc;
  sprite: Phaser.GameObjects.Image;
  label: Phaser.GameObjects.Text;
  badge: Phaser.GameObjects.Text;
}

interface TerraceVisual {
  id: AqueductId;
  sprite: Phaser.GameObjects.Sprite;
  label: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private sim!: HampiSimulation;
  private onSelect!: (sel: MapSelection) => void;

  private waterGfx!: Phaser.GameObjects.Graphics;
  private roadGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;

  private siteVisuals = new Map<string, SiteVisual>();
  private terraceVisuals = new Map<AqueductId, TerraceVisual>();
  private caravanSprites = new Map<number, Phaser.GameObjects.Image>();
  private aqueductBadges = new Map<AqueductId, Phaser.GameObjects.Text>();
  private roadBadges = new Map<RouteId, Phaser.GameObjects.Text>();

  private flowAnimTime = 0;
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;

  private boundResize?: (gameSize: Phaser.Structs.Size) => void;
  private boundFloatText?: (ev: FloatTextEvent) => void;
  private boundFocus?: (pt: { x: number; y: number }) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindController(sim: HampiSimulation, onSelect: (sel: MapSelection) => void): void {
    this.sim = sim;
    this.onSelect = onSelect;
  }

  preload(): void {
    this.load.image('hampi_map', 'assets/backgrounds/hampi_plateau_map.png');
    this.load.image('fortress_granary', 'assets/sprites/fortress_granary.png');
    this.load.image('stepwell', 'assets/sprites/stepwell.png');
    this.load.image('artisan_guild', 'assets/sprites/artisan_guild.png');
    this.load.image('temple_pavilion', 'assets/sprites/temple_pavilion.png');
    this.load.image('coastal_port', 'assets/sprites/coastal_port.png');
    this.load.image('caravan_token', 'assets/sprites/caravan_token.png');
    this.load.spritesheet('crop_terrace', 'assets/sprites/crop_terrace_states_2x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  create(): void {
    this.siteVisuals.clear();
    this.terraceVisuals.clear();
    this.caravanSprites.clear();
    this.aqueductBadges.clear();
    this.roadBadges.clear();
    this.flowAnimTime = 0;
    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;

    // 1. Background Granite-Ochre Deccan Plateau Map
    this.add.image(WORLD_W / 2, WORLD_H / 2, 'hampi_map').setDepth(0);

    // 2. Dynamic Graphics Layers (Roads, Aqueducts + Ripples, Weather/Festival FX)
    this.roadGfx = this.add.graphics().setDepth(2);
    this.waterGfx = this.add.graphics().setDepth(4);
    this.fxGfx = this.add.graphics().setDepth(40);

    const snap = this.sim.getSnapshot();

    // 3. Coastal Port Landmark
    const portImg = this.add
      .image(LANDMARKS.port.x, LANDMARKS.port.y, 'coastal_port')
      .setScale(0.68)
      .setDepth(14)
      .setInteractive({ useHandCursor: true });
    portImg.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: 'port' });
    });
    this.createMapLabel(LANDMARKS.port.x, LANDMARKS.port.y + 62, 'Coastal Port', 15);

    // 4. Tungabhadra Sluice Gate Interactive Marker
    const sluiceBtn = this.add
      .text(LANDMARKS.sluice.x, LANDMARKS.sluice.y, '🌊 River Sluice Gate', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '15px',
        color: '#e0f2fe',
        backgroundColor: '#0c4a6e',
        padding: { x: 10, y: 5 },
      })
      .setOrigin(0.5)
      .setDepth(25)
      .setInteractive({ useHandCursor: true });
    sluiceBtn.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: 'sluice' });
    });

    // 5. Crop Terraces (2-state spritesheet: frame 0 lush, frame 1 withered)
    for (const ter of snap.terraces) {
      const sp = this.add
        .sprite(ter.x, ter.y, 'crop_terrace', ter.withered ? 1 : 0)
        .setScale(0.62)
        .setDepth(10)
        .setInteractive({ useHandCursor: true });
      sp.on('pointerup', (pointer: Phaser.Input.Pointer) => {
        if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: 'aqueduct', id: ter.id });
      });
      const lbl = this.createMapLabel(ter.x, ter.y + 56, ter.name, 11);
      this.terraceVisuals.set(ter.id, { id: ter.id, sprite: sp, label: lbl });
    }

    // 6. Buildable / Upgradeable Sites
    for (const site of snap.sites) {
      const texKey =
        site.kind === 'stepwell'
          ? 'stepwell'
          : site.kind === 'fortress'
            ? 'fortress_granary'
            : site.kind === 'temple'
              ? 'temple_pavilion'
              : 'artisan_guild';

      const scale =
        site.kind === 'fortress'
          ? 0.78
          : site.kind === 'temple'
            ? 0.64
            : site.kind === 'guild'
              ? 0.66
              : 0.56;

      const basePlate = this.add
        .circle(site.x, site.y + 12, 42, 0xf4be49, 0.24)
        .setStrokeStyle(3, 0xfde68a, 0.9)
        .setDepth(11)
        .setInteractive({ useHandCursor: true });

      const sp = this.add
        .image(site.x, site.y, texKey)
        .setScale(scale)
        .setDepth(14)
        .setInteractive({ useHandCursor: true });

      const onTapSite = (pointer: Phaser.Input.Pointer) => {
        if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: 'site', id: site.id });
      };
      basePlate.on('pointerup', onTapSite);
      sp.on('pointerup', onTapSite);

      const lbl = this.createMapLabel(site.x, site.y + 56, site.name, 15);
      const badge = this.add
        .text(site.x, site.y - 44, '', {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '13px',
          color: '#fffbeb',
          backgroundColor: '#b45309',
          padding: { x: 7, y: 3 },
        })
        .setOrigin(0.5)
        .setDepth(24)
        .setInteractive({ useHandCursor: true });
      badge.on('pointerup', onTapSite);

      this.siteVisuals.set(site.id, { id: site.id, basePlate, sprite: sp, label: lbl, badge });
    }

    // 7. Interactive Aqueduct Alert Badges
    for (const aq of snap.aqueducts) {
      const mid = samplePolyline(aq.points, 0.52);
      const badge = this.add
        .text(mid.x, mid.y - 26, '', {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '14px',
          color: '#f0f9ff',
          backgroundColor: '#0369a1',
          padding: { x: 8, y: 4 },
        })
        .setOrigin(0.5)
        .setDepth(28)
        .setVisible(false)
        .setInteractive({ useHandCursor: true });
      badge.on('pointerup', (pointer: Phaser.Input.Pointer) => {
        if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: 'aqueduct', id: aq.id });
      });
      this.aqueductBadges.set(aq.id, badge);
    }

    // 8. Interactive Road Badges (for Paving / Rerouting)
    for (const rId of ['north', 'south'] as RouteId[]) {
      const road = snap.roads[rId];
      const pt = samplePolyline(road.points, 0.28);
      const badge = this.add
        .text(pt.x, pt.y - 24, '', {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '13px',
          color: '#fff7ed',
          backgroundColor: '#9a3412',
          padding: { x: 8, y: 4 },
        })
        .setOrigin(0.5)
        .setDepth(27)
        .setVisible(false)
        .setInteractive({ useHandCursor: true });
      badge.on('pointerup', (pointer: Phaser.Input.Pointer) => {
        if (this.canSelectFromPointer(pointer)) this.onSelect({ kind: 'road', id: rId });
      });
      this.roadBadges.set(rId, badge);
    }

    // 9. Camera Pan, Zoom, & Responsive Framing
    const cam = this.cameras.main;
    cam.setBounds(0, 0, WORLD_W, WORLD_H);
    this.fitCamera(this.scale.width, this.scale.height);

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartX = cam.scrollX;
      this.camStartY = cam.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!pointer.isDown) return;
      const dx = pointer.x - this.dragStartX;
      const dy = pointer.y - this.dragStartY;
      if (Math.hypot(dx, dy) > 8) {
        this.isDragging = true;
        cam.scrollX = this.camStartX - dx / cam.zoom;
        cam.scrollY = this.camStartY - dy / cam.zoom;
      }
    });

    this.input.on('wheel', (_pointer: Phaser.Input.Pointer, _objs: unknown, _dx: number, dy: number) => {
      const minZoom = this.getMinZoom(this.scale.width, this.scale.height);
      const nextZoom = Phaser.Math.Clamp(cam.zoom - dy * 0.0008, minZoom, 1.45);
      cam.setZoom(nextZoom);
    });

    this.boundResize = (gameSize: Phaser.Structs.Size) => {
      this.fitCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.boundResize);

    // 10. Subscribe to floating text & focus events from simulation
    this.boundFloatText = (ev: FloatTextEvent) => this.spawnFloatingText(ev);
    this.boundFocus = (pt: { x: number; y: number }) => {
      cam.pan(pt.x, pt.y, 450, 'Sine.easeInOut');
    };
    this.sim.on('floatText', this.boundFloatText);
    this.sim.on('focus', this.boundFocus);

    this.events.once('shutdown', () => {
      if (this.boundResize) this.scale.off('resize', this.boundResize);
      if (this.boundFloatText) this.sim.off('floatText', this.boundFloatText);
      if (this.boundFocus) this.sim.off('focus', this.boundFocus);
    });
  }

  private canSelectFromPointer(pointer: Phaser.Input.Pointer): boolean {
    if (this.isDragging) return false;
    const snap = this.sim.getSnapshot();
    if (snap.screen !== 'playing' || snap.activeConcept !== null) return false;
    const domEvent = pointer.event as Event | undefined;
    if (domEvent && domEvent.target && domEvent.target !== this.game.canvas) {
      return false;
    }
    return true;
  }

  private getMinZoom(viewW: number, viewH: number): number {
    return Math.max(viewW / WORLD_W, viewH / WORLD_H);
  }

  private fitCamera(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam) return;
    // Cover viewport cleanly without black bars, centered on Hampi's heart
    const coverZoom = this.getMinZoom(viewW, viewH);
    const fitZoom = Math.min(viewW / WORLD_W, viewH / WORLD_H);
    // On wide desktop show almost the whole map; on portrait phone zoom slightly so buildings are large & tappable
    const zoom = viewW >= viewH ? Math.max(coverZoom, fitZoom) : Math.max(coverZoom * 0.98, 0.72);
    cam.setZoom(zoom);
    cam.centerOn(1010, 560);
  }

  private createMapLabel(x: number, y: number, text: string, depth: number): Phaser.GameObjects.Text {
    return this.add
      .text(x, y, text, {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '13px',
        color: '#fdf6e9',
        backgroundColor: 'rgba(34, 21, 12, 0.82)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(depth);
  }

  private spawnFloatingText(ev: FloatTextEvent): void {
    const txt = this.add
      .text(ev.x, ev.y, ev.text, {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: ev.color,
        stroke: '#1c1008',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(50);

    this.tweens.add({
      targets: txt,
      y: ev.y - 46,
      alpha: 0,
      duration: 1400,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.sim.step(dt);
    this.flowAnimTime += dt;

    const snap = this.sim.getSnapshot();
    this.renderRoads(snap);
    this.renderAqueducts(snap);
    this.renderSitesAndTerraces(snap);
    this.renderCaravans(snap);
    this.renderAtmosphereFx(snap);
  }

  private renderRoads(snap: SimSnapshot): void {
    const g = this.roadGfx;
    g.clear();

    for (const rId of ['north', 'south'] as RouteId[]) {
      const road = snap.roads[rId];
      const isSelected = snap.activeRoute === rId;

      // Outer stone road border
      g.lineStyle(road.paved ? 16 : 12, road.disrupted ? 0x991b1b : 0x5c3d24, 0.85);
      this.strokePolyline(g, road.points);

      // Inner road fill
      const innerColor = road.disrupted
        ? 0xf97316
        : road.paved
          ? 0xf3d7a3
          : isSelected
            ? 0xd6b078
            : 0xb08a58;
      g.lineStyle(road.paved ? 10 : 6, innerColor, isSelected ? 0.95 : 0.6);
      this.strokePolyline(g, road.points);

      // Animated trade route direction dots on active route
      if (isSelected && !road.disrupted) {
        g.fillStyle(0xfef08a, 0.9);
        const dotCount = 12;
        const speed = road.paved ? 0.16 : 0.11;
        for (let i = 0; i < dotCount; i++) {
          const t = (i / dotCount + this.flowAnimTime * speed) % 1;
          const pt = samplePolyline(road.points, t);
          g.fillCircle(pt.x, pt.y, 3.5);
        }
      }

      // Disrupted road pulsing amber warning & badge
      const badge = this.roadBadges.get(rId);
      if (badge) {
        if (road.disrupted) {
          const mid = samplePolyline(road.points, 0.28);
          const pulse = 1 + 0.28 * Math.sin(this.flowAnimTime * 7);
          g.lineStyle(4, 0xfb923c, 0.85);
          g.strokeCircle(mid.x, mid.y, 20 * pulse);
          badge.setText('⚠ Road Blocked! Tap').setVisible(true);
        } else {
          badge.setVisible(false);
        }
      }
    }
  }

  private renderAqueducts(snap: SimSnapshot): void {
    const g = this.waterGfx;
    g.clear();

    const flowSpeed =
      snap.sluiceLevel === 'high' ? 0.34 : snap.sluiceLevel === 'balanced' ? 0.22 : 0.11;

    for (const aq of snap.aqueducts) {
      // Stone aqueduct channel walls
      g.lineStyle(16, 0x4b3828, 0.92);
      this.strokePolyline(g, aq.points);

      // Distinct Aqueduct Blue Line
      const waterColor = aq.blocked ? 0x1e40af : aq.overflowing ? 0x38bdf8 : 0x0ea5e9;
      g.lineStyle(9, waterColor, 0.95);
      this.strokePolyline(g, aq.points);

      // Animated flowing water shimmer droplets
      if (!aq.blocked) {
        g.fillStyle(0xe0f2fe, 0.9);
        const dropCount = 9;
        for (let i = 0; i < dropCount; i++) {
          const t = (i / dropCount + this.flowAnimTime * flowSpeed) % 1;
          const pt = samplePolyline(aq.points, t);
          g.fillCircle(pt.x, pt.y, aq.overflowing ? 4.8 : 3.2);
        }
      }

      // Silt mud specks when building up
      if (aq.silt >= 35) {
        g.fillStyle(0x92400e, 0.85);
        const count = Math.floor(aq.silt / 18);
        for (let i = 0; i < count; i++) {
          const pt = samplePolyline(aq.points, 0.32 + i * 0.1);
          g.fillCircle(pt.x, pt.y, 4.5);
        }
      }

      // PULSING BLUE RIPPLES when overflowing or blocked by silt!
      const badge = this.aqueductBadges.get(aq.id);
      if (aq.blocked || aq.overflowing) {
        const rippleSpots = [0.35, 0.55, 0.78];
        for (let idx = 0; idx < rippleSpots.length; idx++) {
          const pt = samplePolyline(aq.points, rippleSpots[idx]);
          const phase = (this.flowAnimTime * 1.4 + idx * 0.33) % 1;
          const radius = 10 + phase * 28;
          const alpha = (1 - phase) * 0.9;
          g.lineStyle(3.5, aq.overflowing ? 0x7dd3fc : 0x38bdf8, alpha);
          g.strokeCircle(pt.x, pt.y, radius);
        }
        if (badge) {
          badge
            .setText(aq.overflowing ? '🌊 Overflow! Lower Sluice' : '💧 Silt! Clear (15g)')
            .setVisible(true);
        }
      } else if (badge) {
        badge.setVisible(false);
      }
    }
  }

  private renderSitesAndTerraces(snap: SimSnapshot): void {
    // Update Terraces (healthy frame 0 vs withered frame 1)
    for (const ter of snap.terraces) {
      const vis = this.terraceVisuals.get(ter.id);
      if (!vis) continue;
      vis.sprite.setFrame(ter.withered ? 1 : 0);
      vis.label.setText(ter.withered ? `${ter.name} (Dry!)` : ter.name);
      vis.label.setColor(ter.withered ? '#fca5a5' : '#fdf6e9');
    }

    // Update Build/Upgrade Sites
    const pulse = 0.85 + 0.15 * Math.sin(this.flowAnimTime * 4);
    for (const site of snap.sites) {
      const vis = this.siteVisuals.get(site.id);
      if (!vis) continue;
      if (site.level === 0) {
        vis.sprite.setAlpha(0.32);
        vis.basePlate.setVisible(true).setScale(pulse);
        const cost = this.sim.getSiteUpgradeCost(site);
        vis.badge.setText(`+ Build (${cost}g)`).setVisible(true);
      } else {
        vis.sprite.setAlpha(1);
        vis.basePlate.setVisible(false);
        if (site.level < site.maxLevel) {
          vis.badge.setText(`Lv.${site.level}`).setVisible(true);
        } else {
          vis.badge.setText(`Lv.${site.level} ★`).setVisible(true);
        }
      }
    }
  }

  private renderCaravans(snap: SimSnapshot): void {
    const activeIds = new Set<number>();

    for (const c of snap.caravans) {
      activeIds.add(c.id);
      const road = snap.roads[c.routeId];
      const pt = samplePolyline(road.points, c.progress);
      let sp = this.caravanSprites.get(c.id);
      if (!sp) {
        sp = this.add
          .image(pt.x, pt.y, 'caravan_token')
          .setScale(0.26)
          .setDepth(22);
        this.caravanSprites.set(c.id, sp);
      }
      const bob = c.stalled ? 0 : Math.sin(this.flowAnimTime * 8 + c.id) * 3;
      sp.setPosition(pt.x, pt.y - 12 + bob);
      if (c.stalled) {
        sp.setTint(0xfca5a5);
      } else {
        sp.clearTint();
      }
    }

    for (const [id, sp] of this.caravanSprites.entries()) {
      if (!activeIds.has(id)) {
        sp.destroy();
        this.caravanSprites.delete(id);
      }
    }
  }

  private renderAtmosphereFx(snap: SimSnapshot): void {
    const g = this.fxGfx;
    g.clear();

    // Monsoon Rain Streaks
    if (snap.season === 'monsoon') {
      g.lineStyle(2, 0xbae6fd, 0.35);
      for (let i = 0; i < 42; i++) {
        const rx = ((i * 197 + this.flowAnimTime * 220) % WORLD_W);
        const ry = ((i * 131 + this.flowAnimTime * 460) % WORLD_H);
        g.lineBetween(rx, ry, rx - 14, ry + 26);
      }
    }

    // Festival Golden Petals & Lantern Glow
    if (snap.festivalFxTimer > 0) {
      const colors = [0xfbbf24, 0xf472b6, 0x34d399, 0xfef08a];
      for (let i = 0; i < 36; i++) {
        const angle = i * 0.7 + this.flowAnimTime * 2.2;
        const dist = 40 + ((i * 29 + this.flowAnimTime * 75) % 260);
        const px = LANDMARKS.temple.x + Math.cos(angle) * dist;
        const py = LANDMARKS.temple.y + Math.sin(angle) * dist * 0.65 - 20;
        g.fillStyle(colors[i % colors.length], Math.min(1, snap.festivalFxTimer / 2));
        g.fillCircle(px, py, 4.5);
      }
    }
  }

  private strokePolyline(g: Phaser.GameObjects.Graphics, pts: { x: number; y: number }[]): void {
    if (pts.length < 2) return;
    g.beginPath();
    g.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      g.lineTo(pts[i].x, pts[i].y);
    }
    g.strokePath();
  }
}
