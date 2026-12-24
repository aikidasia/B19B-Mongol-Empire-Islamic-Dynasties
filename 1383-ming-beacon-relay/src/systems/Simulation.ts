import EventEmitter from 'eventemitter3';
import {
  CaravanEntity,
  DayPhase,
  EduTopicId,
  GameStateSnapshot,
  MistZone,
  RelayLink,
  ScreenState,
  SignalCode,
  ThreatEvent,
  TowerNode,
  WindDir,
  WindStrength,
} from '../types';
import {
  CARAVAN_ROUTES,
  createInitialNodes,
  MAX_LINK_DISTANCE_GRID,
  MIST_CORRIDORS,
  WIND_DIRS,
  WIND_VECTORS,
} from '../data/mapConfig';
import { SIGNAL_CODE_INFO } from '../data/education';
import { SfxName } from './AudioSystem';

export interface SimulationEvents {
  stateChange: (snapshot: GameStateSnapshot) => void;
  toast: (message: string) => void;
  eduDialog: (topic: EduTopicId) => void;
  sfx: (name: SfxName, rate?: number) => void;
  signalDelivered: (info: { code: SignalCode; points: number; passId: string }) => void;
  raidHit: (info: { passId: string; damage: number }) => void;
  caravanCollected: (info: { gx: number; gy: number; fuelBonus: number }) => void;
}

export class Simulation extends EventEmitter<SimulationEvents> {
  public screen: ScreenState = 'title';
  public nodes: TowerNode[] = createInitialNodes();
  public links: RelayLink[] = [];
  public threats: ThreatEvent[] = [];
  public mistZones: MistZone[] = [];
  public caravans: CaravanEntity[] = [];

  public score = 0;
  public highScore = 0;
  public garrisonHp = 100;
  public wave = 1;
  public phase: DayPhase = 'day';
  public phaseTimer = 0;
  public readonly phaseDuration = 36;

  public selectedCode: SignalCode = 1;
  public windDir: WindDir = 'E';
  public windStrength: WindStrength = 'calm';
  public windTimer = 18;

  public signalsDelivered = 0;
  public caravansCollected = 0;
  public tutorialStep = 0; // 0, 1, 2 = active tutorial; 3 = complete
  public paused = false;

  private shownEduTopics = new Set<EduTopicId>();
  private nextThreatTimer = 4;
  private nextMistTimer = 16;
  private nextCaravanTimer = 20;
  private idCounter = 1;
  private simTime = 0;
  private lastEmitTime = 0;

  constructor() {
    super();
  }

  public setHighScore(val: number): void {
    if (Number.isFinite(val) && val > this.highScore) {
      this.highScore = val;
      this.emitState();
    }
  }

  public startNewGame(skipTutorial = false): void {
    this.screen = 'playing';
    this.nodes = createInitialNodes();
    this.links = [];
    this.threats = [];
    this.mistZones = [];
    this.caravans = [];

    this.score = 0;
    this.garrisonHp = 100;
    this.wave = 1;
    this.phase = 'day';
    this.phaseTimer = 0;
    this.selectedCode = 1;
    this.windDir = 'E';
    this.windStrength = 'calm';
    this.windTimer = 18;

    this.signalsDelivered = 0;
    this.caravansCollected = 0;
    this.tutorialStep = skipTutorial ? 3 : 0;
    this.paused = false;
    this.shownEduTopics.clear();
    this.simTime = 0;

    this.nextThreatTimer = 7;
    this.nextMistTimer = 15;
    this.nextCaravanTimer = 21;

    // Spawn initial Scout threat at Juyong Pass so player has an immediate objective
    this.spawnThreat('pass_mid', 1, skipTutorial ? 34 : 60);
    this.emit('sfx', 'raid_alert');
    this.emitState();
  }

  public skipTutorial(): void {
    if (this.tutorialStep < 3) {
      this.tutorialStep = 3;
      this.emit('toast', 'Full frontier command unlocked!');
      this.emitState();
    }
  }

  public pause(): void {
    this.paused = true;
    this.emitState();
  }

  public resume(): void {
    this.paused = false;
    this.emitState();
  }

  public setSignalCode(code: SignalCode): void {
    if (this.selectedCode === code) return;
    this.selectedCode = code;
    this.emit('sfx', 'click', 0.92 + code * 0.08);
    this.evaluateNetwork();
    this.emitState();
  }

  public clearAllLinks(): void {
    if (this.links.length === 0) return;
    this.links = [];
    this.emit('sfx', 'disconnect');
    this.evaluateNetwork();
    if (this.tutorialStep === 2) {
      this.completeTutorial();
    }
    this.emitState();
  }

  public getNode(id: string): TowerNode | undefined {
    return this.nodes.find((n) => n.id === id);
  }

  public canLink(aId: string, bId: string): boolean {
    if (aId === bId) return false;
    const a = this.getNode(aId);
    const b = this.getNode(bId);
    if (!a || !b) return false;
    // Prevent linking two outer passes directly
    if (a.kind === 'pass' && b.kind === 'pass') return false;
    const dist = Math.hypot(a.gx - b.gx, a.gy - b.gy);
    return dist <= MAX_LINK_DISTANCE_GRID;
  }

  public toggleLink(aId: string, bId: string): 'added' | 'removed' | 'invalid' {
    if (!this.canLink(aId, bId)) return 'invalid';

    const existingIdx = this.links.findIndex(
      (l) =>
        (l.fromId === aId && l.toId === bId) ||
        (l.fromId === bId && l.toId === aId)
    );

    if (existingIdx >= 0) {
      this.links.splice(existingIdx, 1);
      this.emit('sfx', 'disconnect');
      this.evaluateNetwork();
      if (this.tutorialStep === 2) {
        this.completeTutorial();
      }
      this.emitState();
      return 'removed';
    }

    const a = this.getNode(aId)!;
    const b = this.getNode(bId)!;
    if (a.kind === 'tower' && a.fuel <= 1) {
      this.emit('toast', `${a.name} is out of firewood! Wait or tap a Caravan.`);
      return 'invalid';
    }
    if (b.kind === 'tower' && b.fuel <= 1) {
      this.emit('toast', `${b.name} is out of firewood! Wait or tap a Caravan.`);
      return 'invalid';
    }

    this.links.push({
      id: `link_${this.idCounter++}`,
      fromId: aId,
      toId: bId,
      blockedByMist: false,
      blockedByWind: false,
      active: true,
    });

    this.emit('sfx', 'connect');
    if (this.tutorialStep === 0) {
      this.tutorialStep = 1;
    }

    this.evaluateNetwork();
    this.emitState();
    return 'added';
  }

  public collectCaravan(caravanId: string): boolean {
    const c = this.caravans.find((item) => item.id === caravanId && !item.collected);
    if (!c) return false;

    c.collected = true;
    this.caravansCollected += 1;
    this.score += 75;
    this.garrisonHp = Math.min(100, this.garrisonHp + 10);

    // Resupply nearby watchtowers generously and all other towers slightly
    for (const node of this.nodes) {
      if (node.kind !== 'tower') continue;
      const dist = Math.hypot(node.gx - c.gx, node.gy - c.gy);
      const bonus = dist <= 2.4 ? c.fuelBonus : 15;
      node.fuel = Math.min(node.maxFuel, node.fuel + bonus);
    }

    this.emit('sfx', 'caravan');
    this.emit('caravanCollected', { gx: c.gx, gy: c.gy, fuelBonus: c.fuelBonus });
    this.emit('toast', 'Caravan resupplied firewood & herbs (+10 Garrison)!');
    this.updateHighScore();
    this.evaluateNetwork();
    this.emitState();
    return true;
  }

  public step(dt: number): void {
    if (this.screen !== 'playing' || this.paused) return;
    const clampedDt = Math.min(Math.max(dt, 0), 0.25);
    this.simTime += clampedDt;

    // 1. Update Mist Zones
    for (let i = this.mistZones.length - 1; i >= 0; i--) {
      const m = this.mistZones[i];
      m.timeRemaining -= clampedDt;
      const fadeIn = Math.min(1, (m.maxTime - m.timeRemaining) / 2.0);
      const fadeOut = Math.min(1, m.timeRemaining / 2.0);
      m.alpha = Math.max(0, Math.min(fadeIn, fadeOut));
      if (m.timeRemaining <= 0) {
        this.mistZones.splice(i, 1);
      }
    }

    // 2. Update Caravans
    for (let i = this.caravans.length - 1; i >= 0; i--) {
      const c = this.caravans[i];
      if (c.collected) {
        this.caravans.splice(i, 1);
        continue;
      }
      const p0 = c.waypoints[c.segmentIndex];
      const p1 = c.waypoints[c.segmentIndex + 1];
      if (!p1) {
        this.caravans.splice(i, 1);
        continue;
      }
      c.segmentT += clampedDt * 0.24;
      if (c.segmentT >= 1) {
        c.segmentIndex += 1;
        c.segmentT = 0;
        if (c.segmentIndex >= c.waypoints.length - 1) {
          this.caravans.splice(i, 1);
          continue;
        }
      }
      const a = c.waypoints[c.segmentIndex];
      const b = c.waypoints[c.segmentIndex + 1];
      c.gx = a.gx + (b.gx - a.gx) * c.segmentT;
      c.gy = a.gy + (b.gy - a.gy) * c.segmentT;
    }

    // 3. Evaluate network lighting, mist, and wind status
    this.evaluateNetwork();

    // 4. Consume firewood on lit towers, slowly replenish unlit towers
    const burnRate = this.phase === 'night' ? 4.4 : 3.4;
    const regenRate = 1.6;
    for (const node of this.nodes) {
      if (node.kind !== 'tower') continue;
      if (node.lit) {
        node.fuel = Math.max(0, node.fuel - burnRate * clampedDt);
        if (node.fuel <= 0) {
          // Disconnect links touching exhausted tower
          this.links = this.links.filter((l) => l.fromId !== node.id && l.toId !== node.id);
          this.emit('toast', `${node.name} ran out of firewood!`);
          this.emit('sfx', 'disconnect', 0.8);
        }
      } else {
        node.fuel = Math.min(node.maxFuel, node.fuel + regenRate * clampedDt);
      }
    }

    // 5. Update active Threats & Signal Delivery Pulses
    for (let i = this.threats.length - 1; i >= 0; i--) {
      const threat = this.threats[i];
      if (threat.delivering) {
        threat.deliveryProgress += clampedDt * 0.65;
        if (threat.deliveryProgress >= 1) {
          this.onThreatDelivered(threat);
          this.threats.splice(i, 1);
        }
      } else {
        threat.timeRemaining -= clampedDt;
        if (threat.timeRemaining <= 0) {
          this.onThreatExpired(threat);
          this.threats.splice(i, 1);
        }
      }
    }

    // Only advance full dynamic world events once tutorial is complete
    if (this.tutorialStep >= 3) {
      // 6. Day / Night Cycle
      this.phaseTimer += clampedDt;
      if (this.phaseTimer >= this.phaseDuration) {
        this.phaseTimer = 0;
        this.phase = this.phase === 'day' ? 'night' : 'day';
        if (this.phase === 'night') {
          this.emit('toast', 'Nightfall! Switching to Fire-Signal Codes.');
          this.triggerEduOnce('night_fire');
        } else {
          this.emit('toast', 'Dawn breaks! Daytime Smoke Plumes active.');
        }
        this.emitState();
      }

      // 7. Wind Vane Shifts
      this.windTimer -= clampedDt;
      if (this.windTimer <= 0) {
        this.windTimer = 18 + Math.random() * 8;
        this.shiftWind();
      }

      // 8. Mountain Mist Spawning
      this.nextMistTimer -= clampedDt;
      if (this.nextMistTimer <= 0 && this.mistZones.length < 2) {
        this.nextMistTimer = Math.max(15, 24 - this.wave * 1.2);
        this.spawnMist();
      }

      // 9. Harvest Tribute Caravan Spawning
      this.nextCaravanTimer -= clampedDt;
      if (this.nextCaravanTimer <= 0 && this.caravans.length < 1) {
        this.nextCaravanTimer = 24 + Math.random() * 6;
        this.spawnCaravan();
      }

      // 10. Threat Spawning
      this.nextThreatTimer -= clampedDt;
      const maxSimultaneous = this.wave >= 4 ? 2 : 1;
      if (this.nextThreatTimer <= 0 && this.threats.length < maxSimultaneous) {
        this.spawnRandomThreat();
        this.nextThreatTimer = Math.max(6.5, 13.5 - this.wave * 0.9);
      }
    }

    if (this.simTime - this.lastEmitTime > 0.12) {
      this.lastEmitTime = this.simTime;
      this.emitState();
    }
  }

  public getLowestLitFuelRatio(): { litCount: number; lowestRatio: number } {
    let litCount = 0;
    let lowest = 1;
    for (const n of this.nodes) {
      if (n.kind === 'tower' && n.lit) {
        litCount += 1;
        lowest = Math.min(lowest, n.fuel / n.maxFuel);
      }
    }
    return { litCount, lowestRatio: lowest };
  }

  public getSnapshot(): GameStateSnapshot {
    const garrison = this.getNode('beijing');
    return {
      screen: this.screen,
      score: this.score,
      highScore: this.highScore,
      lives: Math.max(0, Math.ceil(this.garrisonHp / 20)),
      garrisonHp: Math.round(this.garrisonHp),
      wave: this.wave,
      phase: this.phase,
      selectedCode: this.selectedCode,
      windDir: this.windDir,
      windStrength: this.windStrength,
      activeThreats: this.threats.length,
      signalsDelivered: this.signalsDelivered,
      caravansCollected: this.caravansCollected,
      tutorialStep: this.tutorialStep,
      paused: this.paused,
      player: { x: garrison ? garrison.gx : 6, y: garrison ? garrison.gy : 2 },
    };
  }

  private evaluateNetwork(): void {
    // Check mist coverage on nodes
    for (const node of this.nodes) {
      node.lit = false;
      node.inMist =
        node.kind === 'tower' &&
        this.mistZones.some(
          (m) => m.alpha > 0.25 && Math.hypot(node.gx - m.gx, node.gy - m.gy) <= m.radius
        );
    }

    const windVec = WIND_VECTORS[this.windDir];

    // Evaluate each link for mist & daytime wind drift
    for (const link of this.links) {
      const a = this.getNode(link.fromId);
      const b = this.getNode(link.toId);
      if (!a || !b) {
        link.active = false;
        continue;
      }

      // Check mist along link endpoints or midpoint
      const mx = (a.gx + b.gx) * 0.5;
      const my = (a.gy + b.gy) * 0.5;
      const midInMist = this.mistZones.some(
        (m) => m.alpha > 0.25 && Math.hypot(mx - m.gx, my - m.gy) <= m.radius * 0.92
      );
      link.blockedByMist = a.inMist || b.inMist || midInMist;

      // Check daytime strong wind smoke drift (signals travel generally west->east)
      if (this.phase === 'day' && this.windStrength === 'gust') {
        const eastFrom = a.gx <= b.gx ? a : b;
        const eastTo = a.gx <= b.gx ? b : a;
        const dx = eastTo.gx - eastFrom.gx;
        const dy = eastTo.gy - eastFrom.gy;
        const dist = Math.hypot(dx, dy) || 1;
        const dot = (dx / dist) * windVec.dx + (dy / dist) * windVec.dy;
        // Fighting directly into a strong headwind or long diagonal across a crosswind drifts smoke
        link.blockedByWind = dot < -0.45 || (dist > 1.72 && Math.abs(dot) < 0.28);
      } else {
        link.blockedByWind = false;
      }

      const fueled =
        (a.kind !== 'tower' || a.fuel > 0) && (b.kind !== 'tower' || b.fuel > 0);
      link.active = fueled && !link.blockedByMist && !link.blockedByWind;

      if (link.active) {
        if (a.kind === 'tower') a.lit = true;
        if (b.kind === 'tower') b.lit = true;
      }
    }

    // Check if any undelivered threat has a valid connected path to Beijing with matching code
    for (const threat of this.threats) {
      if (threat.delivering) continue;
      if (threat.code !== this.selectedCode) continue;

      const path = this.findValidPath(threat.passId, 'beijing');
      if (path) {
        threat.delivering = true;
        threat.deliveryProgress = 0;
        threat.deliveryPath = path;
        this.emit('sfx', 'beacon_lit');
        if (this.tutorialStep === 1) {
          this.tutorialStep = 2;
        }
      }
    }
  }

  private findValidPath(startId: string, targetId: string): string[] | null {
    const queue: Array<{ id: string; path: string[] }> = [{ id: startId, path: [startId] }];
    const visited = new Set<string>([startId]);

    while (queue.length > 0) {
      const curr = queue.shift()!;
      if (curr.id === targetId) return curr.path;

      for (const link of this.links) {
        if (!link.active) continue;
        let nextId: string | null = null;
        if (link.fromId === curr.id) nextId = link.toId;
        else if (link.toId === curr.id) nextId = link.fromId;

        if (nextId && !visited.has(nextId)) {
          visited.add(nextId);
          queue.push({ id: nextId, path: [...curr.path, nextId] });
        }
      }
    }
    return null;
  }

  private onThreatDelivered(threat: ThreatEvent): void {
    const speedBonus = Math.round((threat.timeRemaining / threat.maxTime) * 100);
    const points = 120 + threat.code * 40 + speedBonus;
    this.score += points;
    this.signalsDelivered += 1;
    this.wave = 1 + Math.floor(this.signalsDelivered / 3);
    this.updateHighScore();

    this.emit('sfx', 'signal_delivered');
    this.emit('signalDelivered', { code: threat.code, points, passId: threat.passId });
    this.emit('toast', `Beijing alerted! +${points} pts (${SIGNAL_CODE_INFO[threat.code].name} repelled)`);

    if (this.tutorialStep < 3) {
      this.completeTutorial();
    }
    this.emitState();
  }

  private completeTutorial(): void {
    this.tutorialStep = 3;
    this.triggerEduOnce('welcome_network');
    this.nextThreatTimer = 3.5;
    this.nextMistTimer = 11;
    this.nextCaravanTimer = 16;
  }

  private onThreatExpired(threat: ThreatEvent): void {
    const damage = 15 + threat.code * 5;
    this.garrisonHp = Math.max(0, this.garrisonHp - damage);
    this.emit('sfx', 'raid_hit');
    this.emit('raidHit', { passId: threat.passId, damage });
    this.emit('toast', `Surprise raid! Outer pass hit (-${damage} Garrison)`);

    if (this.garrisonHp <= 0) {
      this.screen = 'gameover';
      this.updateHighScore();
    }
    this.emitState();
  }

  private spawnThreat(passId: string, code: SignalCode, durationSec: number): void {
    this.threats.push({
      id: `threat_${this.idCounter++}`,
      passId,
      code,
      label: SIGNAL_CODE_INFO[code].threatTitle,
      timeRemaining: durationSec,
      maxTime: durationSec,
      delivering: false,
      deliveryProgress: 0,
      deliveryPath: [],
    });
  }

  private spawnRandomThreat(): void {
    const passes = ['pass_north', 'pass_mid', 'pass_south'];
    const busy = new Set(this.threats.map((t) => t.passId));
    const available = passes.filter((p) => !busy.has(p));
    if (available.length === 0) return;

    const passId = available[Math.floor(Math.random() * available.length)];
    const maxCode: SignalCode = this.wave >= 2 ? 3 : 2;
    const code = (1 + Math.floor(Math.random() * maxCode)) as SignalCode;
    const duration = Math.max(22, 36 - this.wave * 1.4);

    this.spawnThreat(passId, code, duration);
    this.emit('sfx', 'raid_alert');
    const passNode = this.getNode(passId);
    this.emit('toast', `Alarm at ${passNode?.name ?? 'Pass'}: Code ${code} (${SIGNAL_CODE_INFO[code].name})!`);
    this.emitState();
  }

  private shiftWind(): void {
    const dir = WIND_DIRS[Math.floor(Math.random() * WIND_DIRS.length)];
    const roll = Math.random();
    const strength: WindStrength = roll < 0.3 ? 'calm' : roll < 0.6 ? 'breeze' : 'gust';
    this.windDir = dir;
    this.windStrength = strength;

    if (strength === 'gust' && this.phase === 'day') {
      this.emit('sfx', 'mist', 1.15);
      this.emit('toast', `Strong ${dir} mountain gust! Watch for smoke drift.`);
      this.triggerEduOnce('wind_drift');
    }
    this.evaluateNetwork();
    this.emitState();
  }

  private spawnMist(): void {
    const spec = MIST_CORRIDORS[Math.floor(Math.random() * MIST_CORRIDORS.length)];
    this.mistZones.push({
      id: `mist_${this.idCounter++}`,
      gx: spec.gx,
      gy: spec.gy,
      radius: spec.radius,
      timeRemaining: 17,
      maxTime: 17,
      alpha: 0.05,
    });
    this.emit('sfx', 'mist');
    this.emit('toast', 'Mountain mist rolling in! Reroute around the fog.');
    this.triggerEduOnce('mountain_mist');
    this.evaluateNetwork();
    this.emitState();
  }

  private spawnCaravan(): void {
    const route = CARAVAN_ROUTES[Math.floor(Math.random() * CARAVAN_ROUTES.length)];
    this.caravans.push({
      id: `caravan_${this.idCounter++}`,
      waypoints: route,
      segmentIndex: 0,
      segmentT: 0,
      gx: route[0].gx,
      gy: route[0].gy,
      collected: false,
      fuelBonus: 38,
    });
    this.emit('sfx', 'caravan', 0.9);
    this.emit('toast', 'Harvest Tribute Caravan spotted! Tap it to restock firewood.');
    this.triggerEduOnce('harvest_caravan');
    this.emitState();
  }

  private triggerEduOnce(topic: EduTopicId): void {
    if (this.shownEduTopics.has(topic)) return;
    this.shownEduTopics.add(topic);
    this.paused = true;
    this.emit('eduDialog', topic);
    this.emitState();
  }

  private updateHighScore(): void {
    if (this.score > this.highScore) {
      this.highScore = this.score;
    }
  }

  private emitState(): void {
    this.emit('stateChange', this.getSnapshot());
  }
}
