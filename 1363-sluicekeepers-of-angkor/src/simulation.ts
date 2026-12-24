import EventEmitter from 'eventemitter3';
import { getSeasonForDay, TUTORIAL_STEPS } from './education';
import {
  BarayId,
  BarayState,
  PaddyId,
  PaddyState,
  PopupEventId,
  ScreenState,
  SimulationSnapshot,
  SluiceId,
  SluiceState,
} from './types';

export interface SimEvents {
  stateChanged: (snap: SimulationSnapshot) => void;
  sluiceToggled: (id: SluiceId, open: boolean) => void;
  popupTriggered: (id: PopupEventId) => void;
  harvestCompleted: (harvestNumber: number, bonus: number) => void;
  leveeBreach: (barayId: BarayId) => void;
  warningSplash: (intensity: number) => void;
  festivalStarted: () => void;
  toast: (message: string, kind: 'warn' | 'good') => void;
}

export class HydraulicSimulation extends EventEmitter<SimEvents> {
  public screen: ScreenState = 'title';
  public day = 0;
  public readonly maxDays = 100;
  public harvests = 0;
  public readonly targetHarvests = 3;
  public leveeIntegrity = 3;
  public readonly maxLeveeIntegrity = 3;
  public score = 0;
  public bestScore = 0;
  public paused = false;
  public speedMultiplier: 1 | 2 = 1;
  public tutorialActive = false;
  public tutorialStep = 0;
  public festivalActive = false;
  public victory = false;
  public endReason = '';

  public inflowRate = 26;
  public outflowRate = 14;
  public netFlowRate = 12;

  public sluices: Record<SluiceId, SluiceState>;
  public barays: Record<BarayId, BarayState>;
  public paddies: Record<PaddyId, PaddyState>;

  private seenPopups = new Set<PopupEventId>();
  private tutorialCompletedOnce = false;
  private warningAudioTimer = 0;
  private festivalTimer = 0;
  private festivalEndScheduled = false;
  private titlePreviewTime = 0;

  constructor() {
    super();
    this.sluices = this.createInitialSluices(true);
    this.barays = this.createInitialBarays();
    this.paddies = this.createInitialPaddies();
  }

  private createInitialSluices(forTitlePreview: boolean): Record<SluiceId, SluiceState> {
    return {
      S1: { id: 'S1', name: 'West Intake Sluice', shortLabel: 'West In', open: forTitlePreview, flowRate: 0 },
      S2: { id: 'S2', name: 'East Intake Sluice', shortLabel: 'East In', open: true, flowRate: 0 },
      S3: { id: 'S3', name: 'Emergency Spillway', shortLabel: 'Spillway', open: false, flowRate: 0 },
      S4: { id: 'S4', name: 'West Irrigation Sluice', shortLabel: 'West Pad', open: forTitlePreview, flowRate: 0 },
      S5: { id: 'S5', name: 'Center Cross-Canal', shortLabel: 'Center', open: forTitlePreview, flowRate: 0 },
      S6: { id: 'S6', name: 'East Irrigation Sluice', shortLabel: 'East Pad', open: true, flowRate: 0 },
    };
  }

  private createInitialBarays(): Record<BarayId, BarayState> {
    return {
      west: {
        id: 'west',
        name: 'West Baray',
        volume: 380,
        capacity: 1000,
        percent: 38,
        depthMeters: 1.7,
        overflowing: false,
        warning: false,
        breachStress: 0,
        breachCooldown: 0,
      },
      east: {
        id: 'east',
        name: 'East Baray',
        volume: 460,
        capacity: 1000,
        percent: 46,
        depthMeters: 2.1,
        overflowing: false,
        warning: false,
        breachStress: 0,
        breachCooldown: 0,
      },
    };
  }

  private createInitialPaddies(): Record<PaddyId, PaddyState> {
    return {
      west: { id: 'west', name: 'West Terraces', moisture: 42, growth: 8, status: 'healthy' },
      center: { id: 'center', name: 'Royal Paddies', moisture: 48, growth: 10, status: 'healthy' },
      east: { id: 'east', name: 'East Terraces', moisture: 54, growth: 12, status: 'healthy' },
    };
  }

  public setBestScore(best: number): void {
    if (Number.isFinite(best) && best > this.bestScore) {
      this.bestScore = Math.floor(best);
    }
  }

  public startNewGame(skipTutorial = false): void {
    this.screen = 'playing';
    this.day = 1;
    this.harvests = 0;
    this.leveeIntegrity = this.maxLeveeIntegrity;
    this.score = 0;
    this.paused = false;
    this.speedMultiplier = 1;
    this.festivalActive = false;
    this.festivalTimer = 0;
    this.festivalEndScheduled = false;
    this.victory = false;
    this.endReason = '';
    this.warningAudioTimer = 0;
    this.seenPopups.clear();

    const runTutorial = !skipTutorial && !this.tutorialCompletedOnce;
    this.tutorialActive = runTutorial;
    this.tutorialStep = 0;

    this.sluices = this.createInitialSluices(!runTutorial);
    this.barays = this.createInitialBarays();
    this.paddies = this.createInitialPaddies();

    this.emit('stateChanged', this.getSnapshot());
  }

  public advanceTutorial(): void {
    if (!this.tutorialActive) return;
    const current = TUTORIAL_STEPS[this.tutorialStep];
    if (current?.waitForSluiceOpen && !this.sluices[current.waitForSluiceOpen].open) {
      return;
    }
    this.tutorialStep++;
    if (this.tutorialStep >= TUTORIAL_STEPS.length) {
      this.finishTutorial();
    } else {
      this.emit('stateChanged', this.getSnapshot());
    }
  }

  public skipTutorial(): void {
    if (!this.tutorialActive) return;
    // Open sensible starter gates so player begins smoothly
    this.sluices.S1.open = true;
    this.sluices.S2.open = true;
    this.sluices.S4.open = true;
    this.sluices.S5.open = true;
    this.sluices.S6.open = true;
    this.finishTutorial();
  }

  private finishTutorial(): void {
    this.tutorialActive = false;
    this.tutorialCompletedOnce = true;
    this.emit('toast', 'Royal Year Begins — Balance Monsoon & Dry Seasons!', 'good');
    this.emit('stateChanged', this.getSnapshot());
  }

  public toggleSluice(id: SluiceId): boolean {
    if (this.screen !== 'playing') return false;
    const sluice = this.sluices[id];
    if (!sluice) return false;

    sluice.open = !sluice.open;
    this.emit('sluiceToggled', id, sluice.open);

    if (this.tutorialActive) {
      const stepDef = TUTORIAL_STEPS[this.tutorialStep];
      if (stepDef?.waitForSluiceOpen === id && sluice.open) {
        this.tutorialStep++;
        if (this.tutorialStep >= TUTORIAL_STEPS.length) {
          this.finishTutorial();
        }
      }
    }

    this.emit('stateChanged', this.getSnapshot());
    return sluice.open;
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emit('stateChanged', this.getSnapshot());
  }

  public toggleSpeed(): void {
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    this.emit('stateChanged', this.getSnapshot());
  }

  private triggerPopupOnce(id: PopupEventId): void {
    if (this.seenPopups.has(id)) return;
    this.seenPopups.add(id);
    this.paused = true;
    this.emit('popupTriggered', id);
    this.emit('stateChanged', this.getSnapshot());
  }

  public step(rawDt: number): void {
    const dt = Math.min(Math.max(rawDt, 0), 0.1);

    // Serene live backdrop animation while on Title screen
    if (this.screen === 'title') {
      this.titlePreviewTime += dt;
      this.barays.west.volume = 620 + Math.sin(this.titlePreviewTime * 0.5) * 35;
      this.barays.east.volume = 680 + Math.cos(this.titlePreviewTime * 0.45) * 35;
      this.updateBarayDerived(this.barays.west);
      this.updateBarayDerived(this.barays.east);
      this.sluices.S1.flowRate = 14;
      this.sluices.S2.flowRate = 14;
      this.sluices.S3.flowRate = 0;
      this.sluices.S4.flowRate = 11;
      this.sluices.S5.flowRate = 9;
      this.sluices.S6.flowRate = 11;
      return;
    }

    if (this.screen !== 'playing' || this.paused) {
      return;
    }

    // During interactive tutorial, keep water flowing gently when gates are opened
    // without advancing the day clock or causing breaches.
    if (this.tutorialActive) {
      this.stepHydraulics(dt * 0.7, true);
      this.emit('stateChanged', this.getSnapshot());
      return;
    }

    const simDt = dt * this.speedMultiplier;

    // Celebratory Water Festival finale
    if (this.festivalActive) {
      this.stepHydraulics(simDt * 0.5, true);
      this.festivalTimer += dt;
      if (this.festivalTimer >= 5.5 && !this.festivalEndScheduled) {
        this.festivalEndScheduled = true;
        this.finishYear(true, 'Three harvests delivered and the Water Festival Regatta shone across Angkor!');
      }
      this.emit('stateChanged', this.getSnapshot());
      return;
    }

    // Advance Angkor agricultural calendar (100 days ~ 80s at 1x)
    const prevSeason = getSeasonForDay(this.day, false).id;
    this.day = Math.min(this.maxDays, this.day + simDt * 1.25);
    const currentSeason = getSeasonForDay(this.day, false);

    if (prevSeason !== currentSeason.id) {
      if (currentSeason.id === 'cloudburst') {
        this.triggerPopupOnce('cloudburst');
      } else if (currentSeason.id === 'early_dry') {
        this.triggerPopupOnce('dry_season');
      }
    }

    this.stepHydraulics(simDt, false);

    // Check year completion
    if (this.day >= this.maxDays && !this.festivalActive) {
      const barayHealthy = this.barays.west.percent >= 20 || this.barays.east.percent >= 20;
      if (this.harvests >= this.targetHarvests) {
        this.startWaterFestival();
      } else if (this.harvests >= 2 && barayHealthy) {
        this.finishYear(
          true,
          `You completed ${this.harvests} of 3 harvests and kept Angkor fed through the dry season! Aim for 3 harvests next year to unlock the Water Festival Regatta.`,
        );
      } else {
        this.finishYear(
          false,
          `The year ended with ${this.harvests} of 3 harvests. Store more monsoon rain in the Barays and ration water carefully during the dry season!`,
        );
      }
    }

    this.emit('stateChanged', this.getSnapshot());
  }

  private stepHydraulics(dt: number, safeMode: boolean): void {
    const season = getSeasonForDay(this.day, this.festivalActive);
    const totalInflow = season.inflowBase; // L/s
    this.inflowRate = totalInflow;

    // 1. Distribute northern river inflow across open intake/spillway sluices (S1, S2, S3)
    const s1Open = this.sluices.S1.open;
    const s2Open = this.sluices.S2.open;
    const s3Open = this.sluices.S3.open;

    let flowS1 = 0;
    let flowS2 = 0;
    let flowS3 = 0;

    // Spillway S3 has strong gravity relief capacity (up to 46 L/s)
    if (s3Open) {
      const intakeShare = (s1Open ? 1 : 0) + (s2Open ? 1 : 0);
      if (intakeShare === 0) {
        flowS3 = totalInflow;
      } else {
        // Diverts ~55% of incoming surge plus relieves excess pressure
        flowS3 = Math.min(46, totalInflow * 0.58);
      }
    }

    const remainingInflow = Math.max(0, totalInflow - flowS3);
    if (s1Open && s2Open) {
      // Slightly favors whichever baray has lower water level (gravity head)
      const diff = (this.barays.east.volume - this.barays.west.volume) / 1000;
      const westShare = Math.min(0.65, Math.max(0.35, 0.5 + diff * 0.25));
      flowS1 = remainingInflow * westShare;
      flowS2 = remainingInflow * (1 - westShare);
    } else if (s1Open) {
      flowS1 = remainingInflow;
    } else if (s2Open) {
      flowS2 = remainingInflow;
    } else if (!s3Open) {
      // All northern gates closed: back-pressure spills evenly over intake weirs at reduced rate
      flowS1 = totalInflow * 0.35;
      flowS2 = totalInflow * 0.35;
    }

    // Spillway S3 also drains overfull barays slightly when open
    let spillwayBarayDrainWest = 0;
    let spillwayBarayDrainEast = 0;
    if (s3Open) {
      if (this.barays.west.volume > 550) spillwayBarayDrainWest = 14;
      if (this.barays.east.volume > 550) spillwayBarayDrainEast = 14;
      flowS3 += spillwayBarayDrainWest + spillwayBarayDrainEast;
    }

    this.sluices.S1.flowRate = flowS1;
    this.sluices.S2.flowRate = flowS2;
    this.sluices.S3.flowRate = flowS3;

    // 2. Baray outflows to Rice Paddies (S4, S5, S6)
    const westHasWater = this.barays.west.volume > 15;
    const eastHasWater = this.barays.east.volume > 15;

    const flowS4 = this.sluices.S4.open && westHasWater ? 15 : 0;
    const flowS6 = this.sluices.S6.open && eastHasWater ? 15 : 0;

    // S5 draws from whichever baray(s) have water and also equalizes between them
    let flowS5FromWest = 0;
    let flowS5FromEast = 0;
    let flowS5Total = 0;
    if (this.sluices.S5.open) {
      if (westHasWater && eastHasWater) {
        flowS5FromWest = 8;
        flowS5FromEast = 8;
        flowS5Total = 16;
        // Equalize transfer between West & East barays
        const equalize = (this.barays.west.volume - this.barays.east.volume) * 0.08 * dt;
        this.barays.west.volume -= equalize;
        this.barays.east.volume += equalize;
      } else if (westHasWater) {
        flowS5FromWest = 14;
        flowS5Total = 14;
      } else if (eastHasWater) {
        flowS5FromEast = 14;
        flowS5Total = 14;
      }
    }

    this.sluices.S4.flowRate = flowS4;
    this.sluices.S5.flowRate = flowS5Total;
    this.sluices.S6.flowRate = flowS6;

    // 3. Evaporation & Baray volume integration
    const evapPerBaray = 2.6 * season.evapMultiplier;
    const westDelta = (flowS1 - flowS4 - flowS5FromWest - spillwayBarayDrainWest - evapPerBaray) * dt * 1.45;
    const eastDelta = (flowS2 - flowS6 - flowS5FromEast - spillwayBarayDrainEast - evapPerBaray) * dt * 1.45;

    this.barays.west.volume = Math.max(0, Math.min(this.barays.west.capacity + 20, this.barays.west.volume + westDelta));
    this.barays.east.volume = Math.max(0, Math.min(this.barays.east.capacity + 20, this.barays.east.volume + eastDelta));

    this.outflowRate = flowS3 + flowS4 + flowS5Total + flowS6 + evapPerBaray * 2;
    this.netFlowRate = this.inflowRate - this.outflowRate;

    // 4. Check Levee Overfill & Breach Stress
    let maxWarningLevel = 0;
    for (const id of ['west', 'east'] as BarayId[]) {
      const b = this.barays[id];
      if (b.breachCooldown > 0) {
        b.breachCooldown = Math.max(0, b.breachCooldown - dt);
      }
      this.updateBarayDerived(b);

      if (!safeMode && b.percent >= 85) {
        maxWarningLevel = Math.max(maxWarningLevel, (b.percent - 85) / 15);
        this.triggerPopupOnce('levee_warning');
      }

      if (!safeMode && b.overflowing && b.breachCooldown <= 0) {
        b.breachStress = Math.min(100, b.breachStress + dt * 20);
        if (b.breachStress >= 100) {
          this.handleLeveeBreach(b);
        }
      } else {
        b.breachStress = Math.max(0, b.breachStress - dt * 24);
      }
    }

    // Periodic rising splash sound when any baray is in warning zone
    if (maxWarningLevel > 0 && !safeMode) {
      this.warningAudioTimer -= dt;
      if (this.warningAudioTimer <= 0) {
        this.warningAudioTimer = Math.max(0.8, 1.8 - maxWarningLevel * 0.9);
        this.emit('warningSplash', maxWarningLevel);
      }
    } else {
      this.warningAudioTimer = 0.2;
    }

    // 5. Update Rice Paddy Moisture & Crop Growth
    const paddyFlows: Record<PaddyId, number> = {
      west: flowS4,
      center: flowS5Total,
      east: flowS6,
    };

    const moistureDrain = 4.2 * season.evapMultiplier;
    let growthSum = 0;

    for (const pid of ['west', 'center', 'east'] as PaddyId[]) {
      const p = this.paddies[pid];
      const inflow = paddyFlows[pid] * 0.62;
      p.moisture = Math.max(0, Math.min(100, p.moisture + (inflow - moistureDrain) * dt));

      if (!safeMode) {
        if (p.moisture >= 30 && p.moisture <= 92) {
          // Lush optimal emerald zone!
          p.growth = Math.min(100, p.growth + dt * 4.9);
          p.status = p.growth >= 78 ? 'ripe' : 'healthy';
          this.score += dt * 2.2;
        } else if (p.moisture > 92) {
          // Slightly waterlogged
          p.growth = Math.min(100, p.growth + dt * 2.4);
          p.status = 'flooded';
        } else if (p.moisture >= 18) {
          // Getting dry
          p.growth = Math.min(100, p.growth + dt * 1.4);
          p.status = 'healthy';
        } else {
          // Parched
          p.status = 'parched';
        }
      } else {
        p.status = p.moisture < 22 ? 'parched' : p.growth >= 78 ? 'ripe' : 'healthy';
      }

      growthSum += p.growth;
    }

    const avgGrowth = growthSum / 3;
    if (!safeMode && avgGrowth >= 100 && this.harvests < this.targetHarvests) {
      this.completeHarvest();
    }
  }

  private updateBarayDerived(b: BarayState): void {
    b.percent = Math.min(100, Math.round((b.volume / b.capacity) * 100));
    b.depthMeters = Math.round((b.percent / 100) * 4.5 * 10) / 10;
    b.warning = b.percent >= 85;
    b.overflowing = b.volume >= b.capacity * 0.985;
  }

  private handleLeveeBreach(b: BarayState): void {
    b.breachStress = 0;
    b.breachCooldown = 5.0;
    b.volume = Math.max(250, b.volume - 280);
    this.updateBarayDerived(b);
    this.leveeIntegrity = Math.max(0, this.leveeIntegrity - 1);

    // Nearby paddy suffers flood setback
    const targetPaddy = b.id === 'west' ? this.paddies.west : this.paddies.east;
    targetPaddy.growth = Math.max(0, targetPaddy.growth - 18);

    this.emit('leveeBreach', b.id);
    this.emit('toast', `${b.name} Levee Breached! Open Spillway S3 to relieve pressure!`, 'warn');

    if (this.leveeIntegrity <= 0) {
      this.finishYear(
        false,
        'Three levee breaches overwhelmed Angkor’s stone embankments. Next time, open Emergency Spillway S3 whenever a Baray rises above 85%!',
      );
    } else {
      this.triggerPopupOnce('breach_recovery');
    }
  }

  private completeHarvest(): void {
    this.harvests++;
    const bonus = 500 + this.leveeIntegrity * 100;
    this.score += bonus;

    // Reset crop growth for next planting cycle
    for (const pid of ['west', 'center', 'east'] as PaddyId[]) {
      this.paddies[pid].growth = 0;
      this.paddies[pid].status = this.paddies[pid].moisture < 22 ? 'parched' : 'healthy';
    }

    this.emit('harvestCompleted', this.harvests, bonus);
    this.emit('toast', `Rice Harvest ${this.harvests} of 3 Complete! (+${bonus} Royal Score)`, 'good');

    if (this.harvests === 1) {
      this.triggerPopupOnce('harvest_1');
    } else if (this.harvests >= this.targetHarvests) {
      this.startWaterFestival();
    }
  }

  private startWaterFestival(): void {
    if (this.festivalActive) return;
    this.festivalActive = true;
    this.festivalTimer = 0;
    // Ensure barays look gleaming & festive for the regatta
    this.barays.west.volume = Math.max(this.barays.west.volume, 680);
    this.barays.east.volume = Math.max(this.barays.east.volume, 680);
    this.updateBarayDerived(this.barays.west);
    this.updateBarayDerived(this.barays.east);
    this.score += 1000;
    if (this.score > this.bestScore) {
      this.bestScore = Math.floor(this.score);
    }
    this.emit('festivalStarted');
    this.triggerPopupOnce('water_festival');
  }

  private finishYear(victory: boolean, reason: string): void {
    this.screen = 'gameover';
    this.victory = victory;
    this.endReason = reason;
    this.paused = false;
    if (this.score > this.bestScore) {
      this.bestScore = Math.floor(this.score);
    }
    this.emit('stateChanged', this.getSnapshot());
  }

  public getSnapshot(): SimulationSnapshot {
    const avgGrowth = Math.round(
      (this.paddies.west.growth + this.paddies.center.growth + this.paddies.east.growth) / 3,
    );
    return {
      screen: this.screen,
      day: Math.floor(this.day),
      maxDays: this.maxDays,
      season: getSeasonForDay(this.day, this.festivalActive),
      inflowRate: Math.round(this.inflowRate),
      outflowRate: Math.round(this.outflowRate),
      netFlowRate: Math.round(this.netFlowRate),
      harvests: this.harvests,
      targetHarvests: this.targetHarvests,
      harvestProgress: avgGrowth,
      leveeIntegrity: this.leveeIntegrity,
      maxLeveeIntegrity: this.maxLeveeIntegrity,
      score: Math.floor(this.score),
      bestScore: Math.floor(this.bestScore),
      paused: this.paused,
      speedMultiplier: this.speedMultiplier,
      tutorialActive: this.tutorialActive,
      tutorialStep: this.tutorialStep,
      festivalActive: this.festivalActive,
      victory: this.victory,
      endReason: this.endReason,
      sluices: {
        S1: { ...this.sluices.S1 },
        S2: { ...this.sluices.S2 },
        S3: { ...this.sluices.S3 },
        S4: { ...this.sluices.S4 },
        S5: { ...this.sluices.S5 },
        S6: { ...this.sluices.S6 },
      },
      barays: {
        west: { ...this.barays.west },
        east: { ...this.barays.east },
      },
      paddies: {
        west: { ...this.paddies.west },
        center: { ...this.paddies.center },
        east: { ...this.paddies.east },
      },
    };
  }
}
