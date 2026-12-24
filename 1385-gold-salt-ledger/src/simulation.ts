import { ROUTES, SEASONS } from './content';
import type {
  EducationalPopup,
  ExchangePolicy,
  GameState,
  HubId,
  HubState,
  InflationZone,
  RouteId,
} from './types';

export const MAX_CYCLES = 18;
export const EMERGENCY_RESERVE_COST = 120;
const HAJJ_REQUIREMENTS = [450, 600, 750];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function round1(v: number): number {
  return Math.round(v * 10) / 10;
}

function round2(v: number): number {
  return Math.round(v * 100) / 100;
}

export function getInflationZone(inflation: number): InflationZone {
  if (inflation >= 30) return 'critical';
  if (inflation >= 20) return 'danger';
  if (inflation >= 10) return 'warning';
  return 'safe';
}

export function createInitialHubs(): Record<HubId, HubState> {
  return {
    taghaza: { id: 'taghaza', goldStock: 110, saltStock: 320, caravansThisCycle: 6 },
    timbuktu: { id: 'timbuktu', goldStock: 210, saltStock: 230, caravansThisCycle: 10 },
    gao: { id: 'gao', goldStock: 185, saltStock: 190, caravansThisCycle: 8 },
    bambuk: { id: 'bambuk', goldStock: 340, saltStock: 120, caravansThisCycle: 7 },
    niani: { id: 'niani', goldStock: 280, saltStock: 220, caravansThisCycle: 11 },
  };
}

export function createInitialState(bestScore = 0, showTutorial = true): GameState {
  return {
    screen: 'title',
    paused: false,
    autoAdvance: false,
    cycle: 1,
    maxCycles: MAX_CYCLES,
    year: 1,
    seasonIndex: 0,
    seasonName: SEASONS[0],

    bullion: 1200,
    inflation: 4.0,
    goldSaltRatio: 1.0,
    diplomacy: 58,
    caravanVolume: 24,
    score: 0,
    bestScore,

    tariffRate: 8,
    exchangePolicy: 'balanced',
    gradualReleaseEnabled: false,
    gradualReleaseRate: 90,

    hubs: createInitialHubs(),
    selectedHubId: null,
    sandstorm: {
      active: false,
      routeId: null,
      routeLabel: '',
      cyclesRemaining: 0,
      mitigated: false,
    },
    hajj: {
      nextCycle: 6,
      requiredGold: HAJJ_REQUIREMENTS[0],
      fundedGold: 0,
      completedCount: 0,
      lastResult: 'none',
    },
    history: [
      {
        cycle: 1,
        inflation: 4.0,
        ratio: 1.0,
        bullion: 1200,
        caravanVolume: 24,
      },
    ],
    lastReport: {
      cycle: 1,
      seasonName: SEASONS[0],
      tollRevenue: 0,
      exchangeNetGold: 0,
      gradualReleased: 0,
      emergencySpent: 0,
      inflationDelta: 0,
      summary:
        'Caravans are loaded at Taghaza and Bambuk. Set your policies and advance the first trade cycle.',
    },

    tutorialActive: showTutorial,
    tutorialStepIndex: 0,
    seenPopups: [],
    activePopup: null,
    glossaryOpen: false,

    outcome: 'none',
    outcomeTitle: '',
    outcomeSummary: '',
    lives: 3,
  };
}

export function estimateCaravanVolume(
  tariffRate: number,
  sandstormActive: boolean,
  sandstormMitigated: boolean,
): number {
  // Sweet spot around 5%–10% tariff; high tariffs discourage merchants
  const tariffFactor = clamp(1.24 - tariffRate * 0.032, 0.35, 1.18);
  const baseVolume = 25 * tariffFactor;
  const stormPenalty = sandstormActive && !sandstormMitigated ? 0.45 : 1.0;
  return Math.max(4, Math.round(baseVolume * stormPenalty));
}

export function estimateTollRevenue(
  tariffRate: number,
  caravanVolume: number,
): number {
  // Each caravan carries ~18 Mithqals of taxable cargo value
  return Math.round(caravanVolume * 18 * (tariffRate / 100) * 3.1);
}

export function computeScore(state: GameState): number {
  const bullionScore = Math.min(1800, Math.round(state.bullion * 0.65));
  const stabilityScore = Math.round(Math.max(0, 30 - state.inflation) * 42);
  const diplomacyScore = Math.round(state.diplomacy * 16);
  const cycleBonus = (state.cycle - 1) * 55;
  return Math.max(0, bullionScore + stabilityScore + diplomacyScore + cycleBonus);
}

export function setTariff(state: GameState, rate: number): void {
  state.tariffRate = clamp(Math.round(rate), 2, 25);
  state.caravanVolume = estimateCaravanVolume(
    state.tariffRate,
    state.sandstorm.active,
    state.sandstorm.mitigated,
  );
}

export function setExchangePolicy(
  state: GameState,
  policy: ExchangePolicy,
): void {
  state.exchangePolicy = policy;
}

export function setGradualRelease(
  state: GameState,
  enabled: boolean,
  rate?: number,
): void {
  state.gradualReleaseEnabled = enabled;
  if (rate !== undefined) {
    state.gradualReleaseRate = clamp(rate, 60, 140);
  }
}

export function deployEmergencyReserves(state: GameState): {
  ok: boolean;
  message: string;
} {
  if (!state.sandstorm.active) {
    return { ok: false, message: 'All caravan routes are currently clear.' };
  }
  if (state.sandstorm.mitigated) {
    return { ok: false, message: 'Relief caravans are already deployed!' };
  }
  if (state.bullion < EMERGENCY_RESERVE_COST) {
    return {
      ok: false,
      message: `Need ${EMERGENCY_RESERVE_COST} Mithqals to dispatch relief caravans.`,
    };
  }

  state.bullion -= EMERGENCY_RESERVE_COST;
  state.sandstorm.mitigated = true;
  state.caravanVolume = estimateCaravanVolume(
    state.tariffRate,
    state.sandstorm.active,
    true,
  );
  state.diplomacy = clamp(state.diplomacy + 4, 0, 100);
  state.inflation = round1(Math.max(1.5, state.inflation - 1.2));
  state.lastReport = {
    ...state.lastReport,
    emergencySpent: state.lastReport.emergencySpent + EMERGENCY_RESERVE_COST,
    summary: `Emergency guides & relief camels cleared ${state.sandstorm.routeLabel}! Salt flow restored.`,
  };
  state.score = computeScore(state);
  return {
    ok: true,
    message: 'Relief caravans dispatched! Route stabilized.',
  };
}

function triggerPopupOnce(
  state: GameState,
  popup: EducationalPopup,
): void {
  if (state.seenPopups.includes(popup.id)) return;
  state.seenPopups.push(popup.id);
  state.activePopup = popup;
  state.autoAdvance = false;
}

function pickSandstormRoute(cycle: number): RouteId {
  const stormRoutes: RouteId[] = [
    'taghaza_timbuktu',
    'timbuktu_gao',
    'timbuktu_niani',
  ];
  return stormRoutes[cycle % stormRoutes.length];
}

export interface AdvanceResult {
  sandstormTriggered: boolean;
  hajjOccurred: boolean;
  inflationWarning: boolean;
  gameEnded: boolean;
}

export function advanceCycle(state: GameState): AdvanceResult {
  if (state.screen !== 'playing' || state.outcome !== 'none') {
    return {
      sandstormTriggered: false,
      hajjOccurred: false,
      inflationWarning: false,
      gameEnded: false,
    };
  }

  const prevInflation = state.inflation;
  let sandstormTriggered = false;
  let hajjOccurred = false;
  let inflationWarning = false;

  // 1. Evaluate caravan traffic & toll revenue for the closing cycle
  const volume = estimateCaravanVolume(
    state.tariffRate,
    state.sandstorm.active,
    state.sandstorm.mitigated,
  );
  state.caravanVolume = volume;
  const tollRevenue = estimateTollRevenue(state.tariffRate, volume);

  // 2. Apply Gold-to-Salt Exchange Policy
  let exchangeNetGold = 0;
  let saltFlowBonus = 0;
  let inflationPolicyEffect = 0;
  let ratioTargetShift = 0;

  if (state.exchangePolicy === 'conserve_gold') {
    // Hold gold in treasury -> saves bullion & cools inflation, but slows salt imports slightly
    exchangeNetGold = 45;
    saltFlowBonus = -18;
    inflationPolicyEffect = -1.1;
    ratioTargetShift = -0.07;
  } else if (state.exchangePolicy === 'subsidize_salt') {
    // Spend bullion to bring extra Taghaza salt -> strongly cools inflation & boosts diplomacy
    exchangeNetGold = -55;
    saltFlowBonus = 36;
    inflationPolicyEffect = -1.7;
    ratioTargetShift = -0.1;
  } else {
    // Balanced 1:1 exchange
    exchangeNetGold = 15;
    saltFlowBonus = 8;
    inflationPolicyEffect = -0.4;
    ratioTargetShift = 0;
  }

  // 3. Gradual Release Strategy (pre-funding the upcoming Hajj smoothly)
  let gradualReleased = 0;
  let gradualInflationBump = 0;
  const remainingHajjNeed = Math.max(
    0,
    state.hajj.requiredGold - state.hajj.fundedGold,
  );

  if (state.gradualReleaseEnabled && remainingHajjNeed > 0) {
    gradualReleased = Math.min(
      state.gradualReleaseRate,
      remainingHajjNeed,
      Math.max(0, state.bullion + tollRevenue + exchangeNetGold - 60),
    );
    if (gradualReleased > 0) {
      state.hajj.fundedGold += gradualReleased;
      // Gentle, absorbable inflation effect (much smaller than lump-sum dump!)
      gradualInflationBump = (gradualReleased / 100) * 0.85;
      state.diplomacy = clamp(state.diplomacy + 2, 0, 100);
    }
  }

  // Apply treasury changes before Hajj
  const royalUpkeep = 65; // Palace, oasis guards, road maintenance
  state.bullion = Math.round(
    state.bullion + tollRevenue + exchangeNetGold - gradualReleased - royalUpkeep,
  );

  // 4. Update hub stocks & Gold-to-Salt Ratio
  const stormPenalty =
    state.sandstorm.active && !state.sandstorm.mitigated ? 0.52 : 1.0;
  const saltDelivered = Math.round((volume * 10 + saltFlowBonus) * stormPenalty);
  const goldDelivered = Math.round(volume * 9.5 + gradualReleased * 0.45);

  state.hubs.taghaza.saltStock = clamp(
    state.hubs.taghaza.saltStock + 24 - Math.round(volume * 0.7),
    90,
    420,
  );
  state.hubs.bambuk.goldStock = clamp(
    state.hubs.bambuk.goldStock + 22 - Math.round(volume * 0.6),
    90,
    420,
  );
  state.hubs.timbuktu.saltStock = clamp(
    Math.round(state.hubs.timbuktu.saltStock * 0.75 + saltDelivered * 0.35),
    40,
    380,
  );
  state.hubs.timbuktu.goldStock = clamp(
    Math.round(state.hubs.timbuktu.goldStock * 0.75 + goldDelivered * 0.32),
    40,
    380,
  );
  state.hubs.gao.saltStock = clamp(
    Math.round(state.hubs.gao.saltStock * 0.75 + saltDelivered * 0.28),
    40,
    380,
  );
  state.hubs.gao.goldStock = clamp(
    Math.round(state.hubs.gao.goldStock * 0.75 + goldDelivered * 0.38),
    40,
    380,
  );
  state.hubs.niani.saltStock = clamp(
    Math.round(state.hubs.niani.saltStock * 0.75 + saltDelivered * 0.34),
    40,
    380,
  );
  state.hubs.niani.goldStock = clamp(
    Math.round(state.hubs.niani.goldStock * 0.75 + goldDelivered * 0.36),
    40,
    380,
  );

  // Update per-hub caravan counts for display
  const hubScale = volume / 24;
  state.hubs.taghaza.caravansThisCycle = Math.max(2, Math.round(6 * hubScale));
  state.hubs.timbuktu.caravansThisCycle = Math.max(3, Math.round(10 * hubScale));
  state.hubs.gao.caravansThisCycle = Math.max(2, Math.round(8 * hubScale));
  state.hubs.bambuk.caravansThisCycle = Math.max(2, Math.round(7 * hubScale));
  state.hubs.niani.caravansThisCycle = Math.max(3, Math.round(11 * hubScale));

  // Ratio reflects gold availability relative to salt availability
  const totalMarketGold =
    state.hubs.timbuktu.goldStock +
    state.hubs.gao.goldStock +
    state.hubs.niani.goldStock;
  const totalMarketSalt = Math.max(
    120,
    state.hubs.timbuktu.saltStock +
      state.hubs.gao.saltStock +
      state.hubs.niani.saltStock,
  );
  const rawRatio = totalMarketGold / totalMarketSalt + ratioTargetShift;
  state.goldSaltRatio = round2(
    clamp(state.goldSaltRatio * 0.45 + rawRatio * 0.55, 0.55, 1.85),
  );

  // 5. Inflation calculation
  // High tariffs choke salt supply -> push inflation up; unmitigated sandstorm -> pushes inflation up
  const tariffInflationPush =
    state.tariffRate > 12 ? (state.tariffRate - 12) * 0.32 : -0.2;
  const stormInflationPush =
    state.sandstorm.active && !state.sandstorm.mitigated ? 3.8 : 0;
  const ratioInflationPush =
    state.goldSaltRatio > 1.12 ? (state.goldSaltRatio - 1.12) * 5.0 : -0.35;

  let naturalCooling = state.inflation > 5.5 ? -0.65 : 0;
  let inflationDelta =
    tariffInflationPush +
    stormInflationPush +
    ratioInflationPush +
    gradualInflationBump +
    inflationPolicyEffect +
    naturalCooling;

  // Diplomacy gently tracks tariff fairness and salt supply
  if (state.tariffRate <= 11 && stormPenalty === 1) {
    state.diplomacy = clamp(state.diplomacy + 1.5, 0, 100);
  } else if (state.tariffRate >= 18) {
    state.diplomacy = clamp(state.diplomacy - 3, 0, 100);
  }

  let summary = `Collected ${tollRevenue} Mithqals in oasis tolls (${volume} caravans).`;

  // 6. Check Annual Hajj Pilgrimage on cycles 6, 12, 18
  const isHajjCycle = state.cycle === state.hajj.nextCycle;
  if (isHajjCycle) {
    hajjOccurred = true;
    const shortfall = Math.max(
      0,
      state.hajj.requiredGold - state.hajj.fundedGold,
    );
    const fundedPct =
      state.hajj.requiredGold > 0
        ? state.hajj.fundedGold / state.hajj.requiredGold
        : 1;

    if (shortfall > 0) {
      // Lump-sum gold dump into foreign markets!
      state.bullion -= shortfall;
      // Dumping large gold at once causes severe inflation (historical Mansa Musa effect!)
      const lumpSumSpike = (shortfall / 100) * 3.1;
      inflationDelta += lumpSumSpike;
      state.goldSaltRatio = round2(
        clamp(state.goldSaltRatio + shortfall / 1200, 0.55, 1.95),
      );
    }

    if (fundedPct >= 0.85) {
      state.hajj.lastResult = 'gradual_success';
      state.diplomacy = clamp(state.diplomacy + 14, 0, 100);
      summary = `Annual Hajj celebrated! Your Gradual Release funded ${Math.round(
        fundedPct * 100,
      )}% smoothly—Diplomacy soared!`;
    } else if (fundedPct >= 0.4) {
      state.hajj.lastResult = 'partial_spike';
      state.diplomacy = clamp(state.diplomacy + 5, 0, 100);
      summary = `Hajj completed, but releasing ${shortfall} Mithqals at once caused an inflation jump!`;
    } else {
      state.hajj.lastResult = 'lump_sum_spike';
      state.diplomacy = clamp(state.diplomacy - 6, 0, 100);
      summary = `Lump-sum Hajj dump of ${shortfall} Mithqals flooded foreign markets and spiked inflation!`;
    }

    state.hajj.completedCount += 1;
    const nextIdx = Math.min(
      HAJJ_REQUIREMENTS.length - 1,
      state.hajj.completedCount,
    );
    state.hajj.nextCycle = state.cycle + 6;
    state.hajj.requiredGold = HAJJ_REQUIREMENTS[nextIdx];
    state.hajj.fundedGold = 0;

    triggerPopupOnce(state, {
      id: 'hajj_first',
      badge: 'Annual Hajj Pilgrimage',
      title:
        state.hajj.lastResult === 'gradual_success'
          ? 'A Masterpiece of Hajj Diplomacy!'
          : 'The Hajj Gold Flood!',
      body:
        state.hajj.lastResult === 'gradual_success'
          ? 'Because you used Gradual Release ahead of the pilgrimage, Cairo and Saharan markets absorbed Mali’s gold smoothly without wild price spikes.'
          : `Releasing ${shortfall} Mithqals all at once flooded foreign markets with gold dust—causing prices to jump! Enable Gradual Release early before the next Hajj on Cycle ${state.hajj.nextCycle}.`,
      tip: 'Rule of thumb: Start Gradual Release 4–5 cycles before each Hajj so your fund reaches 100% smoothly.',
      realWorld:
        'Historical Fact: During Mansa Musa’s famous 1324–1325 pilgrimage, his generous lump-sum gold gifts in Cairo lowered the value of gold across Egypt for more than ten years!',
      actionLabel: 'Continue Governing',
      actionType: 'acknowledge',
    });
  }

  state.inflation = round1(clamp(state.inflation + inflationDelta, 1.0, 38.0));
  const actualInflationDelta = round1(state.inflation - prevInflation);

  // Update lives indicator (visual health reflecting inflation danger)
  if (state.inflation >= 24) state.lives = 1;
  else if (state.inflation >= 15) state.lives = 2;
  else state.lives = 3;

  // 7. Check Win / Loss conditions before advancing cycle counter
  let gameEnded = false;
  if (state.inflation >= 30) {
    state.outcome = 'hyperinflation';
    state.screen = 'gameover';
    state.autoAdvance = false;
    state.lives = 0;
    state.outcomeTitle = 'Hyperinflation Crisis!';
    state.outcomeSummary =
      'Prices climbed past 30% because too much gold flooded markets or salt routes stayed blocked too long. Next time, use Gradual Release before the Hajj and deploy Emergency Reserves during sandstorms!';
    gameEnded = true;
  } else if (state.bullion <= 0) {
    state.bullion = 0;
    state.outcome = 'bankruptcy';
    state.screen = 'gameover';
    state.autoAdvance = false;
    state.lives = 0;
    state.outcomeTitle = 'Royal Treasury Depleted!';
    state.outcomeSummary =
      'The Mansa’s bullion vault ran dry! Keep your Oasis Toll Tariff around 7%–11% so caravans generate steady revenue, and avoid overspending before building reserves.';
    gameEnded = true;
  } else if (state.cycle >= state.maxCycles) {
    state.outcome = 'victory';
    state.screen = 'gameover';
    state.autoAdvance = false;
    state.outcomeTitle = 'Golden Age of Mali Secured!';
    state.outcomeSummary = `You guided the Mali Empire through all ${state.maxCycles} trade cycles with ${state.inflation.toFixed(
      1,
    )}% inflation, ${state.bullion.toLocaleString()} Mithqals in royal bullion, and ${Math.round(
      state.diplomacy,
    )}/100 Hajj Diplomacy!`;
    gameEnded = true;
  }

  // 8. Advance cycle clock & trigger upcoming events if still playing
  if (!gameEnded) {
    state.cycle += 1;
    state.year = Math.floor((state.cycle - 1) / 6) + 1;
    state.seasonIndex = (state.cycle - 1) % SEASONS.length;
    state.seasonName = SEASONS[state.seasonIndex];

    // Manage existing sandstorm duration
    if (state.sandstorm.active) {
      state.sandstorm.cyclesRemaining -= 1;
      if (state.sandstorm.cyclesRemaining <= 0) {
        state.sandstorm = {
          active: false,
          routeId: null,
          routeLabel: '',
          cyclesRemaining: 0,
          mitigated: false,
        };
      }
    }

    // Trigger deterministic educational sandstorms on cycles 3, 8, 14 (and occasionally 11 if calm)
    const shouldStorm =
      !state.sandstorm.active &&
      (state.cycle === 3 || state.cycle === 8 || state.cycle === 14);
    if (shouldStorm) {
      const routeId = pickSandstormRoute(state.cycle);
      const routeCfg = ROUTES.find((r) => r.id === routeId)!;
      state.sandstorm = {
        active: true,
        routeId,
        routeLabel: routeCfg.label,
        cyclesRemaining: 2,
        mitigated: false,
      };
      sandstormTriggered = true;
      summary = `Sudden Sandstorm on ${routeCfg.label}! Caravans delayed—consider Emergency Reserves.`;

      triggerPopupOnce(state, {
        id: 'sandstorm_intro',
        badge: 'New Event · Supply Shock',
        title: 'Sudden Saharan Sandstorm!',
        body: `A fierce dust storm has struck the ${routeCfg.label}, delaying caravans and cutting rock salt deliveries in half. If left unaddressed, salt shortages will push inflation upward!`,
        tip: `Click "Deploy Emergency Reserves" (${EMERGENCY_RESERVE_COST} Mithqals) to send desert guides & relief camels and restore trade immediately.`,
        realWorld:
          'In real economics, weather disasters that suddenly reduce supply are called "Supply Shocks." Emergency reserves help communities keep essential goods flowing.',
        actionLabel: 'Deploy Relief Now (-120M)',
        actionType: 'deploy_emergency',
      });
    }

    // Trigger Gradual Release explanation wizard on Cycle 2 (well before Cycle 6 Hajj!)
    if (state.cycle === 2 && !state.activePopup) {
      triggerPopupOnce(state, {
        id: 'gradual_release_intro',
        badge: 'New Policy · Hajj Planning',
        title: 'Meet the Gradual Release Strategy',
        body: `The Annual Hajj Pilgrimage arrives on Cycle 6 and needs ${state.hajj.requiredGold} Mithqals of gold. Dumping all that gold at once floods foreign markets and spikes inflation!`,
        tip: 'Turn ON "Gradual Release" now to slowly inject 90 Mithqals per cycle. Markets absorb it calmly, and your Hajj Fund fills up safely.',
        realWorld:
          'Modern central banks and treasuries spread large spending over time for the exact same reason: steady release keeps prices predictable.',
        actionLabel: 'Enable Gradual Release',
        actionType: 'enable_gradual',
      });
    }

    // First-time inflation warning if player crosses 12%
    if (state.inflation >= 12 && !state.activePopup) {
      inflationWarning = true;
      triggerPopupOnce(state, {
        id: 'inflation_warning',
        badge: 'Treasury Alert · Inflation Rising',
        title: 'Watch the Inflation Meter!',
        body: `Inflation has reached ${state.inflation.toFixed(
          1,
        )}%. When inflation climbs past 20%, markets grow unstable—and hitting 30% triggers Hyperinflation!`,
        tip: 'To cool inflation: keep Oasis Tariffs near 7%–10%, switch Exchange Policy to "Subsidize Salt" or "Conserve Gold", and deploy relief during sandstorms.',
        realWorld:
          'Inflation happens when money grows faster than goods. Increasing the supply of goods (like salt) or slowing gold release helps bring prices back down.',
        actionLabel: 'Got It, Warden',
        actionType: 'acknowledge',
      });
    }
  }

  state.score = computeScore(state);
  if (state.score > state.bestScore) {
    state.bestScore = state.score;
  }

  state.lastReport = {
    cycle: state.cycle,
    seasonName: state.seasonName,
    tollRevenue,
    exchangeNetGold,
    gradualReleased,
    emergencySpent: 0,
    inflationDelta: actualInflationDelta,
    summary,
  };

  state.history.push({
    cycle: state.cycle,
    inflation: state.inflation,
    ratio: state.goldSaltRatio,
    bullion: state.bullion,
    caravanVolume: volume,
  });
  if (state.history.length > 18) {
    state.history.shift();
  }

  return {
    sandstormTriggered,
    hajjOccurred,
    inflationWarning,
    gameEnded,
  };
}
