import {
  BLOCK_CATALOG,
  type BlockStatics,
  type BlockType,
  type StageConfig,
  type WallAnalysis,
} from './types';
import { GRID_COLS, GRID_ROWS } from './stages';

export function cellKey(row: number, col: number): string {
  return `${row},${col}`;
}

export function createEmptyGrid(): (BlockType | null)[][] {
  return Array.from({ length: GRID_ROWS }, () =>
    Array.from({ length: GRID_COLS }, () => null),
  );
}

/**
 * Pure structural statics solver for a mortarless battered granite wall.
 * Evaluates weight distribution, batter angle, center of gravity, overhang support,
 * top-heavy stacking, and hydrostatic water pressure from seasonal rain.
 */
export function analyzeWall(
  grid: (BlockType | null)[][],
  rainIntensity: number,
  stage: StageConfig,
): WallAnalysis {
  const blocks: BlockStatics[] = [];
  const blockMap = new Map<string, BlockStatics>();

  let totalMass = 0;
  let weightedX = 0;
  let weightedY = 0;
  let maxCourseReached = 0;
  let drainCount = 0;

  // Row extents (minCol, maxCol, count, drains)
  const rowStats = Array.from({ length: GRID_ROWS }, () => ({
    minCol: GRID_COLS,
    maxCol: -1,
    count: 0,
    drains: 0,
    mass: 0,
  }));

  for (let r = 0; r < GRID_ROWS; r++) {
    for (let c = 0; c < GRID_COLS; c++) {
      const t = grid[r][c];
      if (!t) continue;
      const props = BLOCK_CATALOG[t];
      rowStats[r].minCol = Math.min(rowStats[r].minCol, c);
      rowStats[r].maxCol = Math.max(rowStats[r].maxCol, c);
      rowStats[r].count++;
      rowStats[r].mass += props.mass;
      if (t === 'drain') {
        rowStats[r].drains++;
        drainCount++;
      }
      totalMass += props.mass;
      weightedX += (c + 0.5) * props.mass;
      weightedY += (r + 0.5) * props.mass;
      if (r + 1 > maxCourseReached) maxCourseReached = r + 1;
    }
  }

  if (totalMass === 0) {
    return {
      blocks,
      blockMap,
      blockCount: 0,
      maxCourseReached: 0,
      baseWidth: 0,
      topWidth: 0,
      batterAngleDeg: 0,
      cogX: GRID_COLS * 0.5,
      cogY: 0,
      stabilityScore: 100,
      maxStress: 0,
      drainCount: 0,
      waterLevelRows: 0,
      failedCount: 0,
      advisorMessage:
        'Start by laying a wide row of Heavy Base granite along Course 1 (bottom row) to anchor your enclosure.',
      advisorTone: 'info',
    };
  }

  const cogX = weightedX / totalMass;
  const cogY = weightedY / totalMass;
  const baseRow = rowStats[0];
  const baseWidth = baseRow.count > 0 ? baseRow.maxCol - baseRow.minCol + 1 : 0;
  const topRowIdx = Math.max(0, maxCourseReached - 1);
  const topRow = rowStats[topRowIdx];
  const topWidth = topRow.count > 0 ? topRow.maxCol - topRow.minCol + 1 : 0;

  // Compute average batter slope angle (degrees inward from vertical)
  // Cell aspect: each course height = 0.68m, col width = 0.82m
  let batterAngleDeg = 0;
  if (maxCourseReached >= 2 && baseRow.count > 0 && topRow.count > 0) {
    const heightSpan = (maxCourseReached - 1) * 0.68;
    const widthDelta = (baseWidth - topWidth) * 0.82 * 0.5;
    batterAngleDeg = Math.atan2(widthDelta, heightSpan) * (180 / Math.PI);
  }

  // Water level behind inner face during rain
  const effectiveDrainRelief = Math.min(0.86, drainCount * 0.28);
  const waterLevelRows =
    rainIntensity > 0
      ? Math.min(maxCourseReached, maxCourseReached * rainIntensity * (1.0 - effectiveDrainRelief * 0.72))
      : 0;

  // Compute cumulative load from top down per column
  const columnLoadAbove: number[][] = Array.from({ length: GRID_ROWS }, () =>
    Array.from({ length: GRID_COLS }, () => 0),
  );
  for (let r = GRID_ROWS - 1; r >= 0; r--) {
    for (let c = 0; c < GRID_COLS; c++) {
      const t = grid[r][c];
      if (!t) continue;
      let above = 0;
      if (r + 1 < GRID_ROWS) {
        // Load spreads slightly to neighboring stones below (coursed masonry arching)
        const direct = grid[r + 1][c] ? BLOCK_CATALOG[grid[r + 1][c]!].mass + columnLoadAbove[r + 1][c] : 0;
        const left = c > 0 && grid[r + 1][c - 1] ? (BLOCK_CATALOG[grid[r + 1][c - 1]!].mass + columnLoadAbove[r + 1][c - 1]) * 0.22 : 0;
        const right = c + 1 < GRID_COLS && grid[r + 1][c + 1] ? (BLOCK_CATALOG[grid[r + 1][c + 1]!].mass + columnLoadAbove[r + 1][c + 1]) * 0.22 : 0;
        above = direct * 0.72 + left + right;
      }
      columnLoadAbove[r][c] = above;
    }
  }

  // Base center & kern (middle third) eccentricity check
  const baseCenter = baseRow.count > 0 ? (baseRow.minCol + baseRow.maxCol + 1) * 0.5 : GRID_COLS * 0.5;
  const eccentricity = baseWidth > 0 ? Math.abs(cogX - baseCenter) / (baseWidth * 0.5) : 1.0;

  // Height-to-base slenderness ratio (ideal <= 1.55 for dry-stone granite)
  const slenderness = baseWidth > 0 ? maxCourseReached / baseWidth : 4.0;
  const cogHeightRatio = maxCourseReached > 0 ? cogY / maxCourseReached : 0.5;

  let maxStress = 0;
  let totalStress = 0;
  let failedCount = 0;
  let overhangCount = 0;
  let topHeavyCount = 0;
  let waterOverloadCount = 0;
  let verticalPenaltyCount = 0;

  for (let r = 0; r < GRID_ROWS; r++) {
    // Check local drainage relief for this course and neighbors
    const localDrains =
      rowStats[r].drains +
      (r > 0 ? rowStats[r - 1].drains * 0.65 : 0) +
      (r + 1 < GRID_ROWS ? rowStats[r + 1].drains * 0.45 : 0);
    const localDrainFactor = Math.max(0.14, 1.0 - localDrains * 0.42);

    // Hydrostatic pressure increases with depth below waterLevelRows
    const depthBelowWater = Math.max(0, waterLevelRows - r);
    const courseWaterPressure =
      rainIntensity > 0 ? depthBelowWater * 0.52 * rainIntensity * localDrainFactor : 0;

    // Check if this course widens outward compared to the course below (negative batter / overhang)
    const rowBelow = r > 0 ? rowStats[r - 1] : null;
    const isRowWiderThanBelow =
      rowBelow !== null && rowBelow.count > 0 && rowStats[r].count > rowBelow.count;

    // Check if an entire course is ONLY drain blocks (weakens shear continuity)
    const allDrainsRow = rowStats[r].count > 0 && rowStats[r].drains === rowStats[r].count;

    for (let c = 0; c < GRID_COLS; c++) {
      const t = grid[r][c];
      if (!t) continue;

      const props = BLOCK_CATALOG[t];
      const belowCenter = r === 0 ? true : grid[r - 1][c] !== null;
      const belowLeft = r === 0 ? true : c > 0 && grid[r - 1][c - 1] !== null;
      const belowRight = r === 0 ? true : c + 1 < GRID_COLS && grid[r - 1][c + 1] !== null;
      const supported = belowCenter || (belowLeft && belowRight);

      // Check top-heavy: heavy stone placed on upper half or directly on a much lighter stone
      const blockBelow = r > 0 ? grid[r - 1][c] : null;
      const lighterBelow =
        blockBelow !== null && BLOCK_CATALOG[blockBelow].mass < props.mass - 0.5;
      const heavyUpHigh = t === 'heavy' && r >= Math.max(3, Math.floor(stage.targetCourses * 0.65));
      const topHeavy = lighterBelow || heavyUpHigh;
      if (topHeavy) topHeavyCount++;

      // Gravity load
      const gravityForce = props.mass + columnLoadAbove[r][c];

      // Interlocking bonus if flanked by neighbors on the same course
      const hasLeft = c > 0 && grid[r][c - 1] !== null;
      const hasRight = c + 1 < GRID_COLS && grid[r][c + 1] !== null;
      const interlockBonus = (hasLeft ? 0.12 : 0) + (hasRight ? 0.12 : 0);

      // Friction resistance (reduced slightly if saturated with trapped water)
      const saturationPenalty = Math.min(0.45, courseWaterPressure * 0.22);
      const frictionCoeff = Math.max(0.25, props.friction + interlockBonus - saturationPenalty);
      const frictionForce = gravityForce * frictionCoeff;

      // Outward thrust:
      // 1. Base lateral soil/masonry thrust proportional to load & poor batter
      let batterFactor = 0.26;
      if (maxCourseReached >= 3) {
        if (batterAngleDeg < 2.0) {
          // Too vertical or inverted!
          batterFactor = 0.62 + Math.max(0, -batterAngleDeg) * 0.06;
          if (r >= 1) verticalPenaltyCount++;
        } else if (batterAngleDeg < 5.0) {
          batterFactor = 0.42;
        } else if (batterAngleDeg <= 18.0) {
          batterFactor = 0.20; // Ideal Great Zimbabwe battered zone
        } else {
          batterFactor = 0.24;
        }
      }

      // Outer edge blocks experience more outward tipping thrust
      const isEdge = !hasLeft || !hasRight;
      const edgeMultiplier = isEdge ? 1.18 : 0.88;

      let outwardThrust =
        gravityForce * batterFactor * edgeMultiplier +
        courseWaterPressure * (c === rowStats[r].maxCol ? 1.85 : 1.35);

      // Eccentricity / leaning moment
      if (eccentricity > 0.35) {
        outwardThrust += gravityForce * (eccentricity - 0.35) * 0.95;
      }

      // Slenderness penalty if tall and skinny
      if (slenderness > 1.75 && maxCourseReached >= 3) {
        outwardThrust += gravityForce * (slenderness - 1.75) * 0.38;
      }

      // Top-heavy penalty
      if (topHeavy) {
        outwardThrust += 1.45;
      }
      if (cogHeightRatio > 0.48 && maxCourseReached >= 4) {
        outwardThrust += (cogHeightRatio - 0.48) * 3.8;
      }

      // Inverted overhang or unsupported block
      let stress = frictionForce > 0.01 ? outwardThrust / (frictionForce * 1.15) : 1.4;

      if (!supported) {
        stress = Math.max(stress, 1.25);
        overhangCount++;
      } else if (isRowWiderThanBelow && isEdge) {
        stress += 0.38;
        overhangCount++;
      }

      if (allDrainsRow && r < maxCourseReached - 1) {
        stress += 0.32;
      }

      // Water overload flag for advisor
      if (courseWaterPressure > 0.55 && stress > 0.72) {
        waterOverloadCount++;
      }

      stress = Math.max(0, Math.min(1.6, stress));
      const failed = stress >= 1.0;
      if (failed) failedCount++;
      if (stress > maxStress) maxStress = stress;
      totalStress += stress;

      const stat: BlockStatics = {
        row: r,
        col: c,
        type: t,
        stress,
        gravityForce,
        outwardThrust,
        frictionForce,
        waterPressure: courseWaterPressure,
        supported,
        topHeavy,
        failed,
      };
      blocks.push(stat);
      blockMap.set(cellKey(r, c), stat);
    }
  }

  const avgStress = totalStress / Math.max(1, blocks.length);
  // Stability score: 100 when avgStress <= 0.35 and maxStress <= 0.55; drops sharply as stress approaches 1.0
  let stabilityScore = 100 - Math.max(0, avgStress - 0.28) * 78 - Math.max(0, maxStress - 0.55) * 58;
  if (failedCount > 0) {
    stabilityScore = Math.min(stabilityScore, Math.max(8, 52 - failedCount * 10));
  }
  stabilityScore = Math.round(Math.max(0, Math.min(100, stabilityScore)));

  // Master Advisor diagnostic message (plain K-12 language!)
  let advisorMessage = '';
  let advisorTone: 'info' | 'good' | 'danger' = 'info';

  if (overhangCount > 0) {
    advisorMessage =
      'Unsupported stone overhang! Without mortar, every stone needs solid granite directly beneath it or it will tip.';
    advisorTone = 'danger';
  } else if (waterOverloadCount > 0) {
    advisorMessage =
      'Rainwater pressure is pushing your stones outward! Place Drainage Channel blocks in the lower courses to let water escape.';
    advisorTone = 'danger';
  } else if (topHeavyCount > 0) {
    advisorMessage =
      'Your wall is top-heavy! Keep Heavy Base stones on the bottom courses and use lighter Medium or Capstones up high.';
    advisorTone = 'danger';
  } else if (verticalPenaltyCount > 0 || (maxCourseReached >= 3 && batterAngleDeg < 4.5)) {
    advisorMessage =
      'Your wall sides are too vertical! Widen the base and step inward each course for a 6°–14° battered slope.';
    advisorTone = 'danger';
  } else if (eccentricity > 0.38 && maxCourseReached >= 2) {
    advisorMessage =
      'Your wall leans too far to one side! Center upper courses over the middle of your foundation.';
    advisorTone = 'danger';
  } else if (maxCourseReached < stage.targetCourses) {
    const remaining = stage.targetCourses - maxCourseReached;
    if (stage.minDrainsRecommended > 0 && drainCount < stage.minDrainsRecommended && maxCourseReached >= 2) {
      advisorMessage = `Good foundation! Remember to add at least ${stage.minDrainsRecommended} Drainage Channels before running the heavy rain test.`;
      advisorTone = 'info';
    } else {
      advisorMessage = `Solid masonry so far (${stabilityScore}% stability). Build ${remaining} more ${remaining === 1 ? 'course' : 'courses'} upward while tapering inward.`;
      advisorTone = 'info';
    }
  } else if (stage.minDrainsRecommended > 0 && drainCount < stage.minDrainsRecommended) {
    advisorMessage = `Target height reached, but heavy rain will trap water behind the wall! Swap in ${stage.minDrainsRecommended - drainCount} more Drainage Channel(s).`;
    advisorTone = 'danger';
  } else if (stabilityScore >= stage.minStability) {
    advisorMessage = `Excellent dry-stone balance (${stabilityScore}% stability, ${batterAngleDeg.toFixed(1)}° batter)! Press "Run Rain Test" to test your enclosure.`;
    advisorTone = 'good';
  } else {
    advisorMessage = `Stability is ${stabilityScore}% (goal: ${stage.minStability}%). Widen the base or replace glowing red stones to strengthen the wall.`;
    advisorTone = 'danger';
  }

  return {
    blocks,
    blockMap,
    blockCount: blocks.length,
    maxCourseReached,
    baseWidth,
    topWidth,
    batterAngleDeg,
    cogX,
    cogY,
    stabilityScore,
    maxStress,
    drainCount,
    waterLevelRows,
    failedCount,
    advisorMessage,
    advisorTone,
  };
}
