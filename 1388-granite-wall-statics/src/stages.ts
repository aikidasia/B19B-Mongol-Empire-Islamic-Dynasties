import type { BlockType, ConceptDefinition, StageConfig } from './types';

export const GRID_COLS = 7;
export const GRID_ROWS = 8;

export const CONCEPTS: Record<string, ConceptDefinition> = {
  dry_stone: {
    id: 'dry_stone',
    kicker: 'Historical Architecture • Great Enclosure',
    title: 'Dry-Stone Masonry (No Mortar!)',
    body:
      'The builders of Great Zimbabwe constructed sweeping granite walls up to 11 meters tall without using a single drop of cement or mortar. Every stone stays locked in place through gravity, careful balance, and stone-on-stone friction.',
    plainWords:
      'Imagine stacking flat books or wooden blocks without glue. If the base is wide and each layer sits solidly on the one below, gravity holds the whole stack steady!',
  },
  batter_angle: {
    id: 'batter_angle',
    kicker: 'Structural Tool • Plumb Line & Batter Gauge',
    title: 'Batter Angle (Sloping Inward)',
    body:
      'A "battered" wall is wider at the bottom and gently steps inward as it rises—typically around 6° to 14°. This lowers the wall’s center of gravity and directs stone weight safely down into the wide foundation.',
    plainWords:
      'Just like a mountain or a pyramid, a wall with a wide bottom and narrower top is much harder to tip over than a tall, skinny tower.',
  },
  force_vectors: {
    id: 'force_vectors',
    kicker: 'Structural Tool • Force-Vector Inspector',
    title: 'Force Vectors & Stress Glow',
    body:
      'Arrows on your blueprint show invisible forces inside the granite: Gold arrows show downward Weight (Gravity), Red-Orange arrows show Outward Thrust trying to push stones apart, and Teal arrows show Friction holding stones together. Stones glowing soft red are under dangerous stress!',
    plainWords:
      'Think of a tug-of-war inside the wall. Friction and weight pull to keep the stones steady, while leaning or heavy tops push them outward. Red glow warns you where the wall is losing that tug-of-war.',
  },
  drainage: {
    id: 'drainage',
    kicker: 'Weather Engineering • Seasonal Rain',
    title: 'Drainage Channels & Water Pressure',
    body:
      'During heavy seasonal rains in Southern Africa, water pools behind solid enclosure walls. Trapped water creates hydrostatic pressure that pushes outward and makes stone joints slippery. Placing Drainage Channel blocks lets water stream harmlessly through the wall.',
    plainWords:
      'Water is heavy! Without little tunnels (drainage channels) to let rainwater escape, pooled water pushes on the wall like a giant crowd leaning against a closed door.',
  },
  chevron_capstone: {
    id: 'chevron_capstone',
    kicker: 'Masterwork Detail • Great Enclosure Crown',
    title: 'Light Capstones & Chevron Frieze',
    body:
      'The top of the Great Enclosure is crowned with dressed granite capstones and an iconic zigzag Chevron pattern. Keeping the top course lighter than the heavy base lowers the center of gravity so the monument stands for centuries.',
    plainWords:
      'Put your heaviest stones at the bottom and your lightest stones on top—just like packing a sturdy backpack so it never tips over.',
  },
};

export const STAGES: StageConfig[] = [
  {
    id: 1,
    name: 'Stage 1: The Battered Base',
    shortName: '1. Battered Base',
    targetCourses: 4,
    minStability: 75,
    rainIntensity: 0.32,
    rainDurationSec: 4.5,
    unlockedTools: ['heavy', 'medium', 'capstone'],
    conceptsToIntroduce: ['dry_stone', 'batter_angle'],
    objectiveSummary: 'Build a 4-course battered wall (wide Heavy Base tapering to Capstones) and pass a light rain check.',
    minDrainsRecommended: 0,
  },
  {
    id: 2,
    name: 'Stage 2: Force Vectors & Balance',
    shortName: '2. Force Vectors',
    targetCourses: 5,
    minStability: 80,
    rainIntensity: 0.45,
    rainDurationSec: 5.0,
    unlockedTools: ['heavy', 'medium', 'capstone'],
    autoEnableVectors: true,
    conceptsToIntroduce: ['force_vectors'],
    objectiveSummary: 'Reach 5 courses with >=80% stability. Use Force-Vector arrows to eliminate red stress glow.',
    minDrainsRecommended: 0,
  },
  {
    id: 3,
    name: 'Stage 3: Seasonal Rain & Drainage',
    shortName: '3. Rain & Drains',
    targetCourses: 6,
    minStability: 80,
    rainIntensity: 0.85,
    rainDurationSec: 6.0,
    unlockedTools: ['heavy', 'medium', 'drain', 'capstone'],
    autoEnableVectors: true,
    conceptsToIntroduce: ['drainage'],
    objectiveSummary: 'Build a 6-course enclosure with Drainage Channels to survive a heavy seasonal monsoon!',
    minDrainsRecommended: 2,
  },
  {
    id: 4,
    name: 'Stage 4: Great Enclosure Masterwork',
    shortName: '4. Masterwork',
    targetCourses: 7,
    minStability: 85,
    rainIntensity: 1.0,
    rainDurationSec: 6.5,
    unlockedTools: ['heavy', 'medium', 'drain', 'capstone'],
    autoEnableVectors: true,
    conceptsToIntroduce: ['chevron_capstone'],
    objectiveSummary: 'Construct a 7-course high curving monument (>=85% stability) that survives a torrential storm!',
    minDrainsRecommended: 3,
  },
  {
    id: 5,
    name: 'Sandbox: Master Mason Courtyard',
    shortName: 'Sandbox',
    targetCourses: 8,
    minStability: 70,
    rainIntensity: 0.9,
    rainDurationSec: 6.0,
    unlockedTools: ['heavy', 'medium', 'drain', 'capstone'],
    autoEnableVectors: true,
    conceptsToIntroduce: [],
    objectiveSummary: 'Experiment freely up to 8 courses tall with all granite stones, force vectors, and storm tests.',
    minDrainsRecommended: 2,
  },
];

export interface TutorialStep {
  id: string;
  tag: string;
  text: string;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'base',
    tag: 'Step 1 of 4 • Foundation',
    text: 'Tap or click at least 4 cells along the bottom row (Course 1) to lay a wide Heavy Base.',
  },
  {
    id: 'batter',
    tag: 'Step 2 of 4 • Battered Slope',
    text: 'Switch to Medium Stone and build Courses 2–4, stepping inward so the wall tapers upward like a gentle slope.',
  },
  {
    id: 'orbit',
    tag: 'Step 3 of 4 • 3D Blueprint',
    text: 'Tap "Orbit 3D" (or press V) to spin around your curving granite enclosure, then switch back to Side View.',
  },
  {
    id: 'rain',
    tag: 'Step 4 of 4 • Weather Test',
    text: 'Tap "Run Rain Test" (or press Space) to test whether your dry-stone wall holds against seasonal rain!',
  },
];

/** Builds a clean, structurally sound starter wall for a given stage (or showcase). */
export function buildStarterBlueprint(stageId: number): (BlockType | null)[][] {
  const grid: (BlockType | null)[][] = Array.from({ length: GRID_ROWS }, () =>
    Array.from({ length: GRID_COLS }, () => null),
  );

  if (stageId === 1) {
    // 4-course battered wall
    const rows: [number, number, BlockType][] = [
      [0, 1, 'heavy'], [0, 2, 'heavy'], [0, 3, 'heavy'], [0, 4, 'heavy'], [0, 5, 'heavy'],
      [1, 1, 'heavy'], [1, 2, 'heavy'], [1, 3, 'heavy'], [1, 4, 'heavy'],
      [2, 2, 'medium'], [2, 3, 'medium'], [2, 4, 'medium'],
      [3, 2, 'capstone'], [3, 3, 'capstone'],
    ];
    for (const [r, c, t] of rows) grid[r][c] = t;
    return grid;
  }

  if (stageId === 2) {
    const rows: [number, number, BlockType][] = [
      [0, 1, 'heavy'], [0, 2, 'heavy'], [0, 3, 'heavy'], [0, 4, 'heavy'], [0, 5, 'heavy'],
      [1, 1, 'heavy'], [1, 2, 'heavy'], [1, 3, 'heavy'], [1, 4, 'heavy'], [1, 5, 'heavy'],
      [2, 1, 'medium'], [2, 2, 'medium'], [2, 3, 'medium'], [2, 4, 'medium'],
      [3, 2, 'medium'], [3, 3, 'medium'], [3, 4, 'medium'],
      [4, 2, 'capstone'], [4, 3, 'capstone'],
    ];
    for (const [r, c, t] of rows) grid[r][c] = t;
    return grid;
  }

  if (stageId === 3) {
    const rows: [number, number, BlockType][] = [
      [0, 0, 'heavy'], [0, 1, 'heavy'], [0, 2, 'heavy'], [0, 3, 'heavy'], [0, 4, 'heavy'], [0, 5, 'heavy'],
      [1, 1, 'drain'], [1, 2, 'heavy'], [1, 3, 'heavy'], [1, 4, 'heavy'], [1, 5, 'drain'],
      [2, 1, 'medium'], [2, 2, 'medium'], [2, 3, 'medium'], [2, 4, 'medium'],
      [3, 1, 'drain'], [3, 2, 'medium'], [3, 3, 'medium'], [3, 4, 'drain'],
      [4, 2, 'medium'], [4, 3, 'medium'],
      [5, 2, 'capstone'], [5, 3, 'capstone'],
    ];
    for (const [r, c, t] of rows) grid[r][c] = t;
    return grid;
  }

  // Stage 4 & Sandbox & Title Showcase: monumental 7-course Great Enclosure wall
  const rows: [number, number, BlockType][] = [
    [0, 0, 'heavy'], [0, 1, 'heavy'], [0, 2, 'heavy'], [0, 3, 'heavy'], [0, 4, 'heavy'], [0, 5, 'heavy'], [0, 6, 'heavy'],
    [1, 0, 'heavy'], [1, 1, 'drain'], [1, 2, 'heavy'], [1, 3, 'heavy'], [1, 4, 'heavy'], [1, 5, 'drain'],
    [2, 1, 'medium'], [2, 2, 'medium'], [2, 3, 'medium'], [2, 4, 'medium'], [2, 5, 'medium'],
    [3, 1, 'medium'], [3, 2, 'drain'], [3, 3, 'medium'], [3, 4, 'medium'],
    [4, 2, 'medium'], [4, 3, 'medium'], [4, 4, 'medium'],
    [5, 2, 'medium'], [5, 3, 'medium'],
    [6, 2, 'capstone'], [6, 3, 'capstone'],
  ];
  for (const [r, c, t] of rows) grid[r][c] = t;
  return grid;
}
