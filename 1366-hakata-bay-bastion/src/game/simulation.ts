import EventEmitter from 'eventemitter3';
import {
  BASE_QUARRY_INCOME,
  BASE_REPAIR_COST,
  BASE_WALL_COST,
  BASE_WALL_HP,
  BUILD_PHASE_DURATION,
  CLANS,
  EDU_POPUPS,
  GRID_COLS,
  GRID_ROWS,
  SECTORS,
  TUTORIAL_STEPS,
  UPGRADES,
  WALL_UPKEEP_PER_TILE,
  WAVES,
} from '../data/campaignData';
import type {
  ClanDef,
  ClanId,
  ClanRuntime,
  EduPopup,
  FleetShip,
  GameStateSnapshot,
  GridTile,
  ScreenState,
  SectorDef,
  SectorId,
  SectorRuntime,
  TideState,
  TileTerrain,
  ToolMode,
  UpgradeId,
  WaveDef,
} from '../types';

export interface SimEvents {
  stateChanged: (state: GameStateSnapshot) => void;
  tileChanged: (tile: GridTile, reason: 'build' | 'repair' | 'damage' | 'destroy' | 'upgrade') => void;
  clanMoved: (clanId: ClanId, sectorId: SectorId) => void;
  waveStarted: (wave: WaveDef) => void;
  waveCleared: (wave: WaveDef, bonusStone: number, earnedMedal: boolean) => void;
  shipSpawned: (ship: FleetShip) => void;
  shipDestroyed: (ship: FleetShip) => void;
  shipImpact: (ship: FleetShip, hitWall: boolean, tile: GridTile) => void;
  arrowFired: (fromCol: number, fromRow: number, ship: FleetShip, clanId: ClanId) => void;
  cartDispatched: (fromCol: number, fromRow: number, toCol: number, toRow: number, amount: number) => void;
  tideChanged: (tide: TideState) => void;
  sectorFortified: (sector: SectorDef) => void;
  eduPopup: (popup: EduPopup) => void;
  toast: (message: string, tone?: 'info' | 'good' | 'warn') => void;
  gameOver: (victory: boolean, state: GameStateSnapshot) => void;
}

export class HakataSimulation extends EventEmitter<SimEvents> {
  public screen: ScreenState = 'title';
  public tiles: GridTile[][] = [];
  public sectors: Record<SectorId, SectorRuntime> = {} as Record<SectorId, SectorRuntime>;
  public clans: Record<ClanId, ClanRuntime> = {} as Record<ClanId, ClanRuntime>;
  public ships: FleetShip[] = [];
  public upgrades: Record<UpgradeId, number> = { masonry: 0, beacons: 0, roads: 0 };

  public score = 0;
  public lives = 100; // Coastal Integrity %
  public year = 1274;
  public waveIndex = 0; // 0-based into WAVES
  public phase: 'build' | 'combat' = 'build';
  public phaseTimer = BUILD_PHASE_DURATION;

  public stone = 100;
  public stoneIncome = 0;
  public stoneUpkeep = 0;
  public netStoneRate = 0;
  public patrolCoverage = 0;

  public medals = 0;
  public totalMedalsEarned = 0;
  public tide: TideState = 'calm';
  public tideTimer = 0;
  public shipsRepelled = 0;

  public selectedTool: ToolMode = 'build';
  public selectedClanId: ClanId | null = null;
  public activeSector: SectorId = 'imazu';
  public paused = false;

  // Interactive tutorial & educational popups
  public tutorialActive = true;
  public tutorialStepIndex = 0;
  private seenPopups = new Set<string>();
  public activePopup: EduPopup | null = null;

  // Internal wave spawning & ambient timers
  private nextShipId = 1;
  private shipsToSpawn = 0;
  private spawnTimer = 0;
  private waveElapsed = 0;
  private waveRoughTideTriggered = false;
  private waveStartLives = 100;
  private cartVisualTimer = 0;
  private stateEmitAccum = 0;
  private deterministicSeed = 1274;

  constructor() {
    super();
    this.initGridAndState();
  }

  private nextRand(): number {
    // Simple deterministic LCG so sim() runs repeatably
    this.deterministicSeed = (this.deterministicSeed * 1664525 + 1013904223) >>> 0;
    return this.deterministicSeed / 0xffffffff;
  }

  public initGridAndState(): void {
    this.tiles = [];
    this.ships = [];
    this.upgrades = { masonry: 0, beacons: 0, roads: 0 };
    this.score = 0;
    this.lives = 100;
    this.year = 1274;
    this.waveIndex = 0;
    this.phase = 'build';
    this.phaseTimer = BUILD_PHASE_DURATION;
    this.stone = 100;
    this.medals = 0;
    this.totalMedalsEarned = 0;
    this.tide = 'calm';
    this.tideTimer = 0;
    this.shipsRepelled = 0;
    this.selectedTool = 'build';
    this.selectedClanId = null;
    this.activeSector = 'imazu';
    this.paused = false;
    this.tutorialActive = true;
    this.tutorialStepIndex = 0;
    this.seenPopups.clear();
    this.activePopup = null;
    this.nextShipId = 1;
    this.shipsToSpawn = 0;
    this.spawnTimer = 0;
    this.waveElapsed = 0;
    this.waveRoughTideTriggered = false;
    this.cartVisualTimer = 0;
    this.deterministicSeed = 1274;

    // Build 14x9 coastal map grid
    for (let row = 0; row < GRID_ROWS; row++) {
      const rowArr: GridTile[] = [];
      for (let col = 0; col < GRID_COLS; col++) {
        const sector = this.getSectorDefForCol(col);
        const beachRow = sector.beachRows[col] ?? 5;
        let terrain: TileTerrain;
        if (col === sector.quarryCol && row === sector.quarryRow) {
          terrain = 'quarry';
        } else if (row === beachRow) {
          terrain = 'beach';
        } else if (row === beachRow - 1) {
          terrain = 'shoal';
        } else if (row < beachRow - 1) {
          terrain = 'sea';
        } else {
          terrain = 'inland';
        }

        rowArr.push({
          col,
          row,
          terrain,
          sectorId: sector.id,
          hasWall: false,
          wallHp: 0,
          wallMaxHp: BASE_WALL_HP,
          wallLevel: 0,
          quarryBoostTimer: 0,
        });
      }
      this.tiles.push(rowArr);
    }

    // Init sectors
    for (const sec of SECTORS) {
      const totalBeaches = Object.keys(sec.beachRows).length;
      this.sectors[sec.id] = {
        id: sec.id,
        fortified: false,
        medalAwarded: false,
        sealedCount: 0,
        totalBeaches,
        patrolStrength: 0,
        incomingThreat: false,
      };
    }

    // Init clans (unassigned at start so player assigns first clan in tutorial, or Otomo/Shimazu ready in reserve)
    for (const clan of CLANS) {
      this.clans[clan.id] = {
        id: clan.id,
        sectorId: null,
        marchTimer: 0,
        fireCooldown: 0,
      };
    }

    this.recomputeLogistics();
    this.refreshIncomingThreatMarkers();
  }

  public startNewCampaign(skipTutorial = false): void {
    this.initGridAndState();
    this.screen = 'playing';
    this.tutorialActive = !skipTutorial;
    this.tutorialStepIndex = 0;
    this.emitState();
  }

  public skipTutorial(): void {
    if (!this.tutorialActive) return;
    this.tutorialActive = false;
    // Ensure at least Shoni clan is ready if player skips immediately
    this.emitState();
  }

  public dismissPopup(): void {
    this.activePopup = null;
    this.emitState();
  }

  public setTool(tool: ToolMode): void {
    this.selectedTool = tool;
    if (tool !== 'assign') {
      this.selectedClanId = null;
    }
    this.emitState();
  }

  public selectClan(clanId: ClanId): void {
    if (this.selectedClanId === clanId && this.selectedTool === 'assign') {
      this.selectedClanId = null;
      this.selectedTool = 'build';
    } else {
      this.selectedClanId = clanId;
      this.selectedTool = 'assign';
    }
    this.emitState();
  }

  public getSectorDef(id: SectorId): SectorDef {
    return SECTORS.find((s) => s.id === id) ?? SECTORS[0];
  }

  public getSectorDefForCol(col: number): SectorDef {
    return SECTORS.find((s) => col >= s.startCol && col <= s.endCol) ?? SECTORS[0];
  }

  public getClanDef(id: ClanId): ClanDef {
    return CLANS.find((c) => c.id === id) ?? CLANS[0];
  }

  public getClansInSector(sectorId: SectorId): ClanDef[] {
    const out: ClanDef[] = [];
    for (const c of CLANS) {
      const rt = this.clans[c.id];
      if (rt.sectorId === sectorId && rt.marchTimer <= 0) {
        out.push(c);
      }
    }
    return out;
  }

  public getWallCostForSector(sectorId: SectorId): number {
    const clans = this.getClansInSector(sectorId);
    let mult = 1.0;
    for (const c of clans) {
      mult = Math.min(mult, c.costMultiplier);
    }
    return Math.round(BASE_WALL_COST * mult);
  }

  public getWallMaxHp(): number {
    return Math.round(BASE_WALL_HP * (1 + this.upgrades.masonry * 0.35));
  }

  public getTile(col: number, row: number): GridTile | null {
    if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) return null;
    return this.tiles[row][col];
  }

  public getCurrentWave(): WaveDef {
    return WAVES[Math.min(this.waveIndex, WAVES.length - 1)];
  }

  public interactTile(col: number, row: number): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const tile = this.getTile(col, row);
    if (!tile) return false;
    this.activeSector = tile.sectorId;

    // 1. If assigning a clan, tapping anywhere in a sector assigns the clan there
    if (this.selectedTool === 'assign' && this.selectedClanId) {
      return this.assignClanToSector(this.selectedClanId, tile.sectorId);
    }

    // 2. Tapping a quarry node rushes an express stone cart!
    if (tile.terrain === 'quarry') {
      if (tile.quarryBoostTimer > 0) {
        this.emit('toast', `Quarry cart reloading (${Math.ceil(tile.quarryBoostTimer)}s)`, 'info');
        return false;
      }
      const bonus = Math.round(18 * (1 + this.upgrades.roads * 0.25));
      this.stone += bonus;
      tile.quarryBoostTimer = 8.5;
      const sec = this.getSectorDef(tile.sectorId);
      const targetCol = Math.round(sec.bannerCol);
      const targetRow = sec.beachRows[targetCol] ?? 5;
      this.emit('cartDispatched', tile.col, tile.row, targetCol, targetRow, bonus);
      this.emit('toast', `+${bonus} Quarry Stone delivered to ${sec.name}!`, 'good');

      if (this.tutorialActive && this.tutorialStepIndex === 2) {
        this.tutorialStepIndex = 3;
      }
      this.emitState();
      return true;
    }

    // 3. Beach tile interactions: build or repair
    if (tile.terrain === 'beach') {
      if (!tile.hasWall) {
        return this.buildWallAt(tile);
      } else if (tile.wallHp < tile.wallMaxHp) {
        return this.repairWallAt(tile);
      } else {
        this.emit('toast', 'Wall segment is already at full strength.', 'info');
        return false;
      }
    }

    return false;
  }

  public buildWallAt(tile: GridTile): boolean {
    if (tile.terrain !== 'beach' || tile.hasWall) return false;
    const cost = this.getWallCostForSector(tile.sectorId);
    if (this.stone < cost) {
      this.emit('toast', `Need ${cost} Quarry Stone (tap a Quarry for a rush cart!)`, 'warn');
      return false;
    }

    this.stone -= cost;
    tile.hasWall = true;
    tile.wallMaxHp = this.getWallMaxHp();
    tile.wallHp = tile.wallMaxHp;
    tile.wallLevel = this.upgrades.masonry;
    this.score += 35;

    this.emit('tileChanged', tile, 'build');
    this.recomputeLogistics();
    this.checkSectorFortification(tile.sectorId);

    // Tutorial progression: Step 0 -> Step 1 when first wall is built
    if (this.tutorialActive && this.tutorialStepIndex === 0) {
      this.tutorialStepIndex = 1;
    }

    // Check unpatrolled wall educational tip (after tutorial completes)
    if (
      !this.tutorialActive &&
      this.getClansInSector(tile.sectorId).length === 0 &&
      !this.seenPopups.has('logistics_tip') &&
      this.getTotalWallsBuilt() >= 5
    ) {
      this.triggerEduPopup('logistics_tip');
    }

    this.emitState();
    return true;
  }

  public repairWallAt(tile: GridTile): boolean {
    if (!tile.hasWall || tile.wallHp >= tile.wallMaxHp) return false;
    const cost = BASE_REPAIR_COST;
    if (this.stone < cost) {
      this.emit('toast', `Need ${cost} Quarry Stone to repair.`, 'warn');
      return false;
    }
    this.stone -= cost;
    const clans = this.getClansInSector(tile.sectorId);
    let repairMult = 1.0;
    for (const c of clans) {
      repairMult = Math.max(repairMult, c.repairMultiplier);
    }
    const heal = Math.round(tile.wallMaxHp * 0.5 * repairMult);
    tile.wallHp = Math.min(tile.wallMaxHp, tile.wallHp + heal);
    this.score += 15;
    this.emit('tileChanged', tile, 'repair');
    this.emitState();
    return true;
  }

  public assignClanToSector(clanId: ClanId, sectorId: SectorId): boolean {
    const rt = this.clans[clanId];
    const def = this.getClanDef(clanId);
    const sec = this.getSectorDef(sectorId);
    const wasNull = rt.sectorId === null;
    if (rt.sectorId === sectorId && rt.marchTimer <= 0) {
      this.selectedClanId = null;
      this.selectedTool = 'build';
      this.emitState();
      return false;
    }

    rt.sectorId = sectorId;
    // First deployment is instant so onboarding feels crisp; redeployment marches quickly along coastal road
    rt.marchTimer = wasNull ? 0 : Math.max(0.8, 2.2 - this.upgrades.roads * 0.45);
    this.selectedClanId = null;
    this.selectedTool = 'build';

    this.recomputeLogistics();
    this.emit('clanMoved', clanId, sectorId);
    this.emit('toast', `${def.name} garrisoned at ${sec.name}!`, 'good');

    if (this.tutorialActive && this.tutorialStepIndex === 1) {
      this.tutorialStepIndex = 2;
    }

    this.emitState();
    return true;
  }

  public purchaseUpgrade(upgradeId: UpgradeId): boolean {
    if (this.screen !== 'playing') return false;
    const def = UPGRADES.find((u) => u.id === upgradeId);
    if (!def) return false;
    const curLevel = this.upgrades[upgradeId];
    if (curLevel >= def.maxLevel) return false;
    const cost = def.baseMedalCost;
    if (this.medals < cost) {
      this.emit('toast', `Need ${cost} Sector Defense Medal.`, 'warn');
      return false;
    }

    this.medals -= cost;
    this.upgrades[upgradeId] = curLevel + 1;
    this.score += 120;

    if (upgradeId === 'masonry') {
      const newMax = this.getWallMaxHp();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.tiles[r][c];
          if (t.hasWall) {
            const hpDelta = newMax - t.wallMaxHp;
            t.wallMaxHp = newMax;
            t.wallHp = Math.min(newMax, t.wallHp + Math.max(0, hpDelta));
            t.wallLevel = this.upgrades.masonry;
            this.emit('tileChanged', t, 'upgrade');
          }
        }
      }
    }

    this.recomputeLogistics();
    this.emit('toast', `${def.name} upgraded to Lv.${this.upgrades[upgradeId]}!`, 'good');
    this.emitState();
    return true;
  }

  public launchWaveEarly(): boolean {
    if (this.screen !== 'playing' || this.phase !== 'build') return false;
    if (this.tutorialActive && this.tutorialStepIndex < 3) {
      this.tutorialActive = false;
    } else if (this.tutorialActive && this.tutorialStepIndex === 3) {
      this.tutorialActive = false;
    }
    const bonusStone = Math.min(25, Math.max(5, Math.round(this.phaseTimer * 0.8)));
    this.stone += bonusStone;
    this.startCombatWave();
    this.emit('toast', `War drums sounded! +${bonusStone} early-readiness Stone.`, 'good');
    return true;
  }

  private startCombatWave(): void {
    const wave = this.getCurrentWave();
    this.phase = 'combat';
    this.year = wave.year;
    this.shipsToSpawn = wave.shipCount;
    this.spawnTimer = 0.6;
    this.waveElapsed = 0;
    this.waveRoughTideTriggered = false;
    this.waveStartLives = this.lives;
    this.refreshIncomingThreatMarkers();
    this.emit('waveStarted', wave);
    this.emitState();
  }

  private checkSectorFortification(sectorId: SectorId): void {
    const secDef = this.getSectorDef(sectorId);
    const secRt = this.sectors[sectorId];
    let sealed = 0;
    let total = 0;
    for (const [colStr, row] of Object.entries(secDef.beachRows)) {
      total++;
      const tile = this.getTile(Number(colStr), row);
      if (tile?.hasWall) sealed++;
    }
    secRt.sealedCount = sealed;
    secRt.totalBeaches = total;
    secRt.fortified = sealed === total && total > 0;

    if (secRt.fortified && !secRt.medalAwarded) {
      secRt.medalAwarded = true;
      this.medals += 1;
      this.totalMedalsEarned += 1;
      this.score += 200;
      this.emit('sectorFortified', secDef);
      this.emit('toast', `${secDef.name} sealed! +1 Sector Defense Medal!`, 'good');

      if (!this.seenPopups.has('sector_fortified')) {
        this.triggerEduPopup('sector_fortified');
      } else if (!this.seenPopups.has('armory_unlock')) {
        this.triggerEduPopup('armory_unlock');
      }
    }
  }

  private triggerEduPopup(popupId: string): void {
    if (this.seenPopups.has(popupId)) return;
    const popup = EDU_POPUPS[popupId];
    if (!popup) return;
    this.seenPopups.add(popupId);
    this.activePopup = popup;
    this.emit('eduPopup', popup);
    this.emitState();
  }

  private refreshIncomingThreatMarkers(): void {
    const wave = this.getCurrentWave();
    for (const sec of SECTORS) {
      this.sectors[sec.id].incomingThreat = wave.targetSectors.includes(sec.id);
    }
  }

  public getTotalWallsBuilt(): number {
    let count = 0;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        if (this.tiles[r][c].hasWall) count++;
      }
    }
    return count;
  }

  public getTotalBeaches(): number {
    let count = 0;
    for (const sec of SECTORS) {
      count += Object.keys(sec.beachRows).length;
    }
    return count;
  }

  public recomputeLogistics(): void {
    const roadMult = 1 + this.upgrades.roads * 0.3;
    const beaconMult = 1 + this.upgrades.beacons * 0.2;

    this.stoneIncome = Number((SECTORS.length * BASE_QUARRY_INCOME * roadMult).toFixed(1));
    const walls = this.getTotalWallsBuilt();
    this.stoneUpkeep = Number((walls * WALL_UPKEEP_PER_TILE).toFixed(1));
    this.netStoneRate = Number(Math.max(1.0, this.stoneIncome - this.stoneUpkeep).toFixed(1));

    let coveredWalls = 0;
    let totalWalls = 0;

    for (const sec of SECTORS) {
      const rt = this.sectors[sec.id];
      const stationed = this.getClansInSector(sec.id);
      let patrolPower = 0;
      for (const c of stationed) {
        patrolPower += 65 * c.patrolBonus * beaconMult;
      }
      rt.patrolStrength = Math.min(100, Math.round(patrolPower));

      let sealed = 0;
      for (const [colStr, row] of Object.entries(sec.beachRows)) {
        const tile = this.getTile(Number(colStr), row);
        if (tile?.hasWall) {
          sealed++;
          totalWalls++;
          if (rt.patrolStrength > 0) coveredWalls++;
        }
      }
      rt.sealedCount = sealed;
      rt.fortified = sealed === rt.totalBeaches && rt.totalBeaches > 0;
    }

    if (totalWalls === 0) {
      const assignedClans = CLANS.filter((c) => this.clans[c.id].sectorId !== null).length;
      this.patrolCoverage = Math.min(100, assignedClans * 34);
    } else {
      this.patrolCoverage = Math.round((coveredWalls / totalWalls) * 100);
    }
  }

  public step(dt: number): void {
    if (this.screen !== 'playing' || this.paused) return;
    const clampedDt = Math.min(dt, 0.1);

    // 1. Stone logistics production (always active so player never soft-locks)
    this.stone = Math.min(999, this.stone + this.netStoneRate * clampedDt);

    // 2. Quarry boost cooldowns & periodic supply cart visuals
    for (const sec of SECTORS) {
      const qTile = this.getTile(sec.quarryCol, sec.quarryRow);
      if (qTile && qTile.quarryBoostTimer > 0) {
        qTile.quarryBoostTimer = Math.max(0, qTile.quarryBoostTimer - clampedDt);
      }
    }

    this.cartVisualTimer += clampedDt;
    if (this.cartVisualTimer >= 4.2) {
      this.cartVisualTimer = 0;
      const sec = SECTORS[Math.floor(this.nextRand() * SECTORS.length)];
      const targetCol = Math.round(sec.bannerCol);
      const targetRow = sec.beachRows[targetCol] ?? 5;
      this.emit('cartDispatched', sec.quarryCol, sec.quarryRow, targetCol, targetRow, 0);
    }

    // 3. Clan marching & arrow volleys
    for (const clan of CLANS) {
      const rt = this.clans[clan.id];
      if (rt.marchTimer > 0) {
        rt.marchTimer = Math.max(0, rt.marchTimer - clampedDt);
        if (rt.marchTimer === 0) {
          this.recomputeLogistics();
        }
      }
      if (rt.fireCooldown > 0) {
        rt.fireCooldown = Math.max(0, rt.fireCooldown - clampedDt);
      }
      if (rt.sectorId && rt.marchTimer <= 0 && rt.fireCooldown <= 0 && this.ships.length > 0) {
        this.tryClanFireArrow(clan, rt);
      }
    }

    // 4. Tide timer decay
    if (this.tide === 'rough' && this.tideTimer > 0) {
      this.tideTimer -= clampedDt;
      if (this.tideTimer <= 0) {
        this.tide = 'calm';
        this.tideTimer = 0;
        this.emit('tideChanged', 'calm');
      }
    }

    // 5. Phase progression (Build countdown vs Combat wave)
    if (this.phase === 'build') {
      // Pause countdown during interactive tutorial steps 0..2 so K-12 learners can read calmly
      const holdForTutorial = this.tutorialActive && this.tutorialStepIndex < 3;
      if (!holdForTutorial && !this.activePopup) {
        this.phaseTimer -= clampedDt;
        if (this.phaseTimer <= 0) {
          this.tutorialActive = false;
          this.startCombatWave();
        }
      }
    } else if (this.phase === 'combat') {
      this.stepCombatWave(clampedDt);
    }

    this.stateEmitAccum += clampedDt;
    if (this.stateEmitAccum >= 0.15) {
      this.stateEmitAccum = 0;
      this.emitState();
    }
  }

  private tryClanFireArrow(clan: ClanDef, rt: ClanRuntime): void {
    if (!rt.sectorId) return;
    const beaconLvl = this.upgrades.beacons;
    // Find closest active ship in clan's sector (or adjacent sector if beacons >= 2)
    let bestShip: FleetShip | null = null;
    let bestY = -999;

    const secOrder: SectorId[] = ['imazu', 'meinohama', 'hakozaki', 'kashii'];
    const myIdx = secOrder.indexOf(rt.sectorId);

    for (const ship of this.ships) {
      if (ship.state === 'sinking' || ship.y < 0.15) continue;
      const shipIdx = secOrder.indexOf(ship.sectorId);
      const distSec = Math.abs(shipIdx - myIdx);
      const canReach = distSec === 0 || (beaconLvl >= 2 && distSec === 1);
      if (canReach && ship.y > bestY) {
        bestY = ship.y;
        bestShip = ship;
      }
    }

    if (!bestShip) return;

    const dmg = Math.round(clan.arrowDamage * (1 + beaconLvl * 0.25));
    bestShip.hp -= dmg;
    bestShip.hitFlash = 0.16;
    rt.fireCooldown = clan.arrowCooldown / (1 + beaconLvl * 0.14);

    const secDef = this.getSectorDef(rt.sectorId);
    const fromCol = secDef.bannerCol;
    const fromRow = (secDef.beachRows[Math.round(fromCol)] ?? 5) + 0.35;
    this.emit('arrowFired', fromCol, fromRow, bestShip, clan.id);

    if (bestShip.hp <= 0) {
      bestShip.state = 'sinking';
      this.shipsRepelled += 1;
      this.score += bestShip.isHeavy ? 95 : 60;
      this.stone = Math.min(999, this.stone + 6);
      this.emit('shipDestroyed', bestShip);
    }
  }

  private stepCombatWave(dt: number): void {
    const wave = this.getCurrentWave();
    this.waveElapsed += dt;

    // Trigger scripted Rough Tide event
    if (wave.hasRoughTide && !this.waveRoughTideTriggered && this.waveElapsed >= wave.roughTideDelay) {
      this.waveRoughTideTriggered = true;
      this.tide = 'rough';
      this.tideTimer = 11.5;
      this.emit('tideChanged', 'rough');
      this.emit('toast', 'Rough Tides! Enemy ships slowed by 45%!', 'good');
      if (!this.seenPopups.has('rough_tide')) {
        this.triggerEduPopup('rough_tide');
      }
    }

    // Spawn ships
    if (this.shipsToSpawn > 0) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        this.spawnWaveShip(wave);
        this.shipsToSpawn--;
        this.spawnTimer = wave.spawnInterval;
      }
    }

    // Update active ships
    const tideSpeedMult = this.tide === 'rough' ? 0.55 : 1.0;

    for (let i = this.ships.length - 1; i >= 0; i--) {
      const ship = this.ships[i];
      if (ship.hitFlash > 0) ship.hitFlash = Math.max(0, ship.hitFlash - dt);

      if (ship.state === 'sinking') {
        this.ships.splice(i, 1);
        continue;
      }

      const stopY = ship.targetRow - 0.62;
      if (ship.state === 'approaching') {
        const shoalFactor = ship.y >= ship.targetRow - 1.5 && this.tide === 'rough' ? 0.8 : 1.0;
        ship.y += ship.speed * tideSpeedMult * shoalFactor * dt;
        if (ship.y >= stopY) {
          ship.y = stopY;
          ship.state = 'engaging';
          ship.attackCooldown = 0.25;
        }
      } else if (ship.state === 'engaging') {
        ship.attackCooldown -= dt;
        if (ship.attackCooldown <= 0) {
          ship.attackCooldown = 1.45;
          const tile = this.getTile(ship.targetCol, ship.targetRow);
          if (tile) {
            this.resolveShipAttack(ship, tile);
          }
        }
      }
    }

    // Check wave completion
    if (this.shipsToSpawn === 0 && this.ships.length === 0 && this.screen === 'playing') {
      this.completeCurrentWave(wave);
    }
  }

  private spawnWaveShip(wave: WaveDef): void {
    const sectorId = wave.targetSectors[Math.floor(this.nextRand() * wave.targetSectors.length)];
    const secDef = this.getSectorDef(sectorId);
    const cols = Object.keys(secDef.beachRows).map(Number);
    const targetCol = cols[Math.floor(this.nextRand() * cols.length)];
    const targetRow = secDef.beachRows[targetCol];
    const isHeavy = wave.waveNumber >= 4 && this.nextRand() < 0.35;
    const maxHp = Math.round(wave.shipHp * (isHeavy ? 1.4 : 1.0));

    const ship: FleetShip = {
      id: this.nextShipId++,
      sectorId,
      targetCol,
      targetRow,
      x: targetCol + (this.nextRand() - 0.5) * 0.28,
      y: -0.35,
      hp: maxHp,
      maxHp,
      speed: wave.shipSpeed * (isHeavy ? 0.85 : 1.0),
      damage: Math.round(wave.shipDamage * (isHeavy ? 1.3 : 1.0)),
      isHeavy,
      attackCooldown: 0,
      state: 'approaching',
      hitFlash: 0,
    };

    this.ships.push(ship);
    this.emit('shipSpawned', ship);
  }

  private resolveShipAttack(ship: FleetShip, tile: GridTile): void {
    const clans = this.getClansInSector(tile.sectorId);
    let dmgReduction = 0;
    for (const c of clans) {
      dmgReduction = Math.max(dmgReduction, c.damageReduction);
    }

    if (tile.hasWall) {
      // Wall blocks landing! Also deals passive counter-damage from garrisoned battlements
      const wallDmg = Math.max(4, Math.round(ship.damage * (1 - dmgReduction)));
      tile.wallHp -= wallDmg;
      this.emit('shipImpact', ship, true, tile);

      // Even without a clan, stone battlements repel ships slowly; with a clan, much faster
      const counterDmg = clans.length > 0 ? 18 : 8;
      ship.hp -= counterDmg;
      ship.hitFlash = 0.14;

      if (tile.wallHp <= 0) {
        tile.hasWall = false;
        tile.wallHp = 0;
        this.recomputeLogistics();
        this.emit('tileChanged', tile, 'destroy');
        this.emit('toast', `Wall breached in ${this.getSectorDef(tile.sectorId).name}! Rebuild quickly!`, 'warn');
      } else {
        this.emit('tileChanged', tile, 'damage');
      }

      if (ship.hp <= 0) {
        ship.state = 'sinking';
        this.shipsRepelled += 1;
        this.score += ship.isHeavy ? 95 : 60;
        this.emit('shipDestroyed', ship);
      }
    } else {
      // Unsealed beach — raiders land and damage Coastal Integrity!
      const coastDmg = Math.max(5, Math.round(ship.damage * 0.65 * (1 - dmgReduction * 0.5)));
      this.lives = Math.max(0, this.lives - coastDmg);
      this.emit('shipImpact', ship, false, tile);

      // Ship takes militia attrition and withdraws after raiding
      ship.hp -= 24;
      ship.hitFlash = 0.14;
      if (ship.hp <= 0) {
        ship.state = 'sinking';
        this.shipsRepelled += 1;
        this.emit('shipDestroyed', ship);
      }

      if (this.lives <= 0) {
        this.screen = 'gameover';
        this.emitState();
        this.emit('gameOver', false, this.getSnapshot());
      }
    }
  }

  private completeCurrentWave(wave: WaveDef): void {
    const cleanDefense = this.lives >= this.waveStartLives;
    const earnedMedal = cleanDefense || wave.waveNumber % 2 === 0;
    const bonusStone = 35 + wave.waveNumber * 8;

    this.stone = Math.min(999, this.stone + bonusStone);
    this.score += 180 + (cleanDefense ? 100 : 0);
    if (earnedMedal) {
      this.medals += 1;
      this.totalMedalsEarned += 1;
    }

    this.emit('waveCleared', wave, bonusStone, earnedMedal);

    if (this.waveIndex >= WAVES.length - 1) {
      // Campaign Victory (1281 Koan Great Fleet repelled!)
      this.screen = 'victory';
      this.score += this.lives * 5 + this.getTotalWallsBuilt() * 25;
      this.emitState();
      this.emit('gameOver', true, this.getSnapshot());
      return;
    }

    // Advance to next year's build phase
    this.waveIndex += 1;
    const nextWave = this.getCurrentWave();
    this.year = nextWave.year;
    this.phase = 'build';
    this.phaseTimer = BUILD_PHASE_DURATION;
    this.refreshIncomingThreatMarkers();

    if (earnedMedal && !this.seenPopups.has('armory_unlock')) {
      this.triggerEduPopup('armory_unlock');
    }

    this.emitState();
  }

  public getSnapshot(): GameStateSnapshot {
    const wallsBuilt = this.getTotalWallsBuilt();
    const sectorsFortified = SECTORS.filter((s) => this.sectors[s.id].fortified).length;
    return {
      screen: this.screen,
      score: this.score,
      lives: this.lives,
      year: this.year,
      wave: this.waveIndex + 1,
      totalWaves: WAVES.length,
      phase: this.phase,
      phaseTimer: Math.max(0, Math.ceil(this.phaseTimer)),
      stone: Math.floor(this.stone),
      stoneIncome: this.stoneIncome,
      stoneUpkeep: this.stoneUpkeep,
      netStoneRate: this.netStoneRate,
      patrolCoverage: this.patrolCoverage,
      medals: this.medals,
      totalMedalsEarned: this.totalMedalsEarned,
      tide: this.tide,
      tideTimer: Math.max(0, Math.ceil(this.tideTimer)),
      wallsBuilt,
      totalBeaches: this.getTotalBeaches(),
      sectorsFortified,
      shipsRepelled: this.shipsRepelled,
      activeShips: this.ships.length,
      selectedTool: this.selectedTool,
      selectedClanId: this.selectedClanId,
      tutorialActive: this.tutorialActive,
      tutorialStepIndex: this.tutorialStepIndex,
      upgrades: { ...this.upgrades },
      paused: this.paused,
      player: {
        sector: this.activeSector,
        wallsBuilt,
        medals: this.medals,
      },
    };
  }

  public getCurrentTutorialStep() {
    if (!this.tutorialActive) return null;
    return TUTORIAL_STEPS[this.tutorialStepIndex] ?? null;
  }

  public emitState(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}
