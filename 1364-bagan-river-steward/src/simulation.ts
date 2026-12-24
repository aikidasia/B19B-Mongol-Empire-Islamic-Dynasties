import EventEmitter from 'eventemitter3';
import type {
  CeremonyQuota,
  Convoy,
  LessonId,
  SeasonType,
  SimulationState,
  WaterLevel,
} from './types';

export const CEREMONIES: CeremonyQuota[] = [
  {
    index: 0,
    name: 'Ceremony I: Foundation',
    stoneRequired: 4,
    goldRequired: 2,
    deadlineDay: 6,
    stupaStageAfter: 1,
  },
  {
    index: 1,
    name: 'Ceremony II: Terrace',
    stoneRequired: 6,
    goldRequired: 4,
    deadlineDay: 13,
    stupaStageAfter: 2,
  },
  {
    index: 2,
    name: 'Ceremony III: Golden Spire',
    stoneRequired: 8,
    goldRequired: 6,
    deadlineDay: 20,
    stupaStageAfter: 2,
  },
];

export interface SimulationEvents {
  stateChanged: (state: SimulationState) => void;
  toast: (message: string) => void;
  floatingText: (payload: { site: 'weir' | 'kiln' | 'guild' | 'stupa' | 'river'; text: string; color: string }) => void;
  sfx: (key: 'paddle' | 'wagon' | 'dredge' | 'weir' | 'craft' | 'chime' | 'alert' | 'click') => void;
  lessonTriggered: (lessonId: LessonId) => void;
  ceremonyComplete: (ceremony: CeremonyQuota) => void;
  sandbarSpawned: (convoy: Convoy) => void;
  convoyDelivered: (convoy: Convoy) => void;
}

export class ValleySimulation extends EventEmitter<SimulationEvents> {
  public state: SimulationState;
  private nextConvoyId = 1;
  private bargesLaunched = 0;
  private rngSeed = 1364;

  constructor() {
    super();
    this.state = this.createInitialState('title');
  }

  private createInitialState(screen: 'title' | 'playing'): SimulationState {
    return {
      screen,
      paused: false,
      day: 1,
      hoursLeft: 12,
      maxHoursPerDay: 12,
      season: 'wet',
      waterLevel: 'HIGH',
      weirIntegrity: 90,
      resources: {
        grain: 8,
        water: 6,
        fuel: 6,
        stoneDepot: 2,
        goldDepot: 1,
      },
      ceremonyIndex: 0,
      deliveredStone: 0,
      deliveredGold: 0,
      stupaStage: 0,
      hydrateOxen: true,
      convoys: [],
      score: 0,
      sandbarsDredged: 0,
      bargesDelivered: 0,
      wagonsDelivered: 0,
      weirRepairs: 0,
      unlockedLessons: [],
      tutorialActive: screen === 'playing',
      tutorialStep: 0,
      endReason: '',
    };
  }

  private rand(): number {
    // Deterministic LCG so simulation and playtests behave predictably
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  public getCurrentCeremony(): CeremonyQuota {
    return CEREMONIES[Math.min(this.state.ceremonyIndex, CEREMONIES.length - 1)];
  }

  public startNewGame(withTutorial = true): void {
    this.nextConvoyId = 1;
    this.bargesLaunched = 0;
    this.rngSeed = 1364;
    this.state = this.createInitialState('playing');
    this.state.tutorialActive = withTutorial;
    this.state.tutorialStep = 0;
    this.state.paused = false;
    this.emit('stateChanged', this.state);
  }

  public advanceTutorial(): void {
    if (!this.state.tutorialActive) return;
    this.emit('sfx', 'click');
    if (this.state.tutorialStep < 3) {
      this.state.tutorialStep += 1;
    } else {
      this.state.tutorialActive = false;
      this.state.paused = false;
      this.emit('toast', 'Day 1 begins! Try launching a River Barge or crafting supplies.');
    }
    this.emit('stateChanged', this.state);
  }

  public skipTutorial(): void {
    if (!this.state.tutorialActive) return;
    this.state.tutorialActive = false;
    this.state.paused = false;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public setPaused(paused: boolean): void {
    this.state.paused = paused;
    this.emit('stateChanged', this.state);
  }

  public toggleHydrateOxen(): void {
    this.state.hydrateOxen = !this.state.hydrateOxen;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  private triggerLessonOnce(lessonId: LessonId): void {
    if (this.state.unlockedLessons.includes(lessonId)) return;
    this.state.unlockedLessons.push(lessonId);
    this.state.paused = true;
    this.emit('lessonTriggered', lessonId);
    this.emit('stateChanged', this.state);
  }

  private spendHours(hours: number): boolean {
    if (this.state.hoursLeft < hours) {
      this.emit('toast', `Need ${hours}h of daylight! Tap Next Dawn to rest & harvest.`);
      this.emit('sfx', 'alert');
      return false;
    }
    this.state.hoursLeft = Math.max(0, +(this.state.hoursLeft - hours).toFixed(2));
    return true;
  }

  public maintainWeir(): boolean {
    if (this.state.screen !== 'playing') return false;
    if (this.state.resources.grain < 1) {
      this.emit('toast', 'Need 1 Grain to feed weir repair crews.');
      this.emit('sfx', 'alert');
      return false;
    }
    if (!this.spendHours(2)) return false;

    this.state.resources.grain -= 1;
    this.state.weirIntegrity = Math.min(100, this.state.weirIntegrity + 30);
    this.state.resources.water += 2;
    this.state.weirRepairs += 1;
    this.state.score += 35;

    this.emit('sfx', 'weir');
    this.emit('floatingText', { site: 'weir', text: '+30% Weir  +2💧', color: '#7ee3bd' });
    this.emit('toast', 'Kyaukse Weir reinforced! Canal flow and Water Tokens restored.');
    this.triggerLessonOnce('weir');
    this.checkAutoDawn();
    this.emit('stateChanged', this.state);
    return true;
  }

  public gatherFuel(): boolean {
    if (this.state.screen !== 'playing') return false;
    if (!this.spendHours(2)) return false;

    this.state.resources.fuel += 4;
    this.state.score += 15;
    this.emit('sfx', 'craft');
    this.emit('floatingText', { site: 'kiln', text: '+4🪵 Kiln Fuel', color: '#f6c65b' });
    this.checkAutoDawn();
    this.emit('stateChanged', this.state);
    return true;
  }

  public craftSandstone(): boolean {
    if (this.state.screen !== 'playing') return false;
    if (this.state.resources.grain < 2 || this.state.resources.fuel < 2) {
      this.emit('toast', 'Need 2 Grain and 2 Kiln Fuel to fire Polished Sandstone.');
      this.emit('sfx', 'alert');
      return false;
    }
    if (!this.spendHours(2)) return false;

    this.state.resources.grain -= 2;
    this.state.resources.fuel -= 2;
    this.state.resources.stoneDepot += 2;
    this.state.score += 45;

    this.emit('sfx', 'craft');
    this.emit('floatingText', { site: 'kiln', text: '+2🪨 Sandstone', color: '#ffd98a' });
    this.triggerLessonOnce('kiln_patronage');
    this.checkAutoDawn();
    this.emit('stateChanged', this.state);
    return true;
  }

  public patronizeArtisans(): boolean {
    if (this.state.screen !== 'playing') return false;
    if (this.state.resources.grain < 2 || this.state.resources.fuel < 1) {
      this.emit('toast', 'Need 2 Grain and 1 Kiln Fuel to patronize the Artisan Guild.');
      this.emit('sfx', 'alert');
      return false;
    }
    if (!this.spendHours(2)) return false;

    this.state.resources.grain -= 2;
    this.state.resources.fuel -= 1;
    this.state.resources.goldDepot += 2;
    this.state.score += 55;

    this.emit('sfx', 'craft');
    this.emit('floatingText', { site: 'guild', text: '+2✨ Gold Leaf', color: '#ffe57f' });
    this.triggerLessonOnce('kiln_patronage');
    this.checkAutoDawn();
    this.emit('stateChanged', this.state);
    return true;
  }

  private packCargoForCeremony(maxUnits: number): { stone: number; gold: number } {
    const ceremony = this.getCurrentCeremony();
    let stoneNeed = Math.max(0, ceremony.stoneRequired - this.state.deliveredStone);
    let goldNeed = Math.max(0, ceremony.goldRequired - this.state.deliveredGold);

    // Subtract already in-transit cargo so we don't over-ship unnecessarily
    for (const c of this.state.convoys) {
      stoneNeed = Math.max(0, stoneNeed - c.stone);
      goldNeed = Math.max(0, goldNeed - c.gold);
    }

    let stone = 0;
    let gold = 0;
    let remaining = maxUnits;

    // Prioritize needed ceremony materials first
    const takeStoneFirst = Math.min(remaining, this.state.resources.stoneDepot, stoneNeed);
    stone += takeStoneFirst;
    remaining -= takeStoneFirst;

    const takeGoldFirst = Math.min(remaining, this.state.resources.goldDepot, goldNeed);
    gold += takeGoldFirst;
    remaining -= takeGoldFirst;

    // Fill any leftover capacity with available depot items
    if (remaining > 0) {
      const extraStone = Math.min(remaining, this.state.resources.stoneDepot - stone);
      stone += extraStone;
      remaining -= extraStone;
    }
    if (remaining > 0) {
      const extraGold = Math.min(remaining, this.state.resources.goldDepot - gold);
      gold += extraGold;
      remaining -= extraGold;
    }

    this.state.resources.stoneDepot -= stone;
    this.state.resources.goldDepot -= gold;
    return { stone, gold };
  }

  public launchBarge(): boolean {
    if (this.state.screen !== 'playing') return false;
    const totalDepot = this.state.resources.stoneDepot + this.state.resources.goldDepot;
    if (totalDepot <= 0) {
      this.emit('toast', 'Craft Sandstone or Gold Leaf first so the barge has cargo!');
      this.emit('sfx', 'alert');
      return false;
    }
    if (!this.spendHours(1)) return false;

    const capacity = this.state.waterLevel === 'LOW' ? 2 : 3;
    const cargo = this.packCargoForCeremony(capacity);
    const baseSpeed =
      this.state.waterLevel === 'HIGH'
        ? 0.14
        : this.state.waterLevel === 'MODERATE'
        ? 0.1
        : 0.055;

    const convoy: Convoy = {
      id: this.nextConvoyId++,
      mode: 'barge',
      stone: cargo.stone,
      gold: cargo.gold,
      progress: 0,
      speed: baseSpeed,
      hydrated: false,
      trappedBySandbar: false,
      sandbarChecked: false,
    };

    this.bargesLaunched += 1;
    this.state.convoys.push(convoy);
    this.emit('sfx', 'paddle');
    this.emit('floatingText', {
      site: 'river',
      text: `⛵ Barge: ${cargo.stone}🪨 ${cargo.gold}✨`,
      color: '#7cdcf0',
    });
    this.checkAutoDawn();
    this.emit('stateChanged', this.state);
    return true;
  }

  public dispatchWagon(): boolean {
    if (this.state.screen !== 'playing') return false;
    const totalDepot = this.state.resources.stoneDepot + this.state.resources.goldDepot;
    if (totalDepot <= 0) {
      this.emit('toast', 'Craft Sandstone or Gold Leaf first so the ox-wagon has cargo!');
      this.emit('sfx', 'alert');
      return false;
    }
    if (!this.spendHours(1)) return false;

    let hydrated = false;
    if (this.state.hydrateOxen && this.state.resources.water >= 2) {
      this.state.resources.water -= 2;
      hydrated = true;
    } else if (this.state.hydrateOxen && this.state.resources.water < 2) {
      this.emit('toast', 'Not enough Water Tokens to hydrate oxen—wagon rolling slowly.');
    }

    const cargo = this.packCargoForCeremony(2);
    const convoy: Convoy = {
      id: this.nextConvoyId++,
      mode: 'wagon',
      stone: cargo.stone,
      gold: cargo.gold,
      progress: 0,
      speed: hydrated ? 0.125 : 0.062,
      hydrated,
      trappedBySandbar: false,
      sandbarChecked: true,
    };

    this.state.convoys.push(convoy);
    this.emit('sfx', 'wagon');
    this.emit('floatingText', {
      site: 'kiln',
      text: hydrated ? '🐂 Hydrated Ox-Wagon!' : '🐂 Ox-Wagon Dispatched',
      color: '#ffbe7d',
    });
    this.triggerLessonOnce('ox_wagon');
    this.checkAutoDawn();
    this.emit('stateChanged', this.state);
    return true;
  }

  public dredgeSandbar(convoyId?: number): boolean {
    if (this.state.screen !== 'playing') return false;
    const target =
      convoyId !== undefined
        ? this.state.convoys.find((c) => c.id === convoyId && c.trappedBySandbar)
        : this.state.convoys.find((c) => c.trappedBySandbar);

    if (!target) return false;
    if (!this.spendHours(3)) return false;

    target.trappedBySandbar = false;
    this.state.sandbarsDredged += 1;
    this.state.score += 60;

    this.emit('sfx', 'dredge');
    this.emit('floatingText', { site: 'river', text: '🎋 Dredged! -3h', color: '#fff3a8' });
    this.emit('toast', 'Bamboo dredge poles cleared the silt! Barge is moving again.');
    this.checkAutoDawn();
    this.emit('stateChanged', this.state);
    return true;
  }

  private checkAutoDawn(): void {
    if (this.state.hoursLeft <= 0.01 && this.state.screen === 'playing') {
      this.advanceDawn();
    }
  }

  public advanceDawn(): void {
    if (this.state.screen !== 'playing') return;

    this.state.day += 1;
    this.state.hoursLeft = this.state.maxHoursPerDay;

    // Update season & river water level
    const prevSeason = this.state.season;
    const { season, waterLevel } = this.computeSeason(this.state.day);
    this.state.season = season;
    this.state.waterLevel = waterLevel;

    // Weir degradation
    const wear = season === 'wet' ? 8 : season === 'transition' ? 6 : 5;
    this.state.weirIntegrity = Math.max(15, this.state.weirIntegrity - wear);

    // Kyaukse daily harvest based on weir integrity & season
    const integrityFactor = this.state.weirIntegrity / 100;
    const baseGrain = season === 'dry' ? 4 : 6;
    const grainGain = Math.max(2, Math.round(baseGrain * integrityFactor));
    const waterGain = season === 'wet' ? 4 : season === 'transition' ? 2 : 1;

    this.state.resources.grain += grainGain;
    this.state.resources.water += waterGain;

    this.emit('sfx', 'weir');
    this.emit('floatingText', {
      site: 'weir',
      text: `Dawn Harvest: +${grainGain}🌾 +${waterGain}💧`,
      color: '#a8f0b8',
    });

    // Update speed of active barges to reflect new water level
    for (const c of this.state.convoys) {
      if (c.mode === 'barge') {
        c.speed =
          waterLevel === 'HIGH' ? 0.14 : waterLevel === 'MODERATE' ? 0.1 : 0.055;
      }
    }

    // Check deadline for current ceremony
    const ceremony = this.getCurrentCeremony();
    if (this.state.day > ceremony.deadlineDay) {
      this.state.screen = 'gameover';
      this.state.paused = true;
      this.state.endReason = `The monks arrived on Day ${ceremony.deadlineDay} for ${ceremony.name}, but the stupa still needed ${Math.max(
        0,
        ceremony.stoneRequired - this.state.deliveredStone
      )} Sandstone and ${Math.max(0, ceremony.goldRequired - this.state.deliveredGold)} Gold Leaf.`;
      this.emit('sfx', 'alert');
      this.emit('stateChanged', this.state);
      return;
    }

    // Trigger drought lesson on first Dry Season
    if (season === 'dry' && prevSeason !== 'dry') {
      this.emit('sfx', 'alert');
      this.triggerLessonOnce('drought');
    } else if (ceremony.deadlineDay - this.state.day === 1) {
      this.emit('toast', `Monks arrive tomorrow for ${ceremony.name}!`);
    }

    this.emit('stateChanged', this.state);
  }

  private computeSeason(day: number): { season: SeasonType; waterLevel: WaterLevel } {
    if (day <= 6) return { season: 'wet', waterLevel: 'HIGH' };
    if (day <= 8) return { season: 'transition', waterLevel: 'MODERATE' };
    if (day <= 14) return { season: 'dry', waterLevel: 'LOW' };
    if (day <= 16) return { season: 'transition', waterLevel: 'MODERATE' };
    return { season: 'wet', waterLevel: 'HIGH' };
  }

  public step(dtSeconds: number): void {
    if (this.state.screen !== 'playing' || this.state.paused) return;
    const dt = Math.min(dtSeconds, 0.25);

    // Gentle real-time daytime clock progression (player can also act fast or tap Next Dawn)
    this.state.hoursLeft = Math.max(0, this.state.hoursLeft - dt * 0.14);

    // Move convoys along their routes
    const completed: Convoy[] = [];
    for (const convoy of this.state.convoys) {
      if (convoy.trappedBySandbar) continue;

      convoy.progress = Math.min(1, convoy.progress + convoy.speed * dt);

      // Check for sudden river sandbar mid-route
      if (convoy.mode === 'barge' && !convoy.sandbarChecked && convoy.progress >= 0.42) {
        convoy.sandbarChecked = true;
        const sandbarChance =
          this.state.waterLevel === 'LOW'
            ? 0.78
            : this.state.waterLevel === 'MODERATE'
            ? 0.48
            : this.bargesLaunched === 2
            ? 1.0 // Guaranteed educational encounter on 2nd barge so students always learn bamboo dredging!
            : 0.2;

        if (this.rand() < sandbarChance) {
          convoy.trappedBySandbar = true;
          this.emit('sfx', 'alert');
          this.emit('sandbarSpawned', convoy);
          this.emit('toast', 'River sandbar! Tap the trapped barge to dredge with bamboo poles (-3h).');
          this.triggerLessonOnce('sandbar');
        }
      }

      if (convoy.progress >= 1) {
        completed.push(convoy);
      }
    }

    if (completed.length > 0) {
      for (const convoy of completed) {
        this.state.convoys = this.state.convoys.filter((c) => c.id !== convoy.id);
        this.state.deliveredStone += convoy.stone;
        this.state.deliveredGold += convoy.gold;
        this.state.score += (convoy.stone + convoy.gold) * 40;
        if (convoy.mode === 'barge') this.state.bargesDelivered += 1;
        else this.state.wagonsDelivered += 1;

        this.emit('convoyDelivered', convoy);
        this.emit('floatingText', {
          site: 'stupa',
          text: `Delivered +${convoy.stone}🪨 +${convoy.gold}✨`,
          color: '#ffe885',
        });
        this.emit('sfx', 'chime');
        this.checkCeremonyCompletion();
      }
    }

    if (this.state.hoursLeft <= 0.01 && this.state.screen === 'playing') {
      this.advanceDawn();
    } else {
      this.emit('stateChanged', this.state);
    }
  }

  private checkCeremonyCompletion(): void {
    const ceremony = this.getCurrentCeremony();
    if (
      this.state.deliveredStone >= ceremony.stoneRequired &&
      this.state.deliveredGold >= ceremony.goldRequired
    ) {
      const daysEarly = Math.max(0, ceremony.deadlineDay - this.state.day);
      this.state.score += 250 + daysEarly * 50;
      this.state.stupaStage = ceremony.stupaStageAfter;

      // Excess materials carry into next ceremony!
      this.state.deliveredStone -= ceremony.stoneRequired;
      this.state.deliveredGold -= ceremony.goldRequired;

      this.emit('sfx', 'chime');
      this.emit('ceremonyComplete', ceremony);
      this.emit('floatingText', {
        site: 'stupa',
        text: `✦ ${ceremony.name} Complete! ✦`,
        color: '#ffe57f',
      });

      if (this.state.ceremonyIndex >= CEREMONIES.length - 1) {
        this.state.screen = 'victory';
        this.state.paused = true;
        this.state.endReason =
          'All three Dedication Ceremonies succeeded! Bagan’s golden spire shines over the Irrawaddy valley.';
      } else {
        this.state.ceremonyIndex += 1;
        // Festival reward from grateful community
        this.state.resources.grain += 3;
        this.state.resources.water += 2;
        this.triggerLessonOnce('ceremony');
      }
    }
  }
}
