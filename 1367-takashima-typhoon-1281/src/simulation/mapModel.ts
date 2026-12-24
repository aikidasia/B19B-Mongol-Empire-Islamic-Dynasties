import { WORLD_HEIGHT, WORLD_WIDTH } from '../data/concepts';

/**
 * Geographic model of Takashima Island & Kyushu coastal shoals (Imari Bay, 1281).
 * Coordinate space: 1200 x 760 nautical chart.
 *
 * Layout:
 * - Takashima Island sits around (470, 385), crescent open toward the northeast.
 * - Leeward Shelter Cove is tucked northeast of the island around (565, 315), water depth 4.2m - 6.8m
 *   (safe for 1.8m flat-bottomed river craft, risky near the inner 3.6m lip for 5.2m deep-draft ships).
 * - Deep Channel runs through the north-west and north-east strait (12m - 22m depth).
 * - Kyushu Mainland Coastline curves along the east/southeast edge (x > 990 or bottom-right).
 * - Coastal Shoals (1.5m - 4.4m) border Takashima's rim, the south-west reef, and Kyushu shore.
 */

export const ISLAND_CENTER = { x: 465, y: 390 };
export const ISLAND_DISPLAY_SIZE = 310;

export const LEEWARD_COVE_SPOTS = [
  { x: 545, y: 315 },
  { x: 585, y: 295 },
  { x: 560, y: 355 },
  { x: 605, y: 335 },
  { x: 525, y: 280 },
  { x: 625, y: 300 },
  { x: 575, y: 260 },
  { x: 635, y: 355 },
  { x: 530, y: 245 },
  { x: 605, y: 255 }
];

export const DEEP_CHANNEL_SPOTS = [
  { x: 760, y: 175 },
  { x: 845, y: 225 },
  { x: 690, y: 145 },
  { x: 810, y: 310 },
  { x: 740, y: 250 },
  { x: 890, y: 185 },
  { x: 640, y: 150 },
  { x: 870, y: 285 },
  { x: 790, y: 135 },
  { x: 710, y: 205 }
];

export interface ShoalZone {
  x: number;
  y: number;
  rx: number;
  ry: number;
  minDepth: number;
  label: string;
}

export const SHOAL_ZONES: ShoalZone[] = [
  { x: 255, y: 545, rx: 115, ry: 72, minDepth: 2.1, label: 'SW Reef Shoal (2.5m)' },
  { x: 965, y: 470, rx: 110, ry: 155, minDepth: 2.0, label: 'Kyushu Coastal Shoal (2.4m)' },
  { x: 795, y: 625, rx: 145, ry: 80, minDepth: 2.2, label: 'Imari Sandbar (2.6m)' },
  { x: 355, y: 215, rx: 85, ry: 55, minDepth: 3.6, label: 'North Ridge Shoal (3.8m)' }
];

/**
 * Signed distance-like check for Takashima Island solid land (crescent shape).
 * Returns true if the point is on dry land.
 */
export function isOnTakashimaLand(x: number, y: number): boolean {
  const dx = x - ISLAND_CENTER.x;
  const dy = y - ISLAND_CENTER.y;
  const outerDist = Math.hypot(dx, dy);
  // Crescent cutout on the northeast side (forms the leeward cove)
  const coveDx = x - (ISLAND_CENTER.x + 72);
  const coveDy = y - (ISLAND_CENTER.y - 60);
  const coveDist = Math.hypot(coveDx, coveDy);
  return outerDist < 104 && coveDist > 64;
}

/**
 * Check if point is on Kyushu mainland on the far southeast edge.
 */
export function isOnKyushuLand(x: number, y: number): boolean {
  const coastX = 1095 - Math.max(0, (y - 240) * 0.28);
  return x > coastX;
}

/**
 * Returns water depth in meters at chart coordinates (x, y).
 * 0 = dry land, 1.5..4.8 = coastal shoals, 4.5..7.5 = sheltered cove, 10..22 = deep channel.
 */
export function getWaterDepth(x: number, y: number): number {
  if (isOnTakashimaLand(x, y) || isOnKyushuLand(x, y)) {
    return 0;
  }

  // Base open-bay depth: deeper toward north & northwest channel
  let depth = 15.5 + (1 - y / WORLD_HEIGHT) * 6.5 - (x / WORLD_WIDTH) * 2.0;

  // Takashima island shelf (crescent body + shallow rim)
  const dx = x - ISLAND_CENTER.x;
  const dy = y - ISLAND_CENTER.y;
  const distIsland = Math.hypot(dx, dy);
  const coveDist = Math.hypot(x - (ISLAND_CENTER.x + 75), y - (ISLAND_CENTER.y - 62));

  if (distIsland < 165) {
    // Inside the crescent cove: 4.5m to 6.2m (great for 1.8m river craft, tricky for 5.2m deep-draft)
    if (coveDist < 95) {
      const coveDepth = 4.6 + (coveDist / 95) * 2.2;
      depth = Math.min(depth, coveDepth);
    } else {
      const t = Math.max(0, (distIsland - 102) / 63);
      const shelfDepth = 1.6 + t * 11.5;
      depth = Math.min(depth, shelfDepth);
    }
  }

  // Kyushu mainland coastal shelf on east/southeast
  const coastX = 1095 - Math.max(0, (y - 240) * 0.28);
  const distCoast = coastX - x;
  if (distCoast < 160) {
    const t = Math.max(0, distCoast / 160);
    depth = Math.min(depth, 1.4 + t * 10.0);
  }

  // Named shoal sandbars & reefs
  for (const s of SHOAL_ZONES) {
    const nx = (x - s.x) / s.rx;
    const ny = (y - s.y) / s.ry;
    const d2 = nx * nx + ny * ny;
    if (d2 < 1.35) {
      const t = Math.min(1, Math.sqrt(d2) / 1.16);
      const shoalD = s.minDepth + t * t * 9.5;
      depth = Math.min(depth, shoalD);
    }
  }

  return Math.max(0.5, Math.min(22, depth));
}

/**
 * Returns 0..1 wind shelter factor provided by Takashima Island's cliffs
 * downwind of the island along the current wind direction.
 */
export function getShelterFactor(x: number, y: number, windAngleRad: number): number {
  const relX = x - ISLAND_CENTER.x;
  const relY = y - ISLAND_CENTER.y;

  const dirX = Math.cos(windAngleRad);
  const dirY = Math.sin(windAngleRad);

  // Projection along wind direction (positive = downwind / leeward)
  const along = relX * dirX + relY * dirY;
  // Perpendicular distance from wind shadow centerline
  const perp = Math.abs(-relX * dirY + relY * dirX);

  if (along < 25 || along > 260) return 0;

  const maxHalfWidth = 105 - (along / 260) * 28;
  if (perp > maxHalfWidth) return 0;

  const alongFactor = along < 165 ? 1 : 1 - (along - 165) / 95;
  const perpFactor = 1 - Math.pow(perp / maxHalfWidth, 2);

  return Math.max(0, Math.min(0.84, alongFactor * perpFactor * 0.84));
}

/**
 * Returns typhoon eye position in world coordinates as a function of normalized storm progress (0..1).
 * Approaches from far southwest toward the anchorage.
 */
export function getTyphoonEyePosition(progress01: number): { x: number; y: number } {
  const clamped = Math.max(0, Math.min(1, progress01));
  return {
    x: -110 + clamped * 440,
    y: 830 - clamped * 330
  };
}

/**
 * Computes barometric pressure (hPa) at a point given eye location and central pressure.
 */
export function getPressureAt(
  x: number,
  y: number,
  eyeX: number,
  eyeY: number,
  centralPressureHpa: number
): number {
  const dist = Math.hypot(x - eyeX, y - eyeY);
  const ambient = 1012;
  const radiusScale = 360;
  const drop = (ambient - centralPressureHpa) * Math.exp(-(dist * dist) / (2 * radiusScale * radiusScale));
  return ambient - drop;
}

/**
 * Computes wind velocity vector (in knots) at (x, y) around the typhoon eye.
 * Northern Hemisphere typhoon rotates counter-clockwise with slight inward spiral,
 * producing strong SW -> NE / S -> N winds across Takashima anchorage.
 */
export function getWindVector(
  x: number,
  y: number,
  eyeX: number,
  eyeY: number,
  maxWindKnots: number
): { vx: number; vy: number; speedKnots: number; angle: number; shelter: number } {
  const dx = x - eyeX;
  const dy = y - eyeY;
  const dist = Math.max(40, Math.hypot(dx, dy));

  // Counter-clockwise tangent in screen coordinates (y points down -> CCW on map is (dy, -dx))
  const tangX = dy / dist;
  const tangY = -dx / dist;
  // Slight inward cross-isobar flow (18 degrees)
  const inX = -dx / dist;
  const inY = -dy / dist;

  // Blend cyclonic flow with dominant southwest typhoon gale so Takashima leeward shelter stays intuitive
  const rawX = tangX * 0.62 + inX * 0.16 + 0.56;
  const rawY = tangY * 0.62 + inY * 0.16 - 0.56;
  const mag = Math.hypot(rawX, rawY) || 1;
  const dirX = rawX / mag;
  const dirY = rawY / mag;
  const angle = Math.atan2(dirY, dirX);

  // Wind speed peaks around eyewall distance (~260-480px)
  const radialFactor = Math.max(0.45, Math.min(1.1, 1.15 - Math.abs(dist - 360) / 880));
  const shelter = getShelterFactor(x, y, angle);
  const speedKnots = maxWindKnots * radialFactor * (1 - shelter);

  return {
    vx: dirX * speedKnots,
    vy: dirY * speedKnots,
    speedKnots,
    angle,
    shelter
  };
}

/**
 * Computes unpredictable coastal ocean current vector (in knots equivalent) for Phase 2+.
 */
export function getCurrentVector(
  x: number,
  y: number,
  simTime: number,
  currentStrength: number
): { vx: number; vy: number; speed: number } {
  if (currentStrength <= 0.01) {
    return { vx: 0, vy: 0, speed: 0 };
  }
  // Swirling coastal eddy + surge pushing southeast toward Imari shoals
  const wave1 = Math.sin(simTime * 0.18 + x * 0.0065) * Math.cos(y * 0.006);
  const wave2 = Math.cos(simTime * 0.14 + y * 0.0075 - x * 0.004);

  const vx = (0.55 + wave1 * 0.75) * currentStrength * 14;
  const vy = (0.35 + wave2 * 0.85) * currentStrength * 14;
  return {
    vx,
    vy,
    speed: Math.hypot(vx, vy)
  };
}
