import EventEmitter from 'eventemitter3';
import { CLAN_IDS, ROLE_IDS } from '../data/education';
import type {
  ClanId,
  ConceptKey,
  GameStateSnapshot,
  GameStats,
  RecruitTile,
  RoleId,
  ScreenMode,
  TributeOrder,
  TutorialState,
  UnitBinState,
} from '../types';

export interface SimEvents {
  gate_changed: (payload: { activeBin: 0 | 1 | 2; gate1ToBin0: boolean; gate2ToBin1: boolean }) => void;
  tile_spawned: (tile: RecruitTile) => void;
  tile_routed: (payload: { tile: RecruitTile; binIndex: 0 | 1 | 2 }) => void;
  tension_warning: (payload: { binIndex: 0 | 1 | 2; reason: 'factionalism' | 'overflow' }) => void;
  factionalism_penalty: (payload: { binIndex: 0 | 1 | 2; clan: ClanId }) => void;
  overflow_penalty: (payload: { binIndex: 0 | 1 | 2 }) => void;
  arban_complete: (payload: { binIndex: 0 | 1; harmonious: boolean; favorAwarded: number; totalArbans: number }) => void;
  promotion: (payload: { tier: 'jagun' | 'mingghan' | 'tumen'; count: number; favorAwarded: number }) => void;
  tribute_new: (order: TributeOrder) => void;
  tribute_complete: (payload: { order: TributeOrder; favorAwarded: number }) => void;
  tribute_missed: (order: TributeOrder) => void;
  concept_trigger: (key: ConceptKey) => void;
  tutorial_update: (tutorial: TutorialState) => void;
  shift_end: (payload: { victory: boolean; stats: GameStats; score: number }) => void;
  state_change: (snapshot: GameStateSnapshot) => void;
  reserve_cleared: (count: number) => void;
}

function createEmptyBin(
  index: 0 | 1 | 2,
  name: string,
  shortLabel: string,
  kind: 'arban' | 'reserve',
  capacity: number,
): UnitBinState {
  return {
    index,
    name,
    shortLabel,
    kind,
    capacity,
    recruits: [],
    clanCounts: { falcon: 0, wolf: 0, stag: 0, sun: 0 },
    tension: 0,
    warningActive: false,
  };
}

function createInitialStats(): GameStats {
  return {
    arbansCompleted: 0,
    harmoniousArbans: 0,
    jagunsFormed: 0,
    mingghansFormed: 0,
    tumensFormed: 0,
    tributesCompleted: 0,
    tributesMissed: 0,
    factionalismPenalties: 0,
    overflowPenalties: 0,
    recruitsSorted: 0,
  };
}

export class MatrixSim extends EventEmitter<SimEvents> {
  public screen: ScreenMode = 'title';
  public score = 0;
  public lives = 4;
  public readonly maxLives = 4;
  public targetArbans = 6;
  public endlessMode = false;
  public victory = false;
  public paused = false;

  public gate1ToBin0 = true;
  public gate2ToBin1 = true;

  public tiles: RecruitTile[] = [];
  public bins: [UnitBinState, UnitBinState, UnitBinState];
  public activeTribute: TributeOrder | null = null;
  public tutorial: TutorialState = {
    active: false,
    stepIndex: 0,
    completed: false,
    waitingForAction: false,
  };
  public stats: GameStats = createInitialStats();

  private nextTileId = 1;
  private nextTributeId = 1;
  private spawnTimer = 0.8;
  private tributeCooldown = 8.0;
  private tutorialArbanCount = 0;
  private seenConcepts = new Set<ConceptKey>();
  private rngState = 1351;
  private lastSpawnClan: ClanId | null = null;
  private previewSpawnTimer = 0.5;

  constructor() {
    super();
    this.bins = [
      createEmptyBin(0, 'Arban Alpha', 'Arban 1', 'arban', 10),
      createEmptyBin(1, 'Arban Beta', 'Arban 2', 'arban', 10),
      createEmptyBin(2, 'Horse-Relay Reserve', 'Reserve 3', 'reserve', 6),
    ];
    this.seedTitlePreview();
  }

  private rand(): number {
    // Deterministic LCG for predictable sim(seconds)
    this.rngState = (this.rngState * 1664525 + 1013904223) >>> 0;
    return this.rngState / 4294967296;
  }

  public get activeBin(): 0 | 1 | 2 {
    if (this.gate1ToBin0) return 0;
    return this.gate2ToBin1 ? 1 : 2;
  }

  private seedTitlePreview(): void {
    this.tiles = [];
    for (let i = 0; i < 3; i++) {
      this.tiles.push({
        id: this.nextTileId++,
        clan: CLAN_IDS[i % CLAN_IDS.length],
        role: ROLE_IDS[i % ROLE_IDS.length],
        hasHorse: i === 1,
        progress: 0.14 + i * 0.28,
        decidedGate1: i > 0,
        decidedGate2: i > 1,
        targetBin: (i % 3) as 0 | 1 | 2,
        speed: 0.13,
      });
    }
  }

  public startShift(showTutorial: boolean): void {
    this.screen = 'playing';
    this.score = 0;
    this.lives = this.maxLives;
    this.targetArbans = 6;
    this.endlessMode = false;
    this.victory = false;
    this.paused = false;
    this.gate1ToBin0 = true;
    this.gate2ToBin1 = true;
    this.tiles = [];
    this.bins = [
      createEmptyBin(0, 'Arban Alpha', 'Arban 1', 'arban', 10),
      createEmptyBin(1, 'Arban Beta', 'Arban 2', 'arban', 10),
      createEmptyBin(2, 'Horse-Relay Reserve', 'Reserve 3', 'reserve', 6),
    ];
    this.activeTribute = null;
    this.stats = createInitialStats();
    this.spawnTimer = 0.7;
    this.tributeCooldown = 7.5;
    this.tutorialArbanCount = 0;
    this.seenConcepts.clear();

    if (showTutorial) {
      this.tutorial = {
        active: true,
        stepIndex: 0,
        completed: false,
        waitingForAction: true,
      };
      this.paused = true; // Pause gently on Welcome step
    } else {
      this.tutorial = {
        active: false,
        stepIndex: 4,
        completed: true,
        waitingForAction: false,
      };
      this.spawnRecruit();
    }

    this.emit('tutorial_update', { ...this.tutorial });
    this.emit('gate_changed', {
      activeBin: this.activeBin,
      gate1ToBin0: this.gate1ToBin0,
      gate2ToBin1: this.gate2ToBin1,
    });
    this.emitSnapshot();
  }

  public continueEndless(): void {
    if (this.screen !== 'gameover' || !this.victory) return;
    this.screen = 'playing';
    this.endlessMode = true;
    this.targetArbans = 12; // 2 Mingghans = 1 Tumen
    this.victory = false;
    this.paused = false;
    this.emitSnapshot();
  }

  public advanceTutorialManual(): void {
    if (!this.tutorial.active) return;
    if (this.tutorial.stepIndex === 0) {
      this.tutorial.stepIndex = 1;
      this.paused = false;
      this.spawnRecruit();
      this.spawnTimer = 2.6;
      this.emit('tutorial_update', { ...this.tutorial });
      this.emitSnapshot();
    }
  }

  public skipTutorial(): void {
    if (!this.tutorial.active) return;
    this.tutorial.active = false;
    this.tutorial.completed = true;
    this.tutorial.waitingForAction = false;
    this.paused = false;
    if (this.tiles.length === 0) {
      this.spawnRecruit();
    }
    this.emit('tutorial_update', { ...this.tutorial });
    this.emitSnapshot();
  }

  public setPaused(val: boolean): void {
    if (this.screen !== 'playing') return;
    this.paused = val;
    this.emitSnapshot();
  }

  public selectBin(binIndex: 0 | 1 | 2): void {
    if (binIndex === 0) {
      this.gate1ToBin0 = true;
    } else if (binIndex === 1) {
      this.gate1ToBin0 = false;
      this.gate2ToBin1 = true;
    } else {
      this.gate1ToBin0 = false;
      this.gate2ToBin1 = false;
    }

    this.emit('gate_changed', {
      activeBin: this.activeBin,
      gate1ToBin0: this.gate1ToBin0,
      gate2ToBin1: this.gate2ToBin1,
    });

    if (this.tutorial.active && this.tutorial.stepIndex === 1 && binIndex === 1) {
      this.tutorial.stepIndex = 2;
      this.tutorialArbanCount = 0;
      this.emit('tutorial_update', { ...this.tutorial });
    }

    this.emitSnapshot();
  }

  public toggleGate(gateIndex: 1 | 2): void {
    if (gateIndex === 1) {
      this.gate1ToBin0 = !this.gate1ToBin0;
    } else {
      if (this.gate1ToBin0) {
        this.gate1ToBin0 = false;
      }
      this.gate2ToBin1 = !this.gate2ToBin1;
    }
    this.selectBin(this.activeBin);
  }

  public clearReserve(): boolean {
    const reserve = this.bins[2];
    if (this.screen !== 'playing' || reserve.recruits.length === 0) return false;
    const count = reserve.recruits.length;
    reserve.recruits = [];
    reserve.clanCounts = { falcon: 0, wolf: 0, stag: 0, sun: 0 };
    reserve.tension = 0;
    reserve.warningActive = false;
    this.score = Math.max(0, this.score - 15);
    this.emit('reserve_cleared', count);
    this.emitSnapshot();
    return true;
  }

  public step(dt: number): void {
    if (dt <= 0) return;

    if (this.screen === 'title') {
      this.stepTitlePreview(dt);
      return;
    }

    if (this.screen !== 'playing' || this.paused) {
      return;
    }

    // Spawn timer
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnRecruit();
      const baseInterval = this.tutorial.active
        ? 3.0
        : Math.max(1.42, 2.35 - this.stats.arbansCompleted * 0.11);
      this.spawnTimer = baseInterval;
    }

    // Tribute timer (active after tutorial)
    if (!this.tutorial.active) {
      if (this.activeTribute) {
        this.activeTribute.timeRemaining -= dt;
        if (this.activeTribute.timeRemaining <= 0) {
          const missed = this.activeTribute;
          this.activeTribute = null;
          this.stats.tributesMissed++;
          this.score = Math.max(0, this.score - 25);
          this.tributeCooldown = 9.0;
          this.emit('tribute_missed', missed);
          this.emitSnapshot();
        }
      } else {
        this.tributeCooldown -= dt;
        if (this.tributeCooldown <= 0) {
          this.spawnTributeOrder();
        }
      }
    }

    // Move tiles along track
    const arrived: RecruitTile[] = [];
    for (const tile of this.tiles) {
      const speedMult = this.tutorial.active ? 0.78 : 1.0;
      tile.progress += tile.speed * speedMult * dt;

      if (!tile.decidedGate1 && tile.progress >= 0.36) {
        tile.decidedGate1 = true;
        if (this.gate1ToBin0) {
          tile.targetBin = 0;
          tile.decidedGate2 = true;
        }
      }

      if (!tile.decidedGate2 && tile.progress >= 0.66) {
        tile.decidedGate2 = true;
        tile.targetBin = this.gate2ToBin1 ? 1 : 2;
      }

      if (tile.progress >= 1.0) {
        arrived.push(tile);
      }
    }

    if (arrived.length > 0) {
      const arrivedIds = new Set(arrived.map((t) => t.id));
      this.tiles = this.tiles.filter((t) => !arrivedIds.has(t.id));
      for (const tile of arrived) {
        this.deliverTileToBin(tile);
      }
      this.emitSnapshot();
    }
  }

  private stepTitlePreview(dt: number): void {
    this.previewSpawnTimer -= dt;
    if (this.previewSpawnTimer <= 0 && this.tiles.length < 4) {
      this.previewSpawnTimer = 2.1;
      const clan = CLAN_IDS[Math.floor(this.rand() * CLAN_IDS.length)];
      const role = ROLE_IDS[Math.floor(this.rand() * ROLE_IDS.length)];
      this.tiles.push({
        id: this.nextTileId++,
        clan,
        role,
        hasHorse: this.rand() < 0.35,
        progress: 0,
        decidedGate1: false,
        decidedGate2: false,
        targetBin: 0,
        speed: 0.14,
      });
    }
    for (const tile of this.tiles) {
      tile.progress += tile.speed * dt;
      if (!tile.decidedGate1 && tile.progress >= 0.36) {
        tile.decidedGate1 = true;
        const goBin0 = this.rand() < 0.34;
        this.gate1ToBin0 = goBin0;
        if (goBin0) {
          tile.targetBin = 0;
          tile.decidedGate2 = true;
        }
      }
      if (!tile.decidedGate2 && tile.progress >= 0.66) {
        tile.decidedGate2 = true;
        const goBin1 = this.rand() < 0.55;
        this.gate2ToBin1 = goBin1;
        tile.targetBin = goBin1 ? 1 : 2;
      }
    }
    this.tiles = this.tiles.filter((t) => t.progress < 1.0);
  }

  private spawnRecruit(): void {
    // Slight clustering chance so players actively need to toggle gates for diversity
    let clan: ClanId;
    if (this.lastSpawnClan && this.rand() < 0.34) {
      clan = this.lastSpawnClan;
    } else {
      clan = CLAN_IDS[Math.floor(this.rand() * CLAN_IDS.length)];
    }
    this.lastSpawnClan = clan;

    // Slightly bias role/horse toward active tribute so orders feel fair and completable
    let role: RoleId = ROLE_IDS[Math.floor(this.rand() * ROLE_IDS.length)];
    let hasHorse = this.rand() < 0.36;
    if (this.activeTribute && this.rand() < 0.42) {
      if (this.activeTribute.requiredRole) {
        role = this.activeTribute.requiredRole;
      }
      if (this.activeTribute.requiredHorses > 0 && this.rand() < 0.65) {
        hasHorse = true;
      }
    }

    const baseSpeed = Math.min(0.215, 0.155 + this.stats.arbansCompleted * 0.008);
    const tile: RecruitTile = {
      id: this.nextTileId++,
      clan,
      role,
      hasHorse,
      progress: 0,
      decidedGate1: false,
      decidedGate2: false,
      targetBin: this.activeBin,
      speed: baseSpeed,
    };
    this.tiles.push(tile);
    this.emit('tile_spawned', tile);
  }

  private deliverTileToBin(tile: RecruitTile): void {
    const bin = this.bins[tile.targetBin];
    this.stats.recruitsSorted++;
    this.emit('tile_routed', { tile, binIndex: tile.targetBin });

    if (bin.kind === 'reserve') {
      this.deliverToReserve(bin, tile);
    } else {
      this.deliverToArban(bin, tile);
    }

    // Check tutorial triggers
    if (this.tutorial.active) {
      if (this.tutorial.stepIndex === 2 && bin.kind === 'arban') {
        this.tutorialArbanCount++;
        if (this.tutorialArbanCount >= 3) {
          this.tutorial.stepIndex = 3;
          this.emit('tutorial_update', { ...this.tutorial });
        }
      } else if (this.tutorial.stepIndex === 3 && bin.kind === 'reserve') {
        this.tutorial.active = false;
        this.tutorial.completed = true;
        this.tutorial.waitingForAction = false;
        this.tributeCooldown = 2.0;
        this.emit('tutorial_update', { ...this.tutorial });
      }
    }
  }

  private deliverToArban(bin: UnitBinState, tile: RecruitTile): void {
    bin.recruits.push({ clan: tile.clan, role: tile.role, hasHorse: tile.hasHorse });
    bin.clanCounts[tile.clan]++;
    this.score += 10;

    // Evaluate clan diversity & factionalism
    let maxClan: ClanId = tile.clan;
    let maxCount = 0;
    for (const c of CLAN_IDS) {
      if (bin.clanCounts[c] > maxCount) {
        maxCount = bin.clanCounts[c];
        maxClan = c;
      }
    }

    bin.tension = Math.min(1, Math.max(0, (maxCount - 2) / 3));

    if (maxCount >= 5) {
      // Factionalism Penalty!
      this.stats.factionalismPenalties++;
      this.score = Math.max(0, this.score - 40);
      this.lives = Math.max(0, this.lives - 1);
      // Remove 2 of the dominant clan to relieve the clique
      let removed = 0;
      bin.recruits = bin.recruits.filter((r) => {
        if (r.clan === maxClan && removed < 2) {
          removed++;
          return false;
        }
        return true;
      });
      bin.clanCounts[maxClan] = Math.max(0, bin.clanCounts[maxClan] - removed);
      bin.tension = 0.5;
      bin.warningActive = true;
      this.emit('factionalism_penalty', { binIndex: bin.index, clan: maxClan });
      this.triggerConceptOnce('factionalism');
      if (this.lives <= 0) {
        this.endShift(false);
        return;
      }
    } else if (maxCount === 4) {
      bin.warningActive = true;
      this.emit('tension_warning', { binIndex: bin.index, reason: 'factionalism' });
      this.triggerConceptOnce('factionalism');
    } else {
      bin.warningActive = false;
    }

    // Check Arban completion (10 recruits)
    if (bin.recruits.length >= bin.capacity) {
      const distinctClans = CLAN_IDS.filter((c) => bin.clanCounts[c] > 0).length;
      const harmonious = distinctClans >= 3 && maxCount <= 4;
      const favorAwarded = harmonious ? 150 : 75;
      this.score += favorAwarded;
      this.stats.arbansCompleted++;
      if (harmonious) {
        this.stats.harmoniousArbans++;
      }

      // Reset bin
      bin.recruits = [];
      bin.clanCounts = { falcon: 0, wolf: 0, stag: 0, sun: 0 };
      bin.tension = 0;
      bin.warningActive = false;

      this.emit('arban_complete', {
        binIndex: bin.index as 0 | 1,
        harmonious,
        favorAwarded,
        totalArbans: this.stats.arbansCompleted,
      });

      // Check decimal promotions: every 3 Arbans = 1 Jagun; 2 Jaguns = 1 Mingghan; 4 Jaguns = 1 Tumen
      if (this.stats.arbansCompleted % 3 === 0) {
        this.stats.jagunsFormed++;
        this.score += 250;
        this.emit('promotion', {
          tier: 'jagun',
          count: this.stats.jagunsFormed,
          favorAwarded: 250,
        });
        if (this.stats.jagunsFormed === 1) {
          this.triggerConceptOnce('jagun');
        }
      }

      if (this.stats.arbansCompleted === 6) {
        this.stats.mingghansFormed++;
        this.score += 500;
        this.emit('promotion', {
          tier: 'mingghan',
          count: this.stats.mingghansFormed,
          favorAwarded: 500,
        });
        if (!this.endlessMode) {
          this.endShift(true);
          return;
        }
      } else if (this.endlessMode && this.stats.arbansCompleted === 12) {
        this.stats.tumensFormed++;
        this.score += 1000;
        this.emit('promotion', {
          tier: 'tumen',
          count: this.stats.tumensFormed,
          favorAwarded: 1000,
        });
        this.triggerConceptOnce('tumen');
        this.endShift(true);
        return;
      }
    }
  }

  private deliverToReserve(bin: UnitBinState, tile: RecruitTile): void {
    if (bin.recruits.length >= bin.capacity) {
      // Overflow penalty!
      const dropped = bin.recruits.shift();
      if (dropped) {
        bin.clanCounts[dropped.clan] = Math.max(0, bin.clanCounts[dropped.clan] - 1);
      }
      bin.recruits.push({ clan: tile.clan, role: tile.role, hasHorse: tile.hasHorse });
      bin.clanCounts[tile.clan]++;
      this.stats.overflowPenalties++;
      this.score = Math.max(0, this.score - 30);
      this.lives = Math.max(0, this.lives - 1);
      bin.tension = 1;
      bin.warningActive = true;
      this.emit('overflow_penalty', { binIndex: 2 });
      if (this.lives <= 0) {
        this.endShift(false);
        return;
      }
    } else {
      bin.recruits.push({ clan: tile.clan, role: tile.role, hasHorse: tile.hasHorse });
      bin.clanCounts[tile.clan]++;
      this.score += 5;
      bin.tension = Math.max(0, (bin.recruits.length - 3) / 3);
      if (bin.recruits.length === bin.capacity - 1) {
        bin.warningActive = true;
        this.emit('tension_warning', { binIndex: 2, reason: 'overflow' });
      } else {
        bin.warningActive = false;
      }
    }

    this.checkTributeFulfillment();
  }

  private spawnTributeOrder(): void {
    const templates: Array<{
      title: string;
      role: RoleId | null;
      roleCount: number;
      horses: number;
      duration: number;
      reward: number;
    }> = [
      { title: 'Express Horse-Relay', role: 'rider', roleCount: 2, horses: 1, duration: 28, reward: 160 },
      { title: 'Steppe Post Supply', role: 'supply', roleCount: 2, horses: 1, duration: 28, reward: 165 },
      { title: 'Frontier Scout Quota', role: 'archer', roleCount: 2, horses: 0, duration: 25, reward: 140 },
      { title: 'Urgent Remount Tribute', role: null, roleCount: 0, horses: 2, duration: 26, reward: 175 },
    ];
    const tpl = templates[Math.floor(this.rand() * templates.length)];
    this.activeTribute = {
      id: this.nextTributeId++,
      title: tpl.title,
      requiredRole: tpl.role,
      requiredRoleCount: tpl.roleCount,
      requiredHorses: tpl.horses,
      timeRemaining: tpl.duration,
      duration: tpl.duration,
      rewardFavor: tpl.reward,
      fulfilled: false,
    };
    this.emit('tribute_new', { ...this.activeTribute });
    this.triggerConceptOnce('tribute');
    this.checkTributeFulfillment();
    this.emitSnapshot();
  }

  private checkTributeFulfillment(): void {
    const order = this.activeTribute;
    if (!order || order.fulfilled) return;
    const reserve = this.bins[2];

    const roleCount = order.requiredRole
      ? reserve.recruits.filter((r) => r.role === order.requiredRole).length
      : 0;
    const horseCount = reserve.recruits.filter((r) => r.hasHorse).length;

    if (roleCount >= order.requiredRoleCount && horseCount >= order.requiredHorses) {
      order.fulfilled = true;
      // Consume matching tiles from reserve
      let rolesLeft = order.requiredRoleCount;
      let horsesLeft = order.requiredHorses;
      const kept: typeof reserve.recruits = [];

      for (const r of reserve.recruits) {
        const matchesRole = order.requiredRole && r.role === order.requiredRole && rolesLeft > 0;
        const matchesHorse = r.hasHorse && horsesLeft > 0;
        if (matchesRole || matchesHorse) {
          if (matchesRole) rolesLeft--;
          if (matchesHorse) horsesLeft--;
        } else {
          kept.push(r);
        }
      }

      reserve.recruits = kept;
      reserve.clanCounts = { falcon: 0, wolf: 0, stag: 0, sun: 0 };
      for (const r of kept) {
        reserve.clanCounts[r.clan]++;
      }
      reserve.tension = Math.max(0, (reserve.recruits.length - 3) / 3);
      reserve.warningActive = reserve.recruits.length >= reserve.capacity - 1;

      const speedBonus = Math.round((order.timeRemaining / order.duration) * 40);
      const totalFavor = order.rewardFavor + speedBonus;
      this.score += totalFavor;
      this.stats.tributesCompleted++;
      this.activeTribute = null;
      this.tributeCooldown = 11.0;

      this.emit('tribute_complete', { order, favorAwarded: totalFavor });
      this.emitSnapshot();
    }
  }

  private triggerConceptOnce(key: ConceptKey): void {
    if (this.seenConcepts.has(key)) return;
    this.seenConcepts.add(key);
    this.paused = true;
    this.emit('concept_trigger', key);
  }

  private endShift(victory: boolean): void {
    this.screen = 'gameover';
    this.victory = victory;
    this.paused = true;
    this.emit('shift_end', { victory, stats: { ...this.stats }, score: this.score });
    this.emitSnapshot();
  }

  public getSnapshot(): GameStateSnapshot {
    return {
      screen: this.screen,
      score: this.score,
      lives: this.lives,
      maxLives: this.maxLives,
      targetArbans: this.targetArbans,
      endlessMode: this.endlessMode,
      victory: this.victory,
      paused: this.paused,
      activeBin: this.activeBin,
      gate1ToBin0: this.gate1ToBin0,
      gate2ToBin1: this.gate2ToBin1,
      recruitsOnTrack: this.tiles.length,
      bins: this.bins.map((b) => ({
        count: b.recruits.length,
        capacity: b.capacity,
        tension: Math.round(b.tension * 100) / 100,
      })),
      activeTribute: this.activeTribute ? { ...this.activeTribute } : null,
      tutorialStep: this.tutorial.stepIndex,
      tutorialActive: this.tutorial.active,
      stats: { ...this.stats },
      player: {
        x: this.activeBin * 100,
        y: 0,
        activeBin: this.activeBin,
      },
    };
  }

  private emitSnapshot(): void {
    this.emit('state_change', this.getSnapshot());
  }
}
