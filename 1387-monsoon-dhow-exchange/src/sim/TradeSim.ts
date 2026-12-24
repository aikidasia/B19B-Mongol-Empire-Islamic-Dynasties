import EventEmitter from 'eventemitter3';
import {
  GOODS,
  PORTS,
  UPGRADES,
  getRouteControlPoint,
} from '../data/worldData';
import type {
  ActiveStormEvent,
  ConceptId,
  Dhow,
  FairSummary,
  GoodId,
  MonsoonSeason,
  PortId,
  RationLevel,
  SimSnapshot,
  Storm,
  UpgradeLevels,
  WindAlignment,
} from '../types';

export interface VoyagePreview {
  originId: PortId;
  destId: PortId;
  goodId: GoodId;
  rationLevel: RationLevel;
  windAlignment: WindAlignment;
  durationSec: number;
  cargoUnits: number;
  buyCost: number;
  rationCost: number;
  expectedRevenue: number;
  estimatedProfit: number;
  stormRiskPct: number;
  canAfford: boolean;
}

export interface TradeSimEvents {
  stateChanged: (snap: SimSnapshot) => void;
  toast: (msg: string) => void;
  sfx: (key: string) => void;
  dhowArrived: (info: {
    dhowId: string;
    dhowName: string;
    portId: PortId;
    revenue: number;
    profit: number;
    goodName: string;
  }) => void;
  conceptTrigger: (id: ConceptId) => void;
  stormScramble: (event: ActiveStormEvent) => void;
  annualFair: (summary: FairSummary) => void;
  windShifted: (season: MonsoonSeason) => void;
}

const SEASON_LENGTH_SEC = 42; // 42s Kusi + 42s Kaskazi = 84s per year
const BEACON_RELIGHT_COST = 15;
const EXTRA_DHOW_NAMES = ['Zanzibar Star', 'Monsoon Swift'];

export class TradeSim extends EventEmitter<TradeSimEvents> {
  screen: 'title' | 'playing' | 'gameover' = 'title';
  coins = 350;
  reputation = 100;
  year = 1387;
  season: MonsoonSeason = 'kusi';
  seasonTimer = 0;
  seasonLength = SEASON_LENGTH_SEC;
  speedMultiplier = 1;
  paused = false;

  beacons: Record<PortId, number> = {
    kilwa: 92,
    mombasa: 86,
    sofala: 84,
    aden: 100,
    muscat: 100,
    cambay: 100,
    calicut: 100,
  };

  upgrades: UpgradeLevels = {
    warehouse: 1,
    lighthouse: 1,
    shipwright: 1,
  };

  dhows: Dhow[] = [];
  storms: Storm[] = [];
  activeStorm: ActiveStormEvent | null = null;

  voyagesCompletedTotal = 0;
  bestWealth = 350;
  tutorialStep = 0; // 0..3, -1 when finished
  seenConcepts: Set<ConceptId> = new Set();

  // Yearly counters for the Annual Monsoon Arrival Fair
  private yearVoyages = 0;
  private yearProfit = 0;
  private yearBeaconsLit = 0;
  private yearStormsSurvived = 0;
  private stormSpawnCooldown = 14;
  private nextStormNum = 1;
  private rngState = 138701;

  constructor() {
    super();
    this.resetRun(false);
  }

  private rand(): number {
    // Deterministic LCG for reproducible playtest simulations
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  resetRun(startPlaying: boolean): void {
    this.screen = startPlaying ? 'playing' : 'title';
    this.coins = 350;
    this.reputation = 100;
    this.year = 1387;
    this.season = 'kusi';
    this.seasonTimer = 0;
    this.speedMultiplier = 1;
    this.paused = false;
    this.beacons = {
      kilwa: 94,
      mombasa: 86,
      sofala: 82,
      aden: 100,
      muscat: 100,
      cambay: 100,
      calicut: 100,
    };
    this.upgrades = {
      warehouse: 1,
      lighthouse: 1,
      shipwright: 1,
    };
    this.dhows = [
      this.createDhow('dhow-1', 'Kilwa Dawn', 'kilwa'),
      this.createDhow('dhow-2', 'Coral Breeze', 'mombasa'),
    ];
    this.storms = [];
    this.activeStorm = null;
    this.voyagesCompletedTotal = 0;
    this.yearVoyages = 0;
    this.yearProfit = 0;
    this.yearBeaconsLit = 0;
    this.yearStormsSurvived = 0;
    this.stormSpawnCooldown = 16;
    this.tutorialStep = 0;
    this.seenConcepts.clear();
    this.emitState();
  }

  private createDhow(id: string, name: string, portId: PortId): Dhow {
    return {
      id,
      name,
      status: 'docked',
      portId,
      originId: portId,
      destId: portId,
      progress: 0,
      voyageDuration: 1,
      cargo: null,
      cargoUnits: 1,
      cargoCostPaid: 0,
      expectedRevenue: 0,
      water: 100,
      morale: 92,
      sailDurability: 100,
      rationLevel: 'standard',
      windAlignment: 'tailwind',
      stormChecked: false,
    };
  }

  startNewGame(): void {
    this.resetRun(true);
    this.emit('sfx', 'depart');
  }

  hydrateFromSave(saved: Partial<SimSnapshot> | null): void {
    if (!saved || typeof saved !== 'object') return;
    if (typeof saved.bestWealth === 'number' && Number.isFinite(saved.bestWealth)) {
      this.bestWealth = Math.max(this.bestWealth, saved.bestWealth);
    }
    if (typeof saved.coins === 'number' && Number.isFinite(saved.coins)) {
      this.coins = Math.max(0, Math.round(saved.coins));
    }
    if (typeof saved.reputation === 'number' && Number.isFinite(saved.reputation)) {
      this.reputation = Math.max(0, Math.round(saved.reputation));
    }
    if (typeof saved.year === 'number' && Number.isFinite(saved.year)) {
      this.year = Math.max(1387, Math.round(saved.year));
    }
    if (saved.season === 'kusi' || saved.season === 'kaskazi') {
      this.season = saved.season;
    }
    if (typeof saved.seasonTimer === 'number' && Number.isFinite(saved.seasonTimer)) {
      this.seasonTimer = Math.max(0, Math.min(this.seasonLength - 0.1, saved.seasonTimer));
    }
    if (saved.upgrades && typeof saved.upgrades === 'object') {
      this.upgrades = {
        warehouse: Math.max(1, Math.min(3, Number(saved.upgrades.warehouse) || 1)),
        lighthouse: Math.max(1, Math.min(3, Number(saved.upgrades.lighthouse) || 1)),
        shipwright: Math.max(1, Math.min(3, Number(saved.upgrades.shipwright) || 1)),
      };
    }
    if (saved.beacons && typeof saved.beacons === 'object') {
      for (const k of ['kilwa', 'mombasa', 'sofala'] as PortId[]) {
        const val = saved.beacons[k];
        if (typeof val === 'number' && Number.isFinite(val)) {
          this.beacons[k] = Math.max(0, Math.min(100, val));
        }
      }
    }
    if (Array.isArray(saved.dhows) && saved.dhows.length > 0) {
      this.dhows = saved.dhows.map((d) => ({
        ...d,
        status: d.status === 'storm' ? 'sailing' : d.status,
      }));
    }
    if (typeof saved.voyagesCompletedTotal === 'number') {
      this.voyagesCompletedTotal = Math.max(0, saved.voyagesCompletedTotal);
    }
    if (Array.isArray(saved.seenConcepts)) {
      this.seenConcepts = new Set(saved.seenConcepts);
    }
    this.tutorialStep = -1;
    this.screen = 'playing';
    this.activeStorm = null;
    this.emitState();
  }

  getSnapshot(): SimSnapshot {
    return {
      screen: this.screen,
      coins: Math.round(this.coins),
      reputation: Math.round(this.reputation),
      year: this.year,
      season: this.season,
      seasonTimer: this.seasonTimer,
      seasonLength: this.seasonLength,
      speedMultiplier: this.speedMultiplier,
      paused: this.paused,
      beacons: { ...this.beacons },
      upgrades: { ...this.upgrades },
      dhows: this.dhows.map((d) => ({ ...d })),
      storms: this.storms.map((s) => ({ ...s })),
      activeStorm: this.activeStorm ? { ...this.activeStorm } : null,
      voyagesCompletedTotal: this.voyagesCompletedTotal,
      bestWealth: Math.round(this.bestWealth),
      tutorialStep: this.tutorialStep,
      seenConcepts: Array.from(this.seenConcepts),
    };
  }

  emitState(): void {
    this.emit('stateChanged', this.getSnapshot());
  }

  /**
   * Returns prevailing wind unit vector in chart coordinates (+x = East, -y = North).
   * Kusi (SW Monsoon): blows Northeast (+x, -y).
   * Kaskazi (NE Monsoon): blows Southwest (-x, +y).
   */
  getWindVector(): { wx: number; wy: number } {
    if (this.season === 'kusi') {
      return { wx: 0.7071, wy: -0.7071 };
    }
    return { wx: -0.7071, wy: 0.7071 };
  }

  getWindAlignment(originId: PortId, destId: PortId): WindAlignment {
    const a = PORTS[originId];
    const b = PORTS[destId];
    const dx = b.nx - a.nx;
    const dy = b.ny - a.ny;
    const len = Math.hypot(dx, dy) || 1;
    const { wx, wy } = this.getWindVector();
    const dot = (dx / len) * wx + (dy / len) * wy;
    if (dot >= 0.32) return 'tailwind';
    if (dot <= -0.32) return 'headwind';
    return 'crosswind';
  }

  getCargoMultiplier(): number {
    if (this.upgrades.warehouse === 3) return 1.65;
    if (this.upgrades.warehouse === 2) return 1.3;
    return 1.0;
  }

  getSailWearMultiplier(): number {
    if (this.upgrades.shipwright === 3) return 0.55;
    if (this.upgrades.shipwright === 2) return 0.75;
    return 1.0;
  }

  getAverageSwahiliBeacon(): number {
    return (this.beacons.kilwa + this.beacons.mombasa + this.beacons.sofala) / 3;
  }

  previewVoyage(
    originId: PortId,
    destId: PortId,
    goodId: GoodId,
    rationLevel: RationLevel,
    dhowSailDurability = 100
  ): VoyagePreview {
    const a = PORTS[originId];
    const b = PORTS[destId];
    const dist = Math.hypot(b.nx - a.nx, b.ny - a.ny);
    const windAlignment = this.getWindAlignment(originId, destId);

    let speedFactor = 1.0;
    if (windAlignment === 'tailwind') speedFactor = 1.42;
    else if (windAlignment === 'headwind') speedFactor = 0.58;

    const sailFactor = 0.75 + 0.25 * (dhowSailDurability / 100);
    const baseSeconds = 9 + dist * 26;
    const durationSec = Math.max(7, Math.round((baseSeconds / (speedFactor * sailFactor)) * 10) / 10);

    const cargoUnits = this.getCargoMultiplier();
    const buyCost = Math.round(a.buyPrices[goodId] * cargoUnits);
    const rationCost = rationLevel === 'generous' ? 18 : 6;
    const expectedRevenue = Math.round(b.sellPrices[goodId] * cargoUnits);
    const estimatedProfit = expectedRevenue - buyCost - rationCost;

    // Storm risk depends on distance, wind alignment, lighthouse level, and Swahili beacon brightness
    let risk = 10 + dist * 24;
    if (windAlignment === 'headwind') risk += 22;
    else if (windAlignment === 'tailwind') risk -= 8;
    const avgBeacon = this.getAverageSwahiliBeacon();
    if (avgBeacon < 45) risk += 18;
    else if (avgBeacon >= 70) risk -= 8;
    risk -= (this.upgrades.lighthouse - 1) * 7;
    if (dhowSailDurability < 50) risk += 12;
    const stormRiskPct = Math.max(5, Math.min(78, Math.round(risk)));

    return {
      originId,
      destId,
      goodId,
      rationLevel,
      windAlignment,
      durationSec,
      cargoUnits,
      buyCost,
      rationCost,
      expectedRevenue,
      estimatedProfit,
      stormRiskPct,
      canAfford: this.coins >= buyCost + rationCost,
    };
  }

  dispatchDhow(
    dhowId: string,
    destId: PortId,
    goodId: GoodId,
    rationLevel: RationLevel
  ): boolean {
    const dhow = this.dhows.find((d) => d.id === dhowId);
    if (!dhow || dhow.status !== 'docked' || dhow.portId === destId) return false;

    const preview = this.previewVoyage(
      dhow.portId,
      destId,
      goodId,
      rationLevel,
      dhow.sailDurability
    );
    const totalCost = preview.buyCost + preview.rationCost;
    if (this.coins < totalCost) {
      this.emit('toast', `Need ${totalCost} Dinars to load cargo & fresh water!`);
      return false;
    }

    this.coins -= totalCost;
    dhow.status = 'sailing';
    dhow.originId = dhow.portId;
    dhow.destId = destId;
    dhow.progress = 0;
    dhow.voyageDuration = preview.durationSec;
    dhow.cargo = goodId;
    dhow.cargoUnits = preview.cargoUnits;
    dhow.cargoCostPaid = totalCost;
    dhow.expectedRevenue = preview.expectedRevenue;
    dhow.rationLevel = rationLevel;
    dhow.water = rationLevel === 'generous' ? 100 : 78;
    dhow.windAlignment = preview.windAlignment;
    dhow.stormChecked = false;
    if (rationLevel === 'generous') {
      dhow.morale = Math.min(100, dhow.morale + 10);
    }

    // Advance interactive tutorial if on step 2 (dispatch first dhow)
    if (this.tutorialStep === 2) {
      this.tutorialStep = 3;
    }

    this.emit('sfx', 'depart');
    this.emit(
      'toast',
      `${dhow.name} sailed for ${PORTS[destId].name} with ${GOODS[goodId].name}!`
    );
    this.emitState();
    return true;
  }

  repairDhow(dhowId: string): boolean {
    const dhow = this.dhows.find((d) => d.id === dhowId);
    if (!dhow || dhow.status !== 'docked' || dhow.sailDurability >= 100) return false;
    const missing = 100 - dhow.sailDurability;
    const cost = this.upgrades.shipwright >= 3 ? 0 : Math.max(10, Math.round(missing * 0.45));
    if (this.coins < cost) {
      this.emit('toast', `Need ${cost} Dinars to stitch lateen sails.`);
      return false;
    }
    this.coins -= cost;
    dhow.sailDurability = 100;
    dhow.morale = Math.min(100, dhow.morale + 6);
    this.emit('sfx', 'upgrade');
    this.emit(
      'toast',
      cost === 0
        ? `${dhow.name} sails repaired free at Shipwright Docks!`
        : `${dhow.name} sails repaired for ${cost} Dinars.`
    );
    this.emitState();
    return true;
  }

  relightBeacon(portId: PortId): boolean {
    if (!PORTS[portId].hasBeacon) return false;
    if (this.beacons[portId] >= 95) return false;
    if (this.coins < BEACON_RELIGHT_COST) {
      this.emit('toast', `Need ${BEACON_RELIGHT_COST} Dinars for beacon oil & resin.`);
      return false;
    }
    this.coins -= BEACON_RELIGHT_COST;
    this.beacons[portId] = 100;
    this.yearBeaconsLit += 1;
    this.reputation = Math.min(999, this.reputation + 2);
    this.emit('sfx', 'beacon');
    this.emit('toast', `${PORTS[portId].name} Coral-Stone Beacon relit!`);
    this.emitState();
    return true;
  }

  relightAllDimBeacons(): boolean {
    const dimPorts = (['kilwa', 'mombasa', 'sofala'] as PortId[]).filter(
      (p) => this.beacons[p] < 75
    );
    if (dimPorts.length === 0) return false;
    let litAny = false;
    for (const p of dimPorts) {
      if (this.coins >= BEACON_RELIGHT_COST) {
        this.coins -= BEACON_RELIGHT_COST;
        this.beacons[p] = 100;
        this.yearBeaconsLit += 1;
        litAny = true;
      }
    }
    if (litAny) {
      this.reputation = Math.min(999, this.reputation + 3);
      this.emit('sfx', 'beacon');
      this.emit('toast', 'Coastal Coral-Stone Beacons relit!');
      this.emitState();
    } else {
      this.emit('toast', `Need ${BEACON_RELIGHT_COST} Dinars to relight a beacon.`);
    }
    return litAny;
  }

  buyUpgrade(key: 'warehouse' | 'lighthouse' | 'shipwright'): boolean {
    const def = UPGRADES.find((u) => u.key === key);
    if (!def) return false;
    const currentLv = this.upgrades[key];
    if (currentLv >= def.maxLevel) return false;
    const cost = def.costs[currentLv - 1];
    if (this.coins < cost) {
      this.emit('toast', `Need ${cost} Dinars for ${def.name} Lv ${currentLv + 1}.`);
      return false;
    }
    this.coins -= cost;
    this.upgrades[key] = currentLv + 1;
    this.reputation += 15;

    if (key === 'shipwright') {
      const idx = this.upgrades.shipwright - 2;
      const newName = EXTRA_DHOW_NAMES[idx] ?? `Swahili Voyager ${this.dhows.length + 1}`;
      this.dhows.push(this.createDhow(`dhow-${this.dhows.length + 1}`, newName, 'kilwa'));
      this.emit('toast', `Shipwright built new dhow: ${newName} at Kilwa!`);
    } else {
      this.emit('toast', `${def.name} upgraded to Level ${currentLv + 1}!`);
    }

    this.emit('sfx', 'upgrade');
    this.emitState();
    return true;
  }

  resolveStormChoice(choice: 'reef' | 'rally' | 'pilot'): void {
    const evt = this.activeStorm;
    if (!evt) return;
    const dhow = this.dhows.find((d) => d.id === evt.dhowId);
    this.activeStorm = null;

    if (!dhow) {
      this.emitState();
      return;
    }

    dhow.status = 'sailing';
    this.yearStormsSurvived += 1;

    if (choice === 'reef') {
      // Reefing lateen sail protects hull & cargo, small delay
      dhow.voyageDuration += 4.5;
      dhow.sailDurability = Math.max(25, dhow.sailDurability - 8);
      dhow.water = Math.max(15, dhow.water - 10);
      this.emit('toast', `${dhow.name} reefed its lateen sail and rode out the squall safely!`);
    } else if (choice === 'rally') {
      // Extra water rations rally crew to keep full speed
      dhow.water = Math.max(10, dhow.water - 26);
      dhow.morale = Math.min(100, dhow.morale + 14);
      dhow.sailDurability = Math.max(20, dhow.sailDurability - 16);
      if (dhow.water <= 15) {
        // Minor cargo damage if water got too low
        dhow.expectedRevenue = Math.round(dhow.expectedRevenue * 0.88);
        this.emit('toast', `${dhow.name} pushed through on low water — slight cargo loss.`);
      } else {
        this.emit('toast', `${dhow.name}'s crew rallied with extra water and held course!`);
      }
    } else if (choice === 'pilot') {
      const pilotCost = this.upgrades.lighthouse >= 3 ? 15 : 30;
      if (this.coins >= pilotCost) {
        this.coins -= pilotCost;
        dhow.morale = Math.min(100, dhow.morale + 12);
        this.reputation += 5;
        this.emit('sfx', 'beacon');
        this.emit('toast', `Harbor pilot & beacon flares guided ${dhow.name} safely through!`);
      } else {
        dhow.voyageDuration += 5;
        dhow.expectedRevenue = Math.round(dhow.expectedRevenue * 0.85);
        this.emit('toast', `Not enough Dinars for pilot — ${dhow.name} drifted slightly off course.`);
      }
    }

    this.paused = false;
    this.emitState();
  }

  advanceTutorial(): void {
    if (this.tutorialStep < 0) return;
    if (this.tutorialStep >= 3) {
      this.tutorialStep = -1;
    } else {
      this.tutorialStep += 1;
    }
    this.emit('sfx', 'click');
    this.emitState();
  }

  skipTutorial(): void {
    this.tutorialStep = -1;
    this.emit('sfx', 'click');
    this.emitState();
  }

  toggleSpeed(): void {
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    this.emit('sfx', 'click');
    this.emitState();
  }

  setPaused(p: boolean): void {
    this.paused = p;
    this.emitState();
  }

  private triggerConceptOnce(id: ConceptId): void {
    if (this.seenConcepts.has(id)) return;
    this.seenConcepts.add(id);
    this.paused = true;
    this.emit('conceptTrigger', id);
  }

  /**
   * Deterministic simulation step in seconds.
   */
  step(rawDt: number): void {
    if (this.screen !== 'playing' || this.paused || this.activeStorm) return;

    const dt = Math.min(rawDt, 0.25) * this.speedMultiplier;
    if (dt <= 0) return;

    // 1. Advance Monsoon Clock
    this.seasonTimer += dt;
    if (this.seasonTimer >= this.seasonLength) {
      this.seasonTimer -= this.seasonLength;
      if (this.season === 'kusi') {
        this.season = 'kaskazi';
        this.emit('sfx', 'wind_shift');
        this.emit('windShifted', 'kaskazi');
        this.emit('toast', 'Kaskazi (Northeast Monsoon) begins — winds now blow toward Swahili Coast!');
        this.triggerConceptOnce('wind_reversal');
      } else {
        // Completed full year (Kusi + Kaskazi) -> Annual Monsoon Arrival Fair!
        this.season = 'kusi';
        this.triggerAnnualFair();
        this.year += 1;
        this.emit('windShifted', 'kusi');
      }
    }

    // 2. Decay Swahili Coral-Stone Beacons
    const beaconDecayRate =
      this.upgrades.lighthouse === 3 ? 0.42 : this.upgrades.lighthouse === 2 ? 0.65 : 1.05;
    let anyDim = false;
    for (const pid of ['kilwa', 'mombasa', 'sofala'] as PortId[]) {
      this.beacons[pid] = Math.max(0, this.beacons[pid] - beaconDecayRate * dt);
      if (this.beacons[pid] < 40) anyDim = true;
    }
    if (anyDim && this.tutorialStep === -1) {
      this.triggerConceptOnce('beacon_dim');
    }

    // 3. Upgrade suggestion once player can afford an upgrade
    if (this.coins >= 440 && this.tutorialStep === -1 && this.voyagesCompletedTotal >= 1) {
      this.triggerConceptOnce('harbor_upgrades');
    }

    // 4. Spawn & move ocean storms
    this.stormSpawnCooldown -= dt;
    if (this.stormSpawnCooldown <= 0 && this.storms.length < 2) {
      this.spawnStorm();
      this.stormSpawnCooldown = 18 + this.rand() * 14;
    }
    for (let i = this.storms.length - 1; i >= 0; i--) {
      const s = this.storms[i];
      s.nx += s.vx * dt;
      s.ny += s.vy * dt;
      s.ttl -= dt;
      if (s.ttl <= 0 || s.nx < 0.25 || s.nx > 0.92 || s.ny < 0.1 || s.ny > 0.92) {
        this.storms.splice(i, 1);
      }
    }

    // 5. Update sailing dhows
    const sailWearMult = this.getSailWearMultiplier();
    for (const dhow of this.dhows) {
      if (dhow.status !== 'sailing') continue;

      // Dynamic wind alignment during crossing
      const liveAlign = this.getWindAlignment(dhow.originId, dhow.destId);
      dhow.windAlignment = liveAlign;
      const liveRate = liveAlign === 'tailwind' ? 1.15 : liveAlign === 'headwind' ? 0.72 : 0.95;

      dhow.progress += (dt * liveRate) / Math.max(5, dhow.voyageDuration);

      // Drain water & sail durability
      const waterDrain = (liveAlign === 'headwind' ? 2.6 : 1.35) * dt;
      dhow.water = Math.max(0, dhow.water - waterDrain);
      const sailDrain = (liveAlign === 'headwind' ? 1.55 : 0.62) * sailWearMult * dt;
      dhow.sailDurability = Math.max(10, dhow.sailDurability - sailDrain);

      if (dhow.water < 20) {
        dhow.morale = Math.max(25, dhow.morale - 3.0 * dt);
      }

      // Mid-voyage storm encounter check
      if (!dhow.stormChecked && dhow.progress >= 0.42 && dhow.progress <= 0.65) {
        dhow.stormChecked = true;
        const pos = this.getDhowChartPos(dhow);
        const nearStorm = this.storms.some(
          (st) => Math.hypot(st.nx - pos.nx, st.ny - pos.ny) < st.radius + 0.1
        );
        const avgBeacon = this.getAverageSwahiliBeacon();
        let chance = nearStorm ? 0.55 : 0.14;
        if (liveAlign === 'headwind') chance += 0.2;
        if (avgBeacon < 45) chance += 0.16;
        chance -= (this.upgrades.lighthouse - 1) * 0.05;

        // Avoid triggering a storm before tutorial completes so onboarding stays smooth
        if (this.tutorialStep === -1 && this.rand() < chance) {
          this.triggerStormScramble(dhow);
          break;
        }
      }

      // Arrival!
      if (dhow.progress >= 1) {
        this.completeVoyage(dhow);
      }
    }

    this.bestWealth = Math.max(this.bestWealth, this.coins);
    this.emitState();
  }

  private spawnStorm(): void {
    const { wx, wy } = this.getWindVector();
    const nx = 0.45 + this.rand() * 0.34;
    const ny = 0.26 + this.rand() * 0.44;
    this.storms.push({
      id: `storm-${this.nextStormNum++}`,
      nx,
      ny,
      vx: wx * 0.012,
      vy: wy * 0.012,
      radius: 0.065,
      ttl: 20 + this.rand() * 10,
    });
  }

  private triggerStormScramble(dhow: Dhow): void {
    dhow.status = 'storm';
    this.paused = true;
    const nearLitBeacon = this.getAverageSwahiliBeacon() >= 50;
    const pilotCost = this.upgrades.lighthouse >= 3 ? 15 : 30;
    const evt: ActiveStormEvent = {
      dhowId: dhow.id,
      dhowName: dhow.name,
      cargoName: dhow.cargo ? GOODS[dhow.cargo].name : 'Cargo',
      nearLitBeacon,
      waterAvailable: Math.round(dhow.water),
      sailDurability: Math.round(dhow.sailDurability),
      canSendPilot: this.coins >= pilotCost,
    };
    this.activeStorm = evt;
    this.emit('sfx', 'storm');
    if (!this.seenConcepts.has('storm_scramble')) {
      this.seenConcepts.add('storm_scramble');
    }
    this.emit('stormScramble', evt);
    this.emitState();
  }

  private completeVoyage(dhow: Dhow): void {
    const moraleBonus = dhow.morale >= 85 ? 1.08 : dhow.morale < 50 ? 0.86 : 1.0;
    const revenue = Math.round(dhow.expectedRevenue * moraleBonus);
    const profit = revenue - dhow.cargoCostPaid;
    const goodName = dhow.cargo ? GOODS[dhow.cargo].name : 'Goods';

    this.coins += revenue;
    this.reputation = Math.min(999, this.reputation + (profit > 0 ? 8 : 2));
    this.voyagesCompletedTotal += 1;
    this.yearVoyages += 1;
    this.yearProfit += Math.max(0, profit);

    dhow.status = 'docked';
    dhow.portId = dhow.destId;
    dhow.originId = dhow.destId;
    dhow.progress = 0;
    dhow.cargo = null;
    dhow.water = 100;
    dhow.morale = Math.min(100, dhow.morale + 8);

    this.emit('sfx', 'arrive');
    this.emit('dhowArrived', {
      dhowId: dhow.id,
      dhowName: dhow.name,
      portId: dhow.portId,
      revenue,
      profit,
      goodName,
    });
    this.emit(
      'toast',
      `${dhow.name} arrived at ${PORTS[dhow.portId].name}! Sold ${goodName} for ${revenue} Dinars (${profit >= 0 ? '+' : ''}${profit} profit).`
    );
  }

  private triggerAnnualFair(): void {
    this.paused = true;
    const voyages = this.yearVoyages;
    const profit = this.yearProfit;
    let grade: 'A' | 'B' | 'C' = 'C';
    if (voyages >= 3 && profit >= 160) grade = 'A';
    else if (voyages >= 2 || profit >= 80) grade = 'B';

    const bonusCoins = grade === 'A' ? 140 : grade === 'B' ? 90 : 50;
    const bonusRep = grade === 'A' ? 30 : grade === 'B' ? 18 : 10;
    this.coins += bonusCoins;
    this.reputation += bonusRep;
    this.bestWealth = Math.max(this.bestWealth, this.coins);

    const milestoneReached = this.coins >= 1500 || this.year >= 1390;

    const insight =
      grade === 'A'
        ? 'Outstanding seasonal planning! By pairing outbound Kusi voyages with Kaskazi returns, your fleet kept warehouses full and merchants eager to trade.'
        : grade === 'B'
          ? 'Solid trade year! Try sending all dhows out together right as each monsoon begins so no vessel sits idle during peak wind windows.'
          : 'A quiet year at Kilwa Harbor. Watch the Monsoon Clock Dial closely and dispatch dhows with green Tailwind routes to grow your treasury.';

    const summary: FairSummary = {
      year: this.year,
      voyagesCompleted: voyages,
      profitEarned: profit,
      beaconsLitCount: this.yearBeaconsLit,
      stormsSurvived: this.yearStormsSurvived,
      bonusCoins,
      bonusRep,
      grade,
      insight,
      milestoneReached,
    };

    this.yearVoyages = 0;
    this.yearProfit = 0;
    this.yearBeaconsLit = 0;
    this.yearStormsSurvived = 0;

    if (!this.seenConcepts.has('annual_fair')) {
      this.seenConcepts.add('annual_fair');
    }

    this.emit('sfx', 'fair');
    this.emit('annualFair', summary);
  }

  getDhowChartPos(dhow: Dhow): { nx: number; ny: number; angle: number } {
    if (dhow.status === 'docked') {
      const p = PORTS[dhow.portId];
      return { nx: p.nx, ny: p.ny, angle: 0 };
    }
    const a = PORTS[dhow.originId];
    const b = PORTS[dhow.destId];
    const ctrl = getRouteControlPoint(dhow.originId, dhow.destId);
    const t = Math.max(0, Math.min(1, dhow.progress));
    const u = 1 - t;

    const nx = u * u * a.nx + 2 * u * t * ctrl.cx + t * t * b.nx;
    const ny = u * u * a.ny + 2 * u * t * ctrl.cy + t * t * b.ny;

    // Derivative for ship heading angle
    const dxdt = 2 * u * (ctrl.cx - a.nx) + 2 * t * (b.nx - ctrl.cx);
    const dydt = 2 * u * (ctrl.cy - a.ny) + 2 * t * (b.ny - ctrl.cy);
    const angle = Math.atan2(dydt, dxdt);
    return { nx, ny, angle };
  }
}
