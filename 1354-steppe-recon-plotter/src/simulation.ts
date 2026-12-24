import {
  COL_LABELS,
  GRID_COLS,
  GRID_ROWS,
  coordToLabel,
  getTerrain,
  gridDist,
  terrainMoveCost,
} from './mapData';
import type {
  CourierFlight,
  GameSnapshot,
  GridCoord,
  IntelMarker,
  OrderType,
  QueuedOrder,
  SimLogEntry,
  Unit,
  WeatherType,
} from './types';

const WEATHER_SCHEDULE: WeatherType[] = [
  'clear',
  'clear',
  'wind',
  'storm',
  'clear',
  'wind',
  'clear',
  'storm',
  'wind',
  'clear',
  'clear',
];

function angleBetweenDeg(fromCol: number, fromRow: number, toCol: number, toRow: number): number {
  const rad = Math.atan2(toRow - fromRow, toCol - fromCol);
  return ((rad * 180) / Math.PI + 360) % 360;
}

function angleDiffDeg(a: number, b: number): number {
  let d = ((a - b + 540) % 360) - 180;
  if (d < -180) d += 360;
  return Math.abs(d);
}

export class SteppeSimulation {
  public screen: 'title' | 'playing' | 'gameover' = 'title';
  public day = 1;
  public readonly maxDays = 10;
  public cohesion = 100;
  public lowCohesionStreak = 0;
  public score = 0;
  public highScore = 0;
  public intelCount = 0;
  public verifiedSightings = new Set<string>();
  public couriersDelivered = 0;
  public couriersIntercepted = 0;
  public weather: WeatherType = 'clear';
  public nextWeather: WeatherType = 'clear';
  public outcome: 'none' | 'victory' | 'defeat' = 'none';
  public outcomeReason = '';
  public paused = false;

  public units: Unit[] = [];
  public selectedUnitId = 'vanguard';
  public intelMarkers: IntelMarker[] = [];
  public courierFlights: CourierFlight[] = [];
  public logs: SimLogEntry[] = [];
  public seenConcepts = new Set<string>();
  public conceptQueue: string[] = [];

  public animTime = 0;
  public onConceptTriggered?: (conceptId: string) => void;
  public onSfx?: (sfxKey: string) => void;
  public onStateChanged?: () => void;

  private rngState = 1223;

  constructor() {
    this.resetCampaign(false);
  }

  private rand(): number {
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 0xffffffff;
  }

  public resetCampaign(startPlaying = true): void {
    this.rngState = 1223 + Math.floor(this.animTime * 10);
    this.screen = startPlaying ? 'playing' : 'title';
    this.day = 1;
    this.cohesion = 100;
    this.lowCohesionStreak = 0;
    this.score = 0;
    this.intelCount = 0;
    this.verifiedSightings.clear();
    this.couriersDelivered = 0;
    this.couriersIntercepted = 0;
    this.weather = WEATHER_SCHEDULE[0];
    this.nextWeather = WEATHER_SCHEDULE[1];
    this.outcome = 'none';
    this.outcomeReason = '';
    this.selectedUnitId = 'vanguard';
    this.intelMarkers = [];
    this.courierFlights = [];
    this.conceptQueue = [];

    this.units = [
      {
        id: 'vanguard',
        name: 'Vanguard',
        side: 'ally',
        role: 'vanguard',
        col: 2,
        row: 3,
        renderX: 2,
        renderY: 3,
        facingDeg: 0,
        coneHalfAngleDeg: 38,
        baseSightRange: 3.1,
        maxMove: 2,
        strength: 100,
        supply: 100,
        sheltered: false,
        trail: [{ col: 1, row: 3 }, { col: 2, row: 3 }],
        plannedOrder: null,
        pendingOrders: [],
      },
      {
        id: 'center',
        name: 'Center HQ',
        side: 'ally',
        role: 'center',
        col: 1,
        row: 4,
        renderX: 1,
        renderY: 4,
        facingDeg: 350,
        coneHalfAngleDeg: 44,
        baseSightRange: 2.8,
        maxMove: 1.5,
        strength: 100,
        supply: 100,
        sheltered: false,
        trail: [{ col: 0, row: 4 }, { col: 1, row: 4 }],
        plannedOrder: null,
        pendingOrders: [],
      },
      {
        id: 'rear',
        name: 'Rear Guard',
        side: 'ally',
        role: 'rear',
        col: 0,
        row: 5,
        renderX: 0,
        renderY: 5,
        facingDeg: 345,
        coneHalfAngleDeg: 40,
        baseSightRange: 2.5,
        maxMove: 1.5,
        strength: 100,
        supply: 100,
        sheltered: false,
        trail: [{ col: 0, row: 5 }],
        plannedOrder: null,
        pendingOrders: [],
      },
      // Enemy steppe scout screen units
      {
        id: 'e_north',
        name: 'North Scout Screen',
        side: 'enemy',
        role: 'north_screen',
        col: 5,
        row: 1,
        renderX: 5,
        renderY: 1,
        facingDeg: 195,
        coneHalfAngleDeg: 40,
        baseSightRange: 3.0,
        maxMove: 2,
        strength: 85,
        supply: 100,
        sheltered: false,
        trail: [{ col: 6, row: 1 }, { col: 5, row: 1 }],
        plannedOrder: null,
        pendingOrders: [],
      },
      {
        id: 'e_lure',
        name: 'Central Lure Screen',
        side: 'enemy',
        role: 'center_lure',
        col: 5,
        row: 3,
        renderX: 5,
        renderY: 3,
        facingDeg: 180,
        coneHalfAngleDeg: 38,
        baseSightRange: 3.1,
        maxMove: 2,
        strength: 90,
        supply: 100,
        sheltered: false,
        trail: [{ col: 6, row: 3 }, { col: 5, row: 3 }],
        plannedOrder: null,
        pendingOrders: [],
      },
      {
        id: 'e_south',
        name: 'South Flank Scouts',
        side: 'enemy',
        role: 'south_flank',
        col: 6,
        row: 6,
        renderX: 6,
        renderY: 6,
        facingDeg: 165,
        coneHalfAngleDeg: 40,
        baseSightRange: 3.0,
        maxMove: 2,
        strength: 85,
        supply: 100,
        sheltered: false,
        trail: [{ col: 7, row: 6 }, { col: 6, row: 6 }],
        plannedOrder: null,
        pendingOrders: [],
      },
    ];

    this.logs = [
      {
        day: 1,
        text: 'Day 1: Coalition deployed west of the Steppe River. Plot orders and watch for scout screens.',
        tone: 'info',
      },
    ];

    this.refreshIntel(false);
    this.recalculateCohesion();
    this.onStateChanged?.();
  }

  public getUnit(id: string): Unit | undefined {
    return this.units.find((u) => u.id === id);
  }

  public getAllies(): Unit[] {
    return this.units.filter((u) => u.side === 'ally');
  }

  public getEnemies(): Unit[] {
    return this.units.filter((u) => u.side === 'enemy' && u.strength > 0);
  }

  public getCenterHQ(): Unit {
    return this.units.find((u) => u.id === 'center')!;
  }

  public getUnitSightRange(u: Unit): number {
    let range = u.baseSightRange;
    const t = getTerrain(u.col, u.row);
    if (t === 'ridge') range += 1.5;
    if (u.sheltered) range -= 0.6;
    if (this.weather === 'wind') range -= 0.25;
    if (this.weather === 'storm') range -= 1.15;
    return Math.max(1.2, range);
  }

  public isTileInUnitCone(observer: Unit, targetCol: number, targetRow: number): boolean {
    const dist = Math.hypot(targetCol - observer.col, targetRow - observer.row);
    const sight = this.getUnitSightRange(observer);
    if (dist > sight) return false;
    if (dist <= 1.15) return true; // close proximity awareness
    const bearing = angleBetweenDeg(observer.col, observer.row, targetCol, targetRow);
    return angleDiffDeg(bearing, observer.facingDeg) <= observer.coneHalfAngleDeg;
  }

  public getCommLagDays(u: Unit): number {
    if (u.side !== 'ally' || u.id === 'center') return 0;
    const hq = this.getCenterHQ();
    const d = gridDist(u, hq);
    if (d <= 2.65) return 0;
    if (d <= 4.6) return 1;
    return 2;
  }

  public getReachableTiles(u: Unit): GridCoord[] {
    const tiles: GridCoord[] = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (c === u.col && r === u.row) continue;
        const dist = Math.hypot(c - u.col, r - u.row);
        const cost = terrainMoveCost(getTerrain(c, r));
        // Allow moving to adjacent river tile even if cost > maxMove
        const reachable = dist <= u.maxMove + 0.15 && (dist <= 1.45 || cost <= u.maxMove);
        if (!reachable) continue;
        // Avoid stacking two allies on same tile
        const occupied = this.getAllies().some((other) => other.id !== u.id && other.col === c && other.row === r);
        if (!occupied) tiles.push({ col: c, row: r });
      }
    }
    return tiles;
  }

  public triggerConcept(conceptId: string): void {
    if (this.seenConcepts.has(conceptId)) return;
    this.seenConcepts.add(conceptId);
    this.conceptQueue.push(conceptId);
    this.onConceptTriggered?.(conceptId);
  }

  public rotateUnitCone(unitId: string, targetCol: number, targetRow: number): void {
    const u = this.getUnit(unitId);
    if (!u || u.side !== 'ally') return;
    if (targetCol === u.col && targetRow === u.row) return;
    u.facingDeg = angleBetweenDeg(u.col, u.row, targetCol, targetRow);
    this.refreshIntel(true);
    this.onSfx?.('plot');
    this.addLog(`${u.name} oriented sight arc toward ${coordToLabel(targetCol, targetRow)}.`, 'info');
    this.onStateChanged?.();
  }

  public plotOrder(unitId: string, type: OrderType, target?: GridCoord): boolean {
    const u = this.getUnit(unitId);
    if (!u || u.side !== 'ally' || this.screen !== 'playing') return false;

    if (type === 'march' && target) {
      const reachable = this.getReachableTiles(u).some((t) => t.col === target.col && t.row === target.row);
      if (!reachable) return false;
    }

    const lag = this.getCommLagDays(u);
    const order: QueuedOrder = {
      type,
      target,
      deliverOnDay: this.day + lag,
    };

    if (lag === 0) {
      u.plannedOrder = order;
      this.addLog(this.describeOrder(u, order, 0), 'info');
    } else {
      u.pendingOrders = [order];
      u.plannedOrder = order;
      this.addLog(`${u.name} is ${lag}d from HQ — order delayed until Day ${order.deliverOnDay}.`, 'warn');
      this.triggerConcept('comm_lag');
    }

    this.onSfx?.('plot');
    this.onStateChanged?.();
    return true;
  }

  public dispatchCourier(unitId: string): { sent: boolean; intercepted: boolean; message: string } {
    const u = this.getUnit(unitId);
    if (!u || u.side !== 'ally' || u.id === 'center') {
      return { sent: false, intercepted: false, message: 'Select Vanguard or Rear Guard to dispatch a courier.' };
    }
    const hq = this.getCenterHQ();
    const lag = this.getCommLagDays(u);
    if (lag === 0 && u.pendingOrders.length === 0) {
      return { sent: false, intercepted: false, message: `${u.name} already has instant 0d communication with HQ.` };
    }

    // Check if path from HQ to unit crosses any active enemy visibility cone
    const steps = 8;
    let exposedSteps = 0;
    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const sx = hq.col + (u.col - hq.col) * t;
      const sy = hq.row + (u.row - hq.row) * t;
      for (const e of this.getEnemies()) {
        if (this.isTileInUnitCone(e, sx, sy)) {
          exposedSteps++;
          break;
        }
      }
    }

    const interceptChance = exposedSteps > 0 ? Math.min(0.75, 0.25 + exposedSteps * 0.12) : 0.05;
    const intercepted = this.rand() < interceptChance;

    this.courierFlights.push({
      id: `c_${this.day}_${Math.floor(this.rand() * 9999)}`,
      fromCol: hq.col,
      fromRow: hq.row,
      toCol: u.col,
      toRow: u.row,
      progress: 0,
      intercepted,
      kind: 'pigeon',
    });

    if (intercepted) {
      this.couriersIntercepted++;
      this.onSfx?.('intercept');
      // Misdirection tactic: spawn a false decoy intel marker northeast to tempt Vanguard
      const decoyCol = Math.min(GRID_COLS - 1, Math.max(4, u.col + 2));
      const decoyRow = Math.max(0, Math.min(GRID_ROWS - 1, u.row - 1));
      this.intelMarkers.push({
        enemyId: `decoy_${this.day}`,
        label: 'Decoy Track?',
        col: decoyCol,
        row: decoyRow,
        headingDeg: 20,
        spottedDay: this.day,
        isLive: false,
        isDecoy: true,
      });
      this.addLog(
        `Courier to ${u.name} was INTERCEPTED near enemy scouts! Watch for misdirection.`,
        'alert',
      );
      this.triggerConcept('courier_intercept');
      this.onStateChanged?.();
      return { sent: true, intercepted: true, message: 'Courier intercepted! Enemy triggered misdirection.' };
    } else {
      this.couriersDelivered++;
      this.score += 15;
      if (u.plannedOrder) {
        u.plannedOrder.deliverOnDay = this.day;
        u.plannedOrder.viaCourier = true;
      }
      u.pendingOrders = [];
      this.onSfx?.('courier');
      this.addLog(`Courier pigeon reached ${u.name}! Communication lag cleared for today.`, 'good');
      this.onStateChanged?.();
      return { sent: true, intercepted: false, message: 'Courier delivered! Lag cleared.' };
    }
  }

  public canCounterAttack(u: Unit): Unit | null {
    if (u.side !== 'ally') return null;
    for (const e of this.getEnemies()) {
      if (gridDist(u, e) <= 1.85) return e;
    }
    return null;
  }

  private describeOrder(u: Unit, order: QueuedOrder, lag: number): string {
    const lagStr = lag > 0 ? ` (arrives Day ${order.deliverOnDay})` : '';
    switch (order.type) {
      case 'march':
        return `${u.name} plotted march to ${order.target ? coordToLabel(order.target.col, order.target.row) : '?'}${lagStr}.`;
      case 'forage':
        return `${u.name} ordered to Forage for rations${lagStr}.`;
      case 'shelter':
        return `${u.name} ordered to Take Shelter & stay concealed${lagStr}.`;
      case 'counter':
        return `${u.name} prepared Tactical Counter-Attack${lagStr}.`;
      default:
        return `${u.name} holding position.`;
    }
  }

  public advanceDay(): void {
    if (this.screen !== 'playing') return;
    this.onSfx?.('day');

    // 1. Execute allied orders that are ready on this day
    for (const u of this.getAllies()) {
      u.sheltered = false;
      const readyOrder =
        u.plannedOrder && u.plannedOrder.deliverOnDay <= this.day ? u.plannedOrder : null;

      if (readyOrder) {
        if (readyOrder.type === 'march' && readyOrder.target) {
          const t = getTerrain(readyOrder.target.col, readyOrder.target.row);
          u.facingDeg = angleBetweenDeg(u.col, u.row, readyOrder.target.col, readyOrder.target.row);
          u.col = readyOrder.target.col;
          u.row = readyOrder.target.row;
          u.trail.push({ col: u.col, row: u.row });
          if (u.trail.length > 5) u.trail.shift();
          u.supply = Math.max(0, u.supply - (t === 'river' ? 16 : 10));
          if (t === 'ridge') {
            this.triggerConcept('ridge_los');
          }
        } else if (readyOrder.type === 'forage') {
          const t = getTerrain(u.col, u.row);
          const gain = t === 'shelter' ? 38 : t === 'steppe' ? 28 : 20;
          u.supply = Math.min(100, u.supply + gain);
          this.onSfx?.('forage');
          this.addLog(`${u.name} foraged +${gain}% supplies at ${coordToLabel(u.col, u.row)}.`, 'good');
        } else if (readyOrder.type === 'shelter') {
          u.sheltered = true;
          u.supply = Math.max(0, u.supply - 4);
          this.addLog(`${u.name} took concealed shelter at ${coordToLabel(u.col, u.row)}.`, 'info');
        } else if (readyOrder.type === 'counter') {
          const targetEnemy = this.canCounterAttack(u);
          if (targetEnemy) {
            targetEnemy.strength = Math.max(0, targetEnemy.strength - 35);
            // Push enemy back east
            targetEnemy.col = Math.min(GRID_COLS - 1, targetEnemy.col + 2);
            targetEnemy.trail.push({ col: targetEnemy.col, row: targetEnemy.row });
            this.score += 40;
            this.intelCount += 1;
            this.addLog(
              `${u.name} counter-attacked ${targetEnemy.name}, driving them back to ${coordToLabel(targetEnemy.col, targetEnemy.row)}!`,
              'good',
            );
            this.triggerConcept('tactical_counter');
          } else {
            this.addLog(`${u.name} swept for scouts, but none were within counter range.`, 'info');
          }
          u.supply = Math.max(0, u.supply - 8);
        }

        if (u.plannedOrder === readyOrder) {
          u.plannedOrder = null;
        }
        u.pendingOrders = u.pendingOrders.filter((o) => o !== readyOrder);
      } else {
        // Passive daily upkeep when holding
        u.supply = Math.max(0, u.supply - 5);
      }

      // Low supply attrition
      if (u.supply < 25) {
        u.strength = Math.max(0, u.strength - 10);
        this.addLog(`${u.name} is low on rations (${u.supply}%)! Forage soon.`, 'warn');
        this.triggerConcept('foraging_supply');
      }

      // Weather attrition
      if (this.weather === 'storm') {
        const t = getTerrain(u.col, u.row);
        const sheltered = u.sheltered || t === 'shelter';
        if (!sheltered) {
          u.strength = Math.max(0, u.strength - 12);
          this.addLog(`${u.name} took -12% storm attrition in the open!`, 'warn');
        }
      }
    }

    // 2. Move enemy screen-and-draw feint AI
    this.updateEnemyAI();

    // 3. Advance day & weather
    this.day += 1;
    this.weather = WEATHER_SCHEDULE[Math.min(this.day - 1, WEATHER_SCHEDULE.length - 1)];
    this.nextWeather = WEATHER_SCHEDULE[Math.min(this.day, WEATHER_SCHEDULE.length - 1)];

    if (this.weather === 'storm') {
      this.addLog(`Day ${this.day}: A Steppe Squall has hit! Visibility cones reduced; seek Shelter.`, 'alert');
      this.triggerConcept('weather_shelter');
    }

    // 4. Refresh visibility & intel
    this.refreshIntel(true);

    // 5. Recalculate Coalition Cohesion & score
    this.recalculateCohesion();
    if (this.cohesion < 25) {
      this.lowCohesionStreak++;
    } else {
      this.lowCohesionStreak = 0;
    }

    if (this.cohesion >= 70) {
      this.score += 20;
    } else if (this.cohesion >= 50) {
      this.score += 10;
    }

    // 6. Check win / loss conditions
    this.evaluateOutcome();
    this.onStateChanged?.();
  }

  private updateEnemyAI(): void {
    const vanguard = this.getUnit('vanguard')!;
    const hq = this.getCenterHQ();

    for (const e of this.getEnemies()) {
      const distV = gridDist(e, vanguard);
      let nextCol = e.col;
      let nextRow = e.row;

      if (e.role === 'center_lure') {
        // Screen-and-draw feint: if Vanguard gets close, pull back east/northeast to stretch Coalition!
        if (distV <= 2.8) {
          nextCol = Math.min(GRID_COLS - 1, e.col + 1);
          nextRow = Math.max(1, Math.min(GRID_ROWS - 2, e.row + (this.day % 2 === 0 ? -1 : 1)));
          this.triggerConcept('feint_draw');
        } else if (e.col > vanguard.col + 3) {
          // Creep closer to bait Vanguard
          nextCol = Math.max(3, e.col - 1);
        }
      } else if (e.role === 'north_screen') {
        // Sweep across northern ridge and river crossing
        nextCol = Math.max(3, Math.min(GRID_COLS - 1, e.col + (this.day % 3 === 0 ? 1 : -1)));
        nextRow = Math.max(0, Math.min(3, e.row + (this.day % 2 === 0 ? 1 : -1)));
      } else {
        // Southern flankers probe toward isolated rear or center
        const target = this.getAllies().reduce((worst, cand) =>
          gridDist(cand, hq) > gridDist(worst, hq) ? cand : worst,
        );
        if (gridDist(e, target) > 2.2) {
          nextCol = e.col + Math.sign(target.col - e.col);
          nextRow = e.row + Math.sign(target.row - e.row);
        } else {
          // Skirmish isolated ally if not sheltered
          if (!target.sheltered && gridDist(target, hq) > 2.6) {
            target.strength = Math.max(0, target.strength - 18);
            this.onSfx?.('intercept');
            this.addLog(
              `${e.name} harried isolated ${target.name} at ${coordToLabel(target.col, target.row)} (-18% Strength)!`,
              'alert',
            );
          } else {
            // Pull back if coalition is tightly supported
            nextCol = Math.min(GRID_COLS - 1, e.col + 1);
          }
        }
      }

      nextCol = Math.max(0, Math.min(GRID_COLS - 1, nextCol));
      nextRow = Math.max(0, Math.min(GRID_ROWS - 1, nextRow));

      // Don't step directly onto an allied tile
      const blockedByAlly = this.getAllies().some((a) => a.col === nextCol && a.row === nextRow);
      if (!blockedByAlly && (nextCol !== e.col || nextRow !== e.row)) {
        e.facingDeg = angleBetweenDeg(e.col, e.row, nextCol, nextRow);
        e.col = nextCol;
        e.row = nextRow;
        e.trail.push({ col: e.col, row: e.row });
        if (e.trail.length > 4) e.trail.shift();
      } else {
        e.facingDeg = angleBetweenDeg(e.col, e.row, vanguard.col, vanguard.row);
      }
    }
  }

  public refreshIntel(awardPoints: boolean): void {
    // Mark existing markers as non-live and prune old decoys (> 2 days)
    this.intelMarkers = this.intelMarkers
      .filter((m) => this.day - m.spottedDay <= 3)
      .map((m) => ({ ...m, isLive: false }));

    let newSpotting = false;
    for (const e of this.getEnemies()) {
      const spotted = this.getAllies().some((a) => this.isTileInUnitCone(a, e.col, e.row));
      if (spotted) {
        const existing = this.intelMarkers.find((m) => m.enemyId === e.id);
        if (existing) {
          existing.col = e.col;
          existing.row = e.row;
          existing.headingDeg = e.facingDeg;
          existing.spottedDay = this.day;
          existing.isLive = true;
        } else {
          this.intelMarkers.push({
            enemyId: e.id,
            label: e.name,
            col: e.col,
            row: e.row,
            headingDeg: e.facingDeg,
            spottedDay: this.day,
            isLive: true,
          });
        }

        const key = `${e.id}_d${this.day}`;
        if (awardPoints && !this.verifiedSightings.has(key)) {
          this.verifiedSightings.add(key);
          this.intelCount += 1;
          this.score += 25;
          newSpotting = true;
          this.addLog(`Intel Sighting: ${e.name} spotted at ${coordToLabel(e.col, e.row)}!`, 'good');
        }
      }
    }
    if (newSpotting) {
      this.onSfx?.('alert');
    }
  }

  public recalculateCohesion(): void {
    const hq = this.getCenterHQ();
    const v = this.getUnit('vanguard')!;
    const r = this.getUnit('rear')!;
    const d1 = gridDist(v, hq);
    const d2 = gridDist(r, hq);
    const d3 = gridDist(v, r);
    const maxSpread = Math.max(d1, d2, d3 * 0.68);
    // Ideal spread <= 2.6 tiles => 100% cohesion
    const penalty = Math.max(0, (maxSpread - 2.6) * 20);
    const avgStrength = (hq.strength + v.strength + r.strength) / 3;
    const raw = Math.round(Math.max(0, Math.min(100, (100 - penalty) * (0.45 + 0.55 * (avgStrength / 100)))));
    this.cohesion = raw;
  }

  private evaluateOutcome(): void {
    const defeatedAlly = this.getAllies().find((a) => a.strength <= 0);
    if (defeatedAlly) {
      this.screen = 'gameover';
      this.outcome = 'defeat';
      this.outcomeReason = `${defeatedAlly.name} was isolated and overwhelmed on Day ${this.day}.`;
      this.onSfx?.('defeat');
      return;
    }

    if (this.lowCohesionStreak >= 2) {
      this.screen = 'gameover';
      this.outcome = 'defeat';
      this.outcomeReason = 'Coalition Cohesion fell below 25% for two consecutive days — the feint split your command!';
      this.onSfx?.('defeat');
      return;
    }

    // Early victory: Expose the Feint (5+ verified intel & >= 65% cohesion on Day 7+)
    if (this.day >= 7 && this.intelCount >= 5 && this.cohesion >= 65) {
      this.score += this.cohesion * 2 + 120;
      this.highScore = Math.max(this.highScore, this.score);
      this.screen = 'gameover';
      this.outcome = 'victory';
      this.outcomeReason = `You exposed the screen-and-draw feint with ${this.intelCount} verified sightings while keeping ${this.cohesion}% Coalition Cohesion!`;
      this.onSfx?.('victory');
      return;
    }

    if (this.day > this.maxDays) {
      if (this.cohesion >= 50) {
        this.score += this.cohesion * 2 + 80;
        this.highScore = Math.max(this.highScore, this.score);
        this.screen = 'gameover';
        this.outcome = 'victory';
        this.outcomeReason = `Coalition endured all ${this.maxDays} days across the Pontic Steppe with ${this.cohesion}% Cohesion intact!`;
        this.onSfx?.('victory');
      } else {
        this.screen = 'gameover';
        this.outcome = 'defeat';
        this.outcomeReason = `By Day ${this.maxDays}, Coalition Cohesion dropped to ${this.cohesion}% (below 50% required).`;
        this.onSfx?.('defeat');
      }
    }
  }

  public addLog(text: string, tone: SimLogEntry['tone']): void {
    this.logs.unshift({ day: this.day, text, tone });
    if (this.logs.length > 18) this.logs.pop();
  }

  public stepVisuals(dt: number): void {
    if (this.paused) return;
    this.animTime += dt;

    // Smooth unit visual interpolation
    const lerp = Math.min(1, dt * 8);
    for (const u of this.units) {
      u.renderX += (u.col - u.renderX) * lerp;
      u.renderY += (u.row - u.renderY) * lerp;
      if (this.screen === 'title') {
        // Gentle scanning sweep on live title backdrop
        u.facingDeg = (u.facingDeg + (u.side === 'ally' ? 8 : -10) * dt + 360) % 360;
      }
    }

    // Advance courier pigeon animations
    for (const cf of this.courierFlights) {
      cf.progress = Math.min(1, cf.progress + dt * 0.9);
    }
    this.courierFlights = this.courierFlights.filter((cf) => cf.progress < 1);
  }

  public getSnapshot(): GameSnapshot {
    const sel = this.getUnit(this.selectedUnitId) ?? this.getCenterHQ();
    const aliveAllies = this.getAllies().filter((a) => a.strength > 0).length;
    return {
      screen: this.screen,
      day: Math.min(this.day, this.maxDays),
      maxDays: this.maxDays,
      cohesion: this.cohesion,
      score: this.score,
      highScore: this.highScore,
      intelCount: this.intelCount,
      weather: this.weather,
      nextWeather: this.nextWeather,
      outcome: this.outcome,
      outcomeReason: this.outcomeReason,
      lives: aliveAllies,
      player: {
        col: sel.col,
        row: sel.row,
        coord: coordToLabel(sel.col, sel.row),
      },
    };
  }
}

export { COL_LABELS };
