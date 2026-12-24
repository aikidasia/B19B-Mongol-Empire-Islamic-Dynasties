import type {
  AuditPillar,
  AuditReport,
  CityHub,
  ForecastSummary,
  GameStateSnapshot,
  GoodsVolume,
  GradeLetter,
  MonthlyRecord,
  PolicySettings,
  TradeRoute,
} from './types';

export const MONTH_NAMES = [
  'Jan 1356',
  'Feb 1356',
  'Mar 1356',
  'Apr 1356',
  'May 1356',
  'Jun 1356',
  'Jul 1356',
  'Aug 1356',
  'Sep 1356',
  'Oct 1356',
  'Nov 1356',
  'Dec 1356',
];

export const REDEMPTION_MONTHS = [4, 8, 12];
export const RAID_MONTHS = [3, 6, 9, 11];

export const CITY_HUBS: CityHub[] = [
  {
    id: 'khanbaliq',
    name: 'Khanbaliq',
    region: 'Yuan Imperial Capital',
    nx: 0.755,
    ny: 0.475,
    specialty: 'Silk',
    description:
      'Eastern terminus of the Silk Road and seat of the Great Treasury. Produces fine silk bolts and imperial blue-and-white porcelain.',
  },
  {
    id: 'samarkand',
    name: 'Samarkand',
    region: 'Transoxiana Crossroads',
    nx: 0.455,
    ny: 0.455,
    specialty: 'Spices',
    description:
      'Central Asian oasis hub where northern steppe routes meet Indian Ocean spice caravans. Thrives on Ortoq merchant credit.',
  },
  {
    id: 'tabriz',
    name: 'Tabriz',
    region: 'Persian Caravan Exchange',
    nx: 0.285,
    ny: 0.515,
    specialty: 'Porcelain',
    description:
      'Bustling western bazaar linking Persian artisans, Levantine buyers, and Eurasian customs houses.',
  },
  {
    id: 'caffa',
    name: 'Caffa',
    region: 'Black Sea Port',
    nx: 0.175,
    ny: 0.415,
    specialty: 'Silver & Wool',
    description:
      'Maritime gateway to Mediterranean shipping lanes, bringing European silver bars eastward in exchange for Asian luxury goods.',
  },
];

export const TRADE_ROUTES: TradeRoute[] = [
  {
    id: 'r_silk',
    from: 'khanbaliq',
    to: 'samarkand',
    good: 'Silk',
    color: '#1b6b57',
    curveY: -0.045,
  },
  {
    id: 'r_spice',
    from: 'samarkand',
    to: 'tabriz',
    good: 'Spices',
    color: '#b8862d',
    curveY: 0.048,
  },
  {
    id: 'r_porcelain',
    from: 'tabriz',
    to: 'caffa',
    good: 'Porcelain',
    color: '#2c5d88',
    curveY: -0.042,
  },
  {
    id: 'r_express',
    from: 'khanbaliq',
    to: 'tabriz',
    good: 'Silk',
    color: '#8f5f24',
    curveY: -0.095,
  },
];

export function createInitialState(): GameStateSnapshot {
  return {
    screen: 'title',
    month: 1,
    maxMonths: 12,
    silver: 400,
    chao: 360,
    inflation: 2.6,
    reputation: 66,
    score: 0,
    lives: 3,
    totalVolume: 0,
    policy: {
      protectionFee: 6,
      relayToll: 12,
      ortoqLoans: 30,
    },
    lastGoods: {
      silk: 48,
      spice: 42,
      porcelain: 36,
      total: 126,
    },
    raidsRepelled: 0,
    raidsSuffered: 0,
    redemptionsHonored: 0,
    redemptionsMissed: 0,
    history: [],
    seenConcepts: [],
    paused: false,
    player: { role: 'Treasury Superintendent', month: 1 },
  };
}

export function getNextRedemptionInfo(state: GameStateSnapshot): {
  month: number;
  estimatedSilver: number;
  isThisMonth: boolean;
} {
  const nextMonth = REDEMPTION_MONTHS.find((m) => m >= state.month) ?? 12;
  const estimatedSilver = Math.round(state.chao * 0.28);
  return {
    month: nextMonth,
    estimatedSilver,
    isThisMonth: nextMonth === state.month,
  };
}

export function computeGoodsVolume(
  policy: PolicySettings,
  reputation: number,
  inflation: number,
  effectiveLoan: number
): GoodsVolume {
  // Base trade capacity scales with merchant reputation
  const repFactor = 0.65 + (reputation / 100) * 0.65;
  // Inflation above 3% drags down merchant willingness to accept paper chao
  const inflationDrag = Math.max(0.45, 1 - Math.max(0, inflation - 2.5) * 0.042);
  // Relay tolls above 8% steadily reduce caravan traffic
  const tollFactor = Math.max(0.35, 1.14 - policy.relayToll * 0.026);
  // Protection fees add slight cost above 10%, but low protection (<5%) worries merchants
  const protFactor =
    policy.protectionFee < 5
      ? 0.86 + policy.protectionFee * 0.028
      : Math.max(0.68, 1.05 - (policy.protectionFee - 6) * 0.015);
  // Ortoq loans directly finance extra merchant cargo
  const loanBoost = 1 + (effectiveLoan / 120) * 0.42;

  const multiplier = repFactor * inflationDrag * tollFactor * protFactor * loanBoost;
  const silk = Math.max(10, Math.round(46 * multiplier));
  const spice = Math.max(10, Math.round(40 * multiplier));
  const porcelain = Math.max(8, Math.round(34 * multiplier));
  return {
    silk,
    spice,
    porcelain,
    total: silk + spice + porcelain,
  };
}

export function forecastNextMonth(state: GameStateSnapshot): ForecastSummary {
  const { policy } = state;
  const effectiveLoan = Math.min(policy.ortoqLoans, Math.max(0, Math.round(state.silver * 0.55)));
  const goods = computeGoodsVolume(policy, state.reputation, state.inflation, effectiveLoan);
  const grossTradeValue = goods.total * 4.2;
  const tollTotal = grossTradeValue * (policy.relayToll / 100);
  const tollSilver = Math.round(tollTotal * 0.64);
  const estOrtoqReturn = Math.round(effectiveLoan * 1.18);
  const upkeepSilver = 32;
  const redemption = getNextRedemptionInfo(state);
  const redemptionHit = redemption.isThisMonth ? redemption.estimatedSilver : 0;

  const estSilverNet = tollSilver + (estOrtoqReturn - effectiveLoan) - upkeepSilver - redemptionHit;

  const escortLevel: ForecastSummary['escortLevel'] =
    policy.protectionFee >= 7 ? 'Strong' : policy.protectionFee >= 4 ? 'Moderate' : 'Vulnerable';

  const tollBalance: ForecastSummary['tollBalance'] =
    policy.relayToll <= 7 ? 'Stimulating' : policy.relayToll <= 14 ? 'Balanced' : 'Heavy';

  return {
    estVolume: goods.total,
    estSilverNet,
    escortLevel,
    tollBalance,
    estOrtoqReturn,
  };
}

export function advanceSimulationMonth(state: GameStateSnapshot): MonthlyRecord {
  const currentMonth = state.month;
  const monthLabel = MONTH_NAMES[currentMonth - 1] ?? `Month ${currentMonth}`;
  const { policy } = state;

  // 1. Ortoq loan disbursement (capped to 65% of available silver so treasury cannot go deeply negative)
  const ortoqIssued = Math.min(policy.ortoqLoans, Math.max(0, Math.floor(state.silver * 0.65)));
  state.silver -= ortoqIssued;

  // 2. Compute base goods volume for the month
  const volume = computeGoodsVolume(policy, state.reputation, state.inflation, ortoqIssued);

  // 3. Bandit Raid check
  const raidOccurred = RAID_MONTHS.includes(currentMonth);
  let raidRepelled = false;
  let safeArrivalBonus = 0;

  if (raidOccurred) {
    // Escorts repel raids reliably if protectionFee >= 7% (or >= 6% when reputation > 75)
    const raidThreshold = currentMonth >= 9 ? 8 : 7;
    if (policy.protectionFee >= raidThreshold) {
      raidRepelled = true;
      state.raidsRepelled += 1;
      safeArrivalBonus = 24;
      state.reputation = clamp(state.reputation + 5, 0, 100);
    } else {
      raidRepelled = false;
      state.raidsSuffered += 1;
      // Cargo loss from successful raid
      volume.silk = Math.round(volume.silk * 0.74);
      volume.spice = Math.round(volume.spice * 0.74);
      volume.porcelain = Math.round(volume.porcelain * 0.74);
      volume.total = volume.silk + volume.spice + volume.porcelain;
      state.reputation = clamp(state.reputation - 9, 0, 100);
    }
  } else if (policy.protectionFee >= 6) {
    // Calm month safe arrival bonus
    safeArrivalBonus = 10;
    state.reputation = clamp(state.reputation + 2, 0, 100);
  } else if (policy.protectionFee <= 2) {
    state.reputation = clamp(state.reputation - 2, 0, 100);
  }

  // 4. Ortoq loan repayment
  const repaymentRate = raidOccurred && !raidRepelled ? 0.6 : 1.18;
  const ortoqRepaid = Math.round(ortoqIssued * repaymentRate);
  state.silver += ortoqRepaid;

  // 5. Customs duties / Relay Tolls revenue
  const grossTradeValue = volume.total * 4.2;
  const totalDuty = grossTradeValue * (policy.relayToll / 100);
  const tollRevenueSilver = Math.round(totalDuty * 0.64) + safeArrivalBonus;
  const tollRevenueChao = Math.round(totalDuty * 0.36);

  state.silver += tollRevenueSilver;
  // Collecting tolls in chao removes some paper notes from circulation, while minting relay stipends adds some
  const relayStipendChao = 34;
  state.chao = Math.max(80, state.chao - Math.round(tollRevenueChao * 0.45) + relayStipendChao);

  // 6. Monthly imperial relay upkeep (32 silver)
  const upkeepSilver = 32;
  if (state.silver >= upkeepSilver) {
    state.silver -= upkeepSilver;
  } else {
    // Deficit printing of Chao paper money to cover shortfall!
    const shortfall = upkeepSilver - state.silver;
    state.silver = 0;
    state.chao += Math.round(shortfall * 1.45);
  }

  // Reputation nudge from fair vs harsh tolls
  if (policy.relayToll >= 18) {
    state.reputation = clamp(state.reputation - 3, 0, 100);
  } else if (policy.relayToll <= 10) {
    state.reputation = clamp(state.reputation + 1, 0, 100);
  }

  // 7. Periodic Chao Redemption Window (Months 4, 8, 12)
  const redemptionOccurred = REDEMPTION_MONTHS.includes(currentMonth);
  let redemptionHonored = false;
  let redemptionAmount = 0;

  if (redemptionOccurred) {
    redemptionAmount = Math.round(state.chao * 0.28);
    if (state.silver >= redemptionAmount) {
      redemptionHonored = true;
      state.redemptionsHonored += 1;
      state.silver -= redemptionAmount;
      state.chao = Math.max(60, state.chao - redemptionAmount);
      state.inflation = round1(clamp(state.inflation - 1.4, 0.8, 25));
      state.reputation = clamp(state.reputation + 6, 0, 100);
    } else {
      redemptionHonored = false;
      state.redemptionsMissed += 1;
      const paid = Math.max(0, state.silver);
      state.silver = 0;
      state.chao = Math.max(80, state.chao - paid);
      state.inflation = round1(clamp(state.inflation + 4.4, 0.8, 25));
      state.reputation = clamp(state.reputation - 12, 0, 100);
    }
  }

  // 8. Inflation drift based on Silver Backing Ratio
  const backingRatio = state.silver / Math.max(1, state.chao);
  if (backingRatio >= 0.92) {
    state.inflation = round1(clamp(state.inflation - 0.5, 1.0, 25));
  } else if (backingRatio >= 0.72) {
    state.inflation = round1(clamp(state.inflation + 0.5, 1.0, 25));
  } else {
    const gap = 0.72 - backingRatio;
    state.inflation = round1(clamp(state.inflation + 1.1 + gap * 4.0, 1.0, 25));
  }

  // Round treasury values cleanly
  state.silver = Math.round(state.silver);
  state.chao = Math.round(state.chao);
  state.reputation = Math.round(clamp(state.reputation, 0, 100));
  state.lastGoods = volume;
  state.totalVolume += volume.total;

  // Build concise monthly summary
  const summaryParts: string[] = [];
  if (redemptionOccurred) {
    summaryParts.push(
      redemptionHonored
        ? `Chao Redemption honored (${redemptionAmount} silver).`
        : `Solvency crunch! Missed full Chao redemption (${redemptionAmount} silver).`
    );
  }
  if (raidOccurred) {
    summaryParts.push(
      raidRepelled
        ? `Escorts repelled bandits (+${safeArrivalBonus} silver bonus)!`
        : `Bandits raided caravans—cargo and loan returns fell.`
    );
  }
  if (summaryParts.length === 0) {
    summaryParts.push(
      `Moved ${volume.total} cargo units; collected ${tollRevenueSilver} silver in duties & bonuses.`
    );
  }

  const record: MonthlyRecord = {
    month: currentMonth,
    monthLabel,
    volume,
    silverReserves: state.silver,
    chaoCirculation: state.chao,
    inflationRate: state.inflation,
    reputation: state.reputation,
    tollRevenueSilver,
    tollRevenueChao,
    ortoqIssued,
    ortoqRepaid,
    raidOccurred,
    raidRepelled,
    redemptionOccurred,
    redemptionHonored,
    redemptionAmount,
    summary: summaryParts.join(' '),
  };

  state.history.push(record);

  // Update running score
  state.score = computeRunningScore(state);

  // Advance calendar or finish year
  if (currentMonth >= state.maxMonths) {
    state.screen = 'gameover';
  } else {
    state.month = currentMonth + 1;
    state.player.month = state.month;
  }

  return record;
}

function computeRunningScore(state: GameStateSnapshot): number {
  const volumePts = Math.min(350, Math.round((state.totalVolume / 1850) * 350));
  const avgInf =
    state.history.length > 0
      ? state.history.reduce((acc, r) => acc + r.inflationRate, 0) / state.history.length
      : state.inflation;
  const stabilityPts = Math.max(0, Math.min(250, Math.round(250 - Math.max(0, avgInf - 2.0) * 32)));
  const solvencyPts = Math.min(
    200,
    Math.round(Math.min(120, state.silver * 0.35) + state.redemptionsHonored * 28 - state.redemptionsMissed * 45)
  );
  const repPts = Math.round((state.reputation / 100) * 200);
  return Math.max(0, Math.min(1000, volumePts + stabilityPts + Math.max(0, solvencyPts) + repPts));
}

function letterFromScore(pct: number): GradeLetter {
  if (pct >= 90) return 'S';
  if (pct >= 78) return 'A';
  if (pct >= 64) return 'B';
  if (pct >= 48) return 'C';
  return 'D';
}

export function buildAnnualAudit(state: GameStateSnapshot): AuditReport {
  const score = computeRunningScore(state);
  const overallGrade = letterFromScore(score / 10);

  const avgInflation =
    state.history.length > 0
      ? round1(state.history.reduce((s, r) => s + r.inflationRate, 0) / state.history.length)
      : state.inflation;

  const volPct = Math.min(100, Math.round((state.totalVolume / 1750) * 100));
  const stabPct = Math.max(0, Math.min(100, Math.round(100 - Math.max(0, avgInflation - 2.0) * 13)));
  const solvPct = Math.max(
    0,
    Math.min(100, Math.round((state.silver >= 260 ? 55 : (state.silver / 260) * 55) + state.redemptionsHonored * 15 - state.redemptionsMissed * 25))
  );
  const repPct = state.reputation;

  const pillars: AuditPillar[] = [
    {
      name: 'Trade Volume',
      grade: letterFromScore(volPct),
      metric: `${state.totalVolume.toLocaleString()} units`,
      detail: 'Cumulative Silk, Spice & Porcelain shipped',
    },
    {
      name: 'Price Stability',
      grade: letterFromScore(stabPct),
      metric: `${avgInflation.toFixed(1)}% avg inflation`,
      detail: 'Keeping paper chao backed by real silver',
    },
    {
      name: 'Silver Solvency',
      grade: letterFromScore(solvPct),
      metric: `${state.silver} taels · ${state.redemptionsHonored}/3 windows`,
      detail: 'Vault reserves & honored chao redemptions',
    },
    {
      name: 'Merchant Reputation',
      grade: letterFromScore(repPct),
      metric: `${state.reputation}/100 · ${state.raidsRepelled} raids repelled`,
      detail: 'Route safety & Pax Mongolica trust',
    },
  ];

  const lessons: string[] = [];
  if (state.redemptionsHonored === 3) {
    lessons.push(
      'Sound Reserves Build Trust: You honored all 3 Chao Redemption Windows, proving how adequate silver reserves keep paper currency stable.'
    );
  } else {
    lessons.push(
      'Plan Ahead for Redemptions: Saving silver before scheduled Redemption Windows prevents sudden inflation spikes and loss of public trust.'
    );
  }

  if (state.raidsRepelled >= 3) {
    lessons.push(
      'Prevention Pays Off: Steady Caravan Protection Fees funded escorts that repelled bandits and unlocked Safe Arrival Bonuses.'
    );
  } else {
    lessons.push(
      'Security Protects Growth: Underfunding caravan escorts invites bandit losses that cost more than the protection fee itself.'
    );
  }

  if (state.totalVolume >= 1500) {
    lessons.push(
      'Credit & Fair Tariffs Multiply Trade: Combining Ortoq merchant loans with balanced Relay Tolls kept Silk Road commerce flourishing.'
    );
  } else {
    lessons.push(
      'Watch the Tariff Trade-Off: High Relay Tolls raise revenue per caravan, but lowering them slightly and issuing Ortoq loans grows total trade volume.'
    );
  }

  return {
    overallGrade,
    score,
    pillars,
    lessons,
  };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function round1(val: number): number {
  return Math.round(val * 10) / 10;
}
