import Phaser from 'phaser';
import {
  BEACON_LINES,
  BEACON_LINE_MAP,
  GRANARIES,
  GRAPH_NODES,
  GRAPH_NODE_MAP,
} from '../data/mapData';
import { GameController } from '../systems/gameController';
import { getActivePorts, makeEdgeKey } from '../systems/networkSolver';
import { BeaconLineId } from '../types';

interface MapTransform {
  x: number;
  y: number;
  w: number;
  h: number;
  scale: number;
}

interface NodeVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Graphics;
  arms: Phaser.GameObjects.Graphics;
  hazardSprite?: Phaser.GameObjects.Image;
  label: Phaser.GameObjects.Text;
}

interface GranaryVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  barGfx: Phaser.GameObjects.Graphics;
  label: Phaser.GameObjects.Text;
  valueText: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private controller!: GameController;
  private mapImg!: Phaser.GameObjects.Image;
  private routesGfx!: Phaser.GameObjects.Graphics;
  private glowGfx!: Phaser.GameObjects.Graphics;
  private brazierGfx!: Phaser.GameObjects.Graphics;
  private nodeVisuals: Record<string, NodeVisual> = {};
  private granaryVisuals: Record<string, GranaryVisual> = {};
  private mapTx: MapTransform = { x: 0, y: 0, w: 1280, h: 720, scale: 1 };
  private emberParticles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    color: number;
    size: number;
  }> = [];
  private particleGfx!: Phaser.GameObjects.Graphics;
  private animTime = 0;
  private brushFlashTimer = 0;
  private lastLitLines: BeaconLineId[] = [];
  private onResizeBound?: () => void;
  private onStateChangedBound?: () => void;
  private onChainLitBound?: (lines: BeaconLineId[]) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public setController(controller: GameController): void {
    this.controller = controller;
  }

  public preload(): void {
    this.load.image('korea_map', 'assets/backgrounds/korea_map.png');
    this.load.image('namsan_beacon', 'assets/sprites/namsan_beacon.png');
    this.load.image('relay_tower', 'assets/sprites/relay_tower.png');
    this.load.image('granary', 'assets/sprites/granary.png');
    this.load.image('fog_cloud', 'assets/sprites/fog_cloud.png');
    this.load.image('bandit_raid', 'assets/sprites/bandit_raid.png');
  }

  public create(): void {
    this.nodeVisuals = {};
    this.granaryVisuals = {};
    this.emberParticles = [];
    this.animTime = 0;

    // Background hanji parchment fill
    this.cameras.main.setBackgroundColor('#dfd1b4');

    // Main Korean Peninsula relief map
    this.mapImg = this.add.image(0, 0, 'korea_map').setOrigin(0.5, 0.5).setDepth(0);

    // Layer for stone route lines and vibrant calligraphic ink-brush beacon strokes
    this.routesGfx = this.add.graphics().setDepth(2);
    this.glowGfx = this.add.graphics().setDepth(3);

    // Build all 16 Bongsu Graph Nodes
    for (const def of GRAPH_NODES) {
      const container = this.add.container(0, 0).setDepth(def.kind === 'capital' ? 7 : 5);
      const arms = this.add.graphics();
      const ring = this.add.graphics();

      const texKey = def.kind === 'capital' ? 'namsan_beacon' : 'relay_tower';
      const sprite = this.add.image(0, 0, texKey).setOrigin(0.5, 0.55);

      const labelBg = def.kind === 'capital' ? '#2c1f16' : 'rgba(247, 239, 222, 0.88)';
      const labelColor = def.kind === 'capital' ? '#fff7e5' : '#261d16';
      const label = this.add
        .text(0, 26, def.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: def.kind === 'capital' ? '13px' : '11px',
          fontStyle: 'bold',
          color: labelColor,
          backgroundColor: labelBg,
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 0);

      container.add([arms, ring, sprite, label]);

      if (def.kind === 'relay') {
        const hitZone = this.add
          .circle(0, 0, 30, 0xffffff, 0.001)
          .setInteractive({ useHandCursor: true });
        hitZone.on('pointerdown', () => {
          this.controller.rotateNode(def.id);
          this.tweens.add({
            targets: sprite,
            scaleX: sprite.scaleX * 1.15,
            scaleY: sprite.scaleY * 1.15,
            duration: 90,
            yoyo: true,
            ease: 'Quad.easeOut',
          });
        });
        container.add(hitZone);
      }

      this.nodeVisuals[def.id] = { container, sprite, ring, arms, label };
    }

    // Five colored fire braziers on Namsan
    this.brazierGfx = this.add.graphics().setDepth(8);

    // Build 5 Uichang Granaries
    for (const def of GRANARIES) {
      const container = this.add.container(0, 0).setDepth(6);
      const sprite = this.add.image(0, 0, 'granary').setOrigin(0.5, 0.55);
      const barGfx = this.add.graphics();
      const label = this.add
        .text(0, 22, def.province.split(' ')[0], {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#261d16',
          backgroundColor: 'rgba(248, 241, 224, 0.92)',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 0);

      const valueText = this.add
        .text(0, -24, `${def.startGrain}`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#fff9eb',
          backgroundColor: 'rgba(54, 40, 28, 0.85)',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 0.5);

      const hitZone = this.add
        .circle(0, 0, 32, 0xffffff, 0.001)
        .setInteractive({ useHandCursor: true });
      hitZone.on('pointerdown', () => {
        this.controller.selectGranary(def.id);
        this.tweens.add({
          targets: sprite,
          scaleX: sprite.scaleX * 1.12,
          scaleY: sprite.scaleY * 1.12,
          duration: 90,
          yoyo: true,
        });
      });

      container.add([sprite, barGfx, label, valueText, hitZone]);
      this.granaryVisuals[def.id] = { container, sprite, barGfx, label, valueText };
    }

    // Ember particle layer
    this.particleGfx = this.add.graphics().setDepth(9);

    // Subscribe to controller events
    this.onStateChangedBound = () => this.redrawAll();
    this.onChainLitBound = (lines: BeaconLineId[]) => {
      this.brushFlashTimer = 1.0;
      this.lastLitLines = lines;
      this.spawnCelebrationEmbers(lines);
    };
    this.controller.on('stateChanged', this.onStateChangedBound);
    this.controller.on('chainLit', this.onChainLitBound);

    // Responsive layout
    this.onResizeBound = () => this.layoutMap();
    this.scale.on('resize', this.onResizeBound);
    this.events.once('shutdown', () => {
      if (this.onResizeBound) this.scale.off('resize', this.onResizeBound);
      if (this.onStateChangedBound) this.controller.off('stateChanged', this.onStateChangedBound);
      if (this.onChainLitBound) this.controller.off('chainLit', this.onChainLitBound);
    });

    this.layoutMap();
    this.redrawAll();
  }

  private uvToWorld(u: number, v: number): { x: number; y: number } {
    return {
      x: this.mapTx.x - this.mapTx.w / 2 + u * this.mapTx.w,
      y: this.mapTx.y - this.mapTx.h / 2 + v * this.mapTx.h,
    };
  }

  private layoutMap(): void {
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Reserve gentle breathing room for top/bottom HUD while keeping the Korean peninsula huge & centered
    const isPortrait = vh > vw;
    const padTop = isPortrait ? 92 : 68;
    const padBottom = isPortrait ? 86 : 64;
    const availH = Math.max(240, vh - padTop - padBottom);

    // The Korean peninsula occupies u in [0.30, 0.70] and v in [0.06, 0.94] of the 2048x1024 map.
    // Fit vertically so the whole peninsula is crisp and prominent; on portrait phones, zoom into the peninsula width!
    const texW = 2048;
    const texH = 1024;
    let scale = availH / (texH * 0.90);
    if (isPortrait) {
      // Ensure peninsula horizontal span (~42% of texW) fits inside vw with margins
      const maxPortraitScale = (vw * 0.94) / (texW * 0.42);
      scale = Math.min(scale, maxPortraitScale);
    } else {
      // On desktop/landscape, also ensure full height fills nicely
      const coverScale = Math.max(vw / texW, vh / texH);
      scale = Math.max(scale, coverScale * 0.96);
    }

    const drawW = texW * scale;
    const drawH = texH * scale;
    const centerX = vw * 0.5;
    const centerY = padTop + availH * 0.5;

    this.mapTx = { x: centerX, y: centerY, w: drawW, h: drawH, scale };
    this.mapImg.setPosition(centerX, centerY).setDisplaySize(drawW, drawH);

    // Reposition all nodes
    const iconScale = Phaser.Math.Clamp(scale * 0.27, 0.12, 0.20);
    const capitalScale = Phaser.Math.Clamp(scale * 0.48, 0.20, 0.34);
    const granaryScale = Phaser.Math.Clamp(scale * 0.30, 0.13, 0.21);

    for (const def of GRAPH_NODES) {
      const vis = this.nodeVisuals[def.id];
      if (!vis) continue;
      const pt = this.uvToWorld(def.u, def.v);
      vis.container.setPosition(pt.x, pt.y);
      vis.sprite.setScale(def.kind === 'capital' ? capitalScale : iconScale);
      vis.label.setY(def.kind === 'capital' ? 28 : 17);
      if (vis.hazardSprite) {
        vis.hazardSprite.setScale(iconScale * 1.25);
      }
    }

    for (const def of GRANARIES) {
      const vis = this.granaryVisuals[def.id];
      if (!vis) continue;
      const pt = this.uvToWorld(def.u, def.v);
      vis.container.setPosition(pt.x, pt.y);
      vis.sprite.setScale(granaryScale);
    }

    this.redrawAll();
  }

  private spawnCelebrationEmbers(lines: BeaconLineId[]): void {
    const sol = this.controller.solution;
    for (const lineId of lines) {
      const lineDef = BEACON_LINE_MAP[lineId];
      if (!lineDef) continue;
      for (const node of GRAPH_NODES) {
        if (sol.nodeLines[node.id]?.includes(lineId)) {
          const pt = this.uvToWorld(node.u, node.v);
          for (let i = 0; i < 10; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 24 + Math.random() * 68;
            this.emberParticles.push({
              x: pt.x,
              y: pt.y,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 22,
              life: 0.9 + Math.random() * 0.6,
              maxLife: 1.5,
              color: i % 2 === 0 ? lineDef.colorNum : 0xffd369,
              size: 2.5 + Math.random() * 2.5,
            });
          }
        }
      }
    }
  }

  public redrawAll(): void {
    if (!this.routesGfx || !this.controller) return;
    const sol = this.controller.solution;
    const relays = this.controller.relays;

    this.routesGfx.clear();
    this.glowGfx.clear();

    // 1. Draw all graph corridor edges (subtle dashed ink trails) + active calligraphic ink-brush strokes
    const drawnEdges = new Set<string>();
    for (const def of GRAPH_NODES) {
      const p1 = this.uvToWorld(def.u, def.v);
      for (const nId of def.neighbors) {
        const key = makeEdgeKey(def.id, nId);
        if (drawnEdges.has(key)) continue;
        drawnEdges.add(key);

        const nb = GRAPH_NODE_MAP[nId];
        if (!nb) continue;
        const p2 = this.uvToWorld(nb.u, nb.v);

        // Base cartographic ink route line
        this.routesGfx.lineStyle(2.5, 0x4b3c2c, 0.34);
        this.routesGfx.beginPath();
        this.routesGfx.moveTo(p1.x, p1.y);
        this.routesGfx.lineTo(p2.x, p2.y);
        this.routesGfx.strokePath();

        // Active colored signal brush strokes
        const activeLines = sol.edgeLines[key];
        if (activeLines && activeLines.length > 0) {
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = -dy / len;
          const ny = dx / len;

          activeLines.forEach((lineId, idx) => {
            const lineDef = BEACON_LINE_MAP[lineId];
            if (!lineDef) return;
            const isVerified = sol.litLines.includes(lineId);
            const offset =
              activeLines.length === 1
                ? 0
                : (idx - (activeLines.length - 1) / 2) * 5.5;

            const ox = nx * offset;
            const oy = ny * offset;

            // Warm outer glow if verified to Namsan
            if (isVerified) {
              const pulse = 0.25 + 0.14 * Math.sin(this.animTime * 4 + idx);
              this.glowGfx.lineStyle(11, lineDef.colorNum, pulse);
              this.glowGfx.beginPath();
              this.glowGfx.moveTo(p1.x + ox, p1.y + oy);
              this.glowGfx.lineTo(p2.x + ox, p2.y + oy);
              this.glowGfx.strokePath();
            }

            // Crisp traditional ink-brush stroke
            this.glowGfx.lineStyle(isVerified ? 5.2 : 3.2, lineDef.colorNum, isVerified ? 0.96 : 0.65);
            this.glowGfx.beginPath();
            this.glowGfx.moveTo(p1.x + ox, p1.y + oy);
            this.glowGfx.lineTo(p2.x + ox, p2.y + oy);
            this.glowGfx.strokePath();
          });
        }
      }
    }

    // 2. Draw each node's active directional connector arms, rings, and hazards
    for (const def of GRAPH_NODES) {
      const vis = this.nodeVisuals[def.id];
      if (!vis) continue;

      vis.arms.clear();
      vis.ring.clear();

      const p1 = this.uvToWorld(def.u, def.v);
      const nodeColors = sol.nodeLines[def.id] ?? [];
      const primaryColor =
        nodeColors.length > 0
          ? BEACON_LINE_MAP[nodeColors[0]]?.colorNum ?? 0xd96b27
          : def.lineId
          ? BEACON_LINE_MAP[def.lineId].colorNum
          : 0x5c4632;

      if (def.kind === 'origin' && def.lineId) {
        const c = BEACON_LINE_MAP[def.lineId].colorNum;
        vis.ring.fillStyle(c, 0.25);
        vis.ring.fillCircle(0, 0, 24);
        vis.ring.lineStyle(3, c, 0.95);
        vis.ring.strokeCircle(0, 0, 21);
      } else if (def.kind === 'relay') {
        const st = relays[def.id];
        const activePorts = getActivePorts(def.id, relays);

        // Draw clear directional connector arms pointing toward active neighbors!
        const armLen = 28;
        for (const nbId of activePorts) {
          const nb = GRAPH_NODE_MAP[nbId];
          if (!nb) continue;
          const p2 = this.uvToWorld(nb.u, nb.v);
          const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x);
          const ax = Math.cos(ang) * armLen;
          const ay = Math.sin(ang) * armLen;

          // Dark outline for high contrast on parchment
          vis.arms.lineStyle(8, 0x261c14, 0.85);
          vis.arms.beginPath();
          vis.arms.moveTo(0, 0);
          vis.arms.lineTo(ax, ay);
          vis.arms.strokePath();

          // Colored brass/fire inner arm
          vis.arms.lineStyle(4.5, nodeColors.length > 0 ? primaryColor : 0xe5b95c, 1);
          vis.arms.beginPath();
          vis.arms.moveTo(0, 0);
          vis.arms.lineTo(ax, ay);
          vis.arms.strokePath();

          // Small glowing arrowhead dot at arm tip
          vis.arms.fillStyle(nodeColors.length > 0 ? 0xfff3c4 : 0xf4e3b8, 1);
          vis.arms.fillCircle(ax, ay, 3.5);
        }

        // Subtle stone-base ring
        const isLit = nodeColors.some((l) => sol.litLines.includes(l));
        vis.ring.lineStyle(2.5, isLit ? primaryColor : 0x5c4632, isLit ? 0.95 : 0.45);
        vis.ring.strokeCircle(0, 0, 19);

        // Hazard overlay (Fog or Bandit Raid)
        if (st?.fogged || st?.raided) {
          const hKey = st.fogged ? 'fog_cloud' : 'bandit_raid';
          if (!vis.hazardSprite) {
            vis.hazardSprite = this.add.image(0, -4, hKey).setOrigin(0.5, 0.5);
            vis.container.add(vis.hazardSprite);
          } else if (vis.hazardSprite.texture.key !== hKey) {
            vis.hazardSprite.setTexture(hKey);
          }
          const iconScale = Phaser.Math.Clamp(this.mapTx.scale * 0.38, 0.16, 0.28);
          vis.hazardSprite.setVisible(true).setScale(iconScale);
        } else if (vis.hazardSprite) {
          vis.hazardSprite.setVisible(false);
        }
      }

      // Tutorial highlight ring on r_ne1 during Step 1
      if (this.controller.tutorialStep === 1 && def.id === 'r_ne1') {
        const r = 28 + 5 * Math.sin(this.animTime * 6);
        vis.ring.lineStyle(4, 0xd94a3f, 0.95);
        vis.ring.strokeCircle(0, 0, r);
      }
    }

    // 3. Draw Namsan's 5 colored fire braziers
    this.brazierGfx.clear();
    const namsanPt = this.uvToWorld(0.475, 0.535);
    BEACON_LINES.forEach((line, idx) => {
      const bx = namsanPt.x + (idx - 2) * 11;
      const by = namsanPt.y - 26;
      const lit = sol.litLines.includes(line.id);
      this.brazierGfx.fillStyle(0x2a1f17, 0.9);
      this.brazierGfx.fillCircle(bx, by, 5.5);
      if (lit) {
        this.brazierGfx.fillStyle(line.colorNum, 1);
        this.brazierGfx.fillCircle(bx, by, 4.2);
        this.brazierGfx.fillStyle(0xfff4c2, 0.9);
        this.brazierGfx.fillCircle(bx, by - 1, 1.8);
      } else {
        this.brazierGfx.fillStyle(0x6e6257, 0.65);
        this.brazierGfx.fillCircle(bx, by, 3.2);
      }
    });

    // 4. Draw Uichang Granaries & live grain level bars
    for (const def of GRANARIES) {
      const vis = this.granaryVisuals[def.id];
      const st = this.controller.granaries[def.id];
      if (!vis || !st) continue;

      const pct = Phaser.Math.Clamp(st.grain / def.maxGrain, 0, 1);
      vis.barGfx.clear();

      // Highlight ring if selected or tutorial Step 2 target (Hamgyeong)
      const isTutTarget = this.controller.tutorialStep === 2 && def.id === 'g_hamgyeong';
      const isSelected = this.controller.selectedGranaryId === def.id;
      if (isTutTarget || isSelected || st.starving) {
        const col = st.starving ? 0xc83e37 : isTutTarget ? 0xd89a29 : 0x24785d;
        const rad = 26 + (isTutTarget || st.starving ? 4 * Math.sin(this.animTime * 6) : 0);
        vis.barGfx.lineStyle(3.5, col, 0.95);
        vis.barGfx.strokeCircle(0, 0, rad);
      }

      // Grain bar right beneath sprite
      const bw = 42;
      const bh = 7;
      const bx = -bw / 2;
      const by = 13;
      vis.barGfx.fillStyle(0x2b2016, 0.85);
      vis.barGfx.fillRoundedRect(bx - 1, by - 1, bw + 2, bh + 2, 3);
      const barCol = pct < 0.25 ? 0xd94a3f : pct < 0.5 ? 0xd89a29 : 0x5aa14a;
      vis.barGfx.fillStyle(barCol, 1);
      vis.barGfx.fillRoundedRect(bx, by, Math.max(2, bw * pct), bh, 2);

      vis.valueText.setText(`${Math.round(st.grain)}`);
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    // Step simulation timer
    this.controller.sim(dt);

    // Subtle ambient pulse for glowing chains, tutorial rings, and embers
    if (this.brushFlashTimer > 0) {
      this.brushFlashTimer = Math.max(0, this.brushFlashTimer - dt);
    }

    // Spawn occasional warm embers on lit Namsan & active origins
    if (this.controller.solution.litLines.length > 0 && Math.random() < dt * 8) {
      const lineId =
        this.controller.solution.litLines[
          Math.floor(Math.random() * this.controller.solution.litLines.length)
        ];
      const pt = this.uvToWorld(0.475, 0.535);
      this.emberParticles.push({
        x: pt.x + (Math.random() - 0.5) * 34,
        y: pt.y - 24,
        vx: (Math.random() - 0.5) * 14,
        vy: -18 - Math.random() * 24,
        life: 0.9,
        maxLife: 0.9,
        color: BEACON_LINE_MAP[lineId]?.colorNum ?? 0xffc857,
        size: 2.2,
      });
    }

    // Update & render ember particles
    this.particleGfx.clear();
    for (let i = this.emberParticles.length - 1; i >= 0; i--) {
      const p = this.emberParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.emberParticles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const alpha = Phaser.Math.Clamp(p.life / p.maxLife, 0, 1);
      this.particleGfx.fillStyle(p.color, alpha);
      this.particleGfx.fillCircle(p.x, p.y, p.size * (0.6 + 0.4 * alpha));
    }

    // Periodically refresh subtle animations (glow pulse & tutorial rings) at ~20Hz
    if (Math.floor(this.animTime * 20) !== Math.floor((this.animTime - dt) * 20)) {
      this.redrawAll();
    }
  }
}
