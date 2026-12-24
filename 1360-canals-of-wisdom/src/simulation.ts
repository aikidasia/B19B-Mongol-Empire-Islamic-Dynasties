import EventEmitter from 'eventemitter3';
import {
  DREDGE_COST_BASE,
  DREDGE_COST_WITH_SHIP,
  DROUGHT_FLOW_CAPACITY,
  DESTINATION_FLOW_DEMAND,
  EDU_POPUPS,
  ENDOW_COSTS,
  GRID_COLS,
  GRID_ROWS,
  NORMAL_FLOW_CAPACITY,
  REINFORCE_COST,
  SHIP_COSTS,
  TUTORIAL_STEPS,
  createInitialGrid,
  getTilePorts,
  isDestinationTile,
  oppositeDir,
} from './levelData';
import {
  Direction,
  DredgeShip,
  EduPopupData,
  GridTile,
  InstitutionKey,
  InstitutionState,
  SimSnapshot,
  ToolMode,
  WeatherState,
} from './types';

export interface SimEvents {
  stateChanged: (snap: SimSnapshot) => void;
  sfx: (key: 'sluice' | 'water' | 'dredge' | 'coin' | 'endow' | 'alert' | 'ui') => void;
  toast: (msg: string, warn?: boolean) => void;
  eduPopup: (popup: EduPopupData) => void;
  tilePulse: (col: number, row: number, color: number) => void;
  floatingText: (col: number, row: number, text: string, color: string) => void;
}

const DIR_DELTA: Record<Direction, { dc: number; dr: number }> = {
  N: { dc: 0, dr: -1 },
  E: { dc: 1, dr: 0 },
  S: { dc: 0, dr: 1 },
  W: { dc: -1, dr: 0 },
};

const GRACE_DURATION = 12; // seconds before penalties apply

export class BaghdadSimulation extends EventEmitter<SimEvents> {
  public grid: GridTile[][] = [];
  public institutions: Record<InstitutionKey, InstitutionState>;
  public ships: DredgeShip[] = [];

  public screen: 'title' | 'playing' | 'gameover' | 'victory' = 'title';
  public treasury = 60;
  public incomePerSec = 0;
  public population = 1200;
  public peakPopulation = 1200;
  public popDeltaPerSec = 0;
  public wisdom = 0;
  public score = 0;
  public weather: WeatherState = 'normal';
  public weatherTimer = 52; // first drought after ~52s of live play
  public flowUsed = 0;
  public flowCapacity = NORMAL_FLOW_CAPACITY;
  public canalsDredged = 0;
  public elapsedSeconds = 0;
  public tool: ToolMode = 'route';
  public tutorialActive = true;
  public tutorialStep = 0;
  public pausedByModal = false;
  public pausedManually = false;
  public endlessMode = false;

  private shownPopups = new Set<string>();
  private taxChimeAccum = 0;
  private uiEmitAccum = 0;

  constructor() {
    super();
    this.institutions = this.makeInitialInstitutions();
    this.reset(true);
  }

  private makeInitialInstitutions(): Record<InstitutionKey, InstitutionState> {
    return {
      library: {
        key: 'library',
        name: 'Grand Library',
        col: 8,
        row: 1,
        level: 0,
        maxLevel: 3,
        watered: false,
        inGrace: false,
        graceRemaining: 0,
      },
      observatory: {
        key: 'observatory',
        name: 'Baghdad Observatory',
        col: 8,
        row: 3,
        level: 0,
        maxLevel: 3,
        watered: false,
        inGrace: false,
        graceRemaining: 0,
      },
      hospital: {
        key: 'hospital',
        name: 'Bimaristan Hospital',
        col: 8,
        row: 5,
        level: 0,
        maxLevel: 3,
        watered: false,
        inGrace: false,
        graceRemaining: 0,
      },
    };
  }

  public reset(stayOnTitle = false): void {
    this.grid = createInitialGrid();
    this.institutions = this.makeInitialInstitutions();
    this.ships = [];
    this.screen = stayOnTitle ? 'title' : 'playing';
    this.treasury = 60;
    this.incomePerSec = 0;
    this.population = 1200;
    this.peakPopulation = 1200;
    this.popDeltaPerSec = 0;
    this.wisdom = 0;
    this.score = 0;
    this.weather = 'normal';
    this.weatherTimer = 50;
    this.flowUsed = 0;
    this.flowCapacity = NORMAL_FLOW_CAPACITY;
    this.canalsDredged = 0;
    this.elapsedSeconds = 0;
    this.tool = 'route';
    this.tutorialActive = true;
    this.tutorialStep = 0;
    this.pausedByModal = false;
    this.pausedManually = false;
    this.endlessMode = false;
    this.shownPopups.clear();
    this.taxChimeAccum = 0;
    this.uiEmitAccum = 0;

    this.recomputeFlow(false);
    this.emitState();
  }

  public startGame(skipTutorial = false): void {
    this.reset(false);
    this.screen = 'playing';
    if (skipTutorial) {
      this.tutorialActive = false;
      this.tutorialStep = TUTORIAL_STEPS.length;
    } else {
      this.tutorialActive = true;
      this.tutorialStep = 0;
    }
    this.recomputeFlow(false);
    this.emitState();
  }

  public skipTutorial(): void {
    this.tutorialActive = false;
    this.tutorialStep = TUTORIAL_STEPS.length;
    this.emit('sfx', 'ui');
    this.emitState();
  }

  public advanceTutorialContinue(): void {
    if (!this.tutorialActive) return;
    if (this.tutorialStep === 3) {
      this.tutorialActive = false;
      this.tutorialStep = TUTORIAL_STEPS.length;
      this.emit('sfx', 'ui');
      this.emitState();
    }
  }

  public setTool(tool: ToolMode): void {
    this.tool = tool;
    this.emit('sfx', 'ui');
    this.emitState();
  }

  public getDredgeCost(): number {
    return this.ships.length > 0 ? DREDGE_COST_WITH_SHIP : DREDGE_COST_BASE;
  }

  public getNextShipCost(): number | null {
    if (this.ships.length >= SHIP_COSTS.length) return null;
    return SHIP_COSTS[this.ships.length];
  }

  public getEndowCost(key: InstitutionKey): number | null {
    const inst = this.institutions[key];
    if (inst.level >= inst.maxLevel) return null;
    return ENDOW_COSTS[key][inst.level];
  }

  public clickTile(col: number, row: number): void {
    if (this.screen !== 'playing' || this.pausedByModal) return;
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return;
    const tile = this.grid[row][col];

    // Clicking an institution directly attempts to fund it
    if (tile.kind === 'library' || tile.kind === 'observatory' || tile.kind === 'hospital') {
      this.fundInstitution(tile.kind);
      return;
    }

    if (this.tool === 'dredge') {
      if ((tile.kind === 'canal' || tile.kind === 'sluice') && tile.silt > 0) {
        this.dredgeTile(tile);
      } else {
        this.emit('toast', 'Tap a canal with sandy silt to dredge it.');
      }
      return;
    }

    if (this.tool === 'reinforce') {
      if (tile.kind === 'canal' && !tile.reinforced) {
        this.reinforceTile(tile);
      } else if (tile.kind === 'canal' && tile.reinforced) {
        this.emit('toast', 'This canal is already reinforced with cut stone!');
      } else {
        this.emit('toast', 'Select an earthen canal tile to reinforce with stone.');
      }
      return;
    }

    // Default: Route / Sluice mode
    if (tile.kind === 'canal') {
      // Smart convenience: tapping a blocked canal directly dredges it!
      if (tile.blocked) {
        this.dredgeTile(tile);
        return;
      }
      if (tile.shape === 'cross') {
        if (tile.silt >= 35) {
          this.dredgeTile(tile);
        } else {
          this.emit('toast', 'Crossroads connects all 4 directions.');
        }
        return;
      }
      tile.rotation = (tile.rotation + 1) % 4;
      this.emit('sfx', 'sluice');
      this.emit('tilePulse', col, row, 0x2ec4b6);
      const newlyWatered = this.recomputeFlow(true);
      if (newlyWatered > 0) {
        this.emit('sfx', 'water');
      }
      this.checkTutorialProgress();
      this.emitState();
      return;
    }

    if (tile.kind === 'sluice') {
      if (tile.blocked) {
        this.dredgeTile(tile);
        return;
      }
      tile.sluiceOpen = !tile.sluiceOpen;
      this.emit('sfx', 'sluice');
      this.emit('tilePulse', col, row, tile.sluiceOpen ? 0x2ec4b6 : 0xf4a261);
      this.emit(
        'floatingText',
        col,
        row,
        tile.sluiceOpen ? 'OPEN' : 'CLOSED',
        tile.sluiceOpen ? '#5ce1e6' : '#f4a261'
      );
      const newlyWatered = this.recomputeFlow(true);
      if (newlyWatered > 0) this.emit('sfx', 'water');
      this.emitState();
    }
  }

  private dredgeTile(tile: GridTile): boolean {
    const cost = this.getDredgeCost();
    if (this.treasury < cost) {
      this.emit('sfx', 'alert');
      this.emit('toast', `Need ${cost}g to dispatch a Dredging Crew!`, true);
      return false;
    }
    this.treasury -= cost;
    tile.silt = 0;
    tile.blocked = false;
    this.canalsDredged += 1;
    this.score += 15;
    this.emit('sfx', 'dredge');
    this.emit('tilePulse', tile.col, tile.row, 0x5ce1e6);
    this.emit('floatingText', tile.col, tile.row, `Cleared! -${cost}g`, '#5ce1e6');
    const newlyWatered = this.recomputeFlow(true);
    if (newlyWatered > 0) this.emit('sfx', 'water');
    this.emitState();
    return true;
  }

  private reinforceTile(tile: GridTile): boolean {
    if (this.treasury < REINFORCE_COST) {
      this.emit('sfx', 'alert');
      this.emit('toast', `Need ${REINFORCE_COST}g to build a Stone Channel!`, true);
      return false;
    }
    this.treasury -= REINFORCE_COST;
    tile.reinforced = true;
    tile.silt = Math.max(0, tile.silt - 40);
    tile.blocked = false;
    this.score += 30;
    this.emit('sfx', 'endow');
    this.emit('tilePulse', tile.col, tile.row, 0xf2d06b);
    this.emit('floatingText', tile.col, tile.row, `Stone! -${REINFORCE_COST}g`, '#f2d06b');
    this.recomputeFlow(true);
    this.emitState();
    return true;
  }

  public buyDredgeShip(): boolean {
    if (this.screen !== 'playing' || this.pausedByModal) return false;
    const cost = this.getNextShipCost();
    if (cost === null) {
      this.emit('toast', 'Maximum fleet of 3 Dredging Ships reached!');
      return false;
    }
    if (this.treasury < cost) {
      this.emit('sfx', 'alert');
      this.emit('toast', `Need ${cost}g to commission a Dredging Ship!`, true);
      return false;
    }
    this.treasury -= cost;
    const spawnRow = this.ships.length % 2 === 0 ? 1 : 5;
    const ship: DredgeShip = {
      id: this.ships.length + 1,
      col: 1,
      row: spawnRow,
      x: 1,
      y: spawnRow,
      targetCol: 3,
      targetRow: spawnRow,
      angle: 0,
      workingTimer: 0,
    };
    this.ships.push(ship);
    this.score += 50;
    this.emit('sfx', 'endow');
    this.emit('toast', 'Dredging Ship launched! It patrols canals & clears silt automatically.');
    this.emit('floatingText', 1, spawnRow, 'Barge Launched!', '#f2d06b');
    this.emitState();
    return true;
  }

  public fundInstitution(key: InstitutionKey): boolean {
    if (this.screen !== 'playing' || this.pausedByModal) return false;
    const inst = this.institutions[key];
    const cost = this.getEndowCost(key);
    if (cost === null) {
      this.emit('toast', `${inst.name} is already at maximum Endowment Level!`);
      return false;
    }
    if (!inst.watered) {
      this.emit('sfx', 'alert');
      this.emit('toast', `Connect Tigris water to ${inst.name} before funding!`, true);
      return false;
    }
    if (this.treasury < cost) {
      this.emit('sfx', 'alert');
      this.emit('toast', `Need ${cost}g to endow ${inst.name}!`, true);
      return false;
    }
    this.treasury -= cost;
    inst.level += 1;
    this.wisdom = Math.min(100, this.wisdom + 8);
    this.score += 100 * inst.level;
    this.emit('sfx', 'endow');
    this.emit('tilePulse', inst.col, inst.row, 0xf2d06b);
    this.emit('floatingText', inst.col, inst.row, `Lv.${inst.level} +8% Wisdom!`, '#f2d06b');
    this.checkTutorialProgress();
    this.checkEndConditions();
    this.emitState();
    return true;
  }

  public recomputeFlow(detectNew: boolean): number {
    const prevWatered = new Set<string>();
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if (t.watered && isDestinationTile(t)) {
          prevWatered.add(`${c},${r}`);
        }
        if (t.kind !== 'river' && t.kind !== 'intake') {
          t.watered = false;
          t.lowPressure = false;
          t.flowDist = 999;
        }
      }
    }

    this.flowCapacity =
      this.weather === 'drought' ? DROUGHT_FLOW_CAPACITY : NORMAL_FLOW_CAPACITY;
    this.flowUsed = 0;

    // BFS from all intakes
    const queue: GridTile[] = [];
    const visited = new Set<string>();
    for (let r = 0; r < GRID_ROWS; r++) {
      const t = this.grid[r][0];
      if (t.kind === 'intake') {
        t.watered = true;
        t.flowDist = 0;
        queue.push(t);
        visited.add(`${t.col},${t.row}`);
      }
    }

    while (queue.length > 0) {
      const cur = queue.shift()!;
      // Destinations are terminal sinks — water doesn't pass through them
      if (isDestinationTile(cur)) continue;

      const ports = getTilePorts(cur);
      for (const dir of ports) {
        const { dc, dr } = DIR_DELTA[dir];
        const nc = cur.col + dc;
        const nr = cur.row + dr;
        if (nc < 0 || nc >= GRID_COLS || nr < 0 || nr >= GRID_ROWS) continue;
        const key = `${nc},${nr}`;
        if (visited.has(key)) continue;

        const next = this.grid[nr][nc];
        if (next.kind === 'empty' || next.kind === 'river') continue;

        const nextPorts = getTilePorts(next);
        if (!nextPorts.includes(oppositeDir(dir))) continue;

        visited.add(key);
        next.flowDist = cur.flowDist + 1;

        if (isDestinationTile(next)) {
          if (this.flowUsed + DESTINATION_FLOW_DEMAND <= this.flowCapacity) {
            this.flowUsed += DESTINATION_FLOW_DEMAND;
            next.watered = true;
            next.lowPressure = false;
            next.hadWater = true;
            next.graceTimer = 0;
          } else {
            next.watered = false;
            next.lowPressure = true;
          }
        } else {
          next.watered = true;
          queue.push(next);
        }
      }
    }

    // Sync institution states & detect newly watered destinations
    let newlyWatered = 0;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if (isDestinationTile(t)) {
          const wasWatered = prevWatered.has(`${c},${r}`);
          if (t.watered && !wasWatered) {
            newlyWatered++;
            if (detectNew) {
              this.emit('floatingText', c, r, 'Irrigated!', '#5ce1e6');
            }
          } else if (!t.watered && wasWatered && t.hadWater && t.graceTimer <= 0) {
            // Start grace period when water is cut off
            t.graceTimer = GRACE_DURATION;
          }
        }
      }
    }

    for (const key of ['library', 'observatory', 'hospital'] as InstitutionKey[]) {
      const inst = this.institutions[key];
      const tile = this.grid[inst.row][inst.col];
      inst.watered = tile.watered;
      inst.inGrace = !tile.watered && tile.graceTimer > 0;
      inst.graceRemaining = tile.graceTimer;
    }

    return newlyWatered;
  }

  private checkTutorialProgress(): void {
    if (!this.tutorialActive) return;
    if (this.tutorialStep === 0) {
      // Check if North-West Farm (3,0) is watered
      if (this.grid[0][3].watered) {
        this.tutorialStep = 1;
        this.emit('toast', 'Water reached the barley field! Tax revenue is flowing.');
      }
    } else if (this.tutorialStep === 1) {
      // Check if Grand Library (8,1) is watered
      if (this.grid[1][8].watered) {
        this.tutorialStep = 2;
        this.emit('toast', 'The Grand Library has water! Now endow its scholars.');
      }
    } else if (this.tutorialStep === 2) {
      if (this.institutions.library.level >= 1) {
        this.tutorialStep = 3;
      }
    }
  }

  public triggerEduPopup(id: string): void {
    if (this.shownPopups.has(id) && id !== 'guide') return;
    const data = EDU_POPUPS[id];
    if (!data) return;
    if (id !== 'guide') this.shownPopups.add(id);
    this.pausedByModal = true;
    this.emit('eduPopup', data);
    this.emitState();
  }

  public closeEduPopup(): void {
    this.pausedByModal = false;
    this.emit('sfx', 'ui');
    this.emitState();
  }

  public triggerDrought(): void {
    this.weather = 'drought';
    this.weatherTimer = 26;
    this.recomputeFlow(false);
    this.emit('sfx', 'alert');
    this.emit('toast', 'Drought! Tigris intake dropped — close Sluice Gates to ration water.', true);
    this.triggerEduPopup('drought');
    this.emitState();
  }

  public triggerSiltDemo(): void {
    const t = this.grid[1][3];
    if (t.kind === 'canal') {
      t.silt = 72;
      this.triggerEduPopup('silt');
      this.emitState();
    }
  }

  public step(dt: number): void {
    if (this.screen !== 'playing' || this.pausedByModal || this.pausedManually) return;
    const clampedDt = Math.min(dt, 0.25);
    this.elapsedSeconds += clampedDt;

    // 1. Weather cycle (only after tutorial finishes)
    if (!this.tutorialActive) {
      this.weatherTimer -= clampedDt;
      if (this.weatherTimer <= 0) {
        if (this.weather === 'normal') {
          this.weather = 'drought';
          this.weatherTimer = 24;
          this.recomputeFlow(false);
          this.emit('sfx', 'alert');
          this.emit('toast', 'Dry Season Drought! Tigris flow halved — ration water with Sluice Gates.', true);
          this.triggerEduPopup('drought');
        } else {
          this.weather = 'normal';
          this.weatherTimer = 42;
          this.recomputeFlow(false);
          this.emit('sfx', 'water');
          this.emit('toast', 'Tigris waters restored! Normal river intake resumed.');
        }
      }
    }

    // 2. Silt accumulation on flowing canals (slow during tutorial, normal after)
    let flowDirty = false;
    const siltMult = this.tutorialActive ? 0.08 : 1.0;
    let maxSilt = 0;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if (t.kind === 'canal' && t.watered && !t.blocked) {
          // Slightly faster silt near intakes; reinforced stone cuts silt by 65%
          const nearIntakeBonus = c <= 3 ? 1.25 : 0.88;
          const reinforceMult = t.reinforced ? 0.35 : 1.0;
          const rate = 1.85 * nearIntakeBonus * reinforceMult * siltMult;
          t.silt = Math.min(100, t.silt + rate * clampedDt);
          if (t.silt > maxSilt) maxSilt = t.silt;
          if (t.silt >= 100 && !t.blocked) {
            t.blocked = true;
            flowDirty = true;
            this.emit('sfx', 'alert');
            this.emit('toast', `Canal blocked by silt at (${c + 1}, ${r + 1})! Tap to dredge.`, true);
            this.emit('floatingText', c, r, 'BLOCKED!', '#e76f51');
          }
        }
      }
    }

    if (maxSilt >= 62 && !this.tutorialActive && !this.shownPopups.has('silt')) {
      this.triggerEduPopup('silt');
    }

    if (flowDirty) {
      this.recomputeFlow(false);
    }

    // 3. Dredging Ships autonomous movement & clearing
    this.updateDredgeShips(clampedDt);

    // 4. Economy (Farms), Population (Cities), Wisdom (Institutions) & Grace Periods
    let totalIncome = 0;
    let farmFoodFactor = 0;
    let totalPopDelta = 0;
    let wisdomRate = 0;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];

        // Grace period decay when previously watered tile loses water
        if (isDestinationTile(t) && !t.watered && t.graceTimer > 0) {
          t.graceTimer = Math.max(0, t.graceTimer - clampedDt);
        }

        if (t.kind === 'farm') {
          if (t.watered) {
            // Recover from yield penalty gradually
            t.yieldPenalty = Math.max(0, t.yieldPenalty - 0.12 * clampedDt);
            const effectiveYield = 1 - t.yieldPenalty * 0.55;
            totalIncome += 3.2 * effectiveYield;
            farmFoodFactor += effectiveYield;
          } else if (t.hadWater) {
            // Unwatered crops incur temporary yield penalty
            t.yieldPenalty = Math.min(1, t.yieldPenalty + 0.15 * clampedDt);
          }
        } else if (t.kind === 'city') {
          if (t.watered) {
            const foodBoost = 0.5 + 0.25 * farmFoodFactor;
            totalPopDelta += 8.5 * foodBoost;
            totalIncome += 1.0; // urban market dues
          } else if (t.hadWater && t.graceTimer <= 0 && !this.tutorialActive) {
            totalPopDelta -= 14;
          }
        }
      }
    }

    // Institutions generate Wisdom when watered (or slowed during grace period)
    for (const key of ['library', 'observatory', 'hospital'] as InstitutionKey[]) {
      const inst = this.institutions[key];
      const tile = this.grid[inst.row][inst.col];
      inst.watered = tile.watered;
      inst.inGrace = !tile.watered && tile.graceTimer > 0;
      inst.graceRemaining = tile.graceTimer;

      const baseRate = 0.28 + inst.level * 0.48;
      if (inst.watered) {
        wisdomRate += baseRate;
      } else if (inst.inGrace) {
        // Research slows down temporarily during grace period (30% speed)
        wisdomRate += baseRate * 0.3;
      } else if (tile.hadWater && !this.tutorialActive && inst.level > 0) {
        // Mild scholarly setback after grace period expires
        wisdomRate -= 0.15;
      }
    }

    // Apply deltas
    this.incomePerSec = totalIncome;
    this.treasury = Math.max(0, this.treasury + totalIncome * clampedDt);

    this.popDeltaPerSec = totalPopDelta;
    this.population = Math.max(0, Math.min(9999, this.population + totalPopDelta * clampedDt));
    if (this.population > this.peakPopulation) {
      this.peakPopulation = this.population;
    }

    this.wisdom = Math.max(0, Math.min(100, this.wisdom + wisdomRate * clampedDt));
    this.score += (totalIncome * 0.5 + Math.max(0, wisdomRate) * 12) * clampedDt;

    // Trigger Upgrades educational popup once treasury is healthy
    if (
      this.treasury >= 70 &&
      !this.tutorialActive &&
      !this.shownPopups.has('upgrades')
    ) {
      this.triggerEduPopup('upgrades');
    }

    // Periodic gentle coin chime when earning
    if (totalIncome > 4) {
      this.taxChimeAccum += clampedDt;
      if (this.taxChimeAccum >= 11) {
        this.taxChimeAccum = 0;
        this.emit('sfx', 'coin');
      }
    }

    this.checkEndConditions();

    this.uiEmitAccum += clampedDt;
    if (this.uiEmitAccum >= 0.15) {
      this.uiEmitAccum = 0;
      this.emitState();
    }
  }

  private updateDredgeShips(dt: number): void {
    if (this.ships.length === 0) return;
    let flowDirty = false;

    for (const ship of this.ships) {
      // Find siltiest canal tile
      let bestTile: GridTile | null = null;
      let bestScore = 18; // ignore nearly clean tiles
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (t.kind === 'canal' && t.silt > bestScore) {
            const bonus = t.blocked ? 50 : 0;
            if (t.silt + bonus > bestScore) {
              bestScore = t.silt + bonus;
              bestTile = t;
            }
          }
        }
      }

      if (bestTile) {
        ship.targetCol = bestTile.col;
        ship.targetRow = bestTile.row;
      }

      const dx = ship.targetCol - ship.x;
      const dy = ship.targetRow - ship.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 0.08) {
        const speed = 1.65;
        ship.x += (dx / dist) * Math.min(dist, speed * dt);
        ship.y += (dy / dist) * Math.min(dist, speed * dt);
        ship.angle = Math.atan2(dy, dx);
        ship.col = Math.round(ship.x);
        ship.row = Math.round(ship.y);
      } else if (bestTile && bestTile.silt > 0) {
        // Actively scoop silt
        bestTile.silt = Math.max(0, bestTile.silt - 48 * dt);
        if (bestTile.blocked && bestTile.silt < 50) {
          bestTile.blocked = false;
          flowDirty = true;
          this.canalsDredged += 1;
          this.emit('sfx', 'dredge');
          this.emit('floatingText', bestTile.col, bestTile.row, 'Barge Cleared!', '#5ce1e6');
        }
      }
    }

    if (flowDirty) {
      this.recomputeFlow(false);
    }
  }

  private checkEndConditions(): void {
    if (this.screen !== 'playing') return;
    if (!this.endlessMode && this.wisdom >= 100) {
      this.screen = 'victory';
      this.emit('sfx', 'endow');
      this.emitState();
    } else if (this.population < 200) {
      this.screen = 'gameover';
      this.emit('sfx', 'alert');
      this.emitState();
    }
  }

  public continueEndless(): void {
    this.endlessMode = true;
    this.screen = 'playing';
    this.emit('sfx', 'ui');
    this.emitState();
  }

  public getSnapshot(): SimSnapshot {
    let wateredFarms = 0;
    let wateredCities = 0;
    let wateredInstitutions = 0;
    let blockedCount = 0;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const t = this.grid[r][c];
        if (t.kind === 'farm' && t.watered) wateredFarms++;
        if (t.kind === 'city' && t.watered) wateredCities++;
        if (
          (t.kind === 'library' || t.kind === 'observatory' || t.kind === 'hospital') &&
          t.watered
        ) {
          wateredInstitutions++;
        }
        if (t.blocked) blockedCount++;
      }
    }

    return {
      screen: this.screen,
      score: Math.round(this.score),
      treasury: Math.floor(this.treasury),
      incomePerSec: Number(this.incomePerSec.toFixed(1)),
      population: Math.round(this.population),
      peakPopulation: Math.round(this.peakPopulation),
      popDeltaPerSec: Math.round(this.popDeltaPerSec),
      wisdom: Math.min(100, Math.round(this.wisdom)),
      weather: this.weather,
      weatherTimer: Math.ceil(this.weatherTimer),
      flowUsed: this.flowUsed,
      flowCapacity: this.flowCapacity,
      dredgeShips: this.ships.length,
      canalsDredged: this.canalsDredged,
      elapsedSeconds: Number(this.elapsedSeconds.toFixed(1)),
      tool: this.tool,
      tutorialActive: this.tutorialActive,
      tutorialStep: this.tutorialStep,
      pausedByModal: this.pausedByModal,
      endlessMode: this.endlessMode,
      wateredFarms,
      wateredCities,
      wateredInstitutions,
      blockedCount,
    };
  }

  public emitState(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}
