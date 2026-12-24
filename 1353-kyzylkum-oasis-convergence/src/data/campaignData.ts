import {
  BorderPatrol,
  ColumnId,
  ColumnState,
  ConceptPopupData,
  ConceptPopupId,
  GlossaryEntry,
  OasisNode,
  SandstormZone,
  TutorialStepData,
  Vec2,
} from '../types';

export const TARGET_WINDOW_START = 14;
export const TARGET_WINDOW_END = 16;
export const MAX_CAMPAIGN_DAYS = 18;

export const CONVERGENCE_POINT: Vec2 = { x: 0.67, y: 0.48 };

export const RIVER_FORTRESSES: Array<{ id: string; name: string; pos: Vec2; main?: boolean }> = [
  { id: 'citadel_main', name: 'River Citadel', pos: { x: 0.77, y: 0.46 }, main: true },
  { id: 'bastion_north', name: 'Northern Watch', pos: { x: 0.74, y: 0.21 } },
  { id: 'bastion_south', name: 'Southern Watch', pos: { x: 0.76, y: 0.76 } },
];

export const RIVER_BOOMS: Array<{ id: string; label: string; a: Vec2; b: Vec2 }> = [
  { id: 'boom_north', label: 'Iron River Boom', a: { x: 0.71, y: 0.34 }, b: { x: 0.79, y: 0.32 } },
  { id: 'boom_south', label: 'Chain Barrier', a: { x: 0.72, y: 0.62 }, b: { x: 0.80, y: 0.60 } },
];

export function createInitialColumns(): ColumnState[] {
  return [
    {
      id: 'north',
      name: 'Northern Steppe Column',
      shortName: 'Northern',
      color: '#F2C94C',
      colorHex: 0xf2c94c,
      waypoints: [
        { x: 0.09, y: 0.22 },
        { x: 0.28, y: 0.19 },
        { x: 0.51, y: 0.25 },
        { x: 0.64, y: 0.36 },
        { ...CONVERGENCE_POINT },
      ],
      totalDistance: 12.6,
      distanceTraveled: 0,
      progress: 0,
      water: 86,
      maxWater: 100,
      morale: 92,
      pace: 'normal',
      rationing: false,
      arrivedDay: null,
      projectedArrivalDay: 14,
      dailyWaterUse: 12,
      dailySpeed: 0.95,
      inSandstorm: false,
      delayedByPatrol: false,
      syncBonusDays: 0,
    },
    {
      id: 'center',
      name: 'Central Oasis Column',
      shortName: 'Central',
      color: '#4ECDC4',
      colorHex: 0x4ecdc4,
      waypoints: [
        { x: 0.08, y: 0.50 },
        { x: 0.30, y: 0.47 },
        { x: 0.52, y: 0.49 },
        { ...CONVERGENCE_POINT },
      ],
      totalDistance: 11.4,
      distanceTraveled: 0,
      progress: 0,
      water: 82,
      maxWater: 100,
      morale: 95,
      pace: 'normal',
      rationing: false,
      arrivedDay: null,
      projectedArrivalDay: 13,
      dailyWaterUse: 12,
      dailySpeed: 0.95,
      inSandstorm: false,
      delayedByPatrol: false,
      syncBonusDays: 0,
    },
    {
      id: 'south',
      name: 'Southern Dune Column',
      shortName: 'Southern',
      color: '#F28B50',
      colorHex: 0xf28b50,
      waypoints: [
        { x: 0.10, y: 0.77 },
        { x: 0.32, y: 0.74 },
        { x: 0.53, y: 0.67 },
        { x: 0.65, y: 0.58 },
        { ...CONVERGENCE_POINT },
      ],
      totalDistance: 13.8,
      distanceTraveled: 0,
      progress: 0,
      water: 88,
      maxWater: 100,
      morale: 90,
      pace: 'normal',
      rationing: false,
      arrivedDay: null,
      projectedArrivalDay: 16,
      dailyWaterUse: 13,
      dailySpeed: 0.92,
      inSandstorm: false,
      delayedByPatrol: false,
      syncBonusDays: 0,
    },
  ];
}

export function createInitialOases(): OasisNode[] {
  return [
    {
      id: 'oasis_n1',
      name: 'Syr Steppe Well',
      columnId: 'north',
      routeProgress: 0.31,
      pos: { x: 0.28, y: 0.19 },
      maxCapacity: 55,
      remainingWater: 55,
      scouted: true,
      bonusUnlocked: false,
      visited: false,
    },
    {
      id: 'oasis_n2',
      name: 'Uchkuduk Spring',
      columnId: 'north',
      routeProgress: 0.67,
      pos: { x: 0.51, y: 0.25 },
      maxCapacity: 50,
      remainingWater: 50,
      scouted: false,
      bonusUnlocked: false,
      visited: false,
    },
    {
      id: 'oasis_c1',
      name: 'Tamdybulak Pool',
      columnId: 'center',
      routeProgress: 0.34,
      pos: { x: 0.30, y: 0.47 },
      maxCapacity: 52,
      remainingWater: 52,
      scouted: true,
      bonusUnlocked: false,
      visited: false,
    },
    {
      id: 'oasis_c2',
      name: 'Zarafshan Cistern',
      columnId: 'center',
      routeProgress: 0.69,
      pos: { x: 0.52, y: 0.49 },
      maxCapacity: 46,
      remainingWater: 46,
      scouted: false,
      bonusUnlocked: false,
      visited: false,
    },
    {
      id: 'oasis_s1',
      name: 'Karakul Wells',
      columnId: 'south',
      routeProgress: 0.32,
      pos: { x: 0.32, y: 0.74 },
      maxCapacity: 58,
      remainingWater: 58,
      scouted: true,
      bonusUnlocked: false,
      visited: false,
    },
    {
      id: 'oasis_s2',
      name: 'Amu Dune Basin',
      columnId: 'south',
      routeProgress: 0.66,
      pos: { x: 0.53, y: 0.67 },
      maxCapacity: 54,
      remainingWater: 54,
      scouted: false,
      bonusUnlocked: false,
      visited: false,
    },
  ];
}

export function createInitialSandstorms(): SandstormZone[] {
  return [
    {
      id: 'storm_central',
      name: 'Kyzylkum Dust Front',
      center: { x: 0.42, y: 0.48 },
      radius: 0.14,
      affectedColumns: ['center'],
      warningDay: 4,
      startDay: 5,
      endDay: 6,
    },
    {
      id: 'storm_north_south',
      name: 'Red Sands Gale',
      center: { x: 0.57, y: 0.31 },
      radius: 0.15,
      affectedColumns: ['north', 'center'],
      warningDay: 9,
      startDay: 10,
      endDay: 11,
    },
  ];
}

export function createInitialPatrols(): BorderPatrol[] {
  return [
    {
      id: 'patrol_north',
      name: 'Northern Border Riders',
      route: [
        { x: 0.64, y: 0.24 },
        { x: 0.68, y: 0.39 },
        { x: 0.58, y: 0.35 },
      ],
      phase: 0.1,
      pos: { x: 0.64, y: 0.24 },
      dangerRadius: 0.085,
    },
    {
      id: 'patrol_south',
      name: 'Riverbank Watch Patrol',
      route: [
        { x: 0.66, y: 0.68 },
        { x: 0.59, y: 0.57 },
        { x: 0.68, y: 0.54 },
      ],
      phase: 0.5,
      pos: { x: 0.66, y: 0.68 },
      dangerRadius: 0.085,
    },
  ];
}

export const TUTORIAL_STEPS: TutorialStepData[] = [
  {
    step: 1,
    total: 4,
    title: 'Welcome, Operational Logistics Historian!',
    body: 'Heavy iron river booms and fortified citadels block the river on the east side of the map. To bypass these defenses, you must guide three independent columns across the Kyzylkum Desert so they converge together at the River Flank Crossing.',
    tip: 'Goal: Bring all 3 columns to the gold Convergence Crossing during Days 14–16 with water remaining.',
  },
  {
    step: 2,
    total: 4,
    title: 'Read the Synchronized Date Track',
    body: 'At the bottom of the screen, each column has its own timeline bar. The glowing gold zone marks Days 14–16 (your Target Window). The bright pin on each bar shows each column’s Projected Arrival Day.',
    tip: 'If one column arrives too early or too late (more than 2 days apart), the defenders can defeat them one by one!',
  },
  {
    step: 3,
    total: 4,
    title: 'Manage Oasis Water Budgets & Pace',
    body: 'Click any column on the map or timeline to open its Command Card. Choose Hold, March, or Forced March to speed up or slow down. Toggle Water Rationing to save 35% water each day at a slight cost to speed and morale.',
    tip: 'Columns automatically refill water when they reach an Oasis—but each oasis holds a limited supply!',
  },
  {
    step: 4,
    total: 4,
    title: 'Scout Dispatches & Advance Day',
    body: 'Send fast Relay Riders to scout unknown eastern oases (revealing exact water and finding hidden cisterns) or to sync schedules with another column. When your orders are ready, click "Advance Day" to march forward!',
    tip: 'Watch for forecasted sandstorms and roving border patrols along the eastern approaches.',
  },
];

export const CONCEPT_POPUPS: Record<ConceptPopupId, ConceptPopupData> = {
  river_boom: {
    id: 'river_boom',
    kicker: 'Historical Engineering',
    title: 'River Booms & Chain Barriers',
    body: 'Defenders stretched heavy iron chains and floating timber booms across the river between fortified towers. Boats could not sail past without being stopped under arrow fire—which is why armies had to master overland desert convergence instead.',
    realWorld: 'Real-World Connection: When a main highway or shipping canal is blocked, logistics planners design alternative multi-route detours so shipments still arrive together.',
  },
  water_rationing: {
    id: 'water_rationing',
    kicker: 'Resource Trade-Off',
    title: 'Water Rationing Active',
    body: 'Rationing reduces a column’s daily water use by 35%, stretching reserves across dry stretches between oases. However, smaller rations slightly reduce marching speed and morale, so balance speed against survival.',
    realWorld: 'Real-World Connection: Rationing is like pacing your battery, budget, or food on a multi-day backpacking trip—saving resources today prevents running out before the next refill.',
  },
  scout_dispatch: {
    id: 'scout_dispatch',
    kicker: 'Information Logistics',
    title: 'Relay Rider Dispatches',
    body: 'Fast relay riders carry messages between independent desert columns or ride ahead to inspect oases. Scouting an oasis reveals its exact water capacity and unlocks a +15% hidden cistern bonus, while Sync Relays align two columns’ timing.',
    realWorld: 'Real-World Connection: Modern supply chains rely on live tracking updates and advance warehouse checks so teams don’t arrive at an empty depot or wait idle.',
  },
  sandstorm: {
    id: 'sandstorm',
    kicker: 'Weather Disruption',
    title: 'Sudden Kyzylkum Sandstorm!',
    body: 'High desert winds whip up blinding red dust across the dunes. Columns that keep marching inside a sandstorm move at less than half speed and burn +40% extra water. Switching a column to "Hold & Shelter" protects its water reserves until the skies clear.',
    realWorld: 'Real-World Connection: Airline schedulers and disaster-relief planners build "buffer days" into timelines so sudden storms don’t collapse the whole schedule.',
  },
  border_patrol: {
    id: 'border_patrol',
    kicker: 'Route Security',
    title: 'Roving Border Patrols',
    body: 'Border watch riders sweep the eastern approaches near the river. If a patrol crosses a relay rider’s path, the dispatch can be intercepted! Columns marching right through a patrol zone also lose time evading skirmishers.',
    realWorld: 'Real-World Connection: Risk management means checking route hazards before dispatching couriers or convoys—and timing departures when corridors are clear.',
  },
  logistics_ledger: {
    id: 'logistics_ledger',
    kicker: 'Operational Workflow',
    title: 'Operational Logistics Ledger Unlocked',
    body: 'As your columns close in on the river, open the Logistics Ledger (top-right) to run a full Sync Check: compare every column’s daily water burn rate, days of reserve left, and arrival spread in one table.',
    realWorld: 'Real-World Connection: Project managers use synchronized schedules and resource ledgers (like Gantt charts) to keep multiple independent teams hitting the same deadline.',
  },
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Multi-Column Convergence',
    definition: 'Sending separate groups along different routes so they all meet at the exact same destination within a narrow time window.',
  },
  {
    term: 'Oasis Water Budget',
    definition: 'Calculating how much water each group carries, how much it drinks per day, and how much the next desert spring can refill.',
  },
  {
    term: 'Water Rationing',
    definition: 'Carefully limiting daily water portions so supplies last longer, trading a bit of speed and comfort for survival.',
  },
  {
    term: 'Relay Dispatch',
    definition: 'Fast mounted messengers who carry schedule updates between columns or check oasis water levels ahead of the main force.',
  },
  {
    term: 'River Boom',
    definition: 'A heavy iron chain or floating log barrier stretched across a river to block boats from sailing past a fortress.',
  },
  {
    term: 'Sync Variance (Spread)',
    definition: 'The number of days between the first column’s arrival and the last column’s arrival. Keeping spread at 2 days or less achieves true convergence.',
  },
];

export function interpolateWaypoints(waypoints: Vec2[], t: number): Vec2 {
  const clamped = Math.max(0, Math.min(1, t));
  if (waypoints.length === 0) return { x: 0.5, y: 0.5 };
  if (waypoints.length === 1) return { ...waypoints[0] };

  const segLengths: number[] = [];
  let total = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const dx = waypoints[i + 1].x - waypoints[i].x;
    const dy = waypoints[i + 1].y - waypoints[i].y;
    const len = Math.hypot(dx, dy);
    segLengths.push(len);
    total += len;
  }
  if (total <= 0.0001) return { ...waypoints[0] };

  let targetDist = clamped * total;
  for (let i = 0; i < segLengths.length; i++) {
    if (targetDist <= segLengths[i] || i === segLengths.length - 1) {
      const localT = segLengths[i] > 0 ? targetDist / segLengths[i] : 0;
      return {
        x: waypoints[i].x + (waypoints[i + 1].x - waypoints[i].x) * localT,
        y: waypoints[i].y + (waypoints[i + 1].y - waypoints[i].y) * localT,
      };
    }
    targetDist -= segLengths[i];
  }
  return { ...waypoints[waypoints.length - 1] };
}

export function getColumnPosition(col: ColumnState): Vec2 {
  return interpolateWaypoints(col.waypoints, col.progress);
}

export function getColumnById(columns: ColumnState[], id: ColumnId): ColumnState {
  return columns.find((c) => c.id === id) ?? columns[0];
}
