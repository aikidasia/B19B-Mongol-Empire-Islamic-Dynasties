import {
  BargeSpec,
  BargeType,
  CanalEdge,
  CanalNode,
  EdgeId,
  LockGateEntity,
  LockId,
  NodeId,
  SeasonConfig,
  SeasonId,
  Vec2,
} from '../types';

export const WORLD_WIDTH = 1280;
export const WORLD_HEIGHT = 760;

export const DREDGE_COST = 40;
export const DREDGE_DURATION_SEC = 1.4;
export const MAX_DAYS = 120;
export const DAYS_PER_SECOND = 0.85; // ~141s full 4-season campaign at 1x speed

export const BARGE_SPECS: Record<BargeType, BargeSpec> = {
  light: {
    type: 'light',
    label: 'Light Swift Skiff',
    cost: 15,
    grainAmount: 22,
    silverReward: 32,
    baseSpeed: 122,
    lowWaterFactor: 0.96,
    floodRiskOpenLock: false,
  },
  heavy: {
    type: 'heavy',
    label: 'Heavy Grain Barge',
    cost: 25,
    grainAmount: 45,
    silverReward: 56,
    baseSpeed: 76,
    lowWaterFactor: 0.68,
    floodRiskOpenLock: true,
  },
};

export const SEASONS: SeasonConfig[] = [
  {
    id: 'spring',
    name: 'Spring',
    subtitle: 'Steady Rains & Calm Currents',
    startDay: 1,
    endDay: 30,
    flowLabel: 'Moderate (1.0x)',
    flowClass: 'flow-normal',
    waterSpeedMult: 1.0,
    consumptionMult: 0.92,
    tintHex: 0x6ea07c,
    tintAlpha: 0.05,
    waterColor: 0x4f7f87,
    foamAlpha: 0.25,
  },
  {
    id: 'summer',
    name: 'Summer Flood',
    subtitle: 'Monsoon Surge — Use Timed Locks!',
    startDay: 31,
    endDay: 60,
    flowLabel: 'Flood Surge (1.5x)',
    flowClass: 'flow-flood',
    waterSpeedMult: 1.48,
    consumptionMult: 1.05,
    tintHex: 0x2c4b5c,
    tintAlpha: 0.11,
    waterColor: 0x3b6374,
    foamAlpha: 0.62,
  },
  {
    id: 'autumn',
    name: 'Autumn Low Water',
    subtitle: 'Shallow Channels — Light Skiffs Shine',
    startDay: 61,
    endDay: 90,
    flowLabel: 'Low Water (0.7x)',
    flowClass: 'flow-low',
    waterSpeedMult: 0.72,
    consumptionMult: 1.08,
    tintHex: 0xb7843d,
    tintAlpha: 0.1,
    waterColor: 0x6c8782,
    foamAlpha: 0.16,
  },
  {
    id: 'winter',
    name: 'Winter Push',
    subtitle: 'High Garrison Demand — Hold the Line',
    startDay: 91,
    endDay: 120,
    flowLabel: 'Brisk Cold (1.1x)',
    flowClass: 'flow-normal',
    waterSpeedMult: 1.08,
    consumptionMult: 1.18,
    tintHex: 0x5c7388,
    tintAlpha: 0.1,
    waterColor: 0x466d7a,
    foamAlpha: 0.34,
  },
];

export function getSeasonForDay(day: number): SeasonConfig {
  for (const s of SEASONS) {
    if (day >= s.startDay && day <= s.endDay) {
      return s;
    }
  }
  return SEASONS[SEASONS.length - 1];
}

export function getSeasonConfig(id: SeasonId): SeasonConfig {
  return SEASONS.find((s) => s.id === id) ?? SEASONS[0];
}

export function createInitialNodes(): Record<NodeId, CanalNode> {
  return {
    suzhou: {
      id: 'suzhou',
      name: 'Suzhou Paddies',
      role: 'paddy',
      x: 325,
      y: 610,
      dispatchCooldown: 0,
    },
    hangzhou: {
      id: 'hangzhou',
      name: 'Hangzhou Paddies',
      role: 'paddy',
      x: 955,
      y: 610,
      dispatchCooldown: 0,
    },
    zhenjiang: {
      id: 'zhenjiang',
      name: 'Zhenjiang Hub',
      role: 'junction',
      x: 375,
      y: 392,
    },
    yangzhou: {
      id: 'yangzhou',
      name: 'Yangzhou Hub',
      role: 'junction',
      x: 905,
      y: 392,
    },
    huaiyin: {
      id: 'huaiyin',
      name: 'Huaiyin Crossing',
      role: 'junction',
      x: 640,
      y: 360,
    },
    jiankang: {
      id: 'jiankang',
      name: 'Jiankang Citadel',
      role: 'city',
      x: 245,
      y: 175,
      granary: 76,
      maxGranary: 100,
      depletionRate: 1.55,
      deliveriesReceived: 0,
    },
    chuzhou: {
      id: 'chuzhou',
      name: 'Chuzhou Fortress',
      role: 'city',
      x: 640,
      y: 155,
      granary: 80,
      maxGranary: 100,
      depletionRate: 1.6,
      deliveriesReceived: 0,
    },
    runzhou: {
      id: 'runzhou',
      name: 'Runzhou Bastion',
      role: 'city',
      x: 1035,
      y: 175,
      granary: 78,
      maxGranary: 100,
      depletionRate: 1.52,
      deliveriesReceived: 0,
    },
  };
}

function polylineLength(pts: Vec2[]): number {
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return total;
}

export function samplePolyline(
  pts: Vec2[],
  t: number
): { x: number; y: number; angle: number } {
  const clamped = Math.max(0, Math.min(1, t));
  const totalLen = polylineLength(pts);
  if (totalLen <= 0.001) {
    return { x: pts[0].x, y: pts[0].y, angle: 0 };
  }
  let target = clamped * totalLen;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const segLen = Math.hypot(b.x - a.x, b.y - a.y);
    if (target <= segLen || i === pts.length - 1) {
      const localT = segLen > 0.001 ? Math.max(0, Math.min(1, target / segLen)) : 0;
      return {
        x: a.x + (b.x - a.x) * localT,
        y: a.y + (b.y - a.y) * localT,
        angle: Math.atan2(b.y - a.y, b.x - a.x),
      };
    }
    target -= segLen;
  }
  const last = pts[pts.length - 1];
  const prev = pts[pts.length - 2];
  return {
    x: last.x,
    y: last.y,
    angle: Math.atan2(last.y - prev.y, last.x - prev.x),
  };
}

export function createInitialEdges(): Record<EdgeId, CanalEdge> {
  const raw: Array<{
    id: EdgeId;
    from: NodeId;
    to: NodeId;
    name: string;
    waypoints: Vec2[];
    lockId?: LockId;
    canSilt: boolean;
  }> = [
    {
      id: 'suzhou_zhenjiang',
      from: 'suzhou',
      to: 'zhenjiang',
      name: 'West Lower Canal',
      waypoints: [
        { x: 325, y: 610 },
        { x: 332, y: 540 },
        { x: 356, y: 465 },
        { x: 375, y: 392 },
      ],
      lockId: 'lock_west',
      canSilt: false,
    },
    {
      id: 'hangzhou_yangzhou',
      from: 'hangzhou',
      to: 'yangzhou',
      name: 'East Lower Canal',
      waypoints: [
        { x: 955, y: 610 },
        { x: 948, y: 540 },
        { x: 924, y: 465 },
        { x: 905, y: 392 },
      ],
      lockId: 'lock_east',
      canSilt: false,
    },
    {
      id: 'zhenjiang_huaiyin',
      from: 'zhenjiang',
      to: 'huaiyin',
      name: 'West-Center Link',
      waypoints: [
        { x: 375, y: 392 },
        { x: 465, y: 382 },
        { x: 552, y: 368 },
        { x: 640, y: 360 },
      ],
      canSilt: false,
    },
    {
      id: 'yangzhou_huaiyin',
      from: 'yangzhou',
      to: 'huaiyin',
      name: 'East-Center Link',
      waypoints: [
        { x: 905, y: 392 },
        { x: 815, y: 382 },
        { x: 728, y: 368 },
        { x: 640, y: 360 },
      ],
      canSilt: false,
    },
    {
      id: 'zhenjiang_jiankang',
      from: 'zhenjiang',
      to: 'jiankang',
      name: 'West Upper Canal',
      waypoints: [
        { x: 375, y: 392 },
        { x: 335, y: 322 },
        { x: 288, y: 248 },
        { x: 245, y: 175 },
      ],
      canSilt: true,
    },
    {
      id: 'huaiyin_chuzhou',
      from: 'huaiyin',
      to: 'chuzhou',
      name: 'Central North Canal',
      waypoints: [
        { x: 640, y: 360 },
        { x: 632, y: 295 },
        { x: 648, y: 225 },
        { x: 640, y: 155 },
      ],
      lockId: 'lock_north',
      canSilt: true,
    },
    {
      id: 'yangzhou_runzhou',
      from: 'yangzhou',
      to: 'runzhou',
      name: 'East Upper Canal',
      waypoints: [
        { x: 905, y: 392 },
        { x: 945, y: 322 },
        { x: 992, y: 248 },
        { x: 1035, y: 175 },
      ],
      canSilt: true,
    },
    {
      id: 'huaiyin_jiankang',
      from: 'huaiyin',
      to: 'jiankang',
      name: 'Northwest Bypass',
      waypoints: [
        { x: 640, y: 360 },
        { x: 525, y: 286 },
        { x: 385, y: 222 },
        { x: 245, y: 175 },
      ],
      canSilt: false,
    },
    {
      id: 'huaiyin_runzhou',
      from: 'huaiyin',
      to: 'runzhou',
      name: 'Northeast Bypass',
      waypoints: [
        { x: 640, y: 360 },
        { x: 755, y: 286 },
        { x: 895, y: 222 },
        { x: 1035, y: 175 },
      ],
      canSilt: false,
    },
  ];

  const record = {} as Record<EdgeId, CanalEdge>;
  for (const e of raw) {
    record[e.id] = {
      ...e,
      length: polylineLength(e.waypoints),
      blocked: false,
      dredgingProgress: 0,
    };
  }
  return record;
}

export function createInitialLocks(
  edges: Record<EdgeId, CanalEdge>
): Record<LockId, LockGateEntity> {
  const defs: Array<{ id: LockId; name: string; edgeId: EdgeId; t: number }> = [
    { id: 'lock_west', name: 'West Lock', edgeId: 'suzhou_zhenjiang', t: 0.52 },
    { id: 'lock_east', name: 'East Lock', edgeId: 'hangzhou_yangzhou', t: 0.52 },
    { id: 'lock_north', name: 'North Lock', edgeId: 'huaiyin_chuzhou', t: 0.48 },
  ];

  const locks = {} as Record<LockId, LockGateEntity>;
  for (const d of defs) {
    const edge = edges[d.edgeId];
    const sample = samplePolyline(edge.waypoints, d.t);
    locks[d.id] = {
      id: d.id,
      name: d.name,
      edgeId: d.edgeId,
      t: d.t,
      x: sample.x,
      y: sample.y,
      angle: sample.angle,
      mode: 'open',
      cycleTimer: 0,
      cyclePeriod: 3.6,
      isPassable: true,
    };
  }
  return locks;
}

/**
 * Finds the shortest unblocked directed route from origin to destination.
 * Slightly penalizes closed locks so barges prefer open/timed channels when available.
 */
export function findBestRoute(
  origin: NodeId,
  destination: NodeId,
  edges: Record<EdgeId, CanalEdge>,
  locks: Record<LockId, LockGateEntity>
): EdgeId[] | null {
  const dist: Partial<Record<NodeId, number>> = { [origin]: 0 };
  const prevEdge: Partial<Record<NodeId, EdgeId>> = {};
  const prevNode: Partial<Record<NodeId, NodeId>> = {};
  const visited = new Set<NodeId>();
  const queue: NodeId[] = [origin];

  while (queue.length > 0) {
    queue.sort((a, b) => (dist[a] ?? Infinity) - (dist[b] ?? Infinity));
    const current = queue.shift()!;
    if (visited.has(current)) continue;
    visited.add(current);
    if (current === destination) break;

    for (const edge of Object.values(edges)) {
      if (edge.from !== current) continue;
      if (edge.blocked) continue;
      let weight = edge.length;
      if (edge.lockId && locks[edge.lockId].mode === 'closed') {
        weight += 260;
      }
      const nextDist = (dist[current] ?? Infinity) + weight;
      if (nextDist < (dist[edge.to] ?? Infinity)) {
        dist[edge.to] = nextDist;
        prevEdge[edge.to] = edge.id;
        prevNode[edge.to] = current;
        queue.push(edge.to);
      }
    }
  }

  if (!prevEdge[destination]) return null;
  const path: EdgeId[] = [];
  let cursor: NodeId | undefined = destination;
  while (cursor && cursor !== origin) {
    const eId = prevEdge[cursor];
    if (!eId) return null;
    path.unshift(eId);
    cursor = prevNode[cursor];
  }
  return path;
}
