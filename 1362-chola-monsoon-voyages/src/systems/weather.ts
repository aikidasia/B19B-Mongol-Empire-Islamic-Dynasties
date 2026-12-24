import { MonsoonPhase, WeatherState } from '../types';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const SECONDS_PER_MONTH = 11.5; // ~138s full year; seasonal shift every ~55s
const TIDE_PERIOD_SECONDS = 26.0;

export class WeatherSystem {
  public state: WeatherState;
  private elapsedSeconds = 0;
  private nextCalmCooldown = 28; // First sudden calm arrives ~28s into active sailing
  private lastPhase: MonsoonPhase = 'sw_monsoon';

  constructor(startMonthIndex = 4) {
    // Start in May (index 4) — peak Southwest Monsoon blowing NE toward Kedah!
    this.elapsedSeconds = startMonthIndex * SECONDS_PER_MONTH + 1.5;
    this.state = this.computeState(0);
    this.lastPhase = this.state.phase;
  }

  public reset(startMonthIndex = 4): void {
    this.elapsedSeconds = startMonthIndex * SECONDS_PER_MONTH + 1.5;
    this.nextCalmCooldown = 28;
    this.state = this.computeState(0);
    this.lastPhase = this.state.phase;
  }

  /**
   * Advances weather simulation. Returns events triggered this step.
   */
  public update(
    dt: number,
    allowCalmTrigger: boolean
  ): { calmStarted: boolean; calmEnded: boolean; monsoonReversed: boolean } {
    let calmStarted = false;
    let calmEnded = false;
    let monsoonReversed = false;

    this.elapsedSeconds += dt;

    // Manage Sudden Calm timer
    if (this.state.isCalm) {
      this.state.calmTimer -= dt;
      if (this.state.calmTimer <= 0) {
        this.state.isCalm = false;
        this.state.calmTimer = 0;
        this.nextCalmCooldown = 36 + Math.random() * 18;
        calmEnded = true;
      }
    } else if (allowCalmTrigger) {
      this.nextCalmCooldown -= dt;
      if (this.nextCalmCooldown <= 0) {
        this.state.isCalm = true;
        this.state.calmTimer = 10.5;
        calmStarted = true;
      }
    }

    const prevPhase = this.lastPhase;
    const next = this.computeState(this.state.calmTimer);
    next.isCalm = this.state.isCalm;
    next.calmTimer = this.state.calmTimer;
    if (next.isCalm) {
      next.windSpeed = 0.08;
      next.windDirectionText = 'Dead Calm';
    }

    // Detect major monsoon reversal (SW <-> NE)
    if (
      (prevPhase !== 'ne_monsoon' && next.phase === 'ne_monsoon') ||
      (prevPhase !== 'sw_monsoon' && next.phase === 'sw_monsoon')
    ) {
      monsoonReversed = true;
    }

    this.lastPhase = next.phase;
    this.state = next;
    return { calmStarted, calmEnded, monsoonReversed };
  }

  public forceSuddenCalm(duration = 10.5): void {
    this.state.isCalm = true;
    this.state.calmTimer = duration;
    this.state.windSpeed = 0.08;
    this.state.windDirectionText = 'Dead Calm';
  }

  private computeState(calmTimer: number): WeatherState {
    const totalMonths = this.elapsedSeconds / SECONDS_PER_MONTH;
    const wrapped = ((totalMonths % 12) + 12) % 12;
    const monthIndex = Math.floor(wrapped);
    const monthProgress = wrapped - monthIndex;
    const monthName = MONTHS[monthIndex];

    // Smooth seasonal monsoon angle:
    // May(4)..Sep(8) => SW Monsoon blowing NE (angle ~ -0.45 rad, i.e., +x, -y)
    // Nov(10)..Mar(2) => NE Monsoon blowing SW (angle ~ +2.68 rad, i.e., -x, +y)
    // Apr(3) and Oct(9) => Transition months
    let phase: MonsoonPhase;
    let phaseLabel: string;
    let targetAngle: number;
    let windStrength: number;
    let windDirectionText: string;

    if (monthIndex >= 4 && monthIndex <= 8) {
      phase = 'sw_monsoon';
      phaseLabel = 'SW Monsoon';
      targetAngle = -0.34; // Blowing East-Northeast across the bay
      windStrength = 0.92;
      windDirectionText = 'Blowing NE';
    } else if (monthIndex === 9) {
      phase = 'autumn_calm';
      phaseLabel = 'Monsoon Shift';
      // Smoothly rotate from NE (-0.34) toward SW (2.80)
      targetAngle = -0.34 + monthProgress * Math.PI;
      windStrength = 0.55;
      windDirectionText = 'Shifting';
    } else if (monthIndex >= 10 || monthIndex <= 2) {
      phase = 'ne_monsoon';
      phaseLabel = 'NE Monsoon';
      targetAngle = 2.80; // Blowing West-Southwest back toward Coromandel
      windStrength = 0.92;
      windDirectionText = 'Blowing SW';
    } else {
      phase = 'spring_calm';
      phaseLabel = 'Monsoon Shift';
      targetAngle = 2.80 + monthProgress * Math.PI;
      windStrength = 0.55;
      windDirectionText = 'Shifting';
    }

    const windDirX = Math.cos(targetAngle);
    const windDirY = Math.sin(targetAngle);

    // Continuous sinusoidal tide cycle (0 = Low Tide, 1 = High Tide)
    const tideLevel = 0.5 + 0.5 * Math.cos((this.elapsedSeconds / TIDE_PERIOD_SECONDS) * Math.PI * 2);
    const isLowTide = tideLevel < 0.42;

    return {
      monthIndex,
      monthProgress,
      monthName,
      phase,
      phaseLabel,
      windDirX,
      windDirY,
      windSpeed: windStrength,
      windDirectionText,
      isCalm: false,
      calmTimer,
      tideLevel,
      isLowTide,
    };
  }
}
