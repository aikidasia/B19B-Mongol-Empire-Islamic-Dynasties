export const WORLD_WIDTH = 1600;
export const WORLD_HEIGHT = 760;

export const RIDGE_CREST_X = 395;
export const VALLEY_START_X = 710;
export const RIDGE_TOP_Y = 305;
export const VALLEY_FLOOR_Y = 585;

export const WAGON_X = 115;
export const TENT_X = 255;
export const ARCHER_POSITIONS_X = [235, 290, 345];
export const STAKES_X = 430;

// Scale: 4.4 world pixels ≈ 1 yard (so 1100px valley ≈ 250 yards, authentic longbow range!)
export const PX_PER_YARD = 4.4;
export const GRAVITY = 420; // world px / s^2

/**
 * Smooth elevation curve representing the English ridge at Crécy-en-Ponthieu.
 * Returns the ground Y coordinate (smaller Y = higher elevation).
 */
export function getGroundY(x: number): number {
  if (x <= RIDGE_CREST_X) {
    // Gentle rise toward the crest
    const t = Math.max(0, Math.min(1, x / RIDGE_CREST_X));
    return RIDGE_TOP_Y + 12 * (1 - t);
  }
  if (x < VALLEY_START_X) {
    // Steep cosine slope descending into the valley
    const t = (x - RIDGE_CREST_X) / (VALLEY_START_X - RIDGE_CREST_X);
    const smooth = 0.5 - 0.5 * Math.cos(t * Math.PI);
    return RIDGE_TOP_Y + (VALLEY_FLOOR_Y - RIDGE_TOP_Y) * smooth;
  }
  // Gentle valley undulation
  const vx = (x - VALLEY_START_X) / (WORLD_WIDTH - VALLEY_START_X);
  return VALLEY_FLOOR_Y + Math.sin(vx * Math.PI * 2.5) * 6;
}

/**
 * Slope angle in radians for placing sprites naturally along the terrain.
 */
export function getGroundSlopeAngle(x: number): number {
  const dx = 12;
  const y1 = getGroundY(Math.max(0, x - dx));
  const y2 = getGroundY(Math.min(WORLD_WIDTH, x + dx));
  return Math.atan2(y2 - y1, dx * 2);
}

/**
 * Compute initial arrow speed (px/s) from draw-weight (lb) and bowstring tension (0..100%).
 * Rain reduces bowstring tension, which lowers launch energy and range.
 */
export function getLaunchSpeed(drawWeightLb: number, tensionPct: number): number {
  const clampedTension = Math.max(45, Math.min(100, tensionPct)) / 100;
  // 65 lb -> ~440 px/s, 140 lb -> ~760 px/s at 100% tension
  const baseSpeed = 240 + drawWeightLb * 3.7;
  // Moisture softens the bowstring elasticity
  return baseSpeed * (0.58 + 0.42 * clampedTension);
}

/**
 * Horizontal wind acceleration in world px/s^2.
 * Positive windMps = tailwind (helps arrows travel farther right).
 * Negative windMps = headwind (pushes arrows back toward the ridge).
 */
export function getWindAccel(windMps: number): number {
  return windMps * 14.5;
}

export interface ArcSample {
  points: Array<{ x: number; y: number }>;
  landingX: number;
  landingY: number;
  rangeYards: number;
  flatRangeYards: number;
  ridgeBonusYards: number;
}

/**
 * Deterministic trajectory sampler shared by both the parchment preview curve
 * and the physics engine.
 */
export function sampleTrajectory(
  startX: number,
  startY: number,
  angleDeg: number,
  drawWeightLb: number,
  tensionPct: number,
  windMps: number
): ArcSample {
  const speed = getLaunchSpeed(drawWeightLb, tensionPct);
  const rad = (angleDeg * Math.PI) / 180;
  const vx0 = Math.cos(rad) * speed;
  const vy0 = -Math.sin(rad) * speed;
  const ax = getWindAccel(windMps);

  const points: Array<{ x: number; y: number }> = [];
  const dt = 0.045;
  let landingX = startX;
  let landingY = startY;

  for (let i = 0; i <= 110; i++) {
    const t = i * dt;
    const x = startX + vx0 * t + 0.5 * ax * t * t;
    const y = startY + vy0 * t + 0.5 * GRAVITY * t * t;
    points.push({ x, y });
    if (i > 2 && y >= getGroundY(x)) {
      landingX = x;
      landingY = getGroundY(x);
      break;
    }
    if (x > WORLD_WIDTH + 80) {
      landingX = x;
      landingY = y;
      break;
    }
  }

  // Also calculate what range would be on flat ground (landing at startY)
  const tFlat = (2 * Math.sin(rad) * speed) / GRAVITY;
  const flatDistPx = Math.max(0, vx0 * tFlat + 0.5 * ax * tFlat * tFlat);
  const ridgeDistPx = Math.max(0, landingX - startX);

  const rangeYards = Math.round(ridgeDistPx / PX_PER_YARD);
  const flatRangeYards = Math.round(flatDistPx / PX_PER_YARD);
  const ridgeBonusYards = Math.max(0, rangeYards - flatRangeYards);

  return {
    points,
    landingX,
    landingY,
    rangeYards,
    flatRangeYards,
    ridgeBonusYards,
  };
}
