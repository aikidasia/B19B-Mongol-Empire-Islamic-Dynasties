import EventEmitter from 'eventemitter3';
import { TUTORIAL_STEPS } from '../data/education';
import {
  ConceptId,
  FerryRouteId,
  FerryShip,
  NodeId,
  ScreenState,
  SeasonName,
  SimSnapshot,
  WeatherType
} from '../types';

export interface FeedbackEvent {
  nodeId: NodeId;
  text: string;
  color: string;
}

export interface ToastEvent {
  text: string;
  danger?: boolean;
}

const SEASONS: SeasonName[] = ['Spring', 'Monsoon Summer', 'Autumn', 'Ice Winter'];

export class GameSim extends EventEmitter {
  public screen: ScreenState = 'title';
  public paused = false;
  public elapsedSeconds = 0;
  public day = 1;
  public season: SeasonName = 'Spring';

  public weather: WeatherType = 'clear';
  public upcomingWeather: WeatherType | null = null;
  public weatherWarningTimer = 0;
  public weatherDurationLeft = 0;
  private nextWeatherCooldown = 16;

  public food = 72;
  public silver = 58;
  public supplies = 65;
  public archive = 0;
  public unrest = 10;

  public saltCharge = 100; // Ready immediately for onboarding step 2
  public saltLevel = 1;
  public granaryReinforced = false;
  public metalTypeUnlocked = false;
  public decreeTimer = 0;
  public appealCooldown = 0;
  public reliefCooldown = 0;
  public starvationTimer = 0;

  public ferries: FerryShip[] = [];
  public ferriesCompleted = 0;
  public ferriesLost = 0;
  private nextFerryId = 1;

  public selectedNode: NodeId | null = null;
  public tutorialActive = true;
  public tutorialStep = 0;
  public activeConcept: ConceptId | null = null;
  private seenConcepts = new Set<ConceptId>();
  private seenMilestones = new Set<number>();

  private spoilageTimer = 26;
  private printSfxTimer = 0;
  public endReason = '';
  private rngState = 12321270;

  private rand(): number {
    // Deterministic LCG for reproducible simulation steps
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  public startNewGame(skipTutorial = false): void {
    this.screen = 'playing';
    this.paused = false;
    this.elapsedSeconds = 0;
    this.day = 1;
    this.season = 'Spring';

    this.weather = 'clear';
    this.upcomingWeather = null;
    this.weatherWarningTimer = 0;
    this.weatherDurationLeft = 0;
    this.nextWeatherCooldown = 15;

    this.food = 72;
    this.silver = 58;
    this.supplies = 65;
    this.archive = 0;
    this.unrest = 10;

    this.saltCharge = 100;
    this.saltLevel = 1;
    this.granaryReinforced = false;
    this.metalTypeUnlocked = false;
    this.decreeTimer = 0;
    this.appealCooldown = 0;
    this.reliefCooldown = 0;
    this.starvationTimer = 0;

    this.ferries = [];
    this.ferriesCompleted = 0;
    this.ferriesLost = 0;
    this.nextFerryId = 1;

    this.selectedNode = null;
    this.tutorialActive = !skipTutorial;
    this.tutorialStep = 0;
    this.activeConcept = null;
    this.seenConcepts.clear();
    this.seenMilestones.clear();
    this.spoilageTimer = 26;
    this.printSfxTimer = 0;
    this.endReason = '';
    this.rngState = 12321270;

    this.emit('stateChanged', this.getSnapshot());
    this.emit('toast', {
      text: 'Welcome to Ganghwa Island! Reach 100% Cultural Archive Preservation.',
      danger: false
    } as ToastEvent);
  }

  public togglePause(): void {
    if (this.screen !== 'playing' || this.activeConcept) return;
    this.paused = !this.paused;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.getSnapshot());
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emit('stateChanged', this.getSnapshot());
  }

  public selectNode(nodeId: NodeId | null): void {
    this.selectedNode = nodeId;
    if (nodeId) this.emit('sfx', 'click');
    this.emit('stateChanged', this.getSnapshot());
  }

  public advanceTutorial(): void {
    if (!this.tutorialActive) return;
    this.emit('sfx', 'click');
    if (this.tutorialStep < TUTORIAL_STEPS.length - 1) {
      this.tutorialStep++;
      const step = TUTORIAL_STEPS[this.tutorialStep];
      if (step.focusNode) {
        this.selectedNode = step.focusNode;
      }
    } else {
      this.tutorialActive = false;
      this.emit('toast', {
        text: 'Onboarding complete! Balance ferries, salt revenue, and archive preservation.',
        danger: false
      } as ToastEvent);
    }
    this.emit('stateChanged', this.getSnapshot());
  }

  public skipTutorial(): void {
    if (!this.tutorialActive) return;
    this.tutorialActive = false;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.getSnapshot());
  }

  private checkTutorialAction(action: 'dispatch_ferry' | 'harvest_salt' | 'restock_workshop'): void {
    if (!this.tutorialActive) return;
    const step = TUTORIAL_STEPS[this.tutorialStep];
    if (step && step.requiresAction === action) {
      this.advanceTutorial();
    }
  }

  public triggerConcept(id: ConceptId): void {
    if (this.seenConcepts.has(id) || this.screen !== 'playing') return;
    this.seenConcepts.add(id);
    this.activeConcept = id;
    this.emit('stateChanged', this.getSnapshot());
  }

  public dismissConcept(): void {
    if (!this.activeConcept) return;
    this.activeConcept = null;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.getSnapshot());
  }

  public dispatchFerry(route: FerryRouteId = 'north', freeAppeal = false): boolean {
    if (this.screen !== 'playing') return false;
    if (!freeAppeal && this.ferries.length >= 3) {
      this.emit('toast', { text: 'Sea lanes busy! Wait for a ferry to return (max 3).', danger: false } as ToastEvent);
      return false;
    }
    const cost = freeAppeal ? 0 : route === 'north' ? 12 : 18;
    const grainLoad = freeAppeal ? 20 : route === 'north' ? 22 : 34;

    if (this.silver < cost) {
      this.emit('toast', { text: `Need ${cost} Silver to dispatch this ferry.`, danger: true } as ToastEvent);
      return false;
    }

    this.silver -= cost;
    this.ferries.push({
      id: this.nextFerryId++,
      route,
      phase: freeAppeal ? 'inbound' : 'outbound',
      progress: 0,
      grainLoad,
      riskChecked: false,
      delayed: false
    });

    this.emit('sfx', 'ferry');
    this.emit('feedback', {
      nodeId: freeAppeal ? 'mainland' : 'dock',
      text: freeAppeal ? 'Royal Grain Convoy Sailing!' : `Ferry Dispatched (-${cost} Silver)`,
      color: '#1A1E1D'
    } as FeedbackEvent);

    if (!freeAppeal) {
      this.checkTutorialAction('dispatch_ferry');
    }
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public harvestSalt(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.saltCharge < 40) {
      this.emit('toast', { text: 'Salt brine is still evaporating. Wait for 40%+ readiness.', danger: false } as ToastEvent);
      return false;
    }
    const ratio = this.saltCharge / 100;
    const baseGain = this.saltLevel === 1 ? 20 : 30;
    const gain = Math.round(baseGain * ratio);
    this.silver += gain;
    this.saltCharge = 0;

    this.emit('sfx', 'salt');
    this.emit('feedback', {
      nodeId: 'saltpan',
      text: `+${gain} Silver (Salt Harvest)`,
      color: '#2E6A5E'
    } as FeedbackEvent);
    this.checkTutorialAction('harvest_salt');
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public upgradeSaltPans(): boolean {
    if (this.screen !== 'playing' || this.saltLevel >= 2) return false;
    const cost = 35;
    if (this.silver < cost) return false;
    this.silver -= cost;
    this.saltLevel = 2;
    this.emit('sfx', 'victory');
    this.emit('feedback', {
      nodeId: 'saltpan',
      text: 'Salt Pans Expanded! (+65% Revenue)',
      color: '#2E6A5E'
    } as FeedbackEvent);
    this.emit('toast', { text: 'Expanded coastal salt pans boost Silver revenue!', danger: false } as ToastEvent);
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public restockWorkshop(): boolean {
    if (this.screen !== 'playing') return false;
    const cost = 18;
    if (this.silver < cost || this.supplies >= 98) return false;
    this.silver -= cost;
    this.supplies = Math.min(100, this.supplies + 48);
    this.emit('sfx', 'print');
    this.emit('feedback', {
      nodeId: 'workshop',
      text: '+48 Ink & Paper Supplies',
      color: '#2E6A5E'
    } as FeedbackEvent);
    this.checkTutorialAction('restock_workshop');
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public upgradeMetalType(): boolean {
    if (this.screen !== 'playing' || this.metalTypeUnlocked) return false;
    const cost = 45;
    if (this.silver < cost || this.archive < 25) return false;
    this.silver -= cost;
    this.metalTypeUnlocked = true;
    this.emit('sfx', 'victory');
    this.emit('feedback', {
      nodeId: 'workshop',
      text: 'Movable Metal Type Unlocked! (2× Speed)',
      color: '#2E6A5E'
    } as FeedbackEvent);
    this.triggerConcept('metal_type');
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public distributeRelief(): boolean {
    if (this.screen !== 'playing' || this.reliefCooldown > 0) return false;
    const silverCost = 16;
    const foodCost = 6;
    if (this.silver < silverCost || this.food < foodCost + 4) return false;
    this.silver -= silverCost;
    this.food = Math.max(0, this.food - foodCost);
    this.unrest = Math.max(0, this.unrest - 24);
    this.reliefCooldown = 12;

    this.emit('sfx', 'relief');
    this.emit('feedback', {
      nodeId: 'granary',
      text: '-24% Unrest (Emergency Relief)',
      color: '#2E6A5E'
    } as FeedbackEvent);
    this.emit('toast', { text: 'Emergency Relief distributed! Citizens are reassured.', danger: false } as ToastEvent);
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public reinforceGranary(): boolean {
    if (this.screen !== 'playing' || this.granaryReinforced) return false;
    const cost = 30;
    if (this.silver < cost) return false;
    this.silver -= cost;
    this.granaryReinforced = true;
    this.emit('sfx', 'relief');
    this.emit('feedback', {
      nodeId: 'granary',
      text: 'Granary Reinforced! (-50% Spoilage)',
      color: '#2E6A5E'
    } as FeedbackEvent);
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public sendCourtAppeal(): boolean {
    if (this.screen !== 'playing' || this.appealCooldown > 0) return false;
    const cost = 22;
    if (this.silver < cost) return false;
    this.silver -= cost;
    this.unrest = Math.max(0, this.unrest - 18);
    this.appealCooldown = 22;
    this.dispatchFerry('north', true);

    this.emit('sfx', 'relief');
    this.emit('feedback', {
      nodeId: 'court',
      text: 'Court Appeal Sent (-18% Unrest + Convoy)',
      color: '#2E6A5E'
    } as FeedbackEvent);
    this.emit('toast', { text: 'Mainland Court Appeal answered! Royal grain convoy inbound.', danger: false } as ToastEvent);
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public issueDecree(): boolean {
    if (this.screen !== 'playing' || this.decreeTimer > 0) return false;
    const cost = 16;
    if (this.silver < cost) return false;
    this.silver -= cost;
    this.decreeTimer = 16;
    this.emit('sfx', 'print');
    this.emit('feedback', {
      nodeId: 'court',
      text: 'Scholarly Decree! (+45% Archive Speed)',
      color: '#2E6A5E'
    } as FeedbackEvent);
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public step(dt: number): void {
    if (this.screen !== 'playing' || this.paused || this.activeConcept) return;
    const clampedDt = Math.min(dt, 0.25);

    this.elapsedSeconds += clampedDt;
    const newDay = Math.floor(this.elapsedSeconds / 15) + 1;
    if (newDay !== this.day) {
      this.day = newDay;
      this.season = SEASONS[Math.floor((this.day - 1) / 3) % SEASONS.length];
    }

    // Cooldowns
    if (this.decreeTimer > 0) this.decreeTimer = Math.max(0, this.decreeTimer - clampedDt);
    if (this.appealCooldown > 0) this.appealCooldown = Math.max(0, this.appealCooldown - clampedDt);
    if (this.reliefCooldown > 0) this.reliefCooldown = Math.max(0, this.reliefCooldown - clampedDt);

    // 1. Passive Salt-Pan Revenue & Salt Crust Charging
    const passiveSilverRate = this.saltLevel === 1 ? 1.35 : 2.25;
    this.silver += passiveSilverRate * clampedDt;
    const saltChargeRate = this.saltLevel === 1 ? 7.2 : 9.5;
    this.saltCharge = Math.min(100, this.saltCharge + saltChargeRate * clampedDt);

    // 2. Food Consumption (gentle during active tutorial so students aren't punished while reading)
    const tutorialFactor = this.tutorialActive ? 0.35 : 1.0;
    const foodDrain = 1.25 * tutorialFactor * clampedDt;
    this.food = Math.max(0, this.food - foodDrain);

    // Periodic spoilage / coastal raid pressure
    if (!this.tutorialActive) {
      this.spoilageTimer -= clampedDt;
      if (this.spoilageTimer <= 0) {
        this.spoilageTimer = 26 + this.rand() * 10;
        const loss = this.granaryReinforced ? 2.5 : 5.5;
        this.food = Math.max(0, this.food - loss);
        this.emit('feedback', {
          nodeId: 'granary',
          text: `-${loss.toFixed(0)}% Food (Spoilage/Raids)`,
          color: '#B54A35'
        } as FeedbackEvent);
        if (!this.seenConcepts.has('spoilage_raid') && this.elapsedSeconds > 28) {
          this.triggerConcept('spoilage_raid');
        }
      }
    }

    // 3. Scholarly Workshop Archive Preservation
    if (this.supplies > 0) {
      const baseArchiveRate = this.metalTypeUnlocked ? 1.18 : 0.62;
      const decreeMult = this.decreeTimer > 0 ? 1.45 : 1.0;
      const supplyBurn = this.metalTypeUnlocked ? 0.85 : 1.45;

      this.archive = Math.min(100, this.archive + baseArchiveRate * decreeMult * clampedDt);
      this.supplies = Math.max(0, this.supplies - supplyBurn * tutorialFactor * clampedDt);

      this.printSfxTimer -= clampedDt;
      if (this.printSfxTimer <= 0) {
        this.printSfxTimer = 6.5;
      }

      // Check milestones
      for (const m of [25, 50, 75]) {
        if (this.archive >= m && !this.seenMilestones.has(m)) {
          this.seenMilestones.add(m);
          this.emit('sfx', 'deliver');
          const msg =
            m === 25
              ? '25% Archive Milestone: First Tripitaka Folio Carved! Movable Metal Type now available at Workshop.'
              : m === 50
                ? '50% Archive Milestone: Half of the Tripitaka Koreana woodblocks preserved!'
                : '75% Archive Milestone: Royal Scriptorium Seal earned — final quarter ahead!';
          this.emit('toast', { text: msg, danger: false } as ToastEvent);
        }
      }

      if (this.supplies <= 0) {
        this.emit('sfx', 'fail');
        this.emit('toast', {
          text: 'Workshop Halted! Restock ink & paper supplies at the Workshop.',
          danger: true
        } as ToastEvent);
        if (!this.tutorialActive) {
          this.triggerConcept('supply_halt');
        }
      }
    }

    // 4. Weather Hazard Telegraphing & Cycling
    if (!this.tutorialActive) {
      this.updateWeather(clampedDt);
    }

    // 5. Sea-Lane Grain Ferries
    this.updateFerries(clampedDt);

    // 6. Public Unrest & Starvation
    if (this.food <= 0.1) {
      this.starvationTimer += clampedDt;
      this.unrest = Math.min(100, this.unrest + 3.8 * clampedDt);
    } else {
      this.starvationTimer = Math.max(0, this.starvationTimer - clampedDt * 2);
      if (this.food < 30) {
        this.unrest = Math.min(100, this.unrest + 1.75 * clampedDt);
      } else if (this.food >= 42 && this.unrest > 0) {
        this.unrest = Math.max(0, this.unrest - 0.35 * clampedDt);
      }
    }

    if (this.unrest >= 40 && !this.tutorialActive && !this.seenConcepts.has('unrest')) {
      this.triggerConcept('unrest');
    }

    // 7. Win / Loss Checks
    if (this.archive >= 100) {
      this.screen = 'victory';
      this.endReason =
        'You preserved 100% of the Ganghwa Island Archives — safeguarding the Tripitaka Koreana and Goryeo movable metal type for future generations!';
      this.emit('sfx', 'victory');
      this.emit('stateChanged', this.getSnapshot());
      return;
    }

    if (this.unrest >= 100) {
      this.screen = 'gameover';
      this.endReason =
        'Public Unrest reached 100%. Without steady grain ferries and emergency relief, the island court could no longer maintain order.';
      this.emit('sfx', 'fail');
      this.emit('stateChanged', this.getSnapshot());
      return;
    }

    if (this.starvationTimer >= 16) {
      this.screen = 'gameover';
      this.endReason =
        'Ganghwa Island Food Reserves remained empty for too long. Prioritize grain ferries and granary reinforcement to survive mainland pressure.';
      this.emit('sfx', 'fail');
      this.emit('stateChanged', this.getSnapshot());
      return;
    }

    this.emit('stateChanged', this.getSnapshot());
  }

  private updateWeather(dt: number): void {
    if (this.weatherWarningTimer > 0) {
      this.weatherWarningTimer -= dt;
      if (this.weatherWarningTimer <= 0 && this.upcomingWeather) {
        this.weather = this.upcomingWeather;
        this.upcomingWeather = null;
        this.weatherDurationLeft = 17 + this.rand() * 5;
        this.emit('sfx', 'weather');
        this.emit('toast', {
          text: this.getWeatherActiveMessage(this.weather),
          danger: this.weather !== 'fog'
        } as ToastEvent);
        this.triggerConcept(this.weather as ConceptId);
      }
      return;
    }

    if (this.weather !== 'clear') {
      this.weatherDurationLeft -= dt;
      if (this.weatherDurationLeft <= 0) {
        this.weather = 'clear';
        this.nextWeatherCooldown = 16 + this.rand() * 8;
        this.emit('toast', { text: 'The strait clears! Sea lanes return to normal speed.', danger: false } as ToastEvent);
      }
      return;
    }

    this.nextWeatherCooldown -= dt;
    if (this.nextWeatherCooldown <= 0) {
      // Pick seasonal weather hazard
      let next: WeatherType = 'fog';
      if (this.season === 'Monsoon Summer') next = 'monsoon';
      else if (this.season === 'Ice Winter') next = 'ice';
      else {
        const roll = this.rand();
        next = roll < 0.45 ? 'fog' : roll < 0.78 ? 'monsoon' : 'ice';
      }
      this.upcomingWeather = next;
      this.weatherWarningTimer = 8;
      this.emit('sfx', 'weather');
      this.emit('toast', {
        text: `Weather Warning: ${this.getWeatherLabel(next)} arriving in 8s!`,
        danger: true
      } as ToastEvent);
    }
  }

  private updateFerries(dt: number): void {
    const speedMult =
      this.weather === 'clear'
        ? 1.0
        : this.weather === 'fog'
          ? 0.62
          : this.weather === 'monsoon'
            ? 0.54
            : 0.48; // ice

    const surviving: FerryShip[] = [];

    for (const ferry of this.ferries) {
      const legDuration = ferry.route === 'north' ? 4.6 : 6.2;
      ferry.progress += (dt * speedMult) / legDuration;

      // Mid-strait hazard check on inbound grain leg
      if (ferry.phase === 'inbound' && !ferry.riskChecked && ferry.progress >= 0.5) {
        ferry.riskChecked = true;
        const failChance = this.getFerryFailChance(ferry.route, this.weather);
        if (failChance > 0 && this.rand() < failChance) {
          this.ferriesLost++;
          this.unrest = Math.min(100, this.unrest + 14);
          this.emit('sfx', 'fail');
          this.emit('feedback', {
            nodeId: 'dock',
            text: `Ferry Lost in ${this.getWeatherLabel(this.weather)}! (+14% Unrest)`,
            color: '#B54A35'
          } as FeedbackEvent);
          this.emit('toast', {
            text: `A grain ferry was forced back by ${this.getWeatherLabel(this.weather)}! Unrest +14%.`,
            danger: true
          } as ToastEvent);
          continue; // remove failed ferry
        }
      }

      if (ferry.progress >= 1) {
        if (ferry.phase === 'outbound') {
          ferry.phase = 'inbound';
          ferry.progress = 0;
          surviving.push(ferry);
        } else {
          // Delivered grain to Ganghwa Island!
          this.ferriesCompleted++;
          this.food = Math.min(100, this.food + ferry.grainLoad);
          this.emit('sfx', 'deliver');
          this.emit('feedback', {
            nodeId: 'dock',
            text: `+${ferry.grainLoad}% Food Delivered`,
            color: '#2E6A5E'
          } as FeedbackEvent);
        }
      } else {
        surviving.push(ferry);
      }
    }

    this.ferries = surviving;
  }

  public getFerryFailChance(route: FerryRouteId, weather: WeatherType): number {
    if (weather === 'clear') return 0;
    if (weather === 'fog') return route === 'north' ? 0.05 : 0.12;
    if (weather === 'monsoon') return route === 'north' ? 0.14 : 0.35;
    if (weather === 'ice') return route === 'north' ? 0.12 : 0.3;
    return 0;
  }

  public getWeatherLabel(w: WeatherType): string {
    switch (w) {
      case 'clear':
        return 'Clear Seas';
      case 'fog':
        return 'Coastal Fog';
      case 'monsoon':
        return 'Sudden Monsoon';
      case 'ice':
        return 'Winter Ice Floes';
    }
  }

  private getWeatherActiveMessage(w: WeatherType): string {
    switch (w) {
      case 'fog':
        return 'Coastal Fog blankets the strait! Ferries move slower.';
      case 'monsoon':
        return 'Sudden Monsoon strikes! Open-water Southern Lane is hazardous.';
      case 'ice':
        return 'Winter Ice Floes fill the channel! Ferries crawl through the ice.';
      default:
        return 'Clear Seas.';
    }
  }

  public getScore(): number {
    return Math.round(
      this.archive * 10 +
        this.ferriesCompleted * 25 +
        (this.metalTypeUnlocked ? 150 : 0) +
        Math.max(0, 100 - this.unrest)
    );
  }

  public getSnapshot(): SimSnapshot {
    return {
      screen: this.screen,
      paused: this.paused,
      elapsedSeconds: this.elapsedSeconds,
      day: this.day,
      season: this.season,
      weather: this.weather,
      upcomingWeather: this.upcomingWeather,
      weatherWarningTimer: this.weatherWarningTimer,
      weatherDurationLeft: this.weatherDurationLeft,
      food: this.food,
      silver: this.silver,
      supplies: this.supplies,
      archive: this.archive,
      unrest: this.unrest,
      saltCharge: this.saltCharge,
      saltLevel: this.saltLevel,
      granaryReinforced: this.granaryReinforced,
      metalTypeUnlocked: this.metalTypeUnlocked,
      decreeTimer: this.decreeTimer,
      appealCooldown: this.appealCooldown,
      reliefCooldown: this.reliefCooldown,
      starvationTimer: this.starvationTimer,
      ferries: this.ferries.map((f) => ({ ...f })),
      ferriesCompleted: this.ferriesCompleted,
      ferriesLost: this.ferriesLost,
      selectedNode: this.selectedNode,
      tutorialActive: this.tutorialActive,
      tutorialStep: this.tutorialStep,
      activeConcept: this.activeConcept,
      endReason: this.endReason,
      score: this.getScore()
    };
  }
}
