import EventEmitter from 'eventemitter3';
import { TUTORIAL_STEPS } from './education';
import {
  AqueductId,
  AqueductState,
  BuildSiteState,
  CaravanState,
  ConceptId,
  Point2D,
  RoadState,
  RouteId,
  ScreenMode,
  SeasonType,
  SimSnapshot,
  SluiceLevel,
  TerraceState,
} from './types';

export interface FloatTextEvent {
  x: number;
  y: number;
  text: string;
  color: string;
}

const SEASON_ORDER: { type: SeasonType; name: string }[] = [
  { type: 'dry', name: 'Dry Harvest' },
  { type: 'trade', name: 'Trade Fair' },
  { type: 'monsoon', name: 'Monsoon Surge' },
  { type: 'festival', name: 'Festival Season' },
];

const SEASON_DURATION_SEC = 22;
const MAX_YEARS = 5;

export const LANDMARKS = {
  sluice: { x: 1030, y: 170 },
  port: { x: 270, y: 790 },
  guild: { x: 980, y: 740 },
  temple: { x: 1220, y: 620 },
  fortress: { x: 1710, y: 690 },
};

function createInitialAqueducts(): AqueductState[] {
  return [
    {
      id: 'west',
      name: 'West Terraces Aqueduct',
      points: [
        { x: 1030, y: 170 },
        { x: 790, y: 255 },
        { x: 560, y: 390 },
        { x: 410, y: 505 },
      ],
      silt: 12,
      overflowing: false,
      blocked: false,
      basinMoisture: 78,
      linkedTerraceId: 'west',
      linkedStepwellId: 'stepwell_west',
    },
    {
      id: 'central',
      name: 'Royal Basin Aqueduct',
      points: [
        { x: 1030, y: 170 },
        { x: 1065, y: 325 },
        { x: 1015, y: 455 },
        { x: 895, y: 575 },
      ],
      silt: 18,
      overflowing: false,
      blocked: false,
      basinMoisture: 82,
      linkedTerraceId: 'central',
      linkedStepwellId: 'stepwell_central',
    },
    {
      id: 'east',
      name: 'Upland Granary Aqueduct',
      points: [
        { x: 1030, y: 170 },
        { x: 1300, y: 235 },
        { x: 1475, y: 355 },
        { x: 1540, y: 500 },
      ],
      silt: 10,
      overflowing: false,
      blocked: false,
      basinMoisture: 76,
      linkedTerraceId: 'east',
      linkedStepwellId: 'stepwell_east',
    },
  ];
}

function createInitialTerraces(): TerraceState[] {
  return [
    { id: 'west', name: 'West Valley Terraces', x: 400, y: 525, withered: false, health: 85 },
    { id: 'central', name: 'Royal Rice Terraces', x: 890, y: 590, withered: false, health: 90 },
    { id: 'east', name: 'East Hillside Terraces', x: 1545, y: 520, withered: false, health: 84 },
  ];
}

function createInitialSites(): BuildSiteState[] {
  return [
    {
      id: 'stepwell_west',
      name: 'West Stepwell',
      kind: 'stepwell',
      x: 560,
      y: 415,
      level: 0,
      maxLevel: 2,
      baseCost: 45,
      linkedAqueduct: 'west',
      description: 'Carved granite water tank that stores surplus flow and protects the West Valley Terraces from drying out.',
      realWorldNote: 'Works like a modern water tower or rainwater cistern—buffering supply during shortages.',
    },
    {
      id: 'stepwell_central',
      name: 'Royal Pushkarani Stepwell',
      kind: 'stepwell',
      x: 1090,
      y: 420,
      level: 0,
      maxLevel: 2,
      baseCost: 45,
      linkedAqueduct: 'central',
      description: 'Central stepped stone reservoir protecting the Royal Rice Terraces and supplying clean city water.',
      realWorldNote: 'Hampi’s real Pushkaranis were fed by stone aqueducts from the Tungabhadra River.',
    },
    {
      id: 'stepwell_east',
      name: 'Upland Stepwell',
      kind: 'stepwell',
      x: 1390,
      y: 345,
      level: 0,
      maxLevel: 2,
      baseCost: 45,
      linkedAqueduct: 'east',
      description: 'Highland stone tank keeping the East Hillside Terraces green near the Fortress Granary.',
      realWorldNote: 'Gravity-fed upland storage reduces energy needed to irrigate sloped farms.',
    },
    {
      id: 'artisan_south',
      name: 'South Artisan Quarter',
      kind: 'artisan',
      x: 715,
      y: 785,
      level: 0,
      maxLevel: 2,
      baseCost: 55,
      description: 'Stonecutters, weavers, and spice packers who add extra Gold value to every passing caravan.',
      realWorldNote: 'Value-added craft districts turn raw imports into higher-income local goods.',
    },
    {
      id: 'guild_main',
      name: 'Diamond-Market Guild',
      kind: 'guild',
      x: 980,
      y: 740,
      level: 1,
      maxLevel: 3,
      baseCost: 65,
      description: 'Famous Vijayanagara gem and trade guild. Upgrading increases Gold earned from every caravan.',
      realWorldNote: 'Trade guilds set quality standards and connect coastal importers with inland buyers.',
    },
    {
      id: 'temple_hub',
      name: 'Royal Temple Pavilion',
      kind: 'temple',
      x: 1220,
      y: 620,
      level: 1,
      maxLevel: 2,
      baseCost: 60,
      description: 'Sacred gopuram hub along the North Temple Road. Upgrading boosts passive Morale and festival rewards.',
      realWorldNote: 'Civic centers and cultural landmarks anchor public life and trade routes.',
    },
    {
      id: 'fortress_granary',
      name: 'Upland Fortress Granary',
      kind: 'fortress',
      x: 1710,
      y: 690,
      level: 1,
      maxLevel: 3,
      baseCost: 70,
      description: 'Boulder-ringed royal stronghold storing Grain and Arabian horses. Upgrading adds major Charter Prosperity!',
      realWorldNote: 'Strategic reserves protect cities from famines and stabilize food prices.',
    },
  ];
}

function createInitialRoads(): Record<RouteId, RoadState> {
  return {
    north: {
      id: 'north',
      name: 'North Royal Temple Road',
      points: [
        { x: 270, y: 790 },
        { x: 520, y: 675 },
        { x: 775, y: 675 },
        { x: 980, y: 740 },
        { x: 1220, y: 620 },
        { x: 1475, y: 635 },
        { x: 1710, y: 690 },
      ],
      paved: false,
      disrupted: false,
      disruptTimer: 0,
    },
    south: {
      id: 'south',
      name: 'South Canyon Temple Road',
      points: [
        { x: 270, y: 790 },
        { x: 520, y: 865 },
        { x: 745, y: 830 },
        { x: 980, y: 740 },
        { x: 1265, y: 825 },
        { x: 1515, y: 810 },
        { x: 1710, y: 690 },
      ],
      paved: false,
      disrupted: false,
      disruptTimer: 0,
    },
  };
}

export class HampiSimulation extends EventEmitter {
  private screen: ScreenMode = 'title';
  private paused = false;
  private endlessMode = false;

  private year = 1;
  private seasonIndex = 0;
  private seasonTimer = 0;

  private gold = 135;
  private grain = 85;
  private horses = 4;
  private morale = 82;
  private prosperity = 14;
  private score = 0;

  private caravansDelivered = 0;
  private festivalsHosted = 0;
  private siltClearedCount = 0;

  private sluiceLevel: SluiceLevel = 'balanced';
  private activeRoute: RouteId = 'north';

  private aqueducts: AqueductState[] = createInitialAqueducts();
  private terraces: TerraceState[] = createInitialTerraces();
  private sites: BuildSiteState[] = createInitialSites();
  private roads: Record<RouteId, RoadState> = createInitialRoads();
  private caravans: CaravanState[] = [];

  private nextCaravanId = 1;
  private autoCaravanTimer = 4;
  private harvestTickTimer = 0;
  private roadEventCooldown = 26;
  private processionBoostTimer = 0;
  private festivalFxTimer = 0;
  private endReason = '';

  private tutorialActive = false;
  private tutorialStepIndex = 0;

  private seenConcepts = new Set<ConceptId>();
  private activeConcept: ConceptId | null = null;
  private activeAlert: { text: string; severity: 'warn' | 'info' } | null = null;

  constructor() {
    super();
    // Spawn one scenic initial caravan so the title screen map already looks alive
    this.spawnCaravan(true);
  }

  public startNewGame(withTutorial = true): void {
    this.screen = 'playing';
    this.paused = false;
    this.endlessMode = false;
    this.year = 1;
    this.seasonIndex = 0;
    this.seasonTimer = 0;
    this.gold = 135;
    this.grain = 85;
    this.horses = 4;
    this.morale = 82;
    this.prosperity = 14;
    this.score = 140;
    this.caravansDelivered = 0;
    this.festivalsHosted = 0;
    this.siltClearedCount = 0;
    this.sluiceLevel = 'balanced';
    this.activeRoute = 'north';
    this.aqueducts = createInitialAqueducts();
    this.terraces = createInitialTerraces();
    this.sites = createInitialSites();
    this.roads = createInitialRoads();
    this.caravans = [];
    this.nextCaravanId = 1;
    this.autoCaravanTimer = 5;
    this.harvestTickTimer = 0;
    this.roadEventCooldown = 28;
    this.processionBoostTimer = 0;
    this.festivalFxTimer = 0;
    this.endReason = '';
    this.seenConcepts.clear();
    this.activeConcept = null;
    this.activeAlert = null;
    this.tutorialActive = withTutorial;
    this.tutorialStepIndex = 0;

    this.spawnCaravan(true);
    this.emitChange();
    if (withTutorial && TUTORIAL_STEPS[0]?.focusTarget) {
      this.emit('focus', TUTORIAL_STEPS[0].focusTarget);
    }
  }

  public getSnapshot(): SimSnapshot {
    const seasonInfo = SEASON_ORDER[this.seasonIndex];
    return {
      screen: this.screen,
      paused: this.paused,
      endlessMode: this.endlessMode,
      year: this.year,
      seasonIndex: this.seasonIndex,
      season: seasonInfo.type,
      seasonName: seasonInfo.name,
      seasonProgress: Math.min(1, this.seasonTimer / SEASON_DURATION_SEC),
      gold: Math.floor(this.gold),
      grain: Math.floor(this.grain),
      horses: this.horses,
      morale: Math.round(this.morale),
      prosperity: Math.round(this.prosperity),
      score: Math.round(this.score),
      caravansDelivered: this.caravansDelivered,
      festivalsHosted: this.festivalsHosted,
      siltClearedCount: this.siltClearedCount,
      sluiceLevel: this.sluiceLevel,
      activeRoute: this.activeRoute,
      aqueducts: this.aqueducts.map((a) => ({ ...a })),
      terraces: this.terraces.map((t) => ({ ...t })),
      sites: this.sites.map((s) => ({ ...s })),
      roads: {
        north: { ...this.roads.north },
        south: { ...this.roads.south },
      },
      caravans: this.caravans.map((c) => ({ ...c })),
      tutorialActive: this.tutorialActive,
      tutorialStepIndex: this.tutorialStepIndex,
      activeConcept: this.activeConcept,
      activeAlert: this.activeAlert,
      festivalFxTimer: this.festivalFxTimer,
      endReason: this.endReason,
    };
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emitChange();
  }

  public togglePause(): void {
    if (this.screen !== 'playing') return;
    this.paused = !this.paused;
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public advanceTutorial(): void {
    if (!this.tutorialActive) return;
    this.emit('sfx', 'click');
    if (this.tutorialStepIndex < TUTORIAL_STEPS.length - 1) {
      this.tutorialStepIndex++;
      const step = TUTORIAL_STEPS[this.tutorialStepIndex];
      if (step.focusTarget) this.emit('focus', step.focusTarget);
    } else {
      this.tutorialActive = false;
    }
    this.emitChange();
  }

  public skipTutorial(): void {
    this.tutorialActive = false;
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public dismissConcept(): void {
    this.activeConcept = null;
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public continueEndless(): void {
    this.endlessMode = true;
    this.screen = 'playing';
    this.paused = false;
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public setSluiceLevel(level: SluiceLevel): void {
    if (this.sluiceLevel === level) return;
    this.sluiceLevel = level;
    this.emit('sfx', 'water_flow');
    this.emitFloat(LANDMARKS.sluice.x, LANDMARKS.sluice.y - 24, `Sluice: ${level.toUpperCase()}`, '#7dd3fc');
    // Immediately relieve overflow if lowered to low
    if (level === 'low') {
      for (const aq of this.aqueducts) {
        aq.overflowing = false;
      }
    }
    this.updateAlertBanner();
    this.emitChange();
  }

  public setActiveRoute(routeId: RouteId): void {
    this.activeRoute = routeId;
    this.emit('sfx', 'click');
    // Reroute any stalled caravans onto the newly selected route if it is clear
    const targetRoad = this.roads[routeId];
    if (!targetRoad.disrupted) {
      for (const c of this.caravans) {
        if (c.stalled) {
          c.routeId = routeId;
          c.stalled = false;
        }
      }
    }
    const mid = targetRoad.points[3];
    this.emitFloat(mid.x, mid.y - 36, `Route: ${routeId === 'north' ? 'North' : 'South'} Road`, '#fde68a');
    this.updateAlertBanner();
    this.emitChange();
  }

  public clearSilt(aqueductId: AqueductId): boolean {
    const aq = this.aqueducts.find((a) => a.id === aqueductId);
    if (!aq) return false;
    const cost = 15;
    if (aq.silt < 15 && !aq.blocked) return false;
    if (this.gold < cost) {
      this.emitFloat(aq.points[2].x, aq.points[2].y, 'Need 15 Gold', '#f87171');
      this.emit('sfx', 'alert');
      return false;
    }
    this.gold -= cost;
    aq.silt = 0;
    aq.blocked = false;
    aq.overflowing = false;
    aq.basinMoisture = Math.min(100, aq.basinMoisture + 22);
    this.siltClearedCount++;
    this.score += 35;
    this.emit('sfx', 'silt_clear');
    this.emitFloat(aq.points[2].x, aq.points[2].y - 20, 'Silt Cleared! -15g', '#38bdf8');
    this.updateAlertBanner();
    this.emitChange();
    return true;
  }

  public paveRoad(routeId: RouteId): boolean {
    const road = this.roads[routeId];
    if (!road || road.paved) return false;
    const cost = 40;
    if (this.gold < cost) {
      this.emitFloat(road.points[2].x, road.points[2].y, 'Need 40 Gold', '#f87171');
      this.emit('sfx', 'alert');
      return false;
    }
    this.gold -= cost;
    road.paved = true;
    road.disrupted = false;
    this.addProsperity(7);
    this.score += 90;
    this.emit('sfx', 'build');
    this.emitFloat(road.points[2].x, road.points[2].y - 24, 'Granite Road Paved! +7%', '#fbbf24');
    this.updateAlertBanner();
    this.emitChange();
    return true;
  }

  public getSiteUpgradeCost(site: BuildSiteState): number {
    return site.baseCost + site.level * 25;
  }

  public buildOrUpgradeSite(siteId: string): boolean {
    const site = this.sites.find((s) => s.id === siteId);
    if (!site || site.level >= site.maxLevel) return false;
    const cost = this.getSiteUpgradeCost(site);
    if (this.gold < cost) {
      this.emitFloat(site.x, site.y - 30, `Need ${cost} Gold`, '#f87171');
      this.emit('sfx', 'alert');
      return false;
    }
    this.gold -= cost;
    site.level += 1;
    const prosperityGain = site.kind === 'fortress' ? 11 : site.kind === 'stepwell' ? 7 : 8;
    this.addProsperity(prosperityGain);
    this.score += 110;
    this.emit('sfx', 'build');
    this.emitFloat(site.x, site.y - 40, `${site.name} Lv.${site.level}! +${prosperityGain}%`, '#34d399');

    if (site.kind === 'stepwell') {
      // Immediately refill linked basin & revive terrace if withered
      if (site.linkedAqueduct) {
        const aq = this.aqueducts.find((a) => a.id === site.linkedAqueduct);
        if (aq) aq.basinMoisture = Math.min(100, aq.basinMoisture + 35);
        const ter = this.terraces.find((t) => t.id === site.linkedAqueduct);
        if (ter && ter.withered) {
          ter.withered = false;
          ter.health = 75;
        }
      }
      this.triggerConcept('stepwell');
    }

    this.updateAlertBanner();
    this.emitChange();
    return true;
  }

  public dispatchCaravan(): boolean {
    const cost = 20;
    if (this.gold < cost) {
      this.emitFloat(LANDMARKS.port.x, LANDMARKS.port.y - 30, 'Need 20 Gold', '#f87171');
      this.emit('sfx', 'alert');
      return false;
    }
    if (this.caravans.length >= 4) {
      this.emitFloat(LANDMARKS.port.x, LANDMARKS.port.y - 30, 'Roads Busy (Max 4)', '#fde68a');
      return false;
    }
    this.gold -= cost;
    this.spawnCaravan(false);
    this.emit('sfx', 'caravan');
    this.emitFloat(LANDMARKS.port.x, LANDMARKS.port.y - 36, 'Caravan Dispatched!', '#fbbf24');
    this.emitChange();
    return true;
  }

  public hostFestival(kind: 'jubilee' | 'procession'): boolean {
    if (kind === 'jubilee') {
      if (this.grain < 35 || this.gold < 25) {
        this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 36, 'Need 35 Grain & 25 Gold', '#f87171');
        this.emit('sfx', 'alert');
        return false;
      }
      this.grain -= 35;
      this.gold -= 25;
      this.morale = Math.min(100, this.morale + 24);
      this.addProsperity(6);
      // Revitalize all withered crop terraces!
      for (const ter of this.terraces) {
        ter.withered = false;
        ter.health = Math.max(ter.health, 82);
      }
      for (const aq of this.aqueducts) {
        aq.basinMoisture = Math.max(aq.basinMoisture, 78);
      }
      this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 45, 'Harvest Jubilee! +24 Morale & Revived Crops!', '#34d399');
    } else {
      if (this.gold < 45) {
        this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 36, 'Need 45 Gold', '#f87171');
        this.emit('sfx', 'alert');
        return false;
      }
      this.gold -= 45;
      this.morale = Math.min(100, this.morale + 20);
      this.processionBoostTimer = 18;
      this.addProsperity(5);
      this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 45, 'Temple Procession! +20 Morale & Trade Boost!', '#7dd3fc');
    }

    const temple = this.sites.find((s) => s.id === 'temple_hub');
    if (temple && temple.level >= 2) {
      this.morale = Math.min(100, this.morale + 6);
    }

    this.festivalsHosted++;
    this.festivalFxTimer = 4.5;
    this.score += 130;
    this.emit('sfx', 'festival');
    this.triggerConcept('festival');
    this.updateAlertBanner();
    this.emitChange();
    return true;
  }

  private spawnCaravan(free: boolean): void {
    const cargos: Array<'horses' | 'spices' | 'diamonds'> = ['horses', 'spices', 'diamonds'];
    const cargo = cargos[this.nextCaravanId % cargos.length];
    const guild = this.sites.find((s) => s.id === 'guild_main');
    const artisan = this.sites.find((s) => s.id === 'artisan_south');
    const baseVal = 32 + ((guild?.level ?? 1) - 1) * 14 + (artisan?.level ?? 0) * 10;
    this.caravans.push({
      id: this.nextCaravanId++,
      routeId: this.activeRoute,
      progress: 0,
      speed: free ? 0.055 : 0.068,
      cargo,
      goldValue: baseVal,
      stalled: false,
    });
  }

  public step(dtSeconds: number): void {
    const dt = Math.min(Math.max(dtSeconds, 0), 0.25);
    if (dt <= 0) return;

    // On title screen, gently animate the scenic caravan without changing game stats
    if (this.screen === 'title') {
      for (const c of this.caravans) {
        c.progress += c.speed * dt * 0.7;
        if (c.progress >= 1) c.progress = 0;
      }
      return;
    }

    if (this.screen !== 'playing' || this.paused || this.activeConcept !== null || this.tutorialActive) {
      return;
    }

    if (this.festivalFxTimer > 0) {
      this.festivalFxTimer = Math.max(0, this.festivalFxTimer - dt);
    }
    if (this.processionBoostTimer > 0) {
      this.processionBoostTimer = Math.max(0, this.processionBoostTimer - dt);
    }

    // 1. Season & Year progression
    const currentSeason = SEASON_ORDER[this.seasonIndex].type;
    this.seasonTimer += dt;
    if (this.seasonTimer >= SEASON_DURATION_SEC) {
      this.seasonTimer -= SEASON_DURATION_SEC;
      this.seasonIndex = (this.seasonIndex + 1) % SEASON_ORDER.length;
      if (this.seasonIndex === 0) {
        this.year++;
        if (!this.endlessMode && this.year > MAX_YEARS) {
          this.triggerGameOver(
            'Five years have passed before Hampi reached 100% Royal Charter Prosperity. Try upgrading Stepwells, the Diamond Guild, and the Upland Fortress earlier!'
          );
          return;
        }
      }
      const nextSeason = SEASON_ORDER[this.seasonIndex].type;
      if (nextSeason === 'monsoon') {
        this.emit('sfx', 'alert');
        this.triggerConcept('monsoon');
      } else if (nextSeason === 'festival') {
        this.emitFloat(LANDMARKS.temple.x, LANDMARKS.temple.y - 30, 'Festival Season! Trade & Morale Bonus', '#fbbf24');
      }
    }

    // 2. Aqueduct water flow, silt buildup, overflow & basin moisture
    const isMonsoon = currentSeason === 'monsoon';
    const isDry = currentSeason === 'dry';

    for (const aq of this.aqueducts) {
      const stepwell = this.sites.find((s) => s.id === aq.linkedStepwellId);
      const stepwellLv = stepwell?.level ?? 0;

      // Silt buildup rate
      let siltRate = this.sluiceLevel === 'high' ? 3.2 : this.sluiceLevel === 'balanced' ? 1.85 : 0.8;
      if (isMonsoon) siltRate += 1.3;
      if (stepwellLv > 0) siltRate *= 0.82;
      aq.silt = Math.min(100, aq.silt + siltRate * dt);

      if (aq.silt >= 70 && !aq.blocked) {
        aq.blocked = true;
        this.emit('sfx', 'alert');
        this.triggerConcept('silt');
      }

      // Monsoon overflow risk
      const shouldOverflow =
        isMonsoon &&
        ((this.sluiceLevel === 'high' && aq.silt >= 25) ||
          (this.sluiceLevel === 'balanced' && aq.silt >= 55));
      if (shouldOverflow && !aq.overflowing) {
        aq.overflowing = true;
        this.emit('sfx', 'alert');
        this.triggerConcept('monsoon');
      } else if (!isMonsoon && aq.overflowing) {
        aq.overflowing = false;
      }

      // Basin moisture calculation
      let moistureDelta = 0;
      if (aq.blocked) {
        moistureDelta = stepwellLv >= 2 ? -1.4 : stepwellLv === 1 ? -2.8 : -6.2;
      } else if (this.sluiceLevel === 'low') {
        moistureDelta = isMonsoon ? 3.0 : stepwellLv > 0 ? -0.6 : -2.6;
      } else if (this.sluiceLevel === 'balanced') {
        moistureDelta = isDry ? (stepwellLv > 0 ? 1.8 : 0.6) : 2.6;
      } else {
        moistureDelta = 4.6;
      }
      if (aq.overflowing) {
        // Overflow damages morale & wastes water control
        this.morale = Math.max(0, this.morale - 1.3 * dt);
      }

      aq.basinMoisture = Math.max(0, Math.min(100, aq.basinMoisture + moistureDelta * dt));

      // Linked crop terrace state
      const ter = this.terraces.find((t) => t.id === aq.linkedTerraceId);
      if (ter) {
        if (aq.basinMoisture < 25) {
          ter.health = Math.max(0, ter.health - 7.5 * dt);
          if (ter.health <= 30 && !ter.withered) {
            ter.withered = true;
            this.emit('sfx', 'alert');
            this.triggerConcept('withered');
          }
        } else if (aq.basinMoisture > 55) {
          ter.health = Math.min(100, ter.health + 4.5 * dt);
          if (ter.withered && ter.health >= 72) {
            ter.withered = false;
          }
        }
      }
    }

    // 3. Periodic Harvest & Civic Upkeep (every 3 seconds)
    this.harvestTickTimer += dt;
    if (this.harvestTickTimer >= 3.0) {
      this.harvestTickTimer -= 3.0;
      const healthyCount = this.terraces.filter((t) => !t.withered).length;
      const witheredCount = this.terraces.length - healthyCount;
      const fortress = this.sites.find((s) => s.id === 'fortress_granary');
      const temple = this.sites.find((s) => s.id === 'temple_hub');

      const grainProduced = healthyCount * (isDry ? 3.2 : 4.2) + (fortress ? fortress.level * 1.2 : 0);
      const cityConsumption = 4.5;
      this.grain = Math.max(0, Math.min(300, this.grain + grainProduced - cityConsumption));

      // Morale drift
      let moraleDelta = 0;
      if (witheredCount > 0) moraleDelta -= witheredCount * 2.2;
      else moraleDelta += 0.6;
      if (this.grain < 20) moraleDelta -= 3.2;
      if (temple && temple.level >= 2) moraleDelta += 0.8;
      if (currentSeason === 'festival') moraleDelta += 1.0;

      this.morale = Math.max(0, Math.min(100, this.morale + moraleDelta));

      // Gentle passive prosperity if city is healthy & high morale
      if (witheredCount === 0 && this.morale >= 75) {
        this.addProsperity(0.6);
      }
    }

    // 4. Temple Road Disruptions (supply chain challenge)
    this.roadEventCooldown -= dt;
    if (this.roadEventCooldown <= 0) {
      this.roadEventCooldown = isMonsoon ? 24 : 34;
      const targetRoad = this.roads[this.activeRoute];
      if (!targetRoad.disrupted && !targetRoad.paved) {
        targetRoad.disrupted = true;
        targetRoad.disruptTimer = 18;
        this.emit('sfx', 'alert');
        this.triggerConcept('reroute');
      } else if (!targetRoad.disrupted && targetRoad.paved && isMonsoon) {
        // Paved roads resist normal disruptions, only brief monsoon washout
        targetRoad.disrupted = true;
        targetRoad.disruptTimer = 10;
        this.emit('sfx', 'alert');
        this.triggerConcept('reroute');
      }
    }

    for (const rId of ['north', 'south'] as RouteId[]) {
      const road = this.roads[rId];
      if (road.disrupted) {
        road.disruptTimer -= dt;
        if (road.disruptTimer <= 0) {
          road.disrupted = false;
          road.disruptTimer = 0;
        }
      }
    }

    // 5. Auto-Caravan Dispatch & Movement
    this.autoCaravanTimer -= dt;
    if (this.autoCaravanTimer <= 0) {
      this.autoCaravanTimer = currentSeason === 'trade' ? 11 : 15;
      if (this.caravans.length < 3) {
        this.spawnCaravan(true);
      }
    }

    for (let i = this.caravans.length - 1; i >= 0; i--) {
      const c = this.caravans[i];
      const road = this.roads[c.routeId];
      if (road.disrupted) {
        c.stalled = true;
        continue;
      }
      c.stalled = false;
      const speedMult =
        (road.paved ? 1.4 : 1.0) * (this.processionBoostTimer > 0 ? 1.3 : 1.0);
      c.progress += c.speed * speedMult * dt;

      if (c.progress >= 1) {
        // Delivered to Upland Fortress Granary!
        const boost = this.processionBoostTimer > 0 ? 1.3 : 1.0;
        const earnedGold = Math.round(c.goldValue * boost);
        this.gold += earnedGold;
        this.horses += 1;
        this.grain = Math.min(300, this.grain + 8);
        this.caravansDelivered++;
        this.addProsperity(3.2);
        this.score += 65 + earnedGold;
        this.emit('sfx', 'caravan');
        this.emitFloat(
          LANDMARKS.fortress.x,
          LANDMARKS.fortress.y - 45,
          `+${earnedGold}g  +1 Horse`,
          '#fbbf24'
        );
        this.caravans.splice(i, 1);
      }
    }

    // 6. Check Loss Conditions
    if (this.morale <= 0) {
      this.triggerGameOver(
        'Civic Morale fell to 0%. Keep aqueducts flowing, build Stepwells, and host Harvest Jubilees whenever terraces dry out!'
      );
      return;
    }
    if (this.grain <= 0 && this.gold < 15) {
      this.triggerGameOver(
        'The Upland Fortress Granary ran out of Grain with no Gold left to clear channels. Balance water flow and keep caravans delivering!'
      );
      return;
    }

    this.updateAlertBanner();
    this.emitChange();
  }

  private addProsperity(amount: number): void {
    this.prosperity = Math.min(100, this.prosperity + amount);
    if (!this.endlessMode && this.prosperity >= 100 && this.screen === 'playing') {
      this.screen = 'victory';
      this.score += 500 + Math.round(this.morale * 5);
      this.endReason =
        'Hampi has blossomed into the jewel of the Deccan! Your river aqueducts, granite stepwells, and rerouted Arabian horse caravans fulfilled the Royal Charter.';
      this.emit('sfx', 'victory');
      this.emitChange();
    }
  }

  private triggerGameOver(reason: string): void {
    this.screen = 'gameover';
    this.endReason = reason;
    this.emit('sfx', 'alert');
    this.emitChange();
  }

  private triggerConcept(id: ConceptId): void {
    if (this.seenConcepts.has(id) || this.tutorialActive) return;
    this.seenConcepts.add(id);
    this.activeConcept = id;
    this.emit('concept', id);
    this.emitChange();
  }

  private updateAlertBanner(): void {
    const blockedAq = this.aqueducts.find((a) => a.blocked);
    const overflowAq = this.aqueducts.find((a) => a.overflowing);
    const disruptedRoad = this.roads[this.activeRoute].disrupted ? this.roads[this.activeRoute] : null;
    const withered = this.terraces.find((t) => t.withered);

    if (overflowAq) {
      this.activeAlert = {
        text: `🌊 Monsoon Overflow in ${overflowAq.name}! Lower Sluice Flow to LOW to stop flood damage.`,
        severity: 'warn',
      };
    } else if (blockedAq) {
      this.activeAlert = {
        text: `💧 Silt Blocked ${blockedAq.name}! Tap the pulsing blue channel to Clear Silt (15 Gold).`,
        severity: 'warn',
      };
    } else if (disruptedRoad) {
      const alt = this.activeRoute === 'north' ? 'South Road' : 'North Road';
      this.activeAlert = {
        text: `🛤 ${disruptedRoad.name} is disrupted! Switch Trade Route to ${alt} to keep caravans moving.`,
        severity: 'warn',
      };
    } else if (withered) {
      this.activeAlert = {
        text: `🌾 ${withered.name} withered from a dry basin! Restore water or host a Harvest Jubilee.`,
        severity: 'warn',
      };
    } else if (SEASON_ORDER[this.seasonIndex].type === 'monsoon') {
      this.activeAlert = {
        text: `🌧 Monsoon Surge active — keep Sluice Flow on LOW to prevent aqueduct overflow.`,
        severity: 'info',
      };
    } else {
      this.activeAlert = null;
    }
  }

  private emitFloat(x: number, y: number, text: string, color: string): void {
    this.emit('floatText', { x, y, text, color } as FloatTextEvent);
  }

  private emitChange(): void {
    this.emit('change', this.getSnapshot());
  }
}

export function samplePolyline(points: Point2D[], t: number): Point2D {
  if (points.length === 0) return { x: 0, y: 0 };
  if (points.length === 1) return points[0];
  const clamped = Math.max(0, Math.min(1, t));
  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }
  let target = clamped * total;
  for (let i = 0; i < segLengths.length; i++) {
    if (target <= segLengths[i] || i === segLengths.length - 1) {
      const localT = segLengths[i] > 0 ? target / segLengths[i] : 0;
      return {
        x: points[i].x + (points[i + 1].x - points[i].x) * localT,
        y: points[i].y + (points[i + 1].y - points[i].y) * localT,
      };
    }
    target -= segLengths[i];
  }
  return points[points.length - 1];
}
