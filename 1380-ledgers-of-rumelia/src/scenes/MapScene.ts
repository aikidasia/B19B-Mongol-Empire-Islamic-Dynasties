import Phaser from 'phaser';
import { RumeliaSimulation } from '../sim/simulation';
import { FrontierGarrison, ImperialRoad, TimarVillage } from '../types';

const MAP_W = 2048;
const MAP_H = 1024;

interface WeatherParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: RumeliaSimulation;
  private onSelectEntity?: (kind: 'village' | 'road' | 'garrison', id: string) => void;

  private mapImage!: Phaser.GameObjects.Image;
  private roadGraphics!: Phaser.GameObjects.Graphics;
  private weatherGraphics!: Phaser.GameObjects.Graphics;
  private winterTintRect!: Phaser.GameObjects.Rectangle;

  private villageNodes = new Map<string, { container: Phaser.GameObjects.Container; badge: Phaser.GameObjects.Text; ring: Phaser.GameObjects.Arc }>();
  private bridgeNodes = new Map<string, { container: Phaser.GameObjects.Container; sprite: Phaser.GameObjects.Sprite; status: Phaser.GameObjects.Text }>();
  private garrisonNodes = new Map<string, { container: Phaser.GameObjects.Container; badge: Phaser.GameObjects.Text; ring: Phaser.GameObjects.Arc }>();

  private patrolRiders: Array<{
    sprite: Phaser.GameObjects.Image;
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
    t: number;
    speed: number;
    dir: number;
  }> = [];

  private weatherParticles: WeatherParticle[] = [];
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;

  private boundOnStateChanged?: () => void;
  private boundOnAction?: (evt: { type: string; garrisonId?: string; roadId?: string }) => void;
  private boundOnResize?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindSimulation(
    sim: RumeliaSimulation,
    onSelectEntity: (kind: 'village' | 'road' | 'garrison', id: string) => void,
  ): void {
    this.sim = sim;
    this.onSelectEntity = onSelectEntity;
  }

  public preload(): void {
    this.load.image('rumelia_map', 'assets/backgrounds/rumelia_map.png');
    this.load.image('timar_village', 'assets/sprites/timar_village.png');
    this.load.image('garrison_fort', 'assets/sprites/garrison_fort.png');
    this.load.image('sipahi_rider', 'assets/sprites/sipahi_rider.png');
    this.load.spritesheet('bridge_states', 'assets/sprites/bridge_states_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
  }

  public create(): void {
    this.villageNodes.clear();
    this.bridgeNodes.clear();
    this.garrisonNodes.clear();
    this.patrolRiders = [];
    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;

    // 1. Base Ottoman miniature map
    this.mapImage = this.add.image(MAP_W / 2, MAP_H / 2, 'rumelia_map').setDepth(0);

    // 2. Hand-inked imperial road lines layer
    this.roadGraphics = this.add.graphics().setDepth(5);

    // 3. Build interactive map nodes from simulation state
    this.buildVillageNodes();
    this.buildBridgeNodes();
    this.buildGarrisonNodes();
    this.buildPatrolRiders();

    // 4. Seasonal weather & winter overlay (screen-space via scrollFactor 0)
    this.winterTintRect = this.add
      .rectangle(0, 0, this.scale.width, this.scale.height, 0x2a4f6d, 0)
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(40);

    this.weatherGraphics = this.add.graphics().setScrollFactor(0).setDepth(42);
    this.initWeatherParticles();

    // 5. Camera bounds & touch/mouse drag panning
    this.cameras.main.setBounds(0, 0, MAP_W, MAP_H);
    this.setupCameraPan();

    // 6. Initial responsive layout + resize subscription
    this.updateLayout(this.scale.width, this.scale.height);
    this.boundOnResize = (gameSize: Phaser.Structs.Size) => {
      this.updateLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.boundOnResize);

    // 7. Subscribe to simulation state & actions
    this.boundOnStateChanged = () => this.syncMapVisuals();
    this.boundOnAction = (evt) => this.handleSimAction(evt);
    this.sim.on('stateChanged', this.boundOnStateChanged);
    this.sim.on('action', this.boundOnAction);

    this.events.once('shutdown', () => {
      if (this.boundOnResize) this.scale.off('resize', this.boundOnResize);
      if (this.boundOnStateChanged) this.sim.off('stateChanged', this.boundOnStateChanged);
      if (this.boundOnAction) this.sim.off('action', this.boundOnAction);
    });

    this.syncMapVisuals();
  }

  private getEntityCoords(id: string): { x: number; y: number } {
    const v = this.sim.state.villages.find((item) => item.id === id);
    if (v) return { x: v.u * MAP_W, y: v.v * MAP_H };
    const g = this.sim.state.garrisons.find((item) => item.id === id);
    if (g) return { x: g.u * MAP_W, y: g.v * MAP_H };
    return { x: MAP_W * 0.5, y: MAP_H * 0.5 };
  }

  private buildVillageNodes(): void {
    for (const v of this.sim.state.villages) {
      const x = v.u * MAP_W;
      const y = v.v * MAP_H;
      const container = this.add.container(x, y).setDepth(15);

      const ring = this.add.circle(0, 8, 56, 0xc9972c, 0.18).setStrokeStyle(3, 0x8b1e24, 0.85);
      const sprite = this.add.image(0, 0, 'timar_village').setScale(0.46).setOrigin(0.5, 0.55);

      const labelBg = this.add
        .rectangle(0, 56, 152, 26, 0xf5efe0, 0.94)
        .setStrokeStyle(2, 0x8b1e24, 1);
      const label = this.add
        .text(0, 56, v.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#2B1D16',
        })
        .setOrigin(0.5, 0.5);

      const badge = this.add
        .text(0, -54, 'Balanced', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#F5EFE0',
          backgroundColor: '#8B1E24',
          padding: { left: 7, right: 7, top: 2, bottom: 2 },
        })
        .setOrigin(0.5, 0.5);

      container.add([ring, sprite, labelBg, label, badge]);
      sprite.setInteractive({ useHandCursor: true });

      const onTap = () => {
        this.pulseContainer(container);
        this.onSelectEntity?.('village', v.id);
      };
      sprite.on('pointerup', onTap);

      this.villageNodes.set(v.id, { container, badge, ring });
    }
  }

  private buildBridgeNodes(): void {
    for (const road of this.sim.state.roads) {
      const x = road.bridgeU * MAP_W;
      const y = road.bridgeV * MAP_H;
      const container = this.add.container(x, y).setDepth(12);

      // Bridge art sits in lower half of 512x512 cell, so origin (0.5, 0.80) centers the bridge cleanly
      const sprite = this.add.sprite(0, 0, 'bridge_states', 0).setScale(0.26).setOrigin(0.5, 0.8);
      const status = this.add
        .text(0, 26, 'Intact', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#2D5224',
          backgroundColor: '#F5EFE0',
          padding: { left: 6, right: 6, top: 2, bottom: 2 },
        })
        .setOrigin(0.5, 0.5);

      container.add([sprite, status]);
      sprite.setInteractive({ useHandCursor: true });

      const onTap = () => {
        this.pulseContainer(container);
        this.onSelectEntity?.('road', road.id);
      };
      sprite.on('pointerup', onTap);

      this.bridgeNodes.set(road.id, { container, sprite, status });
    }
  }

  private buildGarrisonNodes(): void {
    for (const g of this.sim.state.garrisons) {
      const x = g.u * MAP_W;
      const y = g.v * MAP_H;
      const container = this.add.container(x, y).setDepth(16);

      const ring = this.add.circle(0, 12, 50, 0x8b1e24, 0.16).setStrokeStyle(3, 0xc9972c, 0.9);
      const sprite = this.add.image(0, 0, 'garrison_fort').setScale(0.42).setOrigin(0.5, 0.58);

      const labelBg = this.add
        .rectangle(0, 52, 158, 25, 0x631217, 0.94)
        .setStrokeStyle(2, 0xc9972c, 1);
      const label = this.add
        .text(0, 52, g.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#F5EFE0',
        })
        .setOrigin(0.5, 0.5);

      const badge = this.add
        .text(0, -56, 'Ready 80%', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#2B1D16',
          backgroundColor: '#E7C770',
          padding: { left: 7, right: 7, top: 2, bottom: 2 },
        })
        .setOrigin(0.5, 0.5);

      container.add([ring, sprite, labelBg, label, badge]);
      sprite.setInteractive({ useHandCursor: true });

      const onTap = () => {
        this.pulseContainer(container);
        this.onSelectEntity?.('garrison', g.id);
      };
      sprite.on('pointerup', onTap);

      this.garrisonNodes.set(g.id, { container, badge, ring });
    }
  }

  private buildPatrolRiders(): void {
    const routes: Array<[string, string]> = [
      ['edirne', 'balkan_pass'],
      ['bursa', 'gelibolu'],
      ['filibe', 'serez'],
    ];
    routes.forEach(([fromId, toId], idx) => {
      const a = this.getEntityCoords(fromId);
      const b = this.getEntityCoords(toId);
      const sprite = this.add
        .image(a.x, a.y, 'sipahi_rider')
        .setScale(0.24)
        .setOrigin(0.5, 0.72)
        .setDepth(18);
      this.patrolRiders.push({
        sprite,
        fromX: a.x,
        fromY: a.y,
        toX: b.x,
        toY: b.y,
        t: (idx * 0.33) % 1,
        speed: 0.065 + idx * 0.012,
        dir: 1,
      });
    });
  }

  private pulseContainer(container: Phaser.GameObjects.Container): void {
    this.tweens.add({
      targets: container,
      scaleX: 1.12,
      scaleY: 1.12,
      duration: 110,
      yoyo: true,
      ease: 'Quad.easeOut',
    });
  }

  private handleSimAction(evt: { type: string; garrisonId?: string; roadId?: string }): void {
    if (evt.type === 'repair' && evt.roadId) {
      const node = this.bridgeNodes.get(evt.roadId);
      if (node) {
        this.pulseContainer(node.container);
      }
    } else if (evt.type === 'rotate' && evt.garrisonId) {
      const node = this.garrisonNodes.get(evt.garrisonId);
      if (node) {
        this.pulseContainer(node.container);
      }
    }
  }

  public syncMapVisuals(): void {
    if (!this.roadGraphics) return;

    // 1. Redraw imperial road lines
    this.roadGraphics.clear();
    for (const road of this.sim.state.roads) {
      const a = this.getEntityCoords(road.fromId);
      const b = this.getEntityCoords(road.toId);
      const midX = road.bridgeU * MAP_W;
      const midY = road.bridgeV * MAP_H;

      const color =
        road.condition === 'intact' ? 0x8b1e24 : road.condition === 'worn' ? 0xc9972c : 0x5c4636;
      const alpha = road.condition === 'washed_out' ? 0.55 : 0.88;

      // Subtle ivory backing stroke for contrast on parchment
      this.roadGraphics.lineStyle(8, 0xf5efe0, 0.72);
      this.roadGraphics.beginPath();
      this.roadGraphics.moveTo(a.x, a.y);
      this.roadGraphics.lineTo(midX, midY);
      this.roadGraphics.lineTo(b.x, b.y);
      this.roadGraphics.strokePath();

      // Primary road ink line (dashed if washed out)
      this.roadGraphics.lineStyle(4.5, color, alpha);
      if (road.condition === 'washed_out') {
        this.drawDashedLine(a.x, a.y, midX, midY, 14, 12);
        this.drawDashedLine(midX, midY, b.x, b.y, 14, 12);
      } else {
        this.roadGraphics.beginPath();
        this.roadGraphics.moveTo(a.x, a.y);
        this.roadGraphics.lineTo(midX, midY);
        this.roadGraphics.lineTo(b.x, b.y);
        this.roadGraphics.strokePath();
      }

      // Sync bridge sprite frame (0=intact, 1=worn, 2=washed_out)
      const bNode = this.bridgeNodes.get(road.id);
      if (bNode) {
        const frame = road.condition === 'intact' ? 0 : road.condition === 'worn' ? 1 : 2;
        bNode.sprite.setFrame(frame);
        if (road.condition === 'intact') {
          bNode.status.setText('Intact').setColor('#2D5224').setBackgroundColor('#E4F0DD');
        } else if (road.condition === 'worn') {
          bNode.status.setText('Worn').setColor('#7C520D').setBackgroundColor('#F6E8C7');
        } else {
          bNode.status.setText('Washed Out!').setColor('#F5EFE0').setBackgroundColor('#8B1E24');
        }
      }
    }

    // 2. Sync village badges
    for (const v of this.sim.state.villages) {
      const node = this.villageNodes.get(v.id);
      if (!node) continue;
      const taxText = v.taxLevel === 'low' ? 'Low Tax' : v.taxLevel === 'balanced' ? 'Balanced' : 'High Tax';
      const bg = v.taxLevel === 'low' ? '#4A6B41' : v.taxLevel === 'balanced' ? '#8B1E24' : '#B53D1E';
      node.badge.setText(`${taxText} · ${v.morale}%`).setBackgroundColor(bg);
      node.ring.setStrokeStyle(3, v.morale < 40 ? 0xc02929 : 0x8b1e24, 0.9);
    }

    // 3. Sync garrison readiness badges
    for (const g of this.sim.state.garrisons) {
      const node = this.garrisonNodes.get(g.id);
      if (!node) continue;
      const warn = g.readiness < 50;
      node.badge
        .setText(`Ready ${g.readiness}%`)
        .setBackgroundColor(warn ? '#A61C1C' : '#E7C770')
        .setColor(warn ? '#F5EFE0' : '#2B1D16');
      node.ring.setStrokeStyle(3, warn ? 0xd93838 : 0xc9972c, 0.95);
    }

    // 4. Winter tint overlay
    const isWinter = this.sim.state.blizzardActive;
    this.tweens.add({
      targets: this.winterTintRect,
      fillAlpha: isWinter ? 0.22 : 0,
      duration: 450,
    });
  }

  private drawDashedLine(x1: number, y1: number, x2: number, y2: number, dash: number, gap: number): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 1) return;
    const ux = dx / len;
    const uy = dy / len;
    let dist = 0;
    while (dist < len) {
      const end = Math.min(len, dist + dash);
      this.roadGraphics.beginPath();
      this.roadGraphics.moveTo(x1 + ux * dist, y1 + uy * dist);
      this.roadGraphics.lineTo(x1 + ux * end, y1 + uy * end);
      this.roadGraphics.strokePath();
      dist += dash + gap;
    }
  }

  private setupCameraPan(): void {
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = true;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartX = this.cameras.main.scrollX;
      this.camStartY = this.cameras.main.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const zoom = this.cameras.main.zoom;
      const dx = (this.dragStartX - pointer.x) / zoom;
      const dy = (this.dragStartY - pointer.y) / zoom;
      this.cameras.main.scrollX = this.camStartX + dx;
      this.cameras.main.scrollY = this.camStartY + dy;
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
    });
  }

  private updateLayout(width: number, height: number): void {
    const cam = this.cameras.main;
    if (!cam) return;

    // Cover viewport nicely while keeping the full Rumelia-Bithynia corridor readable
    const scaleX = width / MAP_W;
    const scaleY = height / MAP_H;
    const isPortrait = height > width;
    const zoom = isPortrait ? Math.max(scaleY * 0.72, scaleX * 1.45) : Math.max(scaleX, scaleY);
    cam.setZoom(zoom);
    cam.centerOn(MAP_W * 0.48, MAP_H * 0.50);

    if (this.winterTintRect) {
      this.winterTintRect.setSize(width, height);
    }
  }

  private initWeatherParticles(): void {
    this.weatherParticles = [];
    for (let i = 0; i < 64; i++) {
      this.weatherParticles.push({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        vx: -18 - Math.random() * 25,
        vy: 14 + Math.random() * 22,
        size: 1.5 + Math.random() * 2.5,
        alpha: 0.25 + Math.random() * 0.45,
      });
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    const isWinter = this.sim?.state?.blizzardActive ?? false;
    const season = this.sim?.getSeason() ?? 'Spring';

    // Animate patrol sipahi riders along imperial roads
    for (const rider of this.patrolRiders) {
      const speedMult = isWinter ? 0.45 : 1.0;
      rider.t += rider.dir * rider.speed * speedMult * dt;
      if (rider.t >= 1) {
        rider.t = 1;
        rider.dir = -1;
      } else if (rider.t <= 0) {
        rider.t = 0;
        rider.dir = 1;
      }
      const nx = Phaser.Math.Linear(rider.fromX, rider.toX, rider.t);
      const ny = Phaser.Math.Linear(rider.fromY, rider.toY, rider.t);
      const dx = (rider.toX - rider.fromX) * rider.dir;
      rider.sprite.setPosition(nx, ny);
      rider.sprite.setFlipX(dx < 0);
    }

    // Seasonal weather particles
    const w = this.scale.width;
    const h = this.scale.height;
    this.weatherGraphics.clear();

    const particleColor = isWinter
      ? 0xffffff
      : season === 'Autumn'
        ? 0xc97a2c
        : season === 'Spring'
          ? 0xf7e6b7
          : 0xffe8a3;
    const speedScale = isWinter ? 4.2 : 0.7;

    for (const p of this.weatherParticles) {
      p.x += p.vx * speedScale * dt;
      p.y += p.vy * speedScale * dt;
      if (p.x < -20) p.x = w + 15;
      if (p.y > h + 20) {
        p.y = -15;
        p.x = Math.random() * (w + 120);
      }

      if (isWinter) {
        // Blizzard snowflakes + subtle diagonal wind streaks
        this.weatherGraphics.fillStyle(particleColor, p.alpha * 0.95);
        this.weatherGraphics.fillCircle(p.x, p.y, p.size * 1.25);
        if (p.size > 3.1) {
          this.weatherGraphics.lineStyle(1.2, 0xdcebf7, p.alpha * 0.45);
          this.weatherGraphics.beginPath();
          this.weatherGraphics.moveTo(p.x, p.y);
          this.weatherGraphics.lineTo(p.x + 22, p.y - 10);
          this.weatherGraphics.strokePath();
        }
      } else {
        this.weatherGraphics.fillStyle(particleColor, p.alpha * 0.42);
        this.weatherGraphics.fillCircle(p.x, p.y, p.size);
      }
    }
  }
}
