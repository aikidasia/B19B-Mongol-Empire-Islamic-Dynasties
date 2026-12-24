import { CellData, ScenarioConfig, TerrainType } from './types';

function buildGrid(
  cols: number,
  rows: number,
  waterCols: [number, number],
  baseSpeed: number,
  rocks: Array<[number, number]>,
  fords: Array<[number, number]>,
  westAbutment: { c: number; r: number },
  eastAbutment: { c: number; r: number },
  speedBoostCols: number[] = []
): CellData[] {
  const rockSet = new Set(rocks.map(([c, r]) => `${c},${r}`));
  const fordSet = new Set(fords.map(([c, r]) => `${c},${r}`));
  const boostSet = new Set(speedBoostCols);
  const [wMin, wMax] = waterCols;
  const midC = (wMin + wMax) / 2;
  const halfSpan = Math.max(1, (wMax - wMin) / 2);

  const cells: CellData[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      let terrain: TerrainType = 'water';
      let currentSpeed = 0;
      let depth = 0;

      if (c < wMin) {
        terrain = 'bank_west';
      } else if (c > wMax) {
        terrain = 'bank_east';
      } else {
        const key = `${c},${r}`;
        const distFromMid = Math.abs(c - midC) / halfSpan;
        // Parabolic channel flow profile: fastest in center, slower near banks
        const profile = 1.0 - 0.35 * distFromMid * distFromMid;
        const boost = boostSet.has(c) ? 1.22 : 1.0;

        if (rockSet.has(key)) {
          terrain = 'rock';
          depth = 1.6;
          currentSpeed = Number((baseSpeed * profile * 0.9 * boost).toFixed(2));
        } else if (fordSet.has(key)) {
          terrain = 'ford';
          depth = 0.85;
          currentSpeed = Number((baseSpeed * 0.62).toFixed(2));
        } else {
          terrain = 'water';
          depth = Number((3.8 - 1.4 * distFromMid).toFixed(1));
          currentSpeed = Number((baseSpeed * profile * boost).toFixed(2));
        }
      }

      const cell: CellData = { c, r, terrain, currentSpeed, depth };
      if (c === westAbutment.c && r === westAbutment.r) {
        cell.isAbutment = 'west';
      } else if (c === eastAbutment.c && r === eastAbutment.r) {
        cell.isAbutment = 'east';
      }
      cells.push(cell);
    }
  }
  return cells;
}

export const SCENARIOS: ScenarioConfig[] = [
  {
    id: 1,
    code: 'PLAN I',
    title: 'Main Crossing: Pontoon Bridge',
    subtitle: 'Steady Current · Wide River Channel',
    yearLabel: 'SAJÓ RIVER · APRIL 1241',
    briefing:
      'Build a pontoon-supported truss bridge from West Bank (W) to East Bank (E) strong enough to carry 12 tons of supply wagons across a steady spring current.',
    cols: 12,
    rows: 8,
    budget: 145,
    requiredLoadTons: 12,
    maxDriftPct: 28,
    requiredSafetyFactor: 1.25,
    baseCurrentSpeed: 2.2,
    floodMultiplier: 1.0,
    supportsFloodSurge: false,
    supportsStrategy: false,
    unlockedTools: ['pontoon', 'truss', 'erase'],
    westAbutment: { c: 1, r: 4 },
    eastAbutment: { c: 10, r: 4 },
    cells: buildGrid(
      12,
      8,
      [2, 9],
      2.2,
      [
        [4, 4],
        [7, 4],
      ],
      [],
      { c: 1, r: 4 },
      { c: 10, r: 4 }
    ),
    historicalNote:
      'In 1241, the main stone-and-timber crossing over the Sajó River was a vital narrow choke point. Engineers had to balance rapid bridge assembly with enough floating supports to hold supply carts.',
    realWorldConnection:
      'Modern floating pontoon bridges use the same spacing math: placing buoyancy supports at regular intervals keeps deck bending well within safe limits.',
    introConcept: 'truss_pontoon',
  },
  {
    id: 2,
    code: 'PLAN II',
    title: 'Rapid Current & Flood Surge',
    subtitle: 'Swift Mid-Channel · Upstream Anchor Cables',
    yearLabel: 'SPRING SNOWMELT · SAJÓ CHANNEL',
    briefing:
      'Snowmelt has accelerated the Sajó current! Build a 16-ton crossing anchored to rocky foundations with angled upstream Anchor Cables so it survives a Seasonal Flood Surge.',
    cols: 12,
    rows: 8,
    budget: 185,
    requiredLoadTons: 16,
    maxDriftPct: 25,
    requiredSafetyFactor: 1.25,
    baseCurrentSpeed: 3.7,
    floodMultiplier: 1.48,
    supportsFloodSurge: true,
    supportsStrategy: false,
    unlockedTools: ['pontoon', 'truss', 'cable', 'erase'],
    westAbutment: { c: 1, r: 4 },
    eastAbutment: { c: 10, r: 4 },
    cells: buildGrid(
      12,
      8,
      [2, 9],
      3.7,
      [
        [4, 3],
        [4, 4],
        [7, 4],
        [7, 5],
      ],
      [],
      { c: 1, r: 4 },
      { c: 10, r: 4 },
      [5, 6]
    ),
    historicalNote:
      'Spring thaw along the Sajó Valley turned calm crossings into rushing torrents. Anchoring pontoons upstream at ~45° prevented currents from bowing and snapping the roadway.',
    realWorldConnection:
      'Engineers use vector decomposition (breaking diagonal cable force into upstream and sideways components) to brace bridges, dams, and offshore platforms against floods.',
    introConcept: 'anchor_drift',
  },
  {
    id: 3,
    code: 'PLAN III',
    title: 'Narrow Gorge & Flank-Ford Timing',
    subtitle: 'Prefabricated Spans · Historical Strategy Comparison',
    yearLabel: 'SAJÓ GORGE & SOUTHERN SHOAL · 1241',
    briefing:
      'Span a swift rocky gorge for 20-ton convoys using Prefabricated Spans and Anchor Cables. Compare Direct Main Bridge vs. Split Bridge + Flank-Ford timing to find the safest, fastest crossing!',
    cols: 12,
    rows: 8,
    budget: 220,
    requiredLoadTons: 20,
    maxDriftPct: 22,
    requiredSafetyFactor: 1.3,
    baseCurrentSpeed: 4.3,
    floodMultiplier: 1.38,
    supportsFloodSurge: true,
    supportsStrategy: true,
    unlockedTools: ['pontoon', 'truss', 'prefab', 'cable', 'erase'],
    westAbutment: { c: 2, r: 3 },
    eastAbutment: { c: 9, r: 3 },
    cells: buildGrid(
      12,
      8,
      [3, 8],
      4.3,
      [
        [4, 3],
        [7, 3],
        [5, 2],
      ],
      [
        [3, 6],
        [4, 6],
        [5, 5],
        [6, 5],
        [7, 6],
        [8, 6],
      ],
      { c: 2, r: 3 },
      { c: 9, r: 3 },
      [5, 6]
    ),
    fordPath: [
      { c: 2, r: 6 },
      { c: 3, r: 6 },
      { c: 4, r: 6 },
      { c: 5, r: 5 },
      { c: 6, r: 5 },
      { c: 7, r: 6 },
      { c: 8, r: 6 },
      { c: 9, r: 6 },
    ],
    historicalNote:
      'At the Battle of Mohi (1241), crossing only the narrow main bridge created a severe bottleneck. Flanking across shallow gravel fords at an oblique angle divided traffic and changed the timing of the entire crossing.',
    realWorldConnection:
      'Modern transport planners combine high-capacity modular bridges with parallel bypass routes to balance structural load, travel time, and safety.',
    introConcept: 'prefab_ford',
  },
];

export const TOOL_COSTS: Record<string, number> = {
  pontoon: 14,
  truss: 10,
  prefab: 18,
  cable: 8,
};
