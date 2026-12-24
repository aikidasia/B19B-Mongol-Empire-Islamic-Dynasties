import Phaser from 'phaser';
import { MAP_EDGES, MAP_NODES, RIVAL_WAYPOINTS, getNodeById } from '../data/campaignData';
import type { Simulation } from '../engine/Simulation';
import type { CampaignState, MapNode } from '../types';

interface NodeVisual {
  node: MapNode;
  container: Phaser.GameObjects.Container;
  halo: Phaser.GameObjects.Arc;
  sprite: Phaser.GameObjects.Image;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  badgeText: Phaser.GameObjects.Text;
}

interface DustMote {
  sprite: Phaser.GameObjects.Arc;
  vx: number;
  vy: number;
  baseAlpha: number;
}

export class MapScene extends Phaser.Scene {
  private sim!: Simulation;
  private mapBg!: Phaser.GameObjects.Image;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private compareLabelsGroup!: Phaser.GameObjects.Container;
  private nodeVisuals = new Map<string, NodeVisual>();
  private playerToken!: Phaser.GameObjects.Image;
  private rivalToken!: Phaser.GameObjects.Image;
  private rivalLabel!: Phaser.GameObjects.Text;
  private dustOverlay!: Phaser.GameObjects.Rectangle;
  private dustMotes: DustMote[] = [];

  private mapOffsetX = 0;
  private mapOffsetY = 0;
  private mapDrawW = 1280;
  private mapDrawH = 720;
  private pulseTime = 0;
  private isPortrait = false;
  private panOffsetX = 0;
  private isDragging = false;
  private dragStartX = 0;
  private dragStartPan = 0;

  private boundResize?: (gameSize: Phaser.Structs.Size) => void;
  private boundStateChanged?: (state: CampaignState) => void;
  private boundArmyMoved?: (evt: { from: string; to: string }) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public setSimulation(sim: Simulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('anatolia_map', 'assets/backgrounds/anatolia_map.png');
    this.load.image('ankara_citadel', 'assets/sprites/ankara_citadel.png');
    this.load.image('spring_oasis', 'assets/sprites/spring_oasis.png');
    this.load.image('supply_depot', 'assets/sprites/supply_depot.png');
    this.load.image('camp_outpost', 'assets/sprites/camp_outpost.png');
    this.load.image('player_army', 'assets/sprites/player_army.png');
    this.load.image('rival_army', 'assets/sprites/rival_army.png');
  }

  public create(): void {
    this.nodeVisuals.clear();
    this.dustMotes = [];
    this.pulseTime = 0;
    this.panOffsetX = 0;

    // 1. Background Map
    this.mapBg = this.add.image(0, 0, 'anatolia_map').setOrigin(0, 0).setDepth(0);

    // 2. Route Graphics Layer
    this.routeGraphics = this.add.graphics().setDepth(5);
    this.compareLabelsGroup = this.add.container(0, 0).setDepth(15);

    // 3. Location Nodes
    for (const node of MAP_NODES) {
      const container = this.add.container(0, 0).setDepth(10);

      const halo = this.add
        .circle(0, 4, 38, node.kind === 'spring' || node.kind === 'depot' ? 0x2fb7b2 : 0xe5a83b, 0.25)
        .setStrokeStyle(2.5, node.kind === 'objective' ? 0xffd166 : 0xffffff, 0.7);

      const sprite = this.add.image(0, 0, node.spriteKey).setOrigin(0.5, 0.56);

      const labelText = this.add
        .text(0, 34, node.shortName, {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#fff6e0',
          stroke: '#241509',
          strokeThickness: 3,
        })
        .setOrigin(0.5, 0.5);

      const labelBg = this.add
        .rectangle(0, 34, labelText.width + 14, 21, 0x25170d, 0.84)
        .setStrokeStyle(1, 0xb68642, 0.85);

      const badgeText = this.add
        .text(0, -34, this.getNodeBadge(node), {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: node.kind === 'spring' || node.kind === 'depot' ? '#8bf4ee' : '#ffd98a',
          backgroundColor: 'rgba(28, 18, 11, 0.86)',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5, 0.5);

      container.add([halo, sprite, labelBg, labelText, badgeText]);

      const hitZone = new Phaser.Geom.Circle(0, 0, 46);
      container.setInteractive(hitZone, Phaser.Geom.Circle.Contains);
      if (container.input) {
        container.input.cursor = 'pointer';
      }
      container.on('pointerdown', () => {
        if (this.sim.state.screen === 'playing' && !this.sim.state.activePopup) {
          this.sim.selectNode(node.id);
        }
      });

      this.nodeVisuals.set(node.id, {
        node,
        container,
        halo,
        sprite,
        labelBg,
        labelText,
        badgeText,
      });
    }

    // 4. Army Tokens
    this.rivalToken = this.add.image(0, 0, 'rival_army').setOrigin(0.5, 0.78).setDepth(20);
    this.rivalLabel = this.add
      .text(0, 0, 'Bayezid', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#ffd6cc',
        backgroundColor: 'rgba(115, 29, 18, 0.88)',
        padding: { x: 5, y: 2 },
      })
      .setOrigin(0.5, 0)
      .setDepth(21);

    this.playerToken = this.add.image(0, 0, 'player_army').setOrigin(0.5, 0.78).setDepth(25);

    // 5. Atmospheric Dust Overlay & Sand Motes
    this.dustOverlay = this.add
      .rectangle(0, 0, this.scale.width, this.scale.height, 0xc78946, 0)
      .setOrigin(0, 0)
      .setDepth(30);

    for (let i = 0; i < 42; i++) {
      const r = Phaser.Math.FloatBetween(1.5, 4.2);
      const mote = this.add
        .circle(
          Phaser.Math.Between(0, this.scale.width),
          Phaser.Math.Between(0, this.scale.height),
          r,
          i % 3 === 0 ? 0xf5d6a3 : 0xdba362,
          0.35
        )
        .setDepth(31);
      this.dustMotes.push({
        sprite: mote,
        vx: Phaser.Math.FloatBetween(24, 65),
        vy: Phaser.Math.FloatBetween(-8, 12),
        baseAlpha: Phaser.Math.FloatBetween(0.15, 0.35),
      });
    }

    // 6. Drag-to-pan on narrow portrait screens
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (!this.isPortrait) return;
      this.isDragging = true;
      this.dragStartX = pointer.x;
      this.dragStartPan = this.panOffsetX;
    });
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !this.isPortrait) return;
      const dx = pointer.x - this.dragStartX;
      const maxPan = Math.max(0, (this.mapDrawW - this.scale.width) * 0.5);
      this.panOffsetX = Phaser.Math.Clamp(this.dragStartPan + dx, -maxPan, maxPan);
      this.applyPositions(false);
    });
    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    // 7. Wire resize and simulation listeners (cleaned up on shutdown)
    this.boundResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutMap(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.boundResize);

    this.boundStateChanged = () => {
      this.centerPanOnPlayer();
      this.refreshVisuals();
    };
    this.sim.on('stateChanged', this.boundStateChanged);

    this.boundArmyMoved = (evt: { from: string; to: string }) => {
      this.animateArmyMove(evt.from, evt.to);
    };
    this.sim.on('armyMoved', this.boundArmyMoved);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      if (this.boundResize) this.scale.off('resize', this.boundResize);
      if (this.boundStateChanged) this.sim.off('stateChanged', this.boundStateChanged);
      if (this.boundArmyMoved) this.sim.off('armyMoved', this.boundArmyMoved);
    });

    // Initial layout
    this.layoutMap(this.scale.width, this.scale.height);
    this.refreshVisuals();
  }

  private getNodeBadge(node: MapNode): string {
    if (node.kind === 'objective') return 'OBJECTIVE';
    if (node.kind === 'spring') return '+WATER SPRING';
    if (node.kind === 'depot') return '+SUPPLY BASE';
    if (node.kind === 'ford') return 'RIVER FORD';
    if (node.kind === 'start') return 'START';
    return 'ARID STEPPE';
  }

  private layoutMap(viewW: number, viewH: number): void {
    this.isPortrait = viewW < viewH * 1.1;
    const mapAspect = 2048 / 1024; // 2:1

    if (this.isPortrait) {
      // Fill height smoothly so portrait phones see lush cartography with smooth horizontal pan
      this.mapDrawH = viewH;
      this.mapDrawW = Math.max(viewW * 1.65, viewH * mapAspect * 0.68);
      this.mapOffsetY = 0;
    } else {
      // Cover viewport on landscape/desktop
      const scaleCover = Math.max(viewW / 2048, viewH / 1024);
      this.mapDrawW = 2048 * scaleCover;
      this.mapDrawH = 1024 * scaleCover;
      this.mapOffsetY = (viewH - this.mapDrawH) * 0.5;
      this.panOffsetX = 0;
    }

    this.dustOverlay.setSize(viewW, viewH);
    this.centerPanOnPlayer();
    this.applyPositions(false);
    this.drawRoutes();
  }

  private centerPanOnPlayer(): void {
    if (!this.isPortrait) return;
    const viewW = this.scale.width;
    const curNode = getNodeById(this.sim.state.currentNodeId);
    if (!curNode) return;
    const targetScreenX = viewW * 0.55;
    const nodeLocalX = curNode.nx * this.mapDrawW;
    const desiredOffset = targetScreenX - nodeLocalX;
    const baseOffset = (viewW - this.mapDrawW) * 0.5;
    const maxPan = Math.max(0, (this.mapDrawW - viewW) * 0.5);
    this.panOffsetX = Phaser.Math.Clamp(desiredOffset - baseOffset, -maxPan, maxPan);
  }

  private nodeToScreen(nx: number, ny: number): { x: number; y: number } {
    const viewW = this.scale.width;
    const viewH = this.scale.height;
    this.mapOffsetX = (viewW - this.mapDrawW) * 0.5 + this.panOffsetX;

    // Keep nodes cleanly inside the safe play band between top HUD and bottom dock
    const safeTop = this.isPortrait ? 138 : 100;
    const safeBottom = this.isPortrait ? 148 : 124;
    const usableH = Math.max(190, viewH - safeTop - safeBottom);
    const normY = Phaser.Math.Clamp((ny - 0.24) / 0.52, 0, 1);

    return {
      x: this.mapOffsetX + nx * this.mapDrawW,
      y: safeTop + normY * usableH,
    };
  }

  private applyPositions(skipPlayerTween = false): void {
    const viewW = this.scale.width;
    this.mapOffsetX = (viewW - this.mapDrawW) * 0.5 + this.panOffsetX;
    this.mapBg.setPosition(this.mapOffsetX, this.mapOffsetY);
    this.mapBg.setDisplaySize(this.mapDrawW, this.mapDrawH);

    const spriteScale = Phaser.Math.Clamp(Math.min(this.scale.width, this.scale.height) / 2600, 0.22, 0.34);

    for (const vis of this.nodeVisuals.values()) {
      const pos = this.nodeToScreen(vis.node.nx, vis.node.ny);
      vis.container.setPosition(pos.x, pos.y);
      const boost = vis.node.kind === 'objective' ? 1.18 : 1.0;
      vis.sprite.setScale(spriteScale * boost);
    }

    const curNode = getNodeById(this.sim.state.currentNodeId);
    if (curNode && !skipPlayerTween) {
      const pPos = this.nodeToScreen(curNode.nx, curNode.ny);
      this.playerToken.setPosition(pPos.x - 30, pPos.y + 6);
      this.playerToken.setScale(spriteScale * 1.16);
    }

    const rWp = RIVAL_WAYPOINTS[this.sim.state.rivalNodeIndex] ?? RIVAL_WAYPOINTS[0];
    const rPos = this.nodeToScreen(rWp.nx, rWp.ny);
    this.rivalToken.setPosition(rPos.x, rPos.y);
    this.rivalToken.setScale(spriteScale * 1.08);
    this.rivalLabel.setPosition(rPos.x, rPos.y + 8);
  }

  private animateArmyMove(fromId: string, toId: string): void {
    const fromNode = getNodeById(fromId);
    const toNode = getNodeById(toId);
    if (!fromNode || !toNode) return;

    this.centerPanOnPlayer();
    const start = this.nodeToScreen(fromNode.nx, fromNode.ny);
    const end = this.nodeToScreen(toNode.nx, toNode.ny);
    this.playerToken.setPosition(start.x - 30, start.y + 6);

    this.tweens.killTweensOf(this.playerToken);
    this.tweens.add({
      targets: this.playerToken,
      x: end.x - 30,
      y: end.y + 6,
      duration: 520,
      ease: 'Cubic.easeInOut',
    });
  }

  private refreshVisuals(): void {
    this.applyPositions(false);
    this.drawRoutes();

    const reachableIds = new Set(this.sim.getReachableEdges().map((e) => e.to));
    const isStorm = this.sim.state.weather === 'dust_storm';

    for (const [id, vis] of this.nodeVisuals.entries()) {
      const isCurrent = id === this.sim.state.currentNodeId;
      const isSelected = id === this.sim.state.selectedNodeId;
      const isReachable = reachableIds.has(id) && !isStorm;
      const isCaptured = this.sim.state.capturedSupplyIds.includes(id);

      if (isSelected) {
        vis.halo.setFillStyle(0x4be0d8, 0.45);
        vis.halo.setStrokeStyle(3.5, 0xffffff, 1);
        vis.halo.setVisible(true);
      } else if (isReachable) {
        const col = vis.node.kind === 'spring' || vis.node.kind === 'depot' ? 0x2fb7b2 : 0xf0ad4e;
        vis.halo.setFillStyle(col, 0.30);
        vis.halo.setStrokeStyle(2.5, 0xfff1c9, 0.9);
        vis.halo.setVisible(true);
      } else if (isCurrent) {
        vis.halo.setFillStyle(0x4be0d8, 0.22);
        vis.halo.setStrokeStyle(2, 0x7ee3de, 0.8);
        vis.halo.setVisible(true);
      } else {
        vis.halo.setVisible(false);
      }

      if (isCaptured) {
        vis.badgeText.setText('SECURED ✓');
        vis.badgeText.setColor('#a5ffcb');
      } else {
        vis.badgeText.setText(this.getNodeBadge(vis.node));
      }
    }

    // Smooth dust storm veil
    const targetAlpha = isStorm ? 0.42 : 0;
    this.tweens.killTweensOf(this.dustOverlay);
    this.tweens.add({
      targets: this.dustOverlay,
      fillAlpha: targetAlpha,
      duration: 500,
      ease: 'Sine.easeOut',
    });
  }

  private drawRoutes(): void {
    this.routeGraphics.clear();
    this.compareLabelsGroup.removeAll(true);

    const compareOn = this.sim.state.compareRoutes;
    const reachable = this.sim.getReachableEdges();
    const reachableSet = new Set(reachable.map((e) => `${e.from}->${e.to}`));

    for (const edge of MAP_EDGES) {
      const fromNode = getNodeById(edge.from);
      const toNode = getNodeById(edge.to);
      if (!fromNode || !toNode) continue;

      const p1 = this.nodeToScreen(fromNode.nx, fromNode.ny);
      const p2 = this.nodeToScreen(toNode.nx, toNode.ny);
      const isReachable = reachableSet.has(`${edge.from}->${edge.to}`);
      const isSelected = edge.from === this.sim.state.currentNodeId && edge.to === this.sim.state.selectedNodeId;

      let color = 0x5c3e26;
      let alpha = 0.55;
      let width = 3;

      if (compareOn) {
        if (edge.corridor === 'direct') {
          color = 0xd94b2b;
          alpha = isReachable ? 0.95 : 0.7;
          width = isReachable ? 5 : 3.5;
        } else if (edge.corridor === 'flank') {
          color = 0x22b5ae;
          alpha = isReachable ? 0.95 : 0.72;
          width = isReachable ? 5 : 3.5;
        } else {
          color = 0xd49c3d;
          alpha = 0.65;
          width = 3;
        }
      } else if (isSelected) {
        color = 0x56ebe4;
        alpha = 1;
        width = 5.5;
      } else if (isReachable) {
        color = edge.corridor === 'flank' ? 0x2fb7b2 : 0xe8a43a;
        alpha = 0.92;
        width = 4.5;
      }

      // Draw dashed cartographic path
      this.drawDashedLine(p1.x, p1.y, p2.x, p2.y, color, width, alpha, edge.corridor === 'direct' ? 10 : 14);

      // Show route comparison cost badge when Compare Routes is ON and edge is reachable
      if (compareOn && isReachable) {
        const mx = (p1.x + p2.x) * 0.5;
        const my = (p1.y + p2.y) * 0.5;
        const label =
          edge.corridor === 'flank'
            ? `Flank: ${edge.days}d • +Water`
            : `Direct: ${edge.forcedDays}d • -${edge.waterCost + 8}W`;
        const tag = this.add
          .text(mx, my, label, {
            fontFamily: 'VarelaRound, sans-serif',
            fontSize: '11px',
            fontStyle: 'bold',
            color: edge.corridor === 'flank' ? '#d8fffc' : '#ffe2d6',
            backgroundColor: edge.corridor === 'flank' ? 'rgba(18, 92, 90, 0.92)' : 'rgba(138, 42, 22, 0.92)',
            padding: { x: 6, y: 3 },
          })
          .setOrigin(0.5, 0.5);
        this.compareLabelsGroup.add(tag);
      }
    }
  }

  private drawDashedLine(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color: number,
    width: number,
    alpha: number,
    dashLen: number
  ): void {
    const dist = Phaser.Math.Distance.Between(x1, y1, x2, y2);
    const steps = Math.max(1, Math.floor(dist / (dashLen * 1.65)));
    this.routeGraphics.lineStyle(width, color, alpha);
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps;
      const t1 = Math.min(1, t0 + 0.58 / steps);
      this.routeGraphics.beginPath();
      this.routeGraphics.moveTo(Phaser.Math.Linear(x1, x2, t0), Phaser.Math.Linear(y1, y2, t0));
      this.routeGraphics.lineTo(Phaser.Math.Linear(x1, x2, t1), Phaser.Math.Linear(y1, y2, t1));
      this.routeGraphics.strokePath();
    }
  }

  public getPlayerScreenPos(): { x: number; y: number } {
    return { x: Math.round(this.playerToken?.x ?? 0), y: Math.round(this.playerToken?.y ?? 0) };
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.pulseTime += dt;

    // Gentle pulse on reachable halos
    const pulse = 1 + Math.sin(this.pulseTime * 3.4) * 0.08;
    for (const vis of this.nodeVisuals.values()) {
      if (vis.halo.visible) {
        vis.halo.setScale(pulse);
      }
    }

    // Drift sand/dust motes (accelerate dramatically during Dust Storm)
    const isStorm = this.sim.state.weather === 'dust_storm';
    const speedMult = isStorm ? 6.5 : 1.0;
    const viewW = this.scale.width;
    const viewH = this.scale.height;

    for (const m of this.dustMotes) {
      m.sprite.x += m.vx * speedMult * dt;
      m.sprite.y += (m.vy + (isStorm ? 18 : 0)) * speedMult * dt;
      m.sprite.alpha = isStorm ? Math.min(0.85, m.baseAlpha * 2.4) : m.baseAlpha;
      if (m.sprite.x > viewW + 10) m.sprite.x = -10;
      if (m.sprite.y > viewH + 10) m.sprite.y = -10;
      if (m.sprite.y < -10) m.sprite.y = viewH + 10;
    }
  }
}
