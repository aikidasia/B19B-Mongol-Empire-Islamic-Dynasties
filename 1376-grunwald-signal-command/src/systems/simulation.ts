import {
  BANNER_CONFIGS,
  BRIEFING_TOPICS,
  COMMAND_TENT_POS,
  PHASES,
  RIVAL_CONFIGS,
  TERRAIN_SPEED,
} from '../data/campaignData';
import {
  BannerState,
  BriefingTopic,
  CourierState,
  FloatingCallout,
  FogBank,
  GameStateSnapshot,
  OrderType,
  RivalState,
  ScreenMode,
  TacticalWindow,
  Vec2,
} from '../types';

export interface SimCallbacks {
  onSfx?: (sfx: 'click' | 'gallop' | 'dash' | 'horn' | 'fog' | 'clash' | 'victory' | 'defeat') => void;
  onBriefing?: (topic: BriefingTopic) => void;
  onGameOver?: (victory: boolean, score: number) => void;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function samplePath(waypoints: Vec2[], progress: number): { pos: Vec2; dx: number } {
  const clamped = Math.max(0, Math.min(1, progress));
  const segCount = waypoints.length - 1;
  if (segCount <= 0) return { pos: { ...waypoints[0] }, dx: 1 };
  const scaled = clamped * segCount;
  const idx = Math.min(segCount - 1, Math.floor(scaled));
  const localT = scaled - idx;
  const p0 = waypoints[idx];
  const p1 = waypoints[idx + 1];
  return {
    pos: {
      x: lerp(p0.x, p1.x, localT),
      y: lerp(p0.y, p1.y, localT),
    },
    dx: p1.x - p0.x,
  };
}

export class TacticalSimulation {
  screen: ScreenMode = 'title';
  banners: BannerState[] = [];
  rivals: RivalState[] = [];
  couriers: CourierState[] = [];
  fogBanks: FogBank[] = [];
  callouts: FloatingCallout[] = [];

  score = 0;
  highScore = 0;
  phaseIndex = 0;
  phaseElapsed = 0;
  maxCouriers = 3;
  dashStamina = 100;
  selectedBannerId: string | null = 'polish_center';
  paused = false;
  victory = false;

  tutorialStep = 0; // 0: select, 1: dispatch, 2: speed dash, 3: done
  tutorialSkipped = false;
  seenBriefings = new Set<string>();
  unlockedBriefings: BriefingTopic[] = [];
  activeBriefing: BriefingTopic | null = null;
  activeWindow: TacticalWindow | null = null;

  ordersDelivered = 0;
  dashesUsed = 0;
  windowsHit = 0;

  private nextCourierId = 1;
  private nextCalloutId = 1;
  private elapsedTotal = 0;
  private clashSoundCooldown = 0;
  private fogBriefingTriggered = false;
  private bottleneckBriefingTriggered = false;
  private dashBriefingTriggered = false;
  private feintWindowSpawned = false;
  private reserveWindowSpawned = false;
  private callbacks: SimCallbacks;

  constructor(callbacks: SimCallbacks = {}) {
    this.callbacks = callbacks;
    this.initEntities();
  }

  private initEntities(): void {
    this.banners = BANNER_CONFIGS.map((cfg) => ({
      ...cfg,
      position: { ...cfg.position },
      waypoints: cfg.waypoints.map((w) => ({ ...w })),
      cohesion: 100,
      comms: cfg.isReserve ? 100 : 88,
      order: cfg.defaultOrder,
      routed: false,
      engaged: false,
      feintActive: false,
      feintTimer: 0,
      reserveCommitted: false,
      lastOrderFlash: 0,
      damageFlash: 0,
      offsetY: 0,
    }));

    this.rivals = RIVAL_CONFIGS.map((cfg) => ({
      ...cfg,
      homePos: { ...cfg.homePos },
      pos: { ...cfg.homePos },
      strength: 100,
      pressure: 1,
      active: PHASES[0].activeRivals.includes(cfg.id),
      routed: false,
      luredByFeint: false,
      hiddenInFog: false,
      damageFlash: 0,
    }));

    this.couriers = [];
    this.callouts = [];
    this.fogBanks = [
      { id: 1, x: 0.24, y: 0.30, rx: 0.19, ry: 0.14, vx: 0.015, vy: 0.004, alpha: 0.28, targetAlpha: 0.32 },
      { id: 2, x: 0.68, y: 0.27, rx: 0.22, ry: 0.15, vx: -0.013, vy: 0.003, alpha: 0.28, targetAlpha: 0.34 },
      { id: 3, x: 0.48, y: 0.38, rx: 0.18, ry: 0.12, vx: 0.010, vy: -0.003, alpha: 0.18, targetAlpha: 0.25 },
    ];
  }

  startNewBattle(): void {
    this.initEntities();
    this.screen = 'playing';
    this.score = 0;
    this.phaseIndex = 0;
    this.phaseElapsed = 0;
    this.maxCouriers = PHASES[0].courierCount;
    this.dashStamina = 100;
    this.selectedBannerId = 'polish_center';
    this.paused = false;
    this.victory = false;
    this.ordersDelivered = 0;
    this.dashesUsed = 0;
    this.windowsHit = 0;
    this.elapsedTotal = 0;
    this.activeWindow = null;
    this.activeBriefing = null;
    this.tutorialStep = this.tutorialSkipped ? 3 : 0;
    this.fogBriefingTriggered = false;
    this.bottleneckBriefingTriggered = false;
    this.dashBriefingTriggered = false;
    this.feintWindowSpawned = false;
    this.reserveWindowSpawned = false;

    if (!this.tutorialSkipped && !this.seenBriefings.has('signal_intro')) {
      this.triggerBriefing('signal_intro');
    } else if (this.unlockedBriefings.length === 0) {
      this.unlockedBriefings.push(BRIEFING_TOPICS.signal_intro);
    }
  }

  skipTutorial(): void {
    this.tutorialSkipped = true;
    this.tutorialStep = 3;
    if (this.activeBriefing && this.activeBriefing.id === 'signal_intro') {
      this.dismissBriefing();
    }
  }

  triggerBriefing(topicId: string): void {
    const topic = BRIEFING_TOPICS[topicId];
    if (!topic) return;
    if (!this.unlockedBriefings.some((t) => t.id === topicId)) {
      this.unlockedBriefings.push(topic);
    }
    if (this.seenBriefings.has(topicId)) return;
    this.seenBriefings.add(topicId);
    this.activeBriefing = topic;
    this.paused = true;
    this.callbacks.onBriefing?.(topic);
  }

  dismissBriefing(): void {
    if (!this.activeBriefing) return;
    this.activeBriefing = null;
    this.paused = false;
    this.callbacks.onSfx?.('click');
  }

  getAvailableCouriers(): number {
    return Math.max(0, this.maxCouriers - this.couriers.length);
  }

  selectBanner(bannerId: string): void {
    const b = this.banners.find((item) => item.id === bannerId);
    if (!b) return;
    this.selectedBannerId = b.id;
    this.callbacks.onSfx?.('click');
    if (this.screen === 'playing' && this.tutorialStep === 0) {
      this.tutorialStep = 1;
    }
  }

  dispatchOrder(bannerId: string, order: OrderType): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    const banner = this.banners.find((b) => b.id === bannerId);
    if (!banner || banner.routed) return false;
    if (this.getAvailableCouriers() <= 0) {
      this.addCallout(COMMAND_TENT_POS.x, COMMAND_TENT_POS.y - 0.05, 'No Couriers Ready!', '#f5847a');
      this.callbacks.onSfx?.('click');
      return false;
    }

    const courier: CourierState = {
      id: this.nextCourierId++,
      targetBannerId: banner.id,
      order,
      waypoints: banner.waypoints.map((w) => ({ ...w })),
      progress: 0,
      returning: false,
      pos: { ...COMMAND_TENT_POS },
      facingRight: banner.position.x >= COMMAND_TENT_POS.x,
      dashing: false,
      dashTimer: 0,
      currentTerrain: 'field',
    };
    this.couriers.push(courier);
    this.selectedBannerId = banner.id;
    this.callbacks.onSfx?.('gallop');
    this.addCallout(COMMAND_TENT_POS.x, COMMAND_TENT_POS.y - 0.05, `Courier -> ${banner.shortName}`, '#f2c864');

    if (this.tutorialStep === 1) {
      this.tutorialStep = 2;
      if (!this.dashBriefingTriggered) {
        this.dashBriefingTriggered = true;
        this.triggerBriefing('speed_dash');
      }
    }

    if (banner.terrain === 'marsh' && !this.bottleneckBriefingTriggered) {
      this.bottleneckBriefingTriggered = true;
      this.triggerBriefing('supply_bottleneck');
    }

    return true;
  }

  triggerSpeedDash(): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    if (this.couriers.length === 0 || this.dashStamina < 32) {
      this.callbacks.onSfx?.('click');
      return false;
    }
    let boosted = false;
    for (const c of this.couriers) {
      if (!c.dashing) {
        c.dashing = true;
        c.dashTimer = 3.2;
        boosted = true;
      }
    }
    if (!boosted) return false;
    this.dashStamina = Math.max(0, this.dashStamina - 40);
    this.dashesUsed += 1;
    this.score += 25;
    this.callbacks.onSfx?.('dash');

    const first = this.couriers[0];
    this.addCallout(first.pos.x, first.pos.y - 0.05, 'FULL GALLOP!', '#ffd973');

    if (this.tutorialStep === 2) {
      this.tutorialStep = 3;
    }
    return true;
  }

  private addCallout(x: number, y: number, text: string, color: string): void {
    this.callouts.push({
      id: this.nextCalloutId++,
      x,
      y,
      text,
      color,
      age: 0,
      maxAge: 1.85,
    });
  }

  step(dt: number): void {
    const safeDt = Math.min(Math.max(dt, 0), 0.1);
    this.elapsedTotal += safeDt;

    // Gentle ambient fog drift even on title screen
    this.updateFog(safeDt);

    if (this.screen !== 'playing' || this.paused) {
      return;
    }

    const phase = PHASES[this.phaseIndex];
    this.phaseElapsed += safeDt;
    this.clashSoundCooldown = Math.max(0, this.clashSoundCooldown - safeDt);

    // Stamina regen (faster when horses are resting at tent)
    const idleHorses = this.getAvailableCouriers();
    const regenRate = 8.5 + idleHorses * 3.2;
    this.dashStamina = Math.min(100, this.dashStamina + regenRate * safeDt);

    // Educational milestone triggers
    if (this.phaseIndex === 0 && this.phaseElapsed > 13 && !this.fogBriefingTriggered && this.tutorialStep >= 2) {
      this.fogBriefingTriggered = true;
      this.callbacks.onSfx?.('fog');
      this.triggerBriefing('morning_fog');
    }

    if (this.phaseIndex === 0 && this.phaseElapsed > 24 && !this.bottleneckBriefingTriggered) {
      this.bottleneckBriefingTriggered = true;
      this.triggerBriefing('supply_bottleneck');
    }

    // Phase 2: Flank-Feint Recovery Window
    if (this.phaseIndex === 1 && this.phaseElapsed > 7 && !this.feintWindowSpawned) {
      this.feintWindowSpawned = true;
      const lith = this.banners.find((b) => b.id === 'lithuanian_right');
      if (lith && !lith.routed) {
        this.activeWindow = {
          id: 'flank_feint',
          title: 'Flank-Feint Recovery: Send FEINT to Lithuanian Wing!',
          bannerId: 'lithuanian_right',
          requiredOrder: 'FEINT',
          step: 1,
          timeRemaining: 26,
          duration: 26,
          completed: false,
          failed: false,
        };
        this.callbacks.onSfx?.('horn');
        this.triggerBriefing('flank_feint');
      }
    }

    // Phase 3: Reserve Commitment Window
    if (this.phaseIndex === 2 && this.phaseElapsed > 6 && !this.reserveWindowSpawned) {
      this.reserveWindowSpawned = true;
      const res = this.banners.find((b) => b.id === 'royal_reserve');
      if (res && !res.routed) {
        this.activeWindow = {
          id: 'reserve_commit',
          title: 'Reserve Window: Send ADVANCE to Royal Reserve!',
          bannerId: 'royal_reserve',
          requiredOrder: 'ADVANCE',
          step: 1,
          timeRemaining: 24,
          duration: 24,
          completed: false,
          failed: false,
        };
        this.callbacks.onSfx?.('horn');
        this.triggerBriefing('reserve_window');
      }
    }

    // Update active tactical window timer
    if (this.activeWindow && !this.activeWindow.completed && !this.activeWindow.failed) {
      this.activeWindow.timeRemaining -= safeDt;
      if (this.activeWindow.timeRemaining <= 0) {
        this.activeWindow.failed = true;
        this.addCallout(0.5, 0.34, 'Tactical Window Missed!', '#f06e6e');
        this.activeWindow = null;
      }
    }

    // Update Couriers
    this.updateCouriers(safeDt);

    // Update Banners & Rivals combat
    this.updateCombat(safeDt, phase.enemyPressure);

    // Update floating callouts
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      this.callouts[i].age += safeDt;
      if (this.callouts[i].age >= this.callouts[i].maxAge) {
        this.callouts.splice(i, 1);
      }
    }

    // Check Defeat Condition (3+ banners routed)
    const standingCount = this.banners.filter((b) => !b.routed).length;
    if (standingCount <= 2) {
      this.finishBattle(false);
      return;
    }

    // Check Phase Progression
    if (this.phaseElapsed >= phase.duration) {
      if (this.phaseIndex < PHASES.length - 1) {
        this.advancePhase();
      } else {
        this.finishBattle(true);
      }
    }
  }

  private advancePhase(): void {
    this.phaseIndex += 1;
    this.phaseElapsed = 0;
    const nextPhase = PHASES[this.phaseIndex];
    this.maxCouriers = nextPhase.courierCount;
    this.score += 180;
    this.callbacks.onSfx?.('horn');
    this.addCallout(0.5, 0.24, `${nextPhase.title}`, '#ffe07d');

    for (const r of this.rivals) {
      if (nextPhase.activeRivals.includes(r.id)) {
        r.active = true;
        if (r.routed) {
          // Fresh rival wave reinforces
          r.routed = false;
          r.strength = 72;
          r.pos = { ...r.homePos };
        }
      }
    }
  }

  private finishBattle(victory: boolean): void {
    this.screen = 'gameover';
    this.victory = victory;
    const standingCount = this.banners.filter((b) => !b.routed).length;
    if (victory) {
      this.score += standingCount * 120 + this.windowsHit * 200;
      this.callbacks.onSfx?.('victory');
    } else {
      this.callbacks.onSfx?.('defeat');
    }
    this.highScore = Math.max(this.highScore, Math.round(this.score));
    this.callbacks.onGameOver?.(victory, Math.round(this.score));
  }

  private updateCouriers(dt: number): void {
    for (let i = this.couriers.length - 1; i >= 0; i--) {
      const c = this.couriers[i];
      const targetBanner = this.banners.find((b) => b.id === c.targetBannerId);
      const terrain = targetBanner ? targetBanner.terrain : 'field';
      c.currentTerrain = c.progress > 0.35 ? terrain : 'field';

      const terrainMult = TERRAIN_SPEED[c.currentTerrain];
      if (c.dashing) {
        c.dashTimer -= dt;
        if (c.dashTimer <= 0) c.dashing = false;
      }
      const dashMult = c.dashing ? (c.currentTerrain === 'field' ? 2.35 : 1.75) : 1.0;
      const baseSpeed = c.returning ? 0.36 : 0.28;
      const delta = baseSpeed * terrainMult * dashMult * dt;

      if (!c.returning) {
        c.progress += delta;
        if (c.progress >= 1) {
          c.progress = 1;
          c.returning = true;
          this.deliverOrder(c);
        }
      } else {
        c.progress -= delta;
        if (c.progress <= 0) {
          this.couriers.splice(i, 1);
          continue;
        }
      }

      const sampled = samplePath(c.waypoints, c.progress);
      c.pos = sampled.pos;
      const dirX = c.returning ? -sampled.dx : sampled.dx;
      if (Math.abs(dirX) > 0.002) {
        c.facingRight = dirX >= 0;
      }
    }
  }

  private deliverOrder(c: CourierState): void {
    const banner = this.banners.find((b) => b.id === c.targetBannerId);
    if (!banner || banner.routed) return;

    banner.order = c.order;
    banner.comms = 100;
    banner.lastOrderFlash = 1.0;
    this.ordersDelivered += 1;
    this.score += 55;
    this.callbacks.onSfx?.('horn');

    let label = `${c.order}!`;
    let color = '#ffe07d';

    if (c.order === 'RALLY') {
      banner.cohesion = Math.min(100, banner.cohesion + 24);
      label = 'RALLIED +24';
      color = '#8ff0a4';
    } else if (c.order === 'FEINT') {
      banner.feintActive = true;
      banner.feintTimer = 14;
      label = 'FEINT LURE!';
      color = '#ffd275';
    } else if (c.order === 'ADVANCE' && banner.isReserve && !banner.reserveCommitted) {
      banner.reserveCommitted = true;
      banner.position.y = 0.43; // Push reserve into the main line!
      label = 'RESERVE COMMITTED!';
      color = '#ffe588';
    }

    this.addCallout(banner.position.x, banner.position.y - 0.06, label, color);

    // Check Tactical Windows!
    if (this.activeWindow && !this.activeWindow.completed && !this.activeWindow.failed) {
      const win = this.activeWindow;
      if (win.id === 'flank_feint' && banner.id === win.bannerId) {
        if (win.step === 1 && c.order === 'FEINT') {
          win.step = 2;
          win.requiredOrder = 'RALLY';
          win.timeRemaining = 20;
          win.duration = 20;
          win.title = 'Enemy Lured! Send RALLY to Lithuanian Wing now!';
          const eastRival = this.rivals.find((r) => r.id === 'rival_east');
          if (eastRival) eastRival.luredByFeint = true;
          this.score += 120;
          this.addCallout(banner.position.x, banner.position.y - 0.11, 'Rival Lured! Now RALLY!', '#ffe07d');
        } else if (win.step === 2 && c.order === 'RALLY') {
          win.completed = true;
          this.windowsHit += 1;
          this.score += 320;
          banner.feintActive = false;
          banner.cohesion = Math.min(100, banner.cohesion + 30);
          const eastRival = this.rivals.find((r) => r.id === 'rival_east');
          if (eastRival) {
            eastRival.luredByFeint = false;
            eastRival.strength = Math.max(10, eastRival.strength - 55);
            eastRival.damageFlash = 1.0;
          }
          this.addCallout(banner.position.x, banner.position.y - 0.11, 'FLANK-FEINT RECOVERY +320!', '#8ff0a4');
          this.activeWindow = null;
        }
      } else if (win.id === 'reserve_commit' && banner.id === win.bannerId && c.order === 'ADVANCE') {
        win.completed = true;
        this.windowsHit += 1;
        this.score += 350;
        for (const r of this.rivals) {
          if (r.id === 'rival_center_l' || r.id === 'rival_center_r') {
            r.strength = Math.max(12, r.strength - 42);
            r.damageFlash = 1.0;
          }
        }
        this.addCallout(banner.position.x, banner.position.y - 0.11, 'DECISIVE RESERVE +350!', '#8ff0a4');
        this.activeWindow = null;
      }
    }
  }

  private updateCombat(dt: number, phasePressure: number): void {
    // Decay comms & update banner timers
    for (const b of this.banners) {
      if (b.routed) continue;
      b.lastOrderFlash = Math.max(0, b.lastOrderFlash - dt * 1.4);
      b.damageFlash = Math.max(0, b.damageFlash - dt * 2.2);

      // Comms decay slower for reserve until committed
      const decayRate = b.isReserve && !b.reserveCommitted ? 1.5 : 3.4;
      b.comms = Math.max(0, b.comms - decayRate * dt);

      if (b.feintActive) {
        b.feintTimer -= dt;
        if (b.feintTimer <= 0) b.feintActive = false;
      }

      // Passive cohesion recovery on RALLY when in comms
      if (b.order === 'RALLY' && b.comms > 20) {
        b.cohesion = Math.min(100, b.cohesion + 4.8 * dt);
      }

      // Visual forward/back stance offset
      const targetOffset =
        b.order === 'ADVANCE' ? -0.035 : b.order === 'FEINT' ? 0.045 : b.order === 'RALLY' ? 0.015 : 0;
      b.offsetY = lerp(b.offsetY, targetOffset, Math.min(1, dt * 3));
      b.engaged = false;
    }

    // Reserve committed helps bolster both central banners
    const reserveBanner = this.banners.find((b) => b.id === 'royal_reserve');
    const reserveBonus = reserveBanner && !reserveBanner.routed && reserveBanner.reserveCommitted ? 1.35 : 1.0;

    // Update Rivals
    for (const r of this.rivals) {
      r.damageFlash = Math.max(0, r.damageFlash - dt * 2.5);
      if (!r.active || r.routed) continue;

      let target = this.banners.find((b) => b.id === r.targetBannerId);
      if (!target || target.routed) {
        target = this.banners.find((b) => !b.routed);
      }
      if (!target) continue;

      // Move rival toward engagement distance above target banner
      const engageY = r.luredByFeint ? target.position.y - 0.05 : target.position.y - 0.13;
      const targetX = lerp(r.homePos.x, target.position.x, 0.75);
      r.pos.x = lerp(r.pos.x, targetX, Math.min(1, dt * 0.9));
      r.pos.y = lerp(r.pos.y, engageY, Math.min(1, dt * (r.luredByFeint ? 1.4 : 0.75)));

      const dist = Math.hypot(r.pos.x - target.position.x, r.pos.y - target.position.y);
      if (dist < 0.22) {
        target.engaged = true;
        const isolatedPenalty = target.comms < 25 ? 1.65 : 1.0;
        const orderDefense =
          target.order === 'HOLD' ? 0.58 : target.order === 'RALLY' ? 0.72 : target.order === 'FEINT' ? 0.85 : 1.05;
        const orderAttack =
          target.order === 'ADVANCE' ? 1.55 : target.order === 'HOLD' ? 0.75 : target.order === 'RALLY' ? 0.5 : 0.45;

        const dmgToBanner = 3.2 * phasePressure * isolatedPenalty * orderDefense * dt;
        const dmgToRival = 3.0 * orderAttack * (target.comms >= 25 ? 1.0 : 0.55) * reserveBonus * dt;

        target.cohesion = Math.max(0, target.cohesion - dmgToBanner);
        r.strength = Math.max(0, r.strength - dmgToRival);

        if (dmgToBanner > 0.04) {
          target.damageFlash = Math.max(target.damageFlash, 0.35);
        }
        if (this.clashSoundCooldown <= 0) {
          this.clashSoundCooldown = 2.4;
          this.callbacks.onSfx?.('clash');
        }

        if (r.strength <= 0) {
          r.routed = true;
          this.score += 140;
          this.addCallout(r.pos.x, r.pos.y, `${r.name} Broken!`, '#8ff0a4');
        }
        if (target.cohesion <= 0) {
          target.routed = true;
          this.addCallout(target.position.x, target.position.y, `${target.shortName} Routed!`, '#f06e6e');
        }
      }

      // Check fog concealment (unless a courier is close by)
      let inFog = false;
      for (const fog of this.fogBanks) {
        if (fog.alpha < 0.22) continue;
        const nx = (r.pos.x - fog.x) / fog.rx;
        const ny = (r.pos.y - fog.y) / fog.ry;
        if (nx * nx + ny * ny <= 1.0) {
          inFog = true;
          break;
        }
      }
      if (inFog) {
        for (const c of this.couriers) {
          const cd = Math.hypot(c.pos.x - r.pos.x, c.pos.y - r.pos.y);
          if (cd < (c.dashing ? 0.26 : 0.16)) {
            inFog = false;
            break;
          }
        }
      }
      r.hiddenInFog = inFog;
    }

    // Score ticks up steadily for keeping banners in active comms
    const linkedBanners = this.banners.filter((b) => !b.routed && b.comms >= 25).length;
    this.score += linkedBanners * 1.4 * dt;
  }

  private updateFog(dt: number): void {
    const targetIntensity = this.screen === 'playing' ? PHASES[this.phaseIndex].fogIntensity : 0.28;
    for (const fog of this.fogBanks) {
      fog.x += fog.vx * dt;
      fog.y += fog.vy * dt;
      if (fog.x < 0.12 || fog.x > 0.88) fog.vx *= -1;
      if (fog.y < 0.18 || fog.y > 0.48) fog.vy *= -1;

      // Dashing couriers temporarily thin nearby fog
      let thinned = 1.0;
      for (const c of this.couriers) {
        if (c.dashing && Math.hypot(c.pos.x - fog.x, c.pos.y - fog.y) < 0.25) {
          thinned = 0.28;
        }
      }
      fog.targetAlpha = targetIntensity * thinned;
      fog.alpha = lerp(fog.alpha, fog.targetAlpha, Math.min(1, dt * 1.5));
    }
  }

  getSnapshot(): GameStateSnapshot {
    const phase = PHASES[this.phaseIndex];
    const standingCount = this.banners.filter((b) => !b.routed).length;
    return {
      screen: this.screen,
      score: Math.round(this.score),
      lives: standingCount,
      phaseIndex: this.phaseIndex,
      phaseTitle: phase.shortTitle,
      phaseProgress: Math.min(1, this.phaseElapsed / phase.duration),
      phaseTimeLeft: Math.max(0, Math.ceil(phase.duration - this.phaseElapsed)),
      availableCouriers: this.getAvailableCouriers(),
      maxCouriers: this.maxCouriers,
      dashStamina: Math.round(this.dashStamina),
      selectedBannerId: this.selectedBannerId,
      paused: this.paused,
      victory: this.victory,
      tutorialStep: this.tutorialStep,
      activeBriefing: this.activeBriefing,
      activeWindow: this.activeWindow ? { ...this.activeWindow } : null,
      ordersDelivered: this.ordersDelivered,
      dashesUsed: this.dashesUsed,
      windowsHit: this.windowsHit,
      highScore: this.highScore,
      player: {
        selectedBannerId: this.selectedBannerId,
        availableCouriers: this.getAvailableCouriers(),
        dashStamina: Math.round(this.dashStamina),
      },
    };
  }
}
