import EventEmitter from 'eventemitter3';
import {
  COSTS,
  DECREE_TEMPLATES,
  MAP_NODES,
  MAP_ROUTES,
  TUTORIAL_STEPS,
  UPGRADES,
} from '../data/networkData';
import type {
  Courier,
  Decree,
  GameStateSnapshot,
  MapNodeState,
  MapRouteState,
  PathResult,
  UpgradeId,
  WizardTopic,
} from '../types';
import { findOptimalPath } from './pathfinding';

export interface SimEvents {
  stateChanged: [];
  toast: [message: string, kind: 'info' | 'success' | 'alert'];
  floatingText: [x: number, y: number, text: string, color: string];
  courierArrived: [decree: Decree, courier: Courier, x: number, y: number];
  courierDispatched: [decree: Decree, courier: Courier];
  stationBuilt: [node: MapNodeState];
  stationRestocked: [node: MapNodeState];
  upgradeBought: [id: UpgradeId];
  hazardTriggered: [kind: 'blizzard' | 'bandits' | 'wear', routeOrNodeId: string];
  wizardPrompt: [topic: WizardTopic];
  gameOver: [reason: string];
}

export class YamSimulation extends EventEmitter<SimEvents> {
  public screen: 'title' | 'playing' | 'gameover' = 'title';
  public favor = 120;
  public honor = 0;
  public highScore = 0;
  public lives = 3; // Imperial Seals
  public era = 1;
  public deliveries = 0;
  public streak = 0;
  public speedMultiplier = 1;
  public paused = false;
  public wizardPaused = false;

  public tutorialStep = -1; // 0..3 when active, -1 when done/skipped
  public seenWizards = new Set<WizardTopic>();
  public unlockedUpgrades = new Set<UpgradeId>();

  public nodes = new Map<string, MapNodeState>();
  public routes = new Map<string, MapRouteState>();
  public decrees: Decree[] = [];
  public couriers: Courier[] = [];

  public selectedNodeId: string | null = null;
  public selectedRouteId: string | null = null;
  public previewDecreeId: string | null = null;

  private elapsedSec = 0;
  private nextDecreeTimer = 6;
  private nextHazardTimer = 18;
  private fodderRegenTimer = 0;
  private idCounter = 1;
  private rngState = 1352;

  constructor() {
    super();
    this.initNetwork();
    this.spawnTitleDemoCouriers();
  }

  private rand(): number {
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 0xffffffff;
  }

  private initNetwork(): void {
    this.nodes.clear();
    this.routes.clear();
    for (const cfg of MAP_NODES) {
      const isHub = cfg.kind === 'hub';
      this.nodes.set(cfg.id, {
        ...cfg,
        built: isHub,
        reinforced: false,
        horses: isHub ? 10 : 0,
        maxHorses: isHub ? 10 : 8,
        durability: 100,
      });
    }
    for (const r of MAP_ROUTES) {
      this.routes.set(r.id, {
        ...r,
        wear: 0,
        blizzard: false,
        blizzardTimer: 0,
        bandits: false,
        banditTimer: 0,
        closed: false,
      });
    }
  }

  private spawnTitleDemoCouriers(): void {
    this.couriers = [];
    const demoPairs: Array<[string, string]> = [
      ['khanbaliq', 'sarai'],
      ['sarai', 'khanbaliq'],
      ['kashgar', 'karakorum'],
    ];
    for (const [orig, dest] of demoPairs) {
      const res = findOptimalPath(orig, dest, this.nodes, this.routes, this.unlockedUpgrades);
      if (res && res.nodes.length >= 2) {
        const start = this.nodes.get(res.nodes[0])!;
        this.couriers.push({
          id: `demo_${this.idCounter++}`,
          decreeId: 'demo',
          path: res.nodes,
          segmentIndex: 0,
          segmentProgress: this.rand() * 0.6,
          x: start.x,
          y: start.y,
          angle: 0,
          freshHorse: true,
          stamina: 100,
          speedFactor: 1.5,
          trail: [],
          delayedByBandits: false,
        });
      }
    }
  }

  public startNewGame(withTutorial: boolean): void {
    this.initNetwork();
    this.screen = 'playing';
    this.favor = 120;
    this.honor = 0;
    this.lives = 3;
    this.era = 1;
    this.deliveries = 0;
    this.streak = 0;
    this.speedMultiplier = 1;
    this.paused = false;
    this.wizardPaused = false;
    this.seenWizards.clear();
    this.unlockedUpgrades.clear();
    this.decrees = [];
    this.couriers = [];
    this.selectedNodeId = null;
    this.selectedRouteId = null;
    this.previewDecreeId = null;
    this.elapsedSec = 0;
    this.fodderRegenTimer = 0;
    this.rngState = 1352;

    if (withTutorial) {
      this.tutorialStep = 0;
      this.nextDecreeTimer = 999;
      this.nextHazardTimer = 999;
      // Spawn the introductory decree from Khanbaliq to Karakorum
      this.spawnSpecificDecree(
        'khanbaliq',
        'karakorum',
        'Imperial Relay Charter',
        'Deliver the founding relay decree from Khanbaliq to Karakorum.',
        90,
        45,
        25
      );
      this.selectedNodeId = 'orkhon';
    } else {
      this.tutorialStep = -1;
      // Give 1 starter station in free play so action starts briskly
      const orkhon = this.nodes.get('orkhon');
      if (orkhon) {
        orkhon.built = true;
        orkhon.horses = 6;
      }
      this.nextDecreeTimer = 4;
      this.nextHazardTimer = 16;
      this.spawnSpecificDecree(
        'khanbaliq',
        'karakorum',
        'Grain Relief Order',
        'Urgent harvest dispatch for the central steppe.',
        58,
        45,
        25
      );
      this.spawnSpecificDecree(
        'karakorum',
        'kashgar',
        'Silk Road Tariff Charter',
        'Updated caravan schedules for the Tarim Oasis.',
        68,
        55,
        30
      );
    }

    this.emit('stateChanged');
  }

  public skipTutorial(): void {
    if (this.tutorialStep === -1) return;
    this.tutorialStep = -1;
    this.nextDecreeTimer = 5;
    this.nextHazardTimer = 14;
    this.emit('toast', 'Tutorial skipped — full Eurasian relay active!', 'info');
    this.emit('stateChanged');
  }

  public restartTutorial(): void {
    this.startNewGame(true);
  }

  public setSpeed(mult: number): void {
    this.speedMultiplier = mult;
    this.paused = false;
    this.emit('stateChanged');
  }

  public togglePause(): void {
    this.paused = !this.paused;
    this.emit('stateChanged');
  }

  public setWizardPaused(flag: boolean): void {
    this.wizardPaused = flag;
    this.emit('stateChanged');
  }

  public selectNode(nodeId: string | null): void {
    this.selectedNodeId = nodeId;
    this.selectedRouteId = null;
    this.emit('stateChanged');
  }

  public selectRoute(routeId: string | null): void {
    this.selectedRouteId = routeId;
    this.selectedNodeId = null;
    this.emit('stateChanged');
  }

  public setPreviewDecree(decreeId: string | null): void {
    this.previewDecreeId = decreeId;
  }

  public getRouteBetween(a: string, b: string): MapRouteState | undefined {
    for (const r of this.routes.values()) {
      if ((r.from === a && r.to === b) || (r.from === b && r.to === a)) {
        return r;
      }
    }
    return undefined;
  }

  public getPathForDecree(decree: Decree): PathResult | null {
    return findOptimalPath(
      decree.originId,
      decree.destinationId,
      this.nodes,
      this.routes,
      this.unlockedUpgrades
    );
  }

  public buildStation(nodeId: string): boolean {
    const node = this.nodes.get(nodeId);
    if (!node || node.kind !== 'site' || node.built) return false;
    if (this.favor < COSTS.buildStation) {
      this.emit('toast', `Need ${COSTS.buildStation} Favor to build a station.`, 'alert');
      return false;
    }

    this.favor -= COSTS.buildStation;
    node.built = true;
    node.horses = 6;
    node.maxHorses = 8;
    node.durability = 100;

    this.emit('stationBuilt', node);
    this.emit('floatingText', node.x, node.y - 26, 'Station Built!', '#ffe294');
    this.emit('toast', `Remount Station built at ${node.name}!`, 'success');

    // Tutorial progression
    if (this.tutorialStep === 0 && nodeId === 'orkhon') {
      this.tutorialStep = 1;
      this.selectedNodeId = null;
    } else if (this.tutorialStep === 3 && (nodeId === 'turpan' || nodeId === 'dunhuang')) {
      this.finishTutorial();
    }

    this.emit('stateChanged');
    return true;
  }

  public restockStation(nodeId: string): boolean {
    const node = this.nodes.get(nodeId);
    if (!node || !node.built || node.horses >= node.maxHorses) return false;
    if (this.favor < COSTS.restockHorses) {
      this.emit('toast', `Need ${COSTS.restockHorses} Favor to restock horses & fodder.`, 'alert');
      return false;
    }

    this.favor -= COSTS.restockHorses;
    node.horses = Math.min(node.maxHorses, node.horses + 5);
    this.emit('stationRestocked', node);
    this.emit('floatingText', node.x, node.y - 26, '+5 Horses & Fodder', '#69d884');

    if (this.tutorialStep === 2 && nodeId === 'orkhon') {
      this.advanceToBlizzardTutorialStep();
    }

    this.emit('stateChanged');
    return true;
  }

  public repairStation(nodeId: string): boolean {
    const node = this.nodes.get(nodeId);
    if (!node || !node.built || node.durability >= 98) return false;
    if (this.favor < COSTS.repairStation) {
      this.emit('toast', `Need ${COSTS.repairStation} Favor to repair station.`, 'alert');
      return false;
    }

    this.favor -= COSTS.repairStation;
    node.durability = 100;
    // Also restore partial wear on connected routes
    for (const r of this.routes.values()) {
      if (r.from === nodeId || r.to === nodeId) {
        r.wear = Math.max(0, r.wear - 35);
      }
    }
    this.emit('stationRestocked', node);
    this.emit('floatingText', node.x, node.y - 26, 'Repaired 100%', '#57e0d2');
    this.emit('stateChanged');
    return true;
  }

  public reinforceStation(nodeId: string): boolean {
    const node = this.nodes.get(nodeId);
    if (!node || !node.built || node.reinforced) return false;
    if (this.favor < COSTS.reinforceStable) {
      this.emit('toast', `Need ${COSTS.reinforceStable} Favor for a Reinforced Stable.`, 'alert');
      return false;
    }

    this.favor -= COSTS.reinforceStable;
    node.reinforced = true;
    node.maxHorses = 14;
    node.horses = Math.min(node.maxHorses, node.horses + 4);
    node.durability = 100;

    // Clear active bandits on connected routes!
    for (const r of this.routes.values()) {
      if ((r.from === nodeId || r.to === nodeId) && r.bandits) {
        r.bandits = false;
        r.banditTimer = 0;
      }
    }

    this.emit('upgradeBought', 'swift_steeds'); // reuse fanfare audio
    this.emit('floatingText', node.x, node.y - 28, 'Reinforced Stable!', '#ffe294');
    this.emit('toast', `${node.name} fortified! Guards now repel bandits on adjacent routes.`, 'success');
    this.emit('stateChanged');
    return true;
  }

  public toggleRouteClosed(routeId: string): boolean {
    const route = this.routes.get(routeId);
    if (!route) return false;
    route.closed = !route.closed;
    this.emit(
      'toast',
      route.closed
        ? 'Route closed — couriers will automatically detour!'
        : 'Route reopened for imperial couriers.',
      'info'
    );
    if (this.tutorialStep === 3 && route.id === 'r_ka_al' && route.closed) {
      this.finishTutorial();
    }
    this.emit('stateChanged');
    return true;
  }

  public repairRoute(routeId: string): boolean {
    const route = this.routes.get(routeId);
    if (!route || route.wear < 10) return false;
    if (this.favor < COSTS.repairRoute) {
      this.emit('toast', `Need ${COSTS.repairRoute} Favor to repair trail wear.`, 'alert');
      return false;
    }
    this.favor -= COSTS.repairRoute;
    route.wear = 0;
    const from = this.nodes.get(route.from)!;
    const to = this.nodes.get(route.to)!;
    this.emit('floatingText', (from.x + to.x) / 2, (from.y + to.y) / 2, 'Trail Repaired', '#57e0d2');
    this.emit('stateChanged');
    return true;
  }

  public buyUpgrade(id: UpgradeId): boolean {
    if (this.unlockedUpgrades.has(id)) return false;
    const cfg = UPGRADES.find((u) => u.id === id);
    if (!cfg) return false;
    if (this.honor < cfg.honorReq || this.favor < cfg.favorCost) return false;

    this.favor -= cfg.favorCost;
    this.unlockedUpgrades.add(id);
    this.emit('upgradeBought', id);
    this.emit('toast', `Unlocked: ${cfg.name}!`, 'success');
    this.emit('stateChanged');
    return true;
  }

  public dispatchDecree(decreeId: string): boolean {
    const decree = this.decrees.find((d) => d.id === decreeId && d.status === 'pending');
    if (!decree) return false;

    const pathRes = this.getPathForDecree(decree);
    if (!pathRes || pathRes.nodes.length < 2) {
      this.emit('toast', 'No open route available! Reopen a pass to dispatch.', 'alert');
      return false;
    }

    const startNode = this.nodes.get(pathRes.nodes[0])!;
    const courier: Courier = {
      id: `c_${this.idCounter++}`,
      decreeId: decree.id,
      path: pathRes.nodes,
      segmentIndex: 0,
      segmentProgress: 0,
      x: startNode.x,
      y: startNode.y,
      angle: 0,
      freshHorse: true,
      stamina: this.unlockedUpgrades.has('golden_paiza') ? 120 : 100,
      speedFactor: 1.85,
      trail: [{ x: startNode.x, y: startNode.y }],
      delayedByBandits: false,
    };

    decree.status = 'dispatched';
    decree.courierId = courier.id;
    this.couriers.push(courier);
    this.previewDecreeId = null;

    this.emit('courierDispatched', decree, courier);

    if (this.tutorialStep === 1) {
      // Slightly reduce Orkhon stock after dispatch so Step 3 restock feels natural
      const orkhon = this.nodes.get('orkhon');
      if (orkhon && orkhon.horses > 4) {
        orkhon.horses = 4;
      }
      this.tutorialStep = 2;
      this.selectedNodeId = 'orkhon';
    }

    this.emit('stateChanged');
    return true;
  }

  private advanceToBlizzardTutorialStep(): void {
    this.tutorialStep = 3;
    const pass = this.routes.get('r_ka_al');
    if (pass) {
      pass.blizzard = true;
      pass.blizzardTimer = 55;
    }
    const pass2 = this.routes.get('r_al_ir');
    if (pass2) {
      pass2.blizzard = true;
      pass2.blizzardTimer = 55;
    }
    this.spawnSpecificDecree(
      'karakorum',
      'kashgar',
      'Winter Pass Detour',
      'Route this urgent dispatch around the Altai blizzard!',
      85,
      55,
      30
    );
    this.selectedNodeId = 'turpan';
    this.triggerWizardOnce('blizzard');
  }

  private finishTutorial(): void {
    this.tutorialStep = -1;
    this.nextDecreeTimer = 6;
    this.nextHazardTimer = 16;
    this.favor += 30;
    this.emit('toast', 'Tutorial complete! +30 Imperial Favor bonus — Eurasia awaits!', 'success');
    this.emit('stateChanged');
  }

  private triggerWizardOnce(topic: WizardTopic): void {
    if (this.seenWizards.has(topic)) return;
    this.seenWizards.add(topic);
    this.wizardPaused = true;
    this.emit('wizardPrompt', topic);
  }

  private spawnSpecificDecree(
    originId: string,
    destinationId: string,
    title: string,
    flavor: string,
    deadlineSec: number,
    favorReward: number,
    honorReward: number
  ): void {
    this.decrees.push({
      id: `d_${this.idCounter++}`,
      title,
      flavor,
      originId,
      destinationId,
      deadlineSec,
      remainingSec: deadlineSec,
      favorReward,
      honorReward,
      status: 'pending',
      courierId: null,
    });
  }

  private spawnRandomDecree(): void {
    if (this.decrees.filter((d) => d.status === 'pending' || d.status === 'dispatched').length >= 4) {
      return;
    }
    const hubs = ['khanbaliq', 'karakorum', 'kashgar', 'samarkand', 'sarai'];
    // Era 1 favors closer hubs; Era 2+ spans the whole continent
    const pool = this.era === 1 ? hubs.slice(0, 4) : hubs;
    const originId = pool[Math.floor(this.rand() * pool.length)];
    const others = pool.filter((h) => h !== originId);
    const destinationId = others[Math.floor(this.rand() * others.length)];

    const path = findOptimalPath(
      originId,
      destinationId,
      this.nodes,
      this.routes,
      this.unlockedUpgrades
    );
    const est = path ? path.estimatedSec : 24;
    const deadlineSec = Math.round(Math.max(36, est * 2.15 + 14 - Math.min(8, this.era * 1.5)));
    const tpl = DECREE_TEMPLATES[Math.floor(this.rand() * DECREE_TEMPLATES.length)];
    const hops = path ? path.nodes.length - 1 : 3;
    const favorReward = 30 + hops * 9;
    const honorReward = 18 + hops * 6;

    this.spawnSpecificDecree(
      originId,
      destinationId,
      tpl.title,
      tpl.flavor,
      deadlineSec,
      favorReward,
      honorReward
    );
    this.emit('toast', `New Decree: ${tpl.title}`, 'info');
  }

  private triggerRandomHazard(): void {
    const roll = this.rand();
    if (roll < 0.55) {
      // Blizzard on a northern mountain route
      const mountainRoutes = [...this.routes.values()].filter(
        (r) => r.terrain === 'mountain' && !r.blizzard
      );
      if (mountainRoutes.length > 0) {
        const pick = mountainRoutes[Math.floor(this.rand() * mountainRoutes.length)];
        pick.blizzard = true;
        pick.blizzardTimer = 32 + this.rand() * 14;
        this.emit('hazardTriggered', 'blizzard', pick.id);
        this.emit('toast', 'Blizzard warning on northern mountain pass!', 'alert');
        this.triggerWizardOnce('blizzard');
        return;
      }
    }

    // Bandit raid on an unguarded route
    const unguarded = [...this.routes.values()].filter((r) => {
      if (r.bandits || r.blizzard) return false;
      const a = this.nodes.get(r.from);
      const b = this.nodes.get(r.to);
      return !a?.reinforced && !b?.reinforced;
    });
    if (unguarded.length > 0) {
      const pick = unguarded[Math.floor(this.rand() * unguarded.length)];
      pick.bandits = true;
      pick.banditTimer = 36 + this.rand() * 12;
      this.emit('hazardTriggered', 'bandits', pick.id);
      this.emit('toast', 'Bandit raid spotted on an unguarded route!', 'alert');
      this.triggerWizardOnce('bandits');
    }
  }

  public step(rawDt: number): void {
    const dt = Math.min(rawDt, 0.1);

    if (this.screen === 'title') {
      this.stepDemoCouriers(dt);
      return;
    }

    if (this.screen !== 'playing' || this.paused || this.wizardPaused) {
      return;
    }

    const simDt = dt * this.speedMultiplier;
    this.elapsedSec += simDt;

    // 1. Automated Fodder Caravans upgrade
    if (this.unlockedUpgrades.has('fodder_caravans')) {
      this.fodderRegenTimer += simDt;
      if (this.fodderRegenTimer >= 18) {
        this.fodderRegenTimer = 0;
        for (const n of this.nodes.values()) {
          if (n.built && n.horses < n.maxHorses) {
            n.horses = Math.min(n.maxHorses, n.horses + 1);
          }
        }
      }
    }

    // 2. Update Route Hazard Timers
    for (const r of this.routes.values()) {
      if (r.blizzard) {
        r.blizzardTimer -= simDt;
        if (r.blizzardTimer <= 0) {
          r.blizzard = false;
          r.blizzardTimer = 0;
        }
      }
      if (r.bandits) {
        r.banditTimer -= simDt;
        if (r.banditTimer <= 0) {
          r.bandits = false;
          r.banditTimer = 0;
        }
      }
    }

    // 3. Spawn Decrees & Hazards (outside tutorial)
    if (this.tutorialStep === -1) {
      this.nextDecreeTimer -= simDt;
      if (this.nextDecreeTimer <= 0) {
        this.spawnRandomDecree();
        this.nextDecreeTimer = Math.max(9, 17 - this.era * 1.4);
      }

      this.nextHazardTimer -= simDt;
      if (this.nextHazardTimer <= 0) {
        this.triggerRandomHazard();
        this.nextHazardTimer = Math.max(15, 25 - this.era * 1.5);
      }
    }

    // 4. Update Decrees Deadlines
    for (const d of this.decrees) {
      if (d.status !== 'pending' && d.status !== 'dispatched') continue;
      // Pause deadline decay during early tutorial steps so learners aren't stressed
      if (this.tutorialStep === 0 || this.tutorialStep === 1) continue;

      d.remainingSec -= simDt;
      if (d.remainingSec <= 0) {
        d.remainingSec = 0;
        d.status = 'expired';
        this.streak = 0;
        this.lives -= 1;
        // Remove associated courier if in transit
        if (d.courierId) {
          this.couriers = this.couriers.filter((c) => c.id !== d.courierId);
        }
        this.emit('toast', `Decree "${d.title}" missed deadline! -1 Imperial Seal`, 'alert');
        this.emit('hazardTriggered', 'wear', d.originId);
        if (this.lives <= 0) {
          this.screen = 'gameover';
          this.highScore = Math.max(this.highScore, this.honor);
          this.emit('gameOver', 'All Imperial Seals were lost to overdue decrees.');
          this.emit('stateChanged');
          return;
        }
      }
    }

    // Trim completed/expired decrees older than list cap
    this.decrees = this.decrees.filter(
      (d) => d.status === 'pending' || d.status === 'dispatched'
    );

    // 5. Move Active Couriers
    const arrivedCourierIds = new Set<string>();
    for (const c of this.couriers) {
      const fromId = c.path[c.segmentIndex];
      const toId = c.path[c.segmentIndex + 1];
      const fromNode = this.nodes.get(fromId);
      const toNode = this.nodes.get(toId);
      const route = this.getRouteBetween(fromId, toId);
      if (!fromNode || !toNode || !route) {
        arrivedCourierIds.add(c.id);
        continue;
      }

      let speed = 28;
      if (this.unlockedUpgrades.has('swift_steeds')) speed *= 1.3;
      speed *= c.freshHorse ? 1.85 : 0.62;
      if (route.blizzard) {
        speed *= this.unlockedUpgrades.has('winter_tack') ? 0.68 : 0.36;
      }
      speed *= 1 - (route.wear / 100) * 0.35;

      // Bandit ambush check midway along unguarded route
      const guarded = fromNode.reinforced || toNode.reinforced;
      if (route.bandits && !guarded && !c.delayedByBandits && c.segmentProgress >= 0.45) {
        c.delayedByBandits = true;
        const stolen = Math.min(this.favor, 12);
        this.favor -= stolen;
        c.freshHorse = false;
        this.emit('floatingText', c.x, c.y - 24, `Bandit Ambush! -${stolen} Favor`, '#e45858');
        this.emit('toast', 'A courier was ambushed by bandits! Reinforce nearby stables.', 'alert');
        this.emit('hazardTriggered', 'bandits', route.id);
      }

      c.speedFactor = speed / 28;
      c.segmentProgress += (speed * simDt) / route.distance;

      // Interpolate position
      const t = Math.min(1, c.segmentProgress);
      c.x = fromNode.x + (toNode.x - fromNode.x) * t;
      c.y = fromNode.y + (toNode.y - fromNode.y) * t;
      c.angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);

      c.trail.push({ x: c.x, y: c.y });
      if (c.trail.length > 22) c.trail.shift();

      if (c.segmentProgress >= 1) {
        // Apply terrain wear to route and arrival node
        route.wear = Math.min(100, route.wear + (route.terrain === 'mountain' ? 9 : 6));
        c.segmentIndex += 1;
        c.segmentProgress = 0;
        c.delayedByBandits = false;

        if (c.segmentIndex >= c.path.length - 1) {
          // Arrived at destination hub!
          arrivedCourierIds.add(c.id);
          const decree = this.decrees.find((d) => d.id === c.decreeId);
          if (decree && decree.status === 'dispatched') {
            decree.status = 'delivered';
            this.deliveries += 1;
            this.streak += 1;
            const paizaMult = this.unlockedUpgrades.has('golden_paiza') ? 1.25 : 1;
            const streakBonus = Math.min(20, (this.streak - 1) * 4);
            const favorGain = Math.round((decree.favorReward + streakBonus) * paizaMult);
            const honorGain = Math.round((decree.honorReward + Math.floor(streakBonus / 2)) * paizaMult);
            this.favor += favorGain;
            this.honor += honorGain;
            this.highScore = Math.max(this.highScore, this.honor);

            // Era progression every 4 deliveries
            const nextEra = 1 + Math.floor(this.deliveries / 4);
            if (nextEra > this.era) {
              this.era = nextEra;
              this.emit('toast', `Imperial Relay reached Era ${this.era}!`, 'success');
            }

            // Trigger Upgrades Wizard once Honor >= 40
            if (this.honor >= 40 && this.tutorialStep === -1) {
              this.triggerWizardOnce('upgrades');
            }

            this.emit('courierArrived', decree, c, toNode.x, toNode.y);
            this.emit(
              'floatingText',
              toNode.x,
              toNode.y - 30,
              `+${favorGain} Favor  +${honorGain} Honor`,
              '#ffe294'
            );
          }
        } else {
          // Intermediate node: swap horse if stocked station!
          const stopNode = this.nodes.get(c.path[c.segmentIndex]);
          if (stopNode) {
            if (stopNode.built && stopNode.horses > 0) {
              if (stopNode.kind === 'site') {
                stopNode.horses -= 1;
                const wearAmt = stopNode.reinforced ? 5 : 11;
                stopNode.durability = Math.max(15, stopNode.durability - wearAmt);
                if (stopNode.durability <= 65 && this.tutorialStep === -1) {
                  this.triggerWizardOnce('wear');
                }
              }
              c.freshHorse = true;
              c.stamina = 100;
              this.emit('floatingText', stopNode.x, stopNode.y - 22, 'Fresh Horse!', '#57e0d2');
            } else {
              c.freshHorse = false;
              c.stamina = 35;
              this.emit('floatingText', stopNode.x, stopNode.y - 22, 'Fatigued!', '#e45858');
            }
          }
        }
      }
    }

    if (arrivedCourierIds.size > 0) {
      this.couriers = this.couriers.filter((c) => !arrivedCourierIds.has(c.id));
    }

    this.emit('stateChanged');
  }

  private stepDemoCouriers(dt: number): void {
    for (const c of this.couriers) {
      const fromId = c.path[c.segmentIndex];
      const toId = c.path[c.segmentIndex + 1];
      const fromNode = this.nodes.get(fromId);
      const toNode = this.nodes.get(toId);
      const route = this.getRouteBetween(fromId, toId);
      if (!fromNode || !toNode || !route) continue;

      c.segmentProgress += (54 * dt) / route.distance;
      const t = Math.min(1, c.segmentProgress);
      c.x = fromNode.x + (toNode.x - fromNode.x) * t;
      c.y = fromNode.y + (toNode.y - fromNode.y) * t;
      c.angle = Math.atan2(toNode.y - fromNode.y, toNode.x - fromNode.x);
      c.trail.push({ x: c.x, y: c.y });
      if (c.trail.length > 22) c.trail.shift();

      if (c.segmentProgress >= 1) {
        c.segmentIndex += 1;
        c.segmentProgress = 0;
        if (c.segmentIndex >= c.path.length - 1) {
          c.path.reverse();
          c.segmentIndex = 0;
          c.trail = [];
        }
      }
    }
  }

  public getCurrentTutorialStep() {
    if (this.tutorialStep < 0 || this.tutorialStep >= TUTORIAL_STEPS.length) return null;
    return TUTORIAL_STEPS[this.tutorialStep];
  }

  public getSnapshot(): GameStateSnapshot {
    const builtStations = [...this.nodes.values()].filter(
      (n) => n.kind === 'site' && n.built
    ).length;
    const sel = this.selectedNodeId ? this.nodes.get(this.selectedNodeId) : null;
    return {
      screen: this.screen,
      score: this.honor,
      favor: this.favor,
      honor: this.honor,
      lives: this.lives,
      era: this.era,
      deliveries: this.deliveries,
      streak: this.streak,
      speedMultiplier: this.speedMultiplier,
      paused: this.paused || this.wizardPaused,
      tutorialStep: this.tutorialStep,
      activeDecrees: this.decrees.filter((d) => d.status === 'pending' || d.status === 'dispatched')
        .length,
      activeCouriers: this.couriers.length,
      builtStations,
      highScore: this.highScore,
      player: {
        x: sel ? sel.x : 1200,
        y: sel ? sel.y : 560,
        selectedNodeId: this.selectedNodeId,
        selectedRouteId: this.selectedRouteId,
      },
    };
  }
}
