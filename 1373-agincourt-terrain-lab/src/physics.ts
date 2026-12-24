import { ARMOR_SPECS, PACE_SPECS } from './eduContent';
import {
  ConceptId,
  FurrowBand,
  SimConfig,
  SimTelemetry,
  SimTickEvents,
  UnitState,
} from './types';

export const FIELD_LENGTH_M = 300;
export const SIM_TIME_SCALE = 6.0; // 1 real second = 6 simulated march seconds

export const FURROW_BANDS: FurrowBand[] = [
  { yCenterM: 58, depthM: 15, extraMoisture: 14, dragBonus: 0.42 },
  { yCenterM: 108, depthM: 16, extraMoisture: 16, dragBonus: 0.50 },
  { yCenterM: 158, depthM: 18, extraMoisture: 18, dragBonus: 0.58 },
  { yCenterM: 208, depthM: 16, extraMoisture: 16, dragBonus: 0.52 },
  { yCenterM: 254, depthM: 15, extraMoisture: 15, dragBonus: 0.46 },
];

export class TerrainPhysicsSim {
  public config: SimConfig;
  public units: UnitState[] = [];
  public running = false;
  public completed = false;
  public forcedRestActive = false;

  public elapsedSec = 0;
  public weatherClockSec = 0;
  public soilMoisturePct = 42;
  public currentRainfallMmHr = 12;
  public moistureSamplesSum = 0;
  public moistureSamplesCount = 0;
  public peakFatiguePct = 0;

  private seenConcepts = new Set<ConceptId>();
  private stepSoundCooldown = 0;
  private clankSoundCooldown = 0;

  constructor(initialConfig: SimConfig) {
    this.config = { ...initialConfig };
    this.reset(true);
  }

  public getSouthWidthM(): number {
    return Math.min(185, Math.max(this.config.corridorWidthM * 1.48, this.config.corridorWidthM + 48));
  }

  public getCorridorWidthAtY(yM: number): number {
    const t = Math.max(0, Math.min(1, yM / 265));
    // Smooth cubic ease-in-out narrowing from South staging to North bottleneck
    const ease = t * t * (3 - 2 * t);
    const southW = this.getSouthWidthM();
    const northW = this.config.corridorWidthM;
    return southW + (northW - southW) * ease;
  }

  public getCorridorHalfWidthAtY(yM: number): number {
    return this.getCorridorWidthAtY(yM) * 0.5;
  }

  public getFurrowAtY(yM: number): FurrowBand | null {
    for (const band of FURROW_BANDS) {
      if (Math.abs(yM - band.yCenterM) <= band.depthM * 0.5) {
        return band;
      }
    }
    return null;
  }

  public reset(keepConcepts = true): void {
    if (!keepConcepts) {
      this.seenConcepts.clear();
    }
    this.running = false;
    this.completed = false;
    this.forcedRestActive = false;
    this.elapsedSec = 0;
    this.weatherClockSec = 0;
    this.currentRainfallMmHr = this.config.rainfallMmHr;
    // Initial soil moisture reflects baseline rainfall so dry starts ochre and wet starts damp
    this.soilMoisturePct = Math.min(82, 16 + this.config.rainfallMmHr * 2.15);
    this.moistureSamplesSum = this.soilMoisturePct;
    this.moistureSamplesCount = 1;
    this.peakFatiguePct = 0;
    this.stepSoundCooldown = 0;
    this.clankSoundCooldown = 0;

    this.units = [];
    const startHalfW = Math.min(this.getCorridorHalfWidthAtY(12) - 8, 36);
    const cols = 4;
    const rows = 2;
    let id = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const frac = cols > 1 ? c / (cols - 1) - 0.5 : 0;
        const xM = frac * startHalfW * 1.6 + (r % 2 === 0 ? -1.8 : 1.8);
        const yM = 12 + r * 11;
        this.units.push({
          id: id++,
          xM,
          yM,
          vx: 0,
          vy: 0,
          speedMs: 0,
          fatigue: 0,
          resting: false,
          restStops: 0,
          inFurrow: false,
          miredIntensity: 0,
          stepAccum: (id * 0.37) % 1,
          finished: false,
          finishTimeSec: 0,
        });
      }
    }
  }

  public updateConfig(partial: Partial<SimConfig>): void {
    const armorChanged = partial.armorClass !== undefined && partial.armorClass !== this.config.armorClass;
    this.config = { ...this.config, ...partial };
    if (armorChanged) {
      this.config.armorWeightKg = ARMOR_SPECS[this.config.armorClass].weightKg;
    }
    if (!this.running && this.elapsedSec === 0) {
      this.currentRainfallMmHr = this.config.rainfallMmHr;
      this.soilMoisturePct = Math.min(82, 16 + this.config.rainfallMmHr * 2.15);
    }
    // Keep units inside updated corridor width
    for (const u of this.units) {
      const limit = this.getCorridorHalfWidthAtY(u.yM) - 4;
      u.xM = Math.max(-limit, Math.min(limit, u.xM));
    }
  }

  public toggleForcedRest(): boolean {
    this.forcedRestActive = !this.forcedRestActive;
    if (this.forcedRestActive) {
      for (const u of this.units) {
        if (!u.finished && !u.resting) {
          u.resting = true;
          u.restStops += 1;
        }
      }
    } else {
      for (const u of this.units) {
        if (!u.finished && u.fatigue < 90) {
          u.resting = false;
        }
      }
    }
    return this.forcedRestActive;
  }

  public markConceptSeen(id: ConceptId): void {
    this.seenConcepts.add(id);
  }

  public hasSeenConcept(id: ConceptId): boolean {
    return this.seenConcepts.has(id);
  }

  public step(realDtSec: number): SimTickEvents {
    const events: SimTickEvents = {
      triggeredConcepts: [],
      stepSound: false,
      armorClank: false,
      restTriggered: false,
      trialCompleted: false,
    };

    const clampedRealDt = Math.max(0, Math.min(0.1, realDtSec));
    this.weatherClockSec += clampedRealDt;

    // Update live rainfall even when paused so player sees weather respond to sliders
    if (this.config.dynamicRainCycle && this.running) {
      const wave =
        Math.sin(this.weatherClockSec * 0.22) * 0.45 +
        Math.sin(this.weatherClockSec * 0.51 + 1.1) * 0.25 +
        0.3;
      const base = Math.max(2, this.config.rainfallMmHr);
      this.currentRainfallMmHr = Math.max(0, Math.min(30, base * (0.65 + wave * 0.85)));
    } else {
      this.currentRainfallMmHr = this.config.rainfallMmHr;
    }

    if (!this.running || this.completed) {
      // Gently drift moisture toward slider equilibrium while idle before launch
      if (!this.running && this.elapsedSec === 0) {
        const targetMoisture = Math.min(84, 16 + this.currentRainfallMmHr * 2.15);
        this.soilMoisturePct += (targetMoisture - this.soilMoisturePct) * Math.min(1, clampedRealDt * 4.5);
      }
      return events;
    }

    const simDt = clampedRealDt * SIM_TIME_SCALE;
    this.elapsedSec += simDt;
    this.stepSoundCooldown = Math.max(0, this.stepSoundCooldown - clampedRealDt);
    this.clankSoundCooldown = Math.max(0, this.clankSoundCooldown - clampedRealDt);

    // Soil moisture integration: clay absorbs rain quickly and drains very slowly
    const absorbRate = this.currentRainfallMmHr * 0.0115; // % per sim sec
    const drainRate = this.currentRainfallMmHr < 1.5 ? 0.018 : 0.004;
    this.soilMoisturePct = Math.max(
      12,
      Math.min(98, this.soilMoisturePct + (absorbRate - drainRate) * simDt)
    );
    this.moistureSamplesSum += this.soilMoisturePct;
    this.moistureSamplesCount += 1;

    const armor = ARMOR_SPECS[this.config.armorClass];
    const pace = PACE_SPECS[this.config.marchPace];

    let allFinished = true;
    let anyFurrowMud = false;
    let anyMiredHeavy = false;
    let frontY = 0;

    for (const u of this.units) {
      if (u.finished) {
        frontY = Math.max(frontY, u.yM);
        continue;
      }
      allFinished = false;

      const furrow = this.getFurrowAtY(u.yM);
      u.inFurrow = furrow !== null;

      const effectiveMoisture = Math.min(
        100,
        this.soilMoisturePct + (furrow ? furrow.extraMoisture : 0)
      );
      // Clay plastic limit starts around 38%; above that viscosity & suction climb nonlinearly
      const wetnessNorm = Math.max(0, (effectiveMoisture - 20) / 80);
      const baseDrag = 0.16 + Math.pow(wetnessNorm, 1.75) * 2.15;
      const furrowDrag = furrow ? furrow.dragBonus * wetnessNorm : 0;
      const unitMudDrag = (baseDrag + furrowDrag) * armor.sinkFactor;

      // Corridor bottleneck lateral compression
      const halfW = this.getCorridorHalfWidthAtY(u.yM);
      const usableHalfW = Math.max(10, halfW - 5);
      const corridorW = halfW * 2;
      const crowdingRatio = Math.max(0, Math.min(1, (105 - corridorW) / 65));
      const bottleneckSlowdown = 1 - crowdingRatio * 0.36;

      // Fatigue check & strategic rest
      if (this.forcedRestActive) {
        u.resting = true;
      } else if (!u.resting && u.fatigue >= 92) {
        u.resting = true;
        u.restStops += 1;
        events.restTriggered = true;
        this.triggerConcept('fatigue', events);
      } else if (u.resting && u.fatigue <= 42) {
        u.resting = false;
      }

      if (u.resting) {
        u.vx = 0;
        u.vy = 0;
        u.speedMs = 0;
        u.miredIntensity = Math.max(0, u.miredIntensity - clampedRealDt * 2);
        // Recovery rate is slower in deep wet mud than on dry ground
        const recoverRate = 1.65 - wetnessNorm * 0.45;
        u.fatigue = Math.max(0, u.fatigue - recoverRate * simDt);
        frontY = Math.max(frontY, u.yM);
        continue;
      }

      // Forward speed calculation
      const fatiguePenalty = 1 - Math.max(0, (u.fatigue - 55) / 45) * 0.35;
      const mudFactor = 1 / (1 + unitMudDrag * 0.85);
      const speedMs = Math.max(
        0.22,
        armor.baseSpeedMs * pace.speedMult * mudFactor * bottleneckSlowdown * fatiguePenalty
      );

      // Steer gently inward as forest edges converge + slight lane separation
      const targetX = Math.max(-usableHalfW, Math.min(usableHalfW, u.xM));
      let steerX = (targetX - u.xM) * 0.35;
      for (const other of this.units) {
        if (other.id === u.id || other.finished) continue;
        const dx = u.xM - other.xM;
        const dy = u.yM - other.yM;
        const distSq = dx * dx + dy * dy;
        if (distSq > 0.01 && distSq < 56) {
          const dist = Math.sqrt(distSq);
          steerX += (dx / dist) * (7.5 - dist) * 0.14;
        }
      }

      u.vx = Math.max(-0.9, Math.min(0.9, steerX));
      u.vy = speedMs;
      u.speedMs = speedMs;
      u.xM = Math.max(-usableHalfW, Math.min(usableHalfW, u.xM + u.vx * simDt));
      u.yM += u.vy * simDt;

      // Mired intensity (visual cue when heavy boots drag in wet clay/furrows)
      const mired = Math.max(0, Math.min(1, (unitMudDrag - 0.85) / 1.4));
      u.miredIntensity = mired;
      if (u.inFurrow && this.soilMoisturePct >= 38) anyFurrowMud = true;
      if (this.config.armorClass === 'heavy' && mired >= 0.45) anyMiredHeavy = true;

      // Fatigue accumulation
      const fatigueGain =
        (0.16 + unitMudDrag * 0.34 + crowdingRatio * 0.08) *
        armor.fatigueRate *
        pace.fatigueMult;
      u.fatigue = Math.min(100, u.fatigue + fatigueGain * simDt);
      this.peakFatiguePct = Math.max(this.peakFatiguePct, u.fatigue);

      // Step sound pacing
      u.stepAccum += speedMs * simDt * 0.24;
      if (u.stepAccum >= 1) {
        u.stepAccum -= 1;
        if (this.stepSoundCooldown <= 0 && this.soilMoisturePct >= 32) {
          events.stepSound = true;
          this.stepSoundCooldown = 0.34;
        }
        if (this.clankSoundCooldown <= 0 && this.config.armorClass !== 'light') {
          events.armorClank = true;
          this.clankSoundCooldown = this.config.armorClass === 'heavy' ? 0.62 : 1.05;
        }
      }

      if (u.yM >= FIELD_LENGTH_M) {
        u.yM = FIELD_LENGTH_M;
        u.finished = true;
        u.finishTimeSec = this.elapsedSec;
        u.vx = 0;
        u.vy = 0;
        u.speedMs = 0;
      }

      frontY = Math.max(frontY, u.yM);
    }

    // Automatic K-12 concept pop-up triggers
    if (this.soilMoisturePct >= 52 && this.elapsedSec >= 12) {
      this.triggerConcept('viscosity', events);
    }
    if (anyFurrowMud) {
      this.triggerConcept('furrows', events);
    }
    if (frontY >= 120 && this.getCorridorWidthAtY(frontY) <= 98) {
      this.triggerConcept('bottleneck', events);
    }
    if (this.config.dynamicRainCycle && this.currentRainfallMmHr >= 17 && this.elapsedSec >= 42) {
      this.triggerConcept('rain_cycle', events);
    }
    if (anyMiredHeavy && this.elapsedSec >= 24) {
      this.triggerConcept('armor_load', events);
    }

    if (allFinished && !this.completed) {
      this.completed = true;
      this.running = false;
      events.trialCompleted = true;
    }

    return events;
  }

  private triggerConcept(id: ConceptId, events: SimTickEvents): void {
    if (!this.seenConcepts.has(id)) {
      this.seenConcepts.add(id);
      events.triggeredConcepts.push(id);
    }
  }

  public getTelemetry(): SimTelemetry {
    const count = Math.max(1, this.units.length);
    let ySum = 0;
    let speedSum = 0;
    let fatigueSum = 0;
    let restingCount = 0;
    let totalRestStops = 0;
    let trappedCount = 0;
    let frontY = 0;

    for (const u of this.units) {
      ySum += u.yM;
      speedSum += u.speedMs;
      fatigueSum += u.fatigue;
      if (u.resting) restingCount++;
      totalRestStops += u.restStops;
      if (u.miredIntensity >= 0.4 && !u.finished) trappedCount++;
      if (u.yM > frontY) frontY = u.yM;
    }

    const armor = ARMOR_SPECS[this.config.armorClass];
    const wetnessNorm = Math.max(0, (this.soilMoisturePct - 20) / 80);
    const mudDragCoeff = (0.16 + Math.pow(wetnessNorm, 1.75) * 2.15) * armor.sinkFactor;
    const soilViscosityPaS = 0.6 + Math.pow(wetnessNorm, 2.0) * 14.4;
    const corridorWidthAtFrontM = this.getCorridorWidthAtY(frontY);
    const southW = this.getSouthWidthM();
    const bottleneckCompressionPct = Math.round(((southW - corridorWidthAtFrontM) / southW) * 100);

    let rainPhaseLabel = 'Clear Skies';
    if (this.currentRainfallMmHr >= 20) rainPhaseLabel = 'Heavy Downpour';
    else if (this.currentRainfallMmHr >= 11) rainPhaseLabel = 'Steady Autumn Rain';
    else if (this.currentRainfallMmHr >= 3) rainPhaseLabel = 'Light Drizzle';
    else if (this.currentRainfallMmHr > 0.2) rainPhaseLabel = 'Passing Mist';

    let soilStateLabel = 'Dry Ochre Clay';
    if (this.soilMoisturePct >= 75) soilStateLabel = 'Saturated Slate Mire';
    else if (this.soilMoisturePct >= 55) soilStateLabel = 'Heavy Sticky Clay';
    else if (this.soilMoisturePct >= 36) soilStateLabel = 'Damp Plowed Loam';

    return {
      elapsedSec: this.elapsedSec,
      progressPct: Math.min(100, (ySum / count / FIELD_LENGTH_M) * 100),
      avgSpeedMs: speedSum / count,
      mudDragCoeff,
      soilMoisturePct: this.soilMoisturePct,
      soilViscosityPaS,
      rainfallMmHr: this.currentRainfallMmHr,
      rainPhaseLabel,
      soilStateLabel,
      avgFatiguePct: fatigueSum / count,
      peakFatiguePct: this.peakFatiguePct,
      restingCount,
      totalRestStops,
      trappedCount,
      corridorWidthAtFrontM,
      bottleneckCompressionPct,
      running: this.running,
      forcedRestActive: this.forcedRestActive,
      completed: this.completed,
    };
  }

  public getAverageMoisturePct(): number {
    return this.moistureSamplesSum / Math.max(1, this.moistureSamplesCount);
  }
}
