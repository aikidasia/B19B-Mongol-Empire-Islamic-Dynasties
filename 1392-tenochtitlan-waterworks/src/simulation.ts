import { TOOL_COSTS } from './education';
import {
  CanoePath,
  ConceptId,
  GameMetrics,
  GridCell,
  SeasonReport,
  SeasonType,
  TileKind,
  ToolId,
} from './types';

export const GRID_COLS = 14;
export const GRID_ROWS = 10;
export const DIKE_COL = 10;

export const GOAL_POP = 220;
export const GOAL_FOOD = 55;
export const GOAL_WATER = 75;

const DIRS = [
  { dc: 1, dr: 0 },
  { dc: -1, dr: 0 },
  { dc: 0, dr: 1 },
  { dc: 0, dr: -1 },
];

export class LakeSimulation {
  public grid: GridCell[][] = [];
  public metrics: GameMetrics;
  public canoePaths: CanoePath[] = [];
  public unlockedConcepts = new Set<ConceptId>(['chinampa', 'canal']);
  public outcome: 'none' | 'victory' | 'defeat' = 'none';
  public sandboxAfterWin = false;

  constructor() {
    this.metrics = this.createInitialMetrics();
    this.reset();
  }

  private createInitialMetrics(): GameMetrics {
    return {
      foodYield: 0,
      freshwaterPct: 40,
      floodProtectionPct: 20,
      population: 100,
      jade: 140,
      jadeIncome: 30,
      seasonNumber: 1,
      seasonType: 'dry',
      survivedFloodSurge: false,
      floodDamage: 0,
      causewayConnected: false,
      aqueductConnected: false,
      dikeCoveragePct: 0,
      salinizedCount: 0,
      connectedChinampas: 0,
      totalChinampas: 0,
      score: 100,
    };
  }

  public reset(): void {
    this.outcome = 'none';
    this.sandboxAfterWin = false;
    this.metrics = this.createInitialMetrics();
    this.unlockedConcepts = new Set<ConceptId>(['chinampa', 'canal']);
    this.grid = [];

    for (let r = 0; r < GRID_ROWS; r++) {
      const row: GridCell[] = [];
      for (let c = 0; c < GRID_COLS; c++) {
        let baseKind: GridCell['baseKind'] = 'shallow';
        if (c === 0) {
          baseKind = r === 4 || r === 5 ? 'spring' : 'shore';
        } else if (c >= 11) {
          baseKind = 'saltwater';
        } else if ((c === 5 || c === 6) && (r === 4 || r === 5)) {
          baseKind = 'city';
        }

        let kind: TileKind = baseKind;
        // Starter turquoise canal beside the west side of the central plaza
        if (c === 4 && (r === 4 || r === 5)) {
          kind = 'canal';
        }

        row.push({
          col: c,
          row: r,
          baseKind,
          kind,
          isDikeLine: c === DIKE_COL,
          salinized: false,
          freshwaterReach: baseKind === 'spring',
          connectedCanal: kind === 'canal',
          foodYield: 0,
          drawbridgeOpen: true,
        });
      }
      this.grid.push(row);
    }

    this.recomputeNetwork();
  }

  public inBounds(col: number, row: number): boolean {
    return col >= 0 && col < GRID_COLS && row >= 0 && row < GRID_ROWS;
  }

  public getCell(col: number, row: number): GridCell | null {
    if (!this.inBounds(col, row)) return null;
    return this.grid[row][col];
  }

  public canPlace(tool: ToolId, col: number, row: number): { ok: boolean; reason?: string } {
    const cell = this.getCell(col, row);
    if (!cell) return { ok: false, reason: 'Out of bounds.' };

    if (tool === 'clear') {
      if (cell.kind === cell.baseKind) {
        return { ok: false, reason: 'Nothing built on this tile.' };
      }
      if (cell.baseKind === 'city' || cell.baseKind === 'shore' || cell.baseKind === 'spring') {
        return { ok: false, reason: 'Cannot clear natural shore or central plaza.' };
      }
      return { ok: true };
    }

    if (cell.baseKind === 'city') {
      return { ok: false, reason: 'Central Tenochtitlan Plaza cannot be replaced.' };
    }
    if (cell.baseKind === 'shore' || cell.baseKind === 'spring') {
      return { ok: false, reason: 'Build on shallow Lake Texcoco tiles adjacent to the shore.' };
    }
    if (cell.baseKind === 'saltwater') {
      return { ok: false, reason: 'Deep eastern brackish saltwater is too deep for building. Build Salt Dikes on the golden line!' };
    }
    if (cell.kind === tool) {
      if (tool === 'causeway') {
        return { ok: true }; // Clicking existing causeway toggles drawbridge
      }
      return { ok: false, reason: 'Already built here.' };
    }

    const cost = TOOL_COSTS[tool];
    if (this.metrics.jade < cost) {
      return { ok: false, reason: `Need ${cost} Jade (you have ${this.metrics.jade}). Advance a season to earn more.` };
    }

    return { ok: true };
  }

  public applyTool(
    tool: ToolId,
    col: number,
    row: number,
  ): { changed: boolean; toggledBridge?: boolean; refund?: number; cost?: number; reason?: string } {
    const check = this.canPlace(tool, col, row);
    if (!check.ok) {
      return { changed: false, reason: check.reason };
    }

    const cell = this.grid[row][col];

    if (tool === 'clear') {
      const prevKind = cell.kind;
      const prevCost =
        prevKind === 'chinampa' ||
        prevKind === 'canal' ||
        prevKind === 'aqueduct' ||
        prevKind === 'dike' ||
        prevKind === 'causeway'
          ? TOOL_COSTS[prevKind]
          : 0;
      const refund = Math.floor(prevCost * 0.5);
      cell.kind = cell.baseKind;
      this.metrics.jade += refund;
      this.recomputeNetwork();
      return { changed: true, refund };
    }

    if (tool === 'causeway' && cell.kind === 'causeway') {
      cell.drawbridgeOpen = !cell.drawbridgeOpen;
      this.recomputeNetwork();
      return { changed: true, toggledBridge: true };
    }

    const cost = TOOL_COSTS[tool];
    this.metrics.jade -= cost;
    cell.kind = tool;
    if (tool === 'causeway') {
      cell.drawbridgeOpen = true;
    }

    this.recomputeNetwork();
    return { changed: true, cost };
  }

  public getSeasonTypeForNumber(seasonNum: number): SeasonType {
    if (seasonNum % 6 === 0) return 'major_flood';
    if (seasonNum % 3 === 0) return 'rainy';
    return 'dry';
  }

  public recomputeNetwork(surgeDepthOverride?: number): void {
    // 1. Reset derived cell flags
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const cell = this.grid[r][c];
        cell.salinized = false;
        cell.freshwaterReach = cell.baseKind === 'spring';
        cell.connectedCanal = false;
        cell.foodYield = 0;
      }
    }

    // 2. Freshwater Aqueduct BFS from western Highland Springs
    const aqQueue: Array<{ c: number; r: number }> = [];
    const aqVisited = new Set<string>();
    for (let r = 0; r < GRID_ROWS; r++) {
      if (this.grid[r][0].baseKind === 'spring') {
        aqQueue.push({ c: 0, r });
        aqVisited.add(`0,${r}`);
      }
    }

    let aqueductReachedCity = false;
    while (aqQueue.length > 0) {
      const cur = aqQueue.shift()!;
      for (const { dc, dr } of DIRS) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        const key = `${nc},${nr}`;
        if (!this.inBounds(nc, nr) || aqVisited.has(key)) continue;
        const next = this.grid[nr][nc];
        if (next.kind === 'aqueduct') {
          aqVisited.add(key);
          next.freshwaterReach = true;
          aqQueue.push({ c: nc, r: nr });
        } else if (next.kind === 'city') {
          aqueductReachedCity = true;
          next.freshwaterReach = true;
        }
      }
    }

    // Aqueducts also refresh immediately adjacent tiles
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (this.grid[r][c].kind === 'aqueduct' && this.grid[r][c].freshwaterReach) {
          for (const { dc, dr } of DIRS) {
            const nb = this.getCell(c + dc, r + dr);
            if (nb && nb.baseKind !== 'saltwater') {
              nb.freshwaterReach = true;
            }
          }
        }
      }
    }

    // 3. Saltwater intrusion BFS from eastern brackish lake (col 11..13)
    const maxSaltSteps =
      surgeDepthOverride !== undefined
        ? surgeDepthOverride
        : this.metrics.seasonType === 'major_flood'
          ? 4
          : this.metrics.seasonType === 'rainy'
            ? 3
            : 2;

    const saltDist: number[][] = Array.from({ length: GRID_ROWS }, () =>
      Array(GRID_COLS).fill(999),
    );
    const saltQueue: Array<{ c: number; r: number; d: number }> = [];

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 11; c < GRID_COLS; c++) {
        saltDist[r][c] = 0;
        saltQueue.push({ c, r, d: 0 });
      }
    }

    while (saltQueue.length > 0) {
      const cur = saltQueue.shift()!;
      if (cur.d >= maxSaltSteps) continue;
      for (const { dc, dr } of DIRS) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        if (!this.inBounds(nc, nr)) continue;
        const next = this.grid[nr][nc];
        // Dikes and western shore block saltwater intrusion
        if (next.kind === 'dike' || next.baseKind === 'shore' || next.baseKind === 'spring') {
          continue;
        }
        const stepCost = next.freshwaterReach ? 2 : 1;
        const nd = cur.d + stepCost;
        if (nd < saltDist[nr][nc] && nd <= maxSaltSteps) {
          saltDist[nr][nc] = nd;
          saltQueue.push({ c: nc, r: nr, d: nd });
        }
      }
    }

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 1; c <= DIKE_COL; c++) {
        const cell = this.grid[r][c];
        if (saltDist[r][c] <= maxSaltSteps && cell.kind !== 'dike' && cell.kind !== 'city') {
          cell.salinized = true;
        }
      }
    }

    // 4. Canoe Canal connectivity BFS from Central Plaza
    const canalQueue: Array<{ c: number; r: number }> = [];
    const canalParent = new Map<string, { c: number; r: number } | null>();

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (this.grid[r][c].kind === 'city') {
          const key = `${c},${r}`;
          canalParent.set(key, null);
          canalQueue.push({ c, r });
        }
      }
    }

    while (canalQueue.length > 0) {
      const cur = canalQueue.shift()!;
      for (const { dc, dr } of DIRS) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        const key = `${nc},${nr}`;
        if (!this.inBounds(nc, nr) || canalParent.has(key)) continue;
        const next = this.grid[nr][nc];
        const passable =
          next.kind === 'canal' || (next.kind === 'causeway' && next.drawbridgeOpen);
        if (passable) {
          next.connectedCanal = true;
          canalParent.set(key, { c: cur.c, r: cur.r });
          canalQueue.push({ c: nc, r: nr });
        }
      }
    }

    // 5. Causeway connectivity BFS from Western Mainland Shore to Central Plaza
    const cwQueue: Array<{ c: number; r: number }> = [];
    const cwVisited = new Set<string>();
    for (let r = 0; r < GRID_ROWS; r++) {
      if (this.grid[r][0].baseKind === 'shore' || this.grid[r][0].baseKind === 'spring') {
        cwQueue.push({ c: 0, r });
        cwVisited.add(`0,${r}`);
      }
    }
    let causewayConnected = false;
    while (cwQueue.length > 0) {
      const cur = cwQueue.shift()!;
      for (const { dc, dr } of DIRS) {
        const nc = cur.c + dc;
        const nr = cur.r + dr;
        const key = `${nc},${nr}`;
        if (!this.inBounds(nc, nr) || cwVisited.has(key)) continue;
        const next = this.grid[nr][nc];
        if (next.kind === 'causeway') {
          cwVisited.add(key);
          cwQueue.push({ c: nc, r: nr });
        } else if (next.kind === 'city') {
          causewayConnected = true;
        }
      }
    }

    // 6. Compute Chinampa Food Yields and Canoe Paths
    let totalFood = 0;
    let totalChinampas = 0;
    let connectedChinampas = 0;
    let salinizedCount = 0;
    const newPaths: CanoePath[] = [];
    let pathId = 1;

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const cell = this.grid[r][c];
        if (cell.kind !== 'chinampa') continue;
        totalChinampas++;

        if (cell.salinized) {
          cell.foodYield = 0;
          salinizedCount++;
          continue;
        }

        let adjConnectedCanals = 0;
        let adjAnyCanals = 0;
        let launchCanal: { c: number; r: number } | null = null;

        for (const { dc, dr } of DIRS) {
          const nb = this.getCell(c + dc, r + dr);
          if (!nb) continue;
          if (nb.kind === 'canal' || (nb.kind === 'causeway' && nb.drawbridgeOpen)) {
            adjAnyCanals++;
            if (nb.connectedCanal) {
              adjConnectedCanals++;
              if (!launchCanal) launchCanal = { c: nb.col, r: nb.row };
            }
          }
        }

        let yieldVal = 8; // Base maize/squash/amaranth yield with willow anchors
        if (adjConnectedCanals > 0) {
          connectedChinampas++;
          yieldVal += 4 + Math.min(2, adjConnectedCanals - 1) * 2;
        } else if (adjAnyCanals > 0) {
          yieldVal += 2;
        }
        if (cell.freshwaterReach) {
          yieldVal += 2;
        }

        cell.foodYield = yieldVal;
        totalFood += yieldVal;

        // Trace canoe path from launchCanal back to Central Plaza
        if (launchCanal && newPaths.length < 10) {
          const waypoints: Array<{ col: number; row: number }> = [];
          let curr: { c: number; r: number } | null = launchCanal;
          let safety = 0;
          while (curr && safety < 40) {
            waypoints.push({ col: curr.c, row: curr.r });
            const parent = canalParent.get(`${curr.c},${curr.r}`) ?? null;
            curr = parent;
            safety++;
          }
          if (waypoints.length >= 2) {
            newPaths.push({ id: pathId++, waypoints });
          }
        }
      }
    }

    // 7. Compute Dike Coverage, Freshwater Supply %, Flood Protection %
    let dikeCountOnLine = 0;
    let totalCanalCount = 0;
    let openDrawbridges = 0;
    for (let r = 0; r < GRID_ROWS; r++) {
      if (this.grid[r][DIKE_COL].kind === 'dike') {
        dikeCountOnLine++;
      }
      for (let c = 1; c < DIKE_COL; c++) {
        const k = this.grid[r][c].kind;
        if (k === 'canal') totalCanalCount++;
        if (k === 'causeway' && this.grid[r][c].drawbridgeOpen) openDrawbridges++;
      }
    }

    const dikeCoveragePct = Math.round((dikeCountOnLine / GRID_ROWS) * 100);
    const aqueductCount = Array.from(aqVisited).length - 2; // minus the 2 spring tiles
    const freshwaterBase = 40;
    const aqueductBonus = aqueductReachedCity ? 45 : Math.min(28, Math.max(0, aqueductCount) * 7);
    const canalFreshBonus = Math.min(15, totalCanalCount * 2);
    const saltPenalty = Math.min(20, salinizedCount * 5);
    const freshwaterPct = Math.max(
      15,
      Math.min(100, freshwaterBase + aqueductBonus + canalFreshBonus - saltPenalty),
    );

    const dikeFloodScore = Math.round(dikeCoveragePct * 0.65);
    const causewayDrainBonus = causewayConnected ? 15 : Math.min(10, openDrawbridges * 4);
    const canalDrainBonus = Math.min(15, totalCanalCount * 2);
    const floodProtectionPct = Math.max(
      10,
      Math.min(100, 15 + dikeFloodScore + causewayDrainBonus + canalDrainBonus),
    );

    const tradeBonus = causewayConnected ? 25 : 0;
    const jadeIncome = 24 + Math.floor(this.metrics.population / 10) + Math.floor(totalFood / 5) + tradeBonus;

    this.metrics.foodYield = totalFood;
    this.metrics.freshwaterPct = freshwaterPct;
    this.metrics.floodProtectionPct = floodProtectionPct;
    this.metrics.dikeCoveragePct = dikeCoveragePct;
    this.metrics.aqueductConnected = aqueductReachedCity;
    this.metrics.causewayConnected = causewayConnected;
    this.metrics.salinizedCount = salinizedCount;
    this.metrics.connectedChinampas = connectedChinampas;
    this.metrics.totalChinampas = totalChinampas;
    this.metrics.jadeIncome = jadeIncome;
    this.metrics.score =
      this.metrics.population +
      totalFood * 3 +
      freshwaterPct * 2 +
      floodProtectionPct * 2 +
      (this.metrics.survivedFloodSurge ? 200 : 0);
    this.canoePaths = newPaths;
  }

  public advanceSeason(): SeasonReport {
    const currentNum = this.metrics.seasonNumber;
    const currentType = this.getSeasonTypeForNumber(currentNum);
    this.metrics.seasonType = currentType;

    // Recompute under current season's surge pressure
    this.recomputeNetwork();

    const foodProduced = this.metrics.foodYield;
    const floodSurged = currentType === 'rainy' || currentType === 'major_flood';
    const requiredProtection = currentType === 'major_flood' ? 70 : 60;
    const floodBlocked = !floodSurged || this.metrics.floodProtectionPct >= requiredProtection;

    let popDelta = 0;
    // Food + water drive population growth
    const foodNeeded = Math.round(this.metrics.population * 0.22);
    if (foodProduced >= foodNeeded && this.metrics.freshwaterPct >= 55) {
      popDelta += Math.min(45, 14 + Math.floor((foodProduced - foodNeeded) * 0.65));
      if (this.metrics.aqueductConnected) popDelta += 12;
      if (this.metrics.causewayConnected) popDelta += 8;
    } else if (foodProduced >= Math.floor(foodNeeded * 0.6)) {
      popDelta += 6;
    } else {
      popDelta -= 12;
    }

    let summary = '';
    if (floodSurged) {
      if (floodBlocked) {
        this.metrics.survivedFloodSurge = true;
        popDelta += 15;
        summary = `Your dikes & canals held back the ${
          currentType === 'major_flood' ? 'Major Flood Surge' : 'Rainy Season Surge'
        }! +${foodProduced} Food harvested.`;
      } else {
        const deficit = requiredProtection - this.metrics.floodProtectionPct;
        const dmg = Math.min(45, Math.max(15, Math.round(deficit * 0.8)));
        this.metrics.floodDamage = Math.min(100, this.metrics.floodDamage + dmg);
        popDelta -= Math.round(dmg * 0.6);
        summary = `Brackish floodwaters breached the eastern basin! Build Saltwater Dikes on the golden line to reach ${requiredProtection}%+ Flood Guard.`;
      }
    } else {
      summary = `Canoes delivered ${foodProduced} Food from ${this.metrics.connectedChinampas} connected Chinampas. Earned +${this.metrics.jadeIncome} Jade.`;
    }

    const jadeEarned = this.metrics.jadeIncome;
    this.metrics.jade += jadeEarned;
    this.metrics.population = Math.max(0, this.metrics.population + popDelta);

    // Advance to next season
    this.metrics.seasonNumber = currentNum + 1;
    this.metrics.seasonType = this.getSeasonTypeForNumber(this.metrics.seasonNumber);
    this.recomputeNetwork();

    // Check victory / defeat
    if (!this.sandboxAfterWin && this.outcome === 'none') {
      if (
        this.metrics.population >= GOAL_POP &&
        this.metrics.foodYield >= GOAL_FOOD &&
        this.metrics.freshwaterPct >= GOAL_WATER &&
        this.metrics.survivedFloodSurge
      ) {
        this.outcome = 'victory';
      } else if (this.metrics.population <= 0 || this.metrics.floodDamage >= 100) {
        this.outcome = 'defeat';
      }
    }

    const title =
      currentType === 'major_flood'
        ? floodBlocked
          ? 'Major Flood Surge Defeated!'
          : 'Major Flood Surge Strike!'
        : currentType === 'rainy'
          ? floodBlocked
            ? 'Rainy Season Weathered!'
            : 'Rainy Season Flood Warning!'
          : `Season ${currentNum} Harvest Complete`;

    return {
      seasonNumber: currentNum,
      seasonType: currentType,
      title,
      summary,
      foodProduced,
      jadeEarned,
      popDelta,
      floodSurged,
      floodBlocked,
      salinizedNow: this.metrics.salinizedCount,
    };
  }
}
