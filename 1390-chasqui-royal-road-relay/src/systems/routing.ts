import { ALTITUDE_STAMINA_COST } from '../data/education';
import { Direction, PipeShape, TileState } from '../types';

const BASE_PORTS: Record<PipeShape, Direction[]> = {
  straight: ['W', 'E'],
  corner: ['N', 'E'],
  tee: ['W', 'N', 'E'],
  cross: ['N', 'E', 'S', 'W'],
  end: ['E'],
};

const DIR_ORDER: Direction[] = ['N', 'E', 'S', 'W'];

const OPPOSITE: Record<Direction, Direction> = {
  N: 'S',
  E: 'W',
  S: 'N',
  W: 'E',
};

const DELTA: Record<Direction, { dc: number; dr: number }> = {
  N: { dc: 0, dr: -1 },
  E: { dc: 1, dr: 0 },
  S: { dc: 0, dr: 1 },
  W: { dc: -1, dr: 0 },
};

export function rotateDir(dir: Direction, steps: number): Direction {
  const idx = DIR_ORDER.indexOf(dir);
  return DIR_ORDER[(idx + ((steps % 4) + 4)) % 4];
}

export function getOpenDirections(tile: TileState): Direction[] {
  if (tile.kind === 'blocked') return [];
  const base = BASE_PORTS[tile.shape];
  return base.map((d) => rotateDir(d, tile.rotation));
}

export function tileKey(col: number, row: number): string {
  return `${col},${row}`;
}

export interface NetworkEvaluation {
  connectedToTarget: boolean;
  staminaSafe: boolean;
  damagedOnRoute: boolean;
  bestPath: TileState[]; // from Cusco to target if connected (even if stamina-unsafe)
  safePath: TileState[]; // from Cusco to target with stamina > 0
  firstWindedTile: TileState | null;
}

export function evaluateNetwork(
  grid: Map<string, TileState>,
  cols: number,
  rows: number,
  targetOutpostId: string
): NetworkEvaluation {
  let cusco: TileState | null = null;
  let target: TileState | null = null;

  for (const t of grid.values()) {
    t.powered = false;
    t.minStaminaRemaining = -1;
    if (t.kind === 'cusco') cusco = t;
    if (t.outpostId === targetOutpostId) target = t;
  }

  if (!cusco || !target) {
    return {
      connectedToTarget: false,
      staminaSafe: false,
      damagedOnRoute: false,
      bestPath: [],
      safePath: [],
      firstWindedTile: null,
    };
  }

  const getNeighbors = (tile: TileState, allowDamaged: boolean): TileState[] => {
    if (!allowDamaged && tile.damaged) return [];
    const dirs = getOpenDirections(tile);
    const out: TileState[] = [];
    for (const d of dirs) {
      const nc = tile.col + DELTA[d].dc;
      const nr = tile.row + DELTA[d].dr;
      if (nc < 0 || nc >= cols || nr < 0 || nr >= rows) continue;
      const nb = grid.get(tileKey(nc, nr));
      if (!nb || nb.kind === 'blocked') continue;
      if (!allowDamaged && nb.damaged) continue;
      if (getOpenDirections(nb).includes(OPPOSITE[d])) {
        out.push(nb);
      }
    }
    return out;
  };

  // 1. BFS for intact connected (powered) tiles + shortest intact path to target
  const visited = new Set<string>([tileKey(cusco.col, cusco.row)]);
  const parent = new Map<string, string>();
  const queue: TileState[] = [cusco];
  cusco.powered = true;

  while (queue.length > 0) {
    const cur = queue.shift()!;
    for (const nb of getNeighbors(cur, false)) {
      const k = tileKey(nb.col, nb.row);
      if (!visited.has(k)) {
        visited.add(k);
        nb.powered = true;
        parent.set(k, tileKey(cur.col, cur.row));
        queue.push(nb);
      }
    }
  }

  // Check if target is reachable ONLY through damaged tile(s)
  let damagedOnRoute = false;
  const targetKey = tileKey(target.col, target.row);
  if (!visited.has(targetKey)) {
    const visDmg = new Set<string>([tileKey(cusco.col, cusco.row)]);
    const qDmg: TileState[] = [cusco];
    while (qDmg.length > 0) {
      const cur = qDmg.shift()!;
      if (cur === target) {
        damagedOnRoute = true;
        break;
      }
      for (const nb of getNeighbors(cur, true)) {
        const k = tileKey(nb.col, nb.row);
        if (!visDmg.has(k)) {
          visDmg.add(k);
          qDmg.push(nb);
        }
      }
    }
  }

  // 2. Maximize remaining stamina arriving at each tile (Dijkstra-like)
  // Stamina starts at 100 at Cusco; entering a tile costs ALTITUDE_STAMINA_COST[tile.altitude].
  // If stamina >= 0 upon arrival, and the tile has a Tambo (or is Cusco), stamina refills to 100 for departing!
  const bestArrival = new Map<string, number>();
  const bestDepart = new Map<string, number>();
  const safeParent = new Map<string, string>();

  const cuscoKey = tileKey(cusco.col, cusco.row);
  bestArrival.set(cuscoKey, 100);
  bestDepart.set(cuscoKey, 100);
  cusco.minStaminaRemaining = 100;

  // Priority queue (small grid <= 42 tiles, simple array sort is instant)
  const pq: Array<{ key: string; departStamina: number }> = [
    { key: cuscoKey, departStamina: 100 },
  ];

  while (pq.length > 0) {
    pq.sort((a, b) => b.departStamina - a.departStamina);
    const { key, departStamina } = pq.shift()!;
    if (departStamina < (bestDepart.get(key) ?? -1)) continue;
    const cur = grid.get(key)!;

    for (const nb of getNeighbors(cur, false)) {
      const nk = tileKey(nb.col, nb.row);
      const cost = ALTITUDE_STAMINA_COST[nb.altitude];
      const arrivalStamina = departStamina - cost;
      if (arrivalStamina < 0) continue; // Runner would be winded before reaching nb!

      const prevArrival = bestArrival.get(nk) ?? -1;
      if (arrivalStamina > prevArrival) {
        bestArrival.set(nk, arrivalStamina);
        nb.minStaminaRemaining = arrivalStamina;
        safeParent.set(nk, key);
      }

      const nextDepart = nb.hasTambo || nb.kind === 'cusco' ? 100 : arrivalStamina;
      if (nextDepart > (bestDepart.get(nk) ?? -1)) {
        bestDepart.set(nk, nextDepart);
        pq.push({ key: nk, departStamina: nextDepart });
      }
    }
  }

  const reconstruct = (pMap: Map<string, string>): TileState[] => {
    if (!pMap.has(targetKey)) return [];
    const path: TileState[] = [];
    let curKey: string | undefined = targetKey;
    while (curKey) {
      const t = grid.get(curKey);
      if (t) path.unshift(t);
      if (curKey === cuscoKey) break;
      curKey = pMap.get(curKey);
    }
    return path;
  };

  const connectedToTarget = visited.has(targetKey);
  const bestPath = connectedToTarget ? reconstruct(parent) : [];
  const safePath = bestArrival.has(targetKey) ? reconstruct(safeParent) : [];
  const staminaSafe = safePath.length > 0;

  // If connected but not stamina-safe, locate the first tile on bestPath where runner runs out of stamina
  let firstWindedTile: TileState | null = null;
  if (connectedToTarget && !staminaSafe && bestPath.length > 1) {
    let stamina = 100;
    for (let i = 1; i < bestPath.length; i++) {
      const step = bestPath[i];
      stamina -= ALTITUDE_STAMINA_COST[step.altitude];
      if (stamina < 0) {
        firstWindedTile = step;
        break;
      }
      if (step.hasTambo) stamina = 100;
    }
  }

  return {
    connectedToTarget,
    staminaSafe,
    damagedOnRoute,
    bestPath,
    safePath,
    firstWindedTile,
  };
}

/**
 * Find the nearest Tambo or Cusco hub to a damaged tile so builders can hurry from there.
 */
export function findNearestRepairOrigin(
  grid: Map<string, TileState>,
  target: TileState
): { origin: TileState; distTiles: number } | null {
  let best: TileState | null = null;
  let bestDist = Infinity;

  for (const t of grid.values()) {
    if (t.hasTambo || t.kind === 'cusco') {
      const d = Math.abs(t.col - target.col) + Math.abs(t.row - target.row);
      if (d < bestDist) {
        bestDist = d;
        best = t;
      }
    }
  }

  return best ? { origin: best, distTiles: bestDist } : null;
}
