import { AxialCoord, ElevationTier, HexTile } from './types';

/**
 * Flat-top axial hex math.
 * 6 neighbor directions correspond to 0°, 60°, 120°, 180°, 240°, 300° in screen space.
 */
export const HEX_DIRS: AxialCoord[] = [
  { q: 1, r: 0 },   // 0: East-ish (30° in flat-top? Actually flat-top axial: (1,0) is +30°, let's compute exact angles)
  { q: 0, r: 1 },   // 1: South (90°)
  { q: -1, r: 1 },  // 2: SW (150°)
  { q: -1, r: 0 },  // 3: NW (210°)
  { q: 0, r: -1 },  // 4: North (270°)
  { q: 1, r: -1 },  // 5: NE (330°)
];

export function hexKey(q: number, r: number): string {
  return `${q},${r}`;
}

export function hexDistance(a: AxialCoord, b: AxialCoord): number {
  const dq = a.q - b.q;
  const dr = a.r - b.r;
  const ds = -(a.q + a.r) - -(b.q + b.r);
  return Math.max(Math.abs(dq), Math.abs(dr), Math.abs(ds));
}

export function hexNeighbors(q: number, r: number): AxialCoord[] {
  return HEX_DIRS.map((d) => ({ q: q + d.q, r: r + d.r }));
}

export function axialToPixel(q: number, r: number, size: number, cx: number, cy: number): { x: number; y: number } {
  const x = size * (1.5 * q);
  const y = size * (Math.sqrt(3) * (r + q / 2));
  return { x: cx + x, y: cy + y };
}

export function pixelToAxial(px: number, py: number, size: number, cx: number, cy: number): AxialCoord {
  const x = px - cx;
  const y = py - cy;
  const qf = ((2 / 3) * x) / size;
  const rf = ((-1 / 3) * x + (Math.sqrt(3) / 3) * y) / size;
  return axialRound(qf, rf);
}

export function axialRound(qf: number, rf: number): AxialCoord {
  const sf = -qf - rf;
  let q = Math.round(qf);
  let r = Math.round(rf);
  const s = Math.round(sf);

  const qDiff = Math.abs(q - qf);
  const rDiff = Math.abs(r - rf);
  const sDiff = Math.abs(s - sf);

  if (qDiff > rDiff && qDiff > sDiff) {
    q = -r - s;
  } else if (rDiff > sDiff) {
    r = -q - s;
  }
  return { q, r };
}

/** Exact screen angle (radians) from center to neighbor direction index 0..5 */
export function facingIndexToRadians(facing: number): number {
  const d = HEX_DIRS[((facing % 6) + 6) % 6];
  const p = axialToPixel(d.q, d.r, 1, 0, 0);
  return Math.atan2(p.y, p.x);
}

/** Normalize angle difference into [-PI, PI] */
export function angleDiff(a: number, b: number): number {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/** Check if a world point lies within a wagon's firing cone */
export function isPointInCone(
  ox: number,
  oy: number,
  facingRad: number,
  halfArcRad: number,
  rangePx: number,
  tx: number,
  ty: number
): boolean {
  const dx = tx - ox;
  const dy = ty - oy;
  const distSq = dx * dx + dy * dy;
  if (distSq > rangePx * rangePx || distSq < 4) return false;
  const ang = Math.atan2(dy, dx);
  return Math.abs(angleDiff(ang, facingRad)) <= halfArcRad;
}

/**
 * Generates the Czech hilltop tactical hex grid (radius 4, 61 hexes).
 * - (0, 0): Inner Keep
 * - Distance 1..2: High-Ground Hilltop plateau (with a few strategic mid-slope notches for interesting geometry)
 * - Distance 3: Mid-Slope contour ring
 * - Distance 4: Lowland valley perimeter with 6 spawn approaches
 */
export function buildHilltopGrid(hexSize: number, cx: number, cy: number): Map<string, HexTile> {
  const map = new Map<string, HexTile>();
  const radius = 4;

  // 6 outer spawn hexes evenly spaced around the lowland perimeter
  const spawnCoords: Array<{ q: number; r: number; dir: number }> = [
    { q: 4, r: -2, dir: 0 },
    { q: 2, r: 2, dir: 1 },
    { q: -2, r: 4, dir: 2 },
    { q: -4, r: 2, dir: 3 },
    { q: -2, r: -2, dir: 4 },
    { q: 2, r: -4, dir: 5 },
  ];
  const spawnLookup = new Map<string, number>();
  for (const s of spawnCoords) {
    spawnLookup.set(hexKey(s.q, s.r), s.dir);
  }

  for (let q = -radius; q <= radius; q++) {
    const r1 = Math.max(-radius, -q - radius);
    const r2 = Math.min(radius, -q + radius);
    for (let r = r1; r <= r2; r++) {
      const dist = hexDistance({ q: 0, r: 0 }, { q, r });
      let elevation: ElevationTier = 'low';
      if (dist === 0) {
        elevation = 'keep';
      } else if (dist === 1 || dist === 2) {
        // Keep the hilltop ring mostly high-ground so players can form an interlocking polygon fort
        elevation = 'high';
      } else if (dist === 3) {
        elevation = 'mid';
      } else {
        elevation = 'low';
      }

      const pos = axialToPixel(q, r, hexSize, cx, cy);
      const key = hexKey(q, r);
      const sDir = spawnLookup.get(key);
      map.set(key, {
        key,
        q,
        r,
        elevation,
        x: pos.x,
        y: pos.y,
        isSpawn: sDir !== undefined,
        spawnDir: sDir,
      });
    }
  }
  return map;
}

/**
 * BFS pathfinding on the hex grid from start to Keep (0,0),
 * treating occupied wagon hexes as high-cost obstacles (or impassable unless fully walled).
 */
export function findHexPath(
  tiles: Map<string, HexTile>,
  blockedKeys: Set<string>,
  start: AxialCoord,
  goal: AxialCoord = { q: 0, r: 0 }
): AxialCoord[] {
  const startKey = hexKey(start.q, start.r);
  const goalKey = hexKey(goal.q, goal.r);

  // First try strictly avoiding wagon walls (so foot soldiers & riders probe open gaps!)
  const openPath = bfs(tiles, blockedKeys, startKey, goalKey, false);
  if (openPath) return openPath;

  // If the fort is completely sealed, march straight along the shortest path to breach a wagon wall
  const breachPath = bfs(tiles, blockedKeys, startKey, goalKey, true);
  return breachPath ?? [start, goal];
}

function bfs(
  tiles: Map<string, HexTile>,
  blockedKeys: Set<string>,
  startKey: string,
  goalKey: string,
  allowBlocked: boolean
): AxialCoord[] | null {
  const queue: string[] = [startKey];
  const cameFrom = new Map<string, string | null>();
  cameFrom.set(startKey, null);

  while (queue.length > 0) {
    const curr = queue.shift()!;
    if (curr === goalKey) {
      const result: AxialCoord[] = [];
      let k: string | null = curr;
      while (k) {
        const t = tiles.get(k);
        if (t) result.push({ q: t.q, r: t.r });
        k = cameFrom.get(k) ?? null;
      }
      result.reverse();
      return result;
    }

    const tile = tiles.get(curr);
    if (!tile) continue;
    for (const n of hexNeighbors(tile.q, tile.r)) {
      const nk = hexKey(n.q, n.r);
      if (!tiles.has(nk) || cameFrom.has(nk)) continue;
      if (!allowBlocked && blockedKeys.has(nk) && nk !== goalKey) continue;
      cameFrom.set(nk, curr);
      queue.push(nk);
    }
  }
  return null;
}

/** Compute the 6 vertices of a flat-top hex for drawing */
export function hexCorners(cx: number, cy: number, size: number): Array<{ x: number; y: number }> {
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i);
    pts.push({
      x: cx + size * Math.cos(angle),
      y: cy + size * Math.sin(angle),
    });
  }
  return pts;
}
