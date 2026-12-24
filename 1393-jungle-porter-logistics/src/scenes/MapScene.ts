import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import {
  MAP_EDGES,
  MAP_HEIGHT,
  MAP_NODES,
  MAP_WIDTH,
  PX_PER_KM,
  TERRAIN_SPECS,
} from '../data/petenMap';
import {
  evaluateRoute,
  getEffectiveTerrain,
  getHubRangeRingsKm,
  getNeighbors,
  getNodeById,
} from '../sim/logistics';
import type { MapEdge, MapNode, MissionConfig, RouteEvaluation } from '../types';

export interface MapSceneEvents {
  ready: () => void;
  nodeClicked: (nodeId: string) => void;
  edgeClicked: (edgeId: string) => void;
  dispatchComplete: (evaluation: RouteEvaluation) => void;
  porterStep: () => void;
}

interface NodeVisual {
  node: MapNode;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  halo: Phaser.GameObjects.Graphics;
  badgeBg: Phaser.GameObjects.Graphics;
  nameText: Phaser.GameObjects.Text;
  tagText: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
}

interface ActivePorterAnim {
  sprite: Phaser.GameObjects.Image;
  legs: { from: MapNode; to: MapNode; edge: MapEdge; legIdx: number; failed: boolean }[];
  segmentIdx: number;
  t: number; // 0..1 along current segment
  stepTimer: number;
  evaluation: RouteEvaluation;
  label: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  public bus = new EventEmitter<MapSceneEvents>();

  private mission!: MissionConfig;
  private path: string[] = ['calakmul'];
  private stagingPosts = new Set<string>(['calakmul']);
  private pavedEdges = new Set<string>();
  private selectedNodeId: string | null = null;
  private tutorialHighlightNodeId: string | null = null;
  private hoveredNodeId: string | null = null;

  private bgImage!: Phaser.GameObjects.Image;
  private ringsGfx!: Phaser.GameObjects.Graphics;
  private edgesGfx!: Phaser.GameObjects.Graphics;
  private routeGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private edgeLabels: Phaser.GameObjects.Container[] = [];
  private nodeVisuals = new Map<string, NodeVisual>();
  private porterAnim: ActivePorterAnim | null = null;
  private pulseTime = 0;

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public preload(): void {
    if (!this.textures.exists('peten_map')) {
      this.load.image('peten_map', 'assets/backgrounds/peten_map.png');
    }
    if (!this.textures.exists('city_calakmul')) {
      this.load.image('city_calakmul', 'assets/sprites/city_calakmul.png');
    }
    if (!this.textures.exists('city_tikal')) {
      this.load.image('city_tikal', 'assets/sprites/city_tikal.png');
    }
    if (!this.textures.exists('settlement')) {
      this.load.image('settlement', 'assets/sprites/settlement.png');
    }
    if (!this.textures.exists('staging_post')) {
      this.load.image('staging_post', 'assets/sprites/staging_post.png');
    }
    if (!this.textures.exists('porter')) {
      this.load.image('porter', 'assets/sprites/porter.png');
    }
  }

  public create(): void {
    this.nodeVisuals.clear();
    this.edgeLabels = [];
    this.porterAnim = null;
    this.pulseTime = 0;

    // 1. Background limestone & Petén jungle glyph map
    this.bgImage = this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, 'peten_map');
    this.bgImage.setDisplaySize(MAP_WIDTH, MAP_HEIGHT);
    this.bgImage.setDepth(0);

    // Subtle warm parchment tint & vignette depth layers
    this.ringsGfx = this.add.graphics().setDepth(2);
    const ringMaskShape = this.add.graphics().setVisible(false);
    ringMaskShape.fillStyle(0xffffff);
    ringMaskShape.fillRect(68, 52, MAP_WIDTH - 136, MAP_HEIGHT - 104);
    this.ringsGfx.setMask(ringMaskShape.createGeometryMask());

    this.edgesGfx = this.add.graphics().setDepth(4);
    this.routeGfx = this.add.graphics().setDepth(6);
    this.fxGfx = this.add.graphics().setDepth(25);

    // 2. Build interactive edge labels (clickable to pave Sacbe when unlocked)
    this.buildEdgeLabels();

    // 3. Build interactive settlement/city nodes
    this.buildNodeVisuals();

    // 4. Camera framing & responsive resize listener
    this.updateCameraLayout(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.updateCameraLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    this.bus.emit('ready');
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta, 50) / 1000;
    this.stepSimulation(dt);
  }

  public stepSimulation(dt: number): void {
    this.pulseTime += dt;

    // Animate subtle pulse on target node / tutorial highlight / active range rings
    this.drawPulseFx();

    if (this.porterAnim) {
      this.updatePorterAnim(dt);
    }
  }

  public syncState(params: {
    mission: MissionConfig;
    path: string[];
    stagingPosts: Set<string>;
    pavedEdges: Set<string>;
    selectedNodeId: string | null;
    tutorialHighlightNodeId: string | null;
  }): void {
    this.mission = params.mission;
    this.path = [...params.path];
    this.stagingPosts = new Set(params.stagingPosts);
    this.pavedEdges = new Set(params.pavedEdges);
    this.selectedNodeId = params.selectedNodeId;
    this.tutorialHighlightNodeId = params.tutorialHighlightNodeId;

    this.cancelPorterAnim();
    this.redrawAll();
  }

  public startPorterDispatch(evaluation: RouteEvaluation): void {
    this.cancelPorterAnim();
    if (this.path.length < 2) return;

    const segments: ActivePorterAnim['legs'] = [];
    for (let li = 0; li < evaluation.legs.length; li++) {
      const leg = evaluation.legs[li];
      for (let i = 0; i < leg.nodePath.length - 1; i++) {
        const from = getNodeById(leg.nodePath[i]);
        const to = getNodeById(leg.nodePath[i + 1]);
        const edge = MAP_EDGES.find((e) => e.id === leg.edgeIds[i]);
        if (from && to && edge) {
          segments.push({ from, to, edge, legIdx: li, failed: !leg.feasible });
        }
      }
    }
    if (segments.length === 0) return;

    const startNode = segments[0].from;
    const sprite = this.add.image(startNode.x, startNode.y - 12, 'porter');
    sprite.setScale(0.32);
    sprite.setDepth(30);

    const label = this.add
      .text(startNode.x, startNode.y - 54, '35.0 kg', {
        fontFamily: '"SpaceMono", monospace',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#fef6e4',
        backgroundColor: '#1f2b24',
        padding: { x: 6, y: 3 },
      })
      .setOrigin(0.5, 1)
      .setDepth(32);

    this.porterAnim = {
      sprite,
      legs: segments,
      segmentIdx: 0,
      t: 0,
      stepTimer: 0,
      evaluation,
      label,
    };
  }

  public isDispatching(): boolean {
    return this.porterAnim !== null;
  }

  public getPorterPosition(): { x: number; y: number } {
    if (this.porterAnim) {
      return { x: this.porterAnim.sprite.x, y: this.porterAnim.sprite.y };
    }
    const lastId = this.path[this.path.length - 1] ?? 'calakmul';
    const node = getNodeById(lastId);
    return node ? { x: node.x, y: node.y } : { x: 245, y: 220 };
  }

  private cancelPorterAnim(): void {
    if (this.porterAnim) {
      this.porterAnim.sprite.destroy();
      this.porterAnim.label.destroy();
      this.porterAnim = null;
    }
  }

  private updatePorterAnim(dt: number): void {
    const anim = this.porterAnim;
    if (!anim) return;

    const seg = anim.legs[anim.segmentIdx];
    const speed = 1.05; // ~0.95s per segment for crisp visual pacing
    anim.t += dt * speed;
    anim.stepTimer += dt;

    if (anim.stepTimer >= 0.24) {
      anim.stepTimer = 0;
      this.bus.emit('porterStep');
    }

    const clampedT = Math.min(1, anim.t);
    const x = Phaser.Math.Linear(seg.from.x, seg.to.x, clampedT);
    const y = Phaser.Math.Linear(seg.from.y, seg.to.y, clampedT);
    const bob = Math.abs(Math.sin(anim.t * Math.PI * 5)) * 6;

    anim.sprite.setPosition(x, y - 14 - bob);
    anim.sprite.setFlipX(seg.to.x < seg.from.x);

    // Live maize pack readout along current leg
    const legEval = anim.evaluation.legs[seg.legIdx];
    if (legEval) {
      const approxRemain = Math.max(
        0,
        35 - legEval.maizeBurnedKg * ((anim.segmentIdx === anim.legs.length - 1 ? clampedT : clampedT * 0.8 + 0.1)),
      );
      anim.label.setPosition(x, y - 58 - bob);
      anim.label.setText(
        seg.failed && clampedT > 0.65
          ? '0.0 kg — OUT OF FOOD!'
          : `${approxRemain.toFixed(1)} kg maize`,
      );
      anim.label.setStyle({
        backgroundColor: seg.failed && clampedT > 0.65 ? '#9e2a2b' : '#1f2b24',
      });
    }

    if (anim.t >= 1) {
      if (seg.failed) {
        // Stop early on failed leg
        const evaluation = anim.evaluation;
        this.cancelPorterAnim();
        this.bus.emit('dispatchComplete', evaluation);
        return;
      }
      anim.segmentIdx++;
      anim.t = 0;
      if (anim.segmentIdx >= anim.legs.length) {
        const evaluation = anim.evaluation;
        this.cancelPorterAnim();
        this.bus.emit('dispatchComplete', evaluation);
      }
    }
  }

  private buildNodeVisuals(): void {
    for (const node of MAP_NODES) {
      const container = this.add.container(node.x, node.y).setDepth(14);
      const halo = this.add.graphics();
      container.add(halo);

      let texKey = 'settlement';
      let baseScale = 0.34;
      if (node.kind === 'capital_origin') {
        texKey = 'city_calakmul';
        baseScale = 0.44;
      } else if (node.kind === 'capital_target') {
        texKey = 'city_tikal';
        baseScale = 0.44;
      }

      const sprite = this.add.image(0, -10, texKey).setScale(baseScale);
      container.add(sprite);

      const badgeBg = this.add.graphics();
      container.add(badgeBg);

      const nameText = this.add
        .text(0, 44, node.name, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: '18px',
          fontStyle: 'bold',
          color: '#fdf7eb',
          align: 'center',
        })
        .setOrigin(0.5, 0.5);
      container.add(nameText);

      const tagText = this.add
        .text(0, 64, '', {
          fontFamily: '"SpaceMono", monospace',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#f3d58d',
          align: 'center',
        })
        .setOrigin(0.5, 0.5);
      container.add(tagText);

      // Generous hit area for comfortable desktop clicks and phone taps
      const hitZone = this.add
        .zone(0, 0, 128, 128)
        .setInteractive({ useHandCursor: true });
      container.add(hitZone);

      hitZone.on('pointerover', () => {
        this.hoveredNodeId = node.id;
        sprite.setScale(baseScale * 1.08);
      });
      hitZone.on('pointerout', () => {
        if (this.hoveredNodeId === node.id) this.hoveredNodeId = null;
        sprite.setScale(baseScale);
      });
      hitZone.on('pointerdown', () => {
        this.bus.emit('nodeClicked', node.id);
      });

      this.nodeVisuals.set(node.id, {
        node,
        container,
        sprite,
        halo,
        badgeBg,
        nameText,
        tagText,
        hitZone,
      });
    }
  }

  private buildEdgeLabels(): void {
    for (const edge of MAP_EDGES) {
      const a = getNodeById(edge.from);
      const b = getNodeById(edge.to);
      if (!a || !b) continue;

      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;

      const container = this.add.container(mx, my).setDepth(10);
      const bg = this.add.graphics();
      const label = this.add
        .text(0, 0, '', {
          fontFamily: '"SpaceMono", monospace',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fdf6e3',
          align: 'center',
        })
        .setOrigin(0.5, 0.5);

      const hit = this.add
        .zone(0, 0, 96, 36)
        .setInteractive({ useHandCursor: true });
      hit.on('pointerdown', () => {
        this.bus.emit('edgeClicked', edge.id);
      });

      container.add([bg, label, hit]);
      container.setData('edge', edge);
      container.setData('bg', bg);
      container.setData('label', label);
      this.edgeLabels.push(container);
    }
  }

  private redrawAll(): void {
    if (!this.mission) return;
    const unlocked = new Set(this.mission.unlockedNodes);
    const evaluation = evaluateRoute(
      this.path,
      this.stagingPosts,
      this.pavedEdges,
      this.mission,
    );

    this.drawConcentricRings(unlocked);
    this.drawEdges(unlocked);
    this.drawPlannedRoute(evaluation);
    this.updateNodesVisuals(unlocked);
  }

  private drawConcentricRings(unlocked: Set<string>): void {
    this.ringsGfx.clear();

    // Draw concentric porter-range rings around Calakmul & every active Ally-Staging Post
    for (const hubId of this.stagingPosts) {
      if (!unlocked.has(hubId)) continue;
      const hub = getNodeById(hubId);
      if (!hub) continue;

      const rings = getHubRangeRingsKm(hubId, this.pavedEdges);

      // 1. Inner High-Efficiency Jade Ring (>50% payload)
      const r1 = rings.highEffKm * PX_PER_KM;
      this.ringsGfx.fillStyle(0x2a8c76, 0.08);
      this.ringsGfx.fillCircle(hub.x, hub.y, r1);
      this.ringsGfx.lineStyle(2, 0x2a8c76, 0.55);
      this.ringsGfx.strokeCircle(hub.x, hub.y, r1);

      // 2. Middle Moderate-Efficiency Ochre Ring (25-50% payload)
      const r2 = rings.medEffKm * PX_PER_KM;
      this.ringsGfx.fillStyle(0xc9942e, 0.045);
      this.ringsGfx.fillCircle(hub.x, hub.y, r2);
      this.ringsGfx.lineStyle(2, 0xc9942e, 0.5);
      this.ringsGfx.strokeCircle(hub.x, hub.y, r2);

      // 3. Outer Zero-Surplus Operational Reach Ring (dashed terracotta)
      const r3 = rings.maxJungleKm * PX_PER_KM;
      this.drawDashedCircle(this.ringsGfx, hub.x, hub.y, r3, 0xc45335, 0.78, 3, 44);

      // 4. If connected to a Sacbe, faint ivory outer causeway reach halo
      if (rings.hasSacbe) {
        const rSacbe = rings.maxSacbeKm * PX_PER_KM;
        this.drawDashedCircle(this.ringsGfx, hub.x, hub.y, rSacbe, 0xf2e4c4, 0.42, 2, 64);
      }
    }
  }

  private drawDashedCircle(
    gfx: Phaser.GameObjects.Graphics,
    cx: number,
    cy: number,
    radius: number,
    color: number,
    alpha: number,
    lineWidth: number,
    segments: number,
  ): void {
    gfx.lineStyle(lineWidth, color, alpha);
    const step = (Math.PI * 2) / segments;
    for (let i = 0; i < segments; i += 2) {
      const a0 = i * step;
      const a1 = (i + 1) * step;
      gfx.beginPath();
      gfx.arc(cx, cy, radius, a0, a1, false);
      gfx.strokePath();
    }
  }

  private drawEdges(unlocked: Set<string>): void {
    this.edgesGfx.clear();

    for (const container of this.edgeLabels) {
      const edge = container.getData('edge') as MapEdge;
      const bg = container.getData('bg') as Phaser.GameObjects.Graphics;
      const label = container.getData('label') as Phaser.GameObjects.Text;

      const visible = unlocked.has(edge.from) && unlocked.has(edge.to);
      container.setVisible(visible);
      if (!visible) continue;

      const a = getNodeById(edge.from)!;
      const b = getNodeById(edge.to)!;
      const terrain = getEffectiveTerrain(edge, this.pavedEdges);
      const spec = TERRAIN_SPECS[terrain];

      // Draw styled terrain road between a and b
      if (terrain === 'sacbe') {
        // Raised white limestone causeway with dark stone border
        this.edgesGfx.lineStyle(11, 0x4b4234, 0.75);
        this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
        this.edgesGfx.lineStyle(7, 0xf4ebd6, 0.96);
        this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
      } else if (terrain === 'jungle') {
        this.edgesGfx.lineStyle(7, 0x1b3628, 0.6);
        this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
        this.edgesGfx.lineStyle(4, 0x4a8f65, 0.85);
        this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
      } else {
        // Swampy bajo: muddy dashed-like dark teal corridor
        this.edgesGfx.lineStyle(8, 0x263f42, 0.65);
        this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
        this.edgesGfx.lineStyle(4, 0x6c9ba0, 0.9);
        this.edgesGfx.lineBetween(a.x, a.y, b.x, b.y);
      }

      // Edge distance & terrain pill
      const canPave =
        this.mission.unlockedTools.sacbeUpgrade &&
        edge.upgradableToSacbe &&
        terrain !== 'sacbe';
      const pillText = `${edge.distanceKm}km ${spec.shortLabel}${canPave ? ' ⚒' : ''}`;
      label.setText(pillText);

      const padX = 8;
      const padY = 4;
      const w = label.width + padX * 2;
      const h = label.height + padY * 2;
      bg.clear();
      const fillCol =
        terrain === 'sacbe' ? 0x3b3326 : terrain === 'bajo' ? 0x203b40 : 0x1e3528;
      const strokeCol =
        terrain === 'sacbe' ? 0xf2e4c4 : terrain === 'bajo' ? 0x7cb5bc : 0x6dbb87;
      bg.fillStyle(fillCol, 0.9);
      bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
      bg.lineStyle(1.5, strokeCol, 0.9);
      bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);
    }
  }

  private drawPlannedRoute(evaluation: RouteEvaluation): void {
    this.routeGfx.clear();
    if (this.path.length < 2) return;

    for (const leg of evaluation.legs) {
      const color = leg.feasible ? 0xf5b73b : 0xd9483b;
      for (let i = 0; i < leg.nodePath.length - 1; i++) {
        const a = getNodeById(leg.nodePath[i]);
        const b = getNodeById(leg.nodePath[i + 1]);
        if (!a || !b) continue;

        // Glow under-stroke
        this.routeGfx.lineStyle(14, color, 0.25);
        this.routeGfx.lineBetween(a.x, a.y, b.x, b.y);

        // Crisp route line
        this.routeGfx.lineStyle(5, color, 0.95);
        this.routeGfx.lineBetween(a.x, a.y, b.x, b.y);

        // Direction arrowhead at 62% along segment
        const mx = Phaser.Math.Linear(a.x, b.x, 0.62);
        const my = Phaser.Math.Linear(a.y, b.y, 0.62);
        const angle = Math.atan2(b.y - a.y, b.x - a.x);
        const head = 13;
        this.routeGfx.fillStyle(color, 1);
        this.routeGfx.fillTriangle(
          mx + Math.cos(angle) * head,
          my + Math.sin(angle) * head,
          mx + Math.cos(angle + 2.45) * head,
          my + Math.sin(angle + 2.45) * head,
          mx + Math.cos(angle - 2.45) * head,
          my + Math.sin(angle - 2.45) * head,
        );
      }
    }
  }

  private updateNodesVisuals(unlocked: Set<string>): void {
    const lastInPath = this.path[this.path.length - 1];
    const nextReachable = new Set(getNeighbors(lastInPath, this.mission.unlockedNodes));

    for (const [id, vis] of this.nodeVisuals.entries()) {
      const isUnlocked = unlocked.has(id);
      vis.container.setVisible(isUnlocked);
      if (!isUnlocked) continue;

      const isStaging = this.stagingPosts.has(id) && vis.node.kind === 'settlement';
      const isOrigin = id === this.mission.originId;
      const isTarget = id === this.mission.targetId;
      const isInPath = this.path.includes(id);
      const isNextCandidate = nextReachable.has(id) && !isInPath;
      const isSelected = this.selectedNodeId === id;

      // Swap texture to staging_post when allied!
      if (vis.node.kind === 'settlement') {
        const wantKey = isStaging ? 'staging_post' : 'settlement';
        if (vis.sprite.texture.key !== wantKey) {
          vis.sprite.setTexture(wantKey);
        }
      }

      // Draw selection / status halo
      vis.halo.clear();
      if (isSelected) {
        vis.halo.lineStyle(4, 0xf7d060, 0.95);
        vis.halo.strokeCircle(0, -4, 54);
      } else if (isTarget) {
        vis.halo.lineStyle(4, 0xe05d44, 0.9);
        vis.halo.strokeCircle(0, -4, 58);
      } else if (isStaging) {
        vis.halo.lineStyle(3.5, 0x35b092, 0.95);
        vis.halo.strokeCircle(0, -4, 48);
      } else if (isNextCandidate) {
        vis.halo.lineStyle(3, 0xf5b73b, 0.72);
        vis.halo.strokeCircle(0, -4, 46);
      }

      // Tag subtitle
      let tag = '';
      if (isOrigin) tag = 'ORIGIN HUB';
      else if (isTarget) tag = 'TARGET GOAL';
      else if (isStaging) tag = 'ALLY STAGING POST';
      else if (isInPath) tag = 'WAYPOINT';
      else if (isNextCandidate) tag = 'TAP TO ROUTE';
      vis.tagText.setText(tag);

      // Contrast plate behind node name + tag
      const w = Math.max(vis.nameText.width, vis.tagText.width) + 22;
      const h = tag ? 42 : 26;
      vis.badgeBg.clear();
      vis.badgeBg.fillStyle(0x1b241e, 0.88);
      vis.badgeBg.fillRoundedRect(-w / 2, 31, w, h, 8);
      vis.badgeBg.lineStyle(
        1.5,
        isTarget ? 0xe05d44 : isStaging ? 0x35b092 : isInPath ? 0xf5b73b : 0xb5a17d,
        0.9,
      );
      vis.badgeBg.strokeRoundedRect(-w / 2, 31, w, h, 8);
    }
  }

  private drawPulseFx(): void {
    this.fxGfx.clear();
    if (!this.mission) return;

    const pulse = (Math.sin(this.pulseTime * 3.5) + 1) / 2;
    const highlightId = this.tutorialHighlightNodeId ?? this.mission.targetId;
    const node = getNodeById(highlightId);
    if (!node) return;
    if (!this.mission.unlockedNodes.includes(highlightId)) return;

    const r = 52 + pulse * 14;
    const col = this.tutorialHighlightNodeId ? 0xf7d060 : 0xe05d44;
    this.fxGfx.lineStyle(3, col, 0.75 - pulse * 0.45);
    this.fxGfx.strokeCircle(node.x, node.y - 4, r);
  }

  private updateCameraLayout(viewW: number, viewH: number): void {
    const cam = this.cameras.main;
    if (!cam) return;

    // Fit the 1600x900 Petén map cleanly with room for top/bottom HUD plates
    const isPortrait = viewH > viewW;
    const padX = isPortrait ? 40 : 120;
    const padY = isPortrait ? 190 : 150;
    const zoomX = viewW / (MAP_WIDTH + padX);
    const zoomY = viewH / (MAP_HEIGHT + padY);
    const zoom = Math.max(0.24, Math.min(zoomX, zoomY));

    cam.setZoom(zoom);
    cam.centerOn(MAP_WIDTH / 2, MAP_HEIGHT / 2 + (isPortrait ? 10 : 18));
  }
}
