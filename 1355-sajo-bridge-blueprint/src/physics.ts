import { TOOL_COSTS } from './scenarios';
import {
  BridgeMetrics,
  BridgePiece,
  CellData,
  CrossingStrategy,
  ElementStress,
  GridCoord,
  ScenarioConfig,
} from './types';

export function coordKey(c: number, r: number): string {
  return `${c},${r}`;
}

export function getCell(scenario: ScenarioConfig, c: number, r: number): CellData | undefined {
  if (c < 0 || c >= scenario.cols || r < 0 || r >= scenario.rows) return undefined;
  return scenario.cells[r * scenario.cols + c];
}

/**
 * BFS path from west abutment to east abutment through placed span tiles.
 */
export function findBridgePath(
  scenario: ScenarioConfig,
  pieces: Map<string, BridgePiece>
): GridCoord[] | null {
  const start = scenario.westAbutment;
  const goal = scenario.eastAbutment;
  const startKey = coordKey(start.c, start.r);
  const goalKey = coordKey(goal.c, goal.r);

  const queue: GridCoord[] = [start];
  const parent = new Map<string, GridCoord | null>();
  parent.set(startKey, null);

  const dirs = [
    { dc: 1, dr: 0 },
    { dc: -1, dr: 0 },
    { dc: 0, dr: -1 },
    { dc: 0, dr: 1 },
  ];

  while (queue.length > 0) {
    const cur = queue.shift()!;
    const curKey = coordKey(cur.c, cur.r);
    if (curKey === goalKey) {
      const path: GridCoord[] = [];
      let node: GridCoord | null = cur;
      while (node) {
        path.push(node);
        node = parent.get(coordKey(node.c, node.r)) ?? null;
      }
      path.reverse();
      return path;
    }

    for (const d of dirs) {
      const nc = cur.c + d.dc;
      const nr = cur.r + d.dr;
      const nKey = coordKey(nc, nr);
      if (parent.has(nKey)) continue;

      const cell = getCell(scenario, nc, nr);
      if (!cell) continue;

      const isGoal = nKey === goalKey;
      const piece = pieces.get(nKey);
      const hasDeck = piece && piece.spanType !== 'none';

      if (isGoal || hasDeck) {
        parent.set(nKey, cur);
        queue.push({ c: nc, r: nr });
      }
    }
  }
  return null;
}

export function computeBudgetUsed(pieces: Map<string, BridgePiece>): number {
  let total = 0;
  for (const p of pieces.values()) {
    if (p.hasPontoon) total += TOOL_COSTS.pontoon;
    if (p.spanType === 'truss') total += TOOL_COSTS.truss;
    if (p.spanType === 'prefab') total += TOOL_COSTS.prefab;
    if (p.hasCable) total += TOOL_COSTS.cable;
  }
  return total;
}

/**
 * Evaluate structural geometry, load capacity, current drift, approach angle, and stress zones.
 */
export function evaluateBridge(
  scenario: ScenarioConfig,
  pieces: Map<string, BridgePiece>,
  floodSurgeActive: boolean,
  strategy: CrossingStrategy,
  activeWagonCells?: Set<string>
): BridgeMetrics {
  const budgetUsed = computeBudgetUsed(pieces);
  const path = findBridgePath(scenario, pieces);
  const connected = path !== null;

  const floodMult = floodSurgeActive && scenario.supportsFloodSurge ? scenario.floodMultiplier : 1.0;

  // Strategy modifiers (Scenario 3 historical comparison)
  const effectiveRequiredLoad =
    scenario.supportsStrategy && strategy === 'split_ford'
      ? Math.round(scenario.requiredLoadTons * 0.82 * 10) / 10
      : scenario.requiredLoadTons;

  const strategyDriftFactor =
    scenario.supportsStrategy && strategy === 'main_angled' ? 0.86 : 1.0;

  // Collect all support nodes (banks + pontoons)
  const supports: Array<{ c: number; r: number; isRock: boolean }> = [
    { c: scenario.westAbutment.c, r: scenario.westAbutment.r, isRock: true },
    { c: scenario.eastAbutment.c, r: scenario.eastAbutment.r, isRock: true },
  ];
  for (const p of pieces.values()) {
    if (p.hasPontoon) {
      const cell = getCell(scenario, p.c, p.r);
      supports.push({ c: p.c, r: p.r, isRock: cell?.terrain === 'rock' });
    }
  }

  const stresses = new Map<string, ElementStress>();
  let minSpanCapacity = Infinity;
  let totalDriftForce = 0;
  let pontoonCount = 0;
  let totalAngleOffset = 0;
  let spanCount = 0;

  // Evaluate each placed piece
  for (const [key, piece] of pieces.entries()) {
    const cell = getCell(scenario, piece.c, piece.r);
    if (!cell) continue;

    let loadStress = 0.15;
    let driftStress = 0.1;
    let reason = 'Within safe drafting tolerance.';

    // 1. Span load evaluation (bending moment grows with unsupported distance)
    if (piece.spanType !== 'none') {
      spanCount++;
      let minDist = Infinity;
      let nearestOnRock = false;
      for (const s of supports) {
        const d = Math.abs(s.c - piece.c) + Math.abs(s.r - piece.r);
        if (d < minDist) {
          minDist = d;
          nearestOnRock = s.isRock;
        }
      }

      const isPrefab = piece.spanType === 'prefab';
      let baseCap: number;
      if (isPrefab) {
        baseCap = minDist === 0 ? 38 : minDist === 1 ? 32 : minDist === 2 ? 24 : minDist === 3 ? 15 : 9;
      } else {
        baseCap = minDist === 0 ? 25 : minDist === 1 ? 20 : minDist === 2 ? 12.5 : minDist === 3 ? 7.5 : 4.5;
      }

      if (nearestOnRock && minDist <= 1) {
        baseCap *= 1.15;
      }

      // Live wagon pulse during stress test
      const liveFactor = activeWagonCells && activeWagonCells.has(key) ? 1.14 : 1.0;
      const effectiveCap = baseCap / liveFactor;

      if (effectiveCap < minSpanCapacity) {
        minSpanCapacity = effectiveCap;
      }

      loadStress = effectiveRequiredLoad / Math.max(1, effectiveCap);
      if (loadStress >= 0.92) {
        reason = isPrefab
          ? `Long unsupported gap at C${piece.c}-R${piece.r}. Add a Pontoon Support nearby.`
          : `Unsupported truss span at C${piece.c}-R${piece.r} is bending under ${effectiveRequiredLoad}t load. Add a Pontoon or Prefab Span!`;
      } else if (loadStress >= 0.68) {
        reason = `Moderate bending load at C${piece.c}-R${piece.r} (unsupported distance ${minDist}).`;
      }

      totalAngleOffset += Math.abs(piece.r - scenario.westAbutment.r);
    }

    // 2. Pontoon & Current Drift evaluation
    if (piece.hasPontoon) {
      pontoonCount++;
      const v = cell.currentSpeed * floodMult;
      // Drag force proportional to v^2
      let rawDrift = v * v * 2.15 * strategyDriftFactor;

      // Rocky riverbed foundation dramatically stabilizes pontoon anchors
      if (cell.terrain === 'rock') {
        rawDrift *= 0.56;
      }

      // Upstream anchor cable vector resistance: sin(2*theta) peaks at 45 deg
      if (piece.hasCable) {
        const rad = (piece.cableAngle * Math.PI) / 180;
        const angleEfficiency = Math.max(0.35, Math.sin(2 * rad));
        const reduction = 0.72 * angleEfficiency;
        rawDrift *= 1 - reduction;
      }

      totalDriftForce += rawDrift;
      driftStress = rawDrift / Math.max(8, scenario.maxDriftPct * 0.95);

      if (driftStress >= 0.92 && driftStress >= loadStress) {
        if (!piece.hasCable && scenario.unlockedTools.includes('cable')) {
          reason = `Swift current (${v.toFixed(1)} m/s) pushing Pontoon C${piece.c}-R${piece.r} downstream! Attach an upstream Anchor Cable.`;
        } else if (piece.hasCable && (piece.cableAngle < 32 || piece.cableAngle > 58)) {
          reason = `Anchor Cable at C${piece.c}-R${piece.r} is at ${piece.cableAngle}°. Adjust closer to 45° for maximum upstream grip!`;
        } else {
          reason = `Heavy current drag at C${piece.c}-R${piece.r}. Use Rocky Riverbed diamonds or upstream cables.`;
        }
      }
    }

    const combined = Math.max(loadStress, driftStress);
    const zone: 'safe' | 'moderate' | 'critical' =
      combined >= 0.94 ? 'critical' : combined >= 0.66 ? 'moderate' : 'safe';

    stresses.set(key, {
      key,
      c: piece.c,
      r: piece.r,
      loadStress,
      driftStress,
      combined,
      zone,
      reason,
    });
  }

  // Aggregate metrics
  const loadCapacityTons =
    spanCount === 0 || !Number.isFinite(minSpanCapacity)
      ? 0
      : Math.round(minSpanCapacity * 10) / 10;

  // Average drift across pontoons (or baseline channel drift if spans have no pontoons)
  let currentDriftPct = 0;
  if (pontoonCount > 0) {
    currentDriftPct = Math.round((totalDriftForce / pontoonCount) * 10) / 10;
  } else if (spanCount > 0) {
    // Unsupported hanging bridge suffers sway
    currentDriftPct = Math.round(scenario.baseCurrentSpeed * floodMult * 8.5 * 10) / 10;
  }

  // Approach angle: 0 deg = straight perpendicular to current (90 deg to bank)
  let approachAngleDeg = 90;
  if (spanCount > 0) {
    const avgRowOffset = totalAngleOffset / spanCount;
    approachAngleDeg = Math.round(90 - Math.min(28, avgRowOffset * 9));
  }
  if (scenario.supportsStrategy && strategy === 'main_angled') {
    approachAngleDeg = 76;
  } else if (scenario.supportsStrategy && strategy === 'split_ford') {
    approachAngleDeg = 68;
  }

  // Safety factor: ratio of capacity to demand on both load and drift
  let safetyFactor = 0;
  if (connected && loadCapacityTons > 0) {
    const loadSF = loadCapacityTons / Math.max(1, effectiveRequiredLoad);
    const driftSF = scenario.maxDriftPct / Math.max(1, currentDriftPct);
    safetyFactor = Math.round(Math.min(loadSF, driftSF) * 100) / 100;
  }

  // Crossing time estimate (minutes) for historical strategy comparison
  let crossingTimeMin = 42;
  let fordBonusPct = 0;
  if (scenario.supportsStrategy) {
    if (strategy === 'split_ford') {
      crossingTimeMin = 24;
      fordBonusPct = 43;
    } else if (strategy === 'main_angled') {
      crossingTimeMin = 34;
      fordBonusPct = 19;
    } else {
      crossingTimeMin = 44;
      fordBonusPct = 0;
    }
  } else {
    crossingTimeMin = Math.max(20, 38 - pontoonCount * 2);
  }

  // Find weakest element
  let weakestElement: ElementStress | null = null;
  for (const st of stresses.values()) {
    if (!weakestElement || st.combined > weakestElement.combined) {
      weakestElement = st;
    }
  }

  const budgetOk = budgetUsed <= scenario.budget;
  const passed =
    connected &&
    budgetOk &&
    loadCapacityTons >= effectiveRequiredLoad &&
    currentDriftPct <= scenario.maxDriftPct &&
    safetyFactor >= scenario.requiredSafetyFactor;

  let summaryDiagnosis = 'Place Pontoons and Truss Spans from West (W) to East (E).';
  if (!connected) {
    summaryDiagnosis = 'Bridge is incomplete — connect a continuous span from West Bank (W) to East Bank (E).';
  } else if (!budgetOk) {
    summaryDiagnosis = `Over drafting budget (${budgetUsed}/${scenario.budget}). Erase extra pieces to stay within materials.`;
  } else if (currentDriftPct > scenario.maxDriftPct) {
    summaryDiagnosis =
      weakestElement?.reason ||
      `Current Drift (${currentDriftPct}%) exceeds the ${scenario.maxDriftPct}% safe limit. Add upstream Anchor Cables!`;
  } else if (loadCapacityTons < effectiveRequiredLoad || safetyFactor < scenario.requiredSafetyFactor) {
    summaryDiagnosis =
      weakestElement?.reason ||
      `Safety Factor (${safetyFactor.toFixed(2)}) is below ${scenario.requiredSafetyFactor.toFixed(2)}. Add Pontoon Supports or Prefab Spans to shorten unsupported gaps!`;
  } else {
    summaryDiagnosis = `Blueprint verified! Safety Factor ${safetyFactor.toFixed(2)}× exceeds the ${scenario.requiredSafetyFactor.toFixed(2)}× target.`;
  }

  return {
    connected,
    loadCapacityTons,
    requiredLoadTons: effectiveRequiredLoad,
    currentDriftPct,
    maxDriftPct: scenario.maxDriftPct,
    approachAngleDeg,
    safetyFactor,
    requiredSafetyFactor: scenario.requiredSafetyFactor,
    budgetUsed,
    budgetLimit: scenario.budget,
    crossingTimeMin,
    fordBonusPct,
    stresses,
    weakestElement,
    passed,
    summaryDiagnosis,
  };
}
