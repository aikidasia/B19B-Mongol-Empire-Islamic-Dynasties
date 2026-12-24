// src/main.ts
import * as THREE3 from "three";

// ../opt/pillowfort/web-kit/platform.ts
var HOST_STORAGE_TIMEOUT_MS = 2e3;
var timedOutStorages = /* @__PURE__ */ new WeakSet();
function getPillowfort() {
  return globalThis.pillowfort;
}
function callHostStorage(storage, fn) {
  if (timedOutStorages.has(storage)) {
    return Promise.reject(new Error("Host storage timed out"));
  }
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      timedOutStorages.add(storage);
      console.warn(
        "[web-kit] host storage timed out; falling back to localStorage for this session."
      );
      reject(new Error("Host storage timed out"));
    }, HOST_STORAGE_TIMEOUT_MS);
    Promise.resolve().then(fn).then(
      (value) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          resolve(value);
        }
      },
      (err) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          reject(err);
        }
      }
    );
  });
}
function readLocalStorage(key, defaultValue) {
  try {
    const raw = globalThis.localStorage?.getItem(key);
    if (raw === null || raw === void 0) return defaultValue;
    return JSON.parse(raw);
  } catch {
    return defaultValue;
  }
}
function writeLocalStorage(key, value) {
  try {
    if (value === void 0) {
      globalThis.localStorage?.removeItem(key);
      return;
    }
    const serialized = JSON.stringify(value);
    if (serialized !== void 0) {
      globalThis.localStorage?.setItem(key, serialized);
    }
  } catch {
  }
}
async function loadState(key, defaultValue) {
  const storage = getPillowfort()?.storage;
  if (storage?.get) {
    try {
      const value = await callHostStorage(
        storage,
        () => storage.get(key, defaultValue)
      );
      return value === null || value === void 0 ? defaultValue : value;
    } catch {
    }
  }
  return readLocalStorage(key, defaultValue);
}
async function saveState(key, value) {
  const storage = getPillowfort()?.storage;
  if (storage?.set) {
    try {
      return await callHostStorage(storage, () => storage.set(key, value));
    } catch {
    }
  }
  writeLocalStorage(key, value);
  return value;
}

// src/stages.ts
var GRID_COLS = 7;
var GRID_ROWS = 8;
var CONCEPTS = {
  dry_stone: {
    id: "dry_stone",
    kicker: "Historical Architecture \u2022 Great Enclosure",
    title: "Dry-Stone Masonry (No Mortar!)",
    body: "The builders of Great Zimbabwe constructed sweeping granite walls up to 11 meters tall without using a single drop of cement or mortar. Every stone stays locked in place through gravity, careful balance, and stone-on-stone friction.",
    plainWords: "Imagine stacking flat books or wooden blocks without glue. If the base is wide and each layer sits solidly on the one below, gravity holds the whole stack steady!"
  },
  batter_angle: {
    id: "batter_angle",
    kicker: "Structural Tool \u2022 Plumb Line & Batter Gauge",
    title: "Batter Angle (Sloping Inward)",
    body: 'A "battered" wall is wider at the bottom and gently steps inward as it rises\u2014typically around 6\xB0 to 14\xB0. This lowers the wall\u2019s center of gravity and directs stone weight safely down into the wide foundation.',
    plainWords: "Just like a mountain or a pyramid, a wall with a wide bottom and narrower top is much harder to tip over than a tall, skinny tower."
  },
  force_vectors: {
    id: "force_vectors",
    kicker: "Structural Tool \u2022 Force-Vector Inspector",
    title: "Force Vectors & Stress Glow",
    body: "Arrows on your blueprint show invisible forces inside the granite: Gold arrows show downward Weight (Gravity), Red-Orange arrows show Outward Thrust trying to push stones apart, and Teal arrows show Friction holding stones together. Stones glowing soft red are under dangerous stress!",
    plainWords: "Think of a tug-of-war inside the wall. Friction and weight pull to keep the stones steady, while leaning or heavy tops push them outward. Red glow warns you where the wall is losing that tug-of-war."
  },
  drainage: {
    id: "drainage",
    kicker: "Weather Engineering \u2022 Seasonal Rain",
    title: "Drainage Channels & Water Pressure",
    body: "During heavy seasonal rains in Southern Africa, water pools behind solid enclosure walls. Trapped water creates hydrostatic pressure that pushes outward and makes stone joints slippery. Placing Drainage Channel blocks lets water stream harmlessly through the wall.",
    plainWords: "Water is heavy! Without little tunnels (drainage channels) to let rainwater escape, pooled water pushes on the wall like a giant crowd leaning against a closed door."
  },
  chevron_capstone: {
    id: "chevron_capstone",
    kicker: "Masterwork Detail \u2022 Great Enclosure Crown",
    title: "Light Capstones & Chevron Frieze",
    body: "The top of the Great Enclosure is crowned with dressed granite capstones and an iconic zigzag Chevron pattern. Keeping the top course lighter than the heavy base lowers the center of gravity so the monument stands for centuries.",
    plainWords: "Put your heaviest stones at the bottom and your lightest stones on top\u2014just like packing a sturdy backpack so it never tips over."
  }
};
var STAGES = [
  {
    id: 1,
    name: "Stage 1: The Battered Base",
    shortName: "1. Battered Base",
    targetCourses: 4,
    minStability: 75,
    rainIntensity: 0.32,
    rainDurationSec: 4.5,
    unlockedTools: ["heavy", "medium", "capstone"],
    conceptsToIntroduce: ["dry_stone", "batter_angle"],
    objectiveSummary: "Build a 4-course battered wall (wide Heavy Base tapering to Capstones) and pass a light rain check.",
    minDrainsRecommended: 0
  },
  {
    id: 2,
    name: "Stage 2: Force Vectors & Balance",
    shortName: "2. Force Vectors",
    targetCourses: 5,
    minStability: 80,
    rainIntensity: 0.45,
    rainDurationSec: 5,
    unlockedTools: ["heavy", "medium", "capstone"],
    autoEnableVectors: true,
    conceptsToIntroduce: ["force_vectors"],
    objectiveSummary: "Reach 5 courses with >=80% stability. Use Force-Vector arrows to eliminate red stress glow.",
    minDrainsRecommended: 0
  },
  {
    id: 3,
    name: "Stage 3: Seasonal Rain & Drainage",
    shortName: "3. Rain & Drains",
    targetCourses: 6,
    minStability: 80,
    rainIntensity: 0.85,
    rainDurationSec: 6,
    unlockedTools: ["heavy", "medium", "drain", "capstone"],
    autoEnableVectors: true,
    conceptsToIntroduce: ["drainage"],
    objectiveSummary: "Build a 6-course enclosure with Drainage Channels to survive a heavy seasonal monsoon!",
    minDrainsRecommended: 2
  },
  {
    id: 4,
    name: "Stage 4: Great Enclosure Masterwork",
    shortName: "4. Masterwork",
    targetCourses: 7,
    minStability: 85,
    rainIntensity: 1,
    rainDurationSec: 6.5,
    unlockedTools: ["heavy", "medium", "drain", "capstone"],
    autoEnableVectors: true,
    conceptsToIntroduce: ["chevron_capstone"],
    objectiveSummary: "Construct a 7-course high curving monument (>=85% stability) that survives a torrential storm!",
    minDrainsRecommended: 3
  },
  {
    id: 5,
    name: "Sandbox: Master Mason Courtyard",
    shortName: "Sandbox",
    targetCourses: 8,
    minStability: 70,
    rainIntensity: 0.9,
    rainDurationSec: 6,
    unlockedTools: ["heavy", "medium", "drain", "capstone"],
    autoEnableVectors: true,
    conceptsToIntroduce: [],
    objectiveSummary: "Experiment freely up to 8 courses tall with all granite stones, force vectors, and storm tests.",
    minDrainsRecommended: 2
  }
];
var TUTORIAL_STEPS = [
  {
    id: "base",
    tag: "Step 1 of 4 \u2022 Foundation",
    text: "Tap or click at least 4 cells along the bottom row (Course 1) to lay a wide Heavy Base."
  },
  {
    id: "batter",
    tag: "Step 2 of 4 \u2022 Battered Slope",
    text: "Switch to Medium Stone and build Courses 2\u20134, stepping inward so the wall tapers upward like a gentle slope."
  },
  {
    id: "orbit",
    tag: "Step 3 of 4 \u2022 3D Blueprint",
    text: 'Tap "Orbit 3D" (or press V) to spin around your curving granite enclosure, then switch back to Side View.'
  },
  {
    id: "rain",
    tag: "Step 4 of 4 \u2022 Weather Test",
    text: 'Tap "Run Rain Test" (or press Space) to test whether your dry-stone wall holds against seasonal rain!'
  }
];
function buildStarterBlueprint(stageId) {
  const grid = Array.from(
    { length: GRID_ROWS },
    () => Array.from({ length: GRID_COLS }, () => null)
  );
  if (stageId === 1) {
    const rows2 = [
      [0, 1, "heavy"],
      [0, 2, "heavy"],
      [0, 3, "heavy"],
      [0, 4, "heavy"],
      [0, 5, "heavy"],
      [1, 1, "heavy"],
      [1, 2, "heavy"],
      [1, 3, "heavy"],
      [1, 4, "heavy"],
      [2, 2, "medium"],
      [2, 3, "medium"],
      [2, 4, "medium"],
      [3, 2, "capstone"],
      [3, 3, "capstone"]
    ];
    for (const [r, c, t] of rows2) grid[r][c] = t;
    return grid;
  }
  if (stageId === 2) {
    const rows2 = [
      [0, 1, "heavy"],
      [0, 2, "heavy"],
      [0, 3, "heavy"],
      [0, 4, "heavy"],
      [0, 5, "heavy"],
      [1, 1, "heavy"],
      [1, 2, "heavy"],
      [1, 3, "heavy"],
      [1, 4, "heavy"],
      [1, 5, "heavy"],
      [2, 1, "medium"],
      [2, 2, "medium"],
      [2, 3, "medium"],
      [2, 4, "medium"],
      [3, 2, "medium"],
      [3, 3, "medium"],
      [3, 4, "medium"],
      [4, 2, "capstone"],
      [4, 3, "capstone"]
    ];
    for (const [r, c, t] of rows2) grid[r][c] = t;
    return grid;
  }
  if (stageId === 3) {
    const rows2 = [
      [0, 0, "heavy"],
      [0, 1, "heavy"],
      [0, 2, "heavy"],
      [0, 3, "heavy"],
      [0, 4, "heavy"],
      [0, 5, "heavy"],
      [1, 1, "drain"],
      [1, 2, "heavy"],
      [1, 3, "heavy"],
      [1, 4, "heavy"],
      [1, 5, "drain"],
      [2, 1, "medium"],
      [2, 2, "medium"],
      [2, 3, "medium"],
      [2, 4, "medium"],
      [3, 1, "drain"],
      [3, 2, "medium"],
      [3, 3, "medium"],
      [3, 4, "drain"],
      [4, 2, "medium"],
      [4, 3, "medium"],
      [5, 2, "capstone"],
      [5, 3, "capstone"]
    ];
    for (const [r, c, t] of rows2) grid[r][c] = t;
    return grid;
  }
  const rows = [
    [0, 0, "heavy"],
    [0, 1, "heavy"],
    [0, 2, "heavy"],
    [0, 3, "heavy"],
    [0, 4, "heavy"],
    [0, 5, "heavy"],
    [0, 6, "heavy"],
    [1, 0, "heavy"],
    [1, 1, "drain"],
    [1, 2, "heavy"],
    [1, 3, "heavy"],
    [1, 4, "heavy"],
    [1, 5, "drain"],
    [2, 1, "medium"],
    [2, 2, "medium"],
    [2, 3, "medium"],
    [2, 4, "medium"],
    [2, 5, "medium"],
    [3, 1, "medium"],
    [3, 2, "drain"],
    [3, 3, "medium"],
    [3, 4, "medium"],
    [4, 2, "medium"],
    [4, 3, "medium"],
    [4, 4, "medium"],
    [5, 2, "medium"],
    [5, 3, "medium"],
    [6, 2, "capstone"],
    [6, 3, "capstone"]
  ];
  for (const [r, c, t] of rows) grid[r][c] = t;
  return grid;
}

// src/types.ts
var BLOCK_CATALOG = {
  heavy: {
    id: "heavy",
    label: "Heavy Base Granite",
    mass: 3,
    friction: 0.78,
    color: 10720642,
    description: "Dense foundation blocks that anchor the lower wall and resist sliding."
  },
  medium: {
    id: "medium",
    label: "Medium Coursed Stone",
    mass: 1.8,
    friction: 0.72,
    color: 12759707,
    description: "Uniform cleft granite laid in staggered horizontal courses."
  },
  drain: {
    id: "drain",
    label: "Drainage Channel",
    mass: 1.25,
    friction: 0.56,
    color: 8298923,
    description: "Carved stone weep-hole channel that vents trapped rainwater safely."
  },
  capstone: {
    id: "capstone",
    label: "Chevron Capstone",
    mass: 1,
    friction: 0.68,
    color: 14667956,
    description: "Lighter dressed granite crown stone with decorative chevron frieze."
  }
};

// src/statics.ts
function cellKey(row, col) {
  return `${row},${col}`;
}
function createEmptyGrid() {
  return Array.from(
    { length: GRID_ROWS },
    () => Array.from({ length: GRID_COLS }, () => null)
  );
}
function analyzeWall(grid, rainIntensity, stage) {
  const blocks = [];
  const blockMap = /* @__PURE__ */ new Map();
  let totalMass = 0;
  let weightedX = 0;
  let weightedY = 0;
  let maxCourseReached = 0;
  let drainCount = 0;
  const rowStats = Array.from({ length: GRID_ROWS }, () => ({
    minCol: GRID_COLS,
    maxCol: -1,
    count: 0,
    drains: 0,
    mass: 0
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
      if (t === "drain") {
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
      advisorMessage: "Start by laying a wide row of Heavy Base granite along Course 1 (bottom row) to anchor your enclosure.",
      advisorTone: "info"
    };
  }
  const cogX = weightedX / totalMass;
  const cogY = weightedY / totalMass;
  const baseRow = rowStats[0];
  const baseWidth = baseRow.count > 0 ? baseRow.maxCol - baseRow.minCol + 1 : 0;
  const topRowIdx = Math.max(0, maxCourseReached - 1);
  const topRow = rowStats[topRowIdx];
  const topWidth = topRow.count > 0 ? topRow.maxCol - topRow.minCol + 1 : 0;
  let batterAngleDeg = 0;
  if (maxCourseReached >= 2 && baseRow.count > 0 && topRow.count > 0) {
    const heightSpan = (maxCourseReached - 1) * 0.68;
    const widthDelta = (baseWidth - topWidth) * 0.82 * 0.5;
    batterAngleDeg = Math.atan2(widthDelta, heightSpan) * (180 / Math.PI);
  }
  const effectiveDrainRelief = Math.min(0.86, drainCount * 0.28);
  const waterLevelRows = rainIntensity > 0 ? Math.min(maxCourseReached, maxCourseReached * rainIntensity * (1 - effectiveDrainRelief * 0.72)) : 0;
  const columnLoadAbove = Array.from(
    { length: GRID_ROWS },
    () => Array.from({ length: GRID_COLS }, () => 0)
  );
  for (let r = GRID_ROWS - 1; r >= 0; r--) {
    for (let c = 0; c < GRID_COLS; c++) {
      const t = grid[r][c];
      if (!t) continue;
      let above = 0;
      if (r + 1 < GRID_ROWS) {
        const direct = grid[r + 1][c] ? BLOCK_CATALOG[grid[r + 1][c]].mass + columnLoadAbove[r + 1][c] : 0;
        const left = c > 0 && grid[r + 1][c - 1] ? (BLOCK_CATALOG[grid[r + 1][c - 1]].mass + columnLoadAbove[r + 1][c - 1]) * 0.22 : 0;
        const right = c + 1 < GRID_COLS && grid[r + 1][c + 1] ? (BLOCK_CATALOG[grid[r + 1][c + 1]].mass + columnLoadAbove[r + 1][c + 1]) * 0.22 : 0;
        above = direct * 0.72 + left + right;
      }
      columnLoadAbove[r][c] = above;
    }
  }
  const baseCenter = baseRow.count > 0 ? (baseRow.minCol + baseRow.maxCol + 1) * 0.5 : GRID_COLS * 0.5;
  const eccentricity = baseWidth > 0 ? Math.abs(cogX - baseCenter) / (baseWidth * 0.5) : 1;
  const slenderness = baseWidth > 0 ? maxCourseReached / baseWidth : 4;
  const cogHeightRatio = maxCourseReached > 0 ? cogY / maxCourseReached : 0.5;
  let maxStress = 0;
  let totalStress = 0;
  let failedCount = 0;
  let overhangCount = 0;
  let topHeavyCount = 0;
  let waterOverloadCount = 0;
  let verticalPenaltyCount = 0;
  for (let r = 0; r < GRID_ROWS; r++) {
    const localDrains = rowStats[r].drains + (r > 0 ? rowStats[r - 1].drains * 0.65 : 0) + (r + 1 < GRID_ROWS ? rowStats[r + 1].drains * 0.45 : 0);
    const localDrainFactor = Math.max(0.14, 1 - localDrains * 0.42);
    const depthBelowWater = Math.max(0, waterLevelRows - r);
    const courseWaterPressure = rainIntensity > 0 ? depthBelowWater * 0.52 * rainIntensity * localDrainFactor : 0;
    const rowBelow = r > 0 ? rowStats[r - 1] : null;
    const isRowWiderThanBelow = rowBelow !== null && rowBelow.count > 0 && rowStats[r].count > rowBelow.count;
    const allDrainsRow = rowStats[r].count > 0 && rowStats[r].drains === rowStats[r].count;
    for (let c = 0; c < GRID_COLS; c++) {
      const t = grid[r][c];
      if (!t) continue;
      const props = BLOCK_CATALOG[t];
      const belowCenter = r === 0 ? true : grid[r - 1][c] !== null;
      const belowLeft = r === 0 ? true : c > 0 && grid[r - 1][c - 1] !== null;
      const belowRight = r === 0 ? true : c + 1 < GRID_COLS && grid[r - 1][c + 1] !== null;
      const supported = belowCenter || belowLeft && belowRight;
      const blockBelow = r > 0 ? grid[r - 1][c] : null;
      const lighterBelow = blockBelow !== null && BLOCK_CATALOG[blockBelow].mass < props.mass - 0.5;
      const heavyUpHigh = t === "heavy" && r >= Math.max(3, Math.floor(stage.targetCourses * 0.65));
      const topHeavy = lighterBelow || heavyUpHigh;
      if (topHeavy) topHeavyCount++;
      const gravityForce = props.mass + columnLoadAbove[r][c];
      const hasLeft = c > 0 && grid[r][c - 1] !== null;
      const hasRight = c + 1 < GRID_COLS && grid[r][c + 1] !== null;
      const interlockBonus = (hasLeft ? 0.12 : 0) + (hasRight ? 0.12 : 0);
      const saturationPenalty = Math.min(0.45, courseWaterPressure * 0.22);
      const frictionCoeff = Math.max(0.25, props.friction + interlockBonus - saturationPenalty);
      const frictionForce = gravityForce * frictionCoeff;
      let batterFactor = 0.26;
      if (maxCourseReached >= 3) {
        if (batterAngleDeg < 2) {
          batterFactor = 0.62 + Math.max(0, -batterAngleDeg) * 0.06;
          if (r >= 1) verticalPenaltyCount++;
        } else if (batterAngleDeg < 5) {
          batterFactor = 0.42;
        } else if (batterAngleDeg <= 18) {
          batterFactor = 0.2;
        } else {
          batterFactor = 0.24;
        }
      }
      const isEdge = !hasLeft || !hasRight;
      const edgeMultiplier = isEdge ? 1.18 : 0.88;
      let outwardThrust = gravityForce * batterFactor * edgeMultiplier + courseWaterPressure * (c === rowStats[r].maxCol ? 1.85 : 1.35);
      if (eccentricity > 0.35) {
        outwardThrust += gravityForce * (eccentricity - 0.35) * 0.95;
      }
      if (slenderness > 1.75 && maxCourseReached >= 3) {
        outwardThrust += gravityForce * (slenderness - 1.75) * 0.38;
      }
      if (topHeavy) {
        outwardThrust += 1.45;
      }
      if (cogHeightRatio > 0.48 && maxCourseReached >= 4) {
        outwardThrust += (cogHeightRatio - 0.48) * 3.8;
      }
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
      if (courseWaterPressure > 0.55 && stress > 0.72) {
        waterOverloadCount++;
      }
      stress = Math.max(0, Math.min(1.6, stress));
      const failed = stress >= 1;
      if (failed) failedCount++;
      if (stress > maxStress) maxStress = stress;
      totalStress += stress;
      const stat = {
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
        failed
      };
      blocks.push(stat);
      blockMap.set(cellKey(r, c), stat);
    }
  }
  const avgStress = totalStress / Math.max(1, blocks.length);
  let stabilityScore = 100 - Math.max(0, avgStress - 0.28) * 78 - Math.max(0, maxStress - 0.55) * 58;
  if (failedCount > 0) {
    stabilityScore = Math.min(stabilityScore, Math.max(8, 52 - failedCount * 10));
  }
  stabilityScore = Math.round(Math.max(0, Math.min(100, stabilityScore)));
  let advisorMessage = "";
  let advisorTone = "info";
  if (overhangCount > 0) {
    advisorMessage = "Unsupported stone overhang! Without mortar, every stone needs solid granite directly beneath it or it will tip.";
    advisorTone = "danger";
  } else if (waterOverloadCount > 0) {
    advisorMessage = "Rainwater pressure is pushing your stones outward! Place Drainage Channel blocks in the lower courses to let water escape.";
    advisorTone = "danger";
  } else if (topHeavyCount > 0) {
    advisorMessage = "Your wall is top-heavy! Keep Heavy Base stones on the bottom courses and use lighter Medium or Capstones up high.";
    advisorTone = "danger";
  } else if (verticalPenaltyCount > 0 || maxCourseReached >= 3 && batterAngleDeg < 4.5) {
    advisorMessage = "Your wall sides are too vertical! Widen the base and step inward each course for a 6\xB0\u201314\xB0 battered slope.";
    advisorTone = "danger";
  } else if (eccentricity > 0.38 && maxCourseReached >= 2) {
    advisorMessage = "Your wall leans too far to one side! Center upper courses over the middle of your foundation.";
    advisorTone = "danger";
  } else if (maxCourseReached < stage.targetCourses) {
    const remaining = stage.targetCourses - maxCourseReached;
    if (stage.minDrainsRecommended > 0 && drainCount < stage.minDrainsRecommended && maxCourseReached >= 2) {
      advisorMessage = `Good foundation! Remember to add at least ${stage.minDrainsRecommended} Drainage Channels before running the heavy rain test.`;
      advisorTone = "info";
    } else {
      advisorMessage = `Solid masonry so far (${stabilityScore}% stability). Build ${remaining} more ${remaining === 1 ? "course" : "courses"} upward while tapering inward.`;
      advisorTone = "info";
    }
  } else if (stage.minDrainsRecommended > 0 && drainCount < stage.minDrainsRecommended) {
    advisorMessage = `Target height reached, but heavy rain will trap water behind the wall! Swap in ${stage.minDrainsRecommended - drainCount} more Drainage Channel(s).`;
    advisorTone = "danger";
  } else if (stabilityScore >= stage.minStability) {
    advisorMessage = `Excellent dry-stone balance (${stabilityScore}% stability, ${batterAngleDeg.toFixed(1)}\xB0 batter)! Press "Run Rain Test" to test your enclosure.`;
    advisorTone = "good";
  } else {
    advisorMessage = `Stability is ${stabilityScore}% (goal: ${stage.minStability}%). Widen the base or replace glowing red stones to strengthen the wall.`;
    advisorTone = "danger";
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
    advisorTone
  };
}

// src/scene.ts
import * as THREE2 from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// src/shaderWarmup.ts
import * as THREE from "three";
async function warmupShaders({
  renderer,
  scene,
  camera,
  textures = []
}) {
  const savedState = [];
  const liveVisibleLights = /* @__PURE__ */ new Set();
  scene.traverseVisible((obj) => {
    if (obj instanceof THREE.Light) liveVisibleLights.add(obj);
  });
  try {
    scene.traverse((obj) => {
      if (obj instanceof THREE.Light) {
        if (obj.visible && !liveVisibleLights.has(obj)) {
          savedState.push({
            obj,
            visible: obj.visible,
            frustumCulled: obj.frustumCulled
          });
          obj.visible = false;
        }
        return;
      }
      if (obj instanceof THREE.Camera) return;
      if (!obj.visible || obj.frustumCulled) {
        savedState.push({
          obj,
          visible: obj.visible,
          frustumCulled: obj.frustumCulled
        });
        obj.visible = true;
        obj.frustumCulled = false;
      }
    });
    for (const tex of textures) renderer.initTexture(tex);
    await renderer.compileAsync(scene, camera);
    renderer.render(scene, camera);
    await new Promise((resolve) => requestAnimationFrame(() => resolve()));
  } finally {
    for (const entry of savedState) {
      entry.obj.visible = entry.visible;
      entry.obj.frustumCulled = entry.frustumCulled;
    }
  }
}

// src/scene.ts
var CELL_W = 0.82;
var CELL_H = 0.68;
var ARC_CENTER_X = -11.5;
var ARC_SPAN_RAD = 1.06;
var ARC_SEGMENTS = 9;
var GraniteScene = class {
  canvas;
  renderer;
  scene;
  camera;
  controls;
  graniteAlbedo;
  graniteNormal;
  graniteRoughness;
  groundAlbedo;
  groundNormal;
  groundRoughness;
  wallRoot = new THREE2.Group();
  gridGuideGroup = new THREE2.Group();
  plumbGroup = new THREE2.Group();
  vectorGroup = new THREE2.Group();
  rainGroup = new THREE2.Group();
  waterPoolMesh;
  waterJetsGroup = new THREE2.Group();
  targetLineMesh;
  cellVisuals = [];
  cellMaterials = [];
  hoverMesh;
  hoverMat;
  raycastPlane;
  raycaster = new THREE2.Raycaster();
  ndc = new THREE2.Vector2();
  // Plumb bob elements
  plumbLine;
  plumbBob;
  plumbLineMat;
  plumbBobMat;
  // Rain particles
  rainLines;
  rainPositions;
  rainCount = 420;
  rainMat;
  // Water jets & pool
  waterPoolMat;
  waterJetMat;
  drainInteriorMat;
  chevronMat;
  activeWaterJets = [];
  // Shared vector materials & geometries
  shaftGeo = new THREE2.CylinderGeometry(0.035, 0.035, 1, 8);
  headGeo = new THREE2.ConeGeometry(0.095, 0.22, 10);
  matGravity = new THREE2.MeshStandardMaterial({
    color: 16103489,
    emissive: 14258712,
    emissiveIntensity: 0.45,
    roughness: 0.35
  });
  matThrust = new THREE2.MeshStandardMaterial({
    color: 15621445,
    emissive: 14170920,
    emissiveIntensity: 0.55,
    roughness: 0.35
  });
  matFriction = new THREE2.MeshStandardMaterial({
    color: 5164484,
    emissive: 2530708,
    emissiveIntensity: 0.4,
    roughness: 0.35
  });
  // Camera state
  cameraMode = "side";
  isTitleShowcase = true;
  titleAngle = 0.22;
  camLerpAlpha = 1;
  camStartPos = new THREE2.Vector3();
  camStartTarget = new THREE2.Vector3();
  camGoalPos = new THREE2.Vector3();
  camGoalTarget = new THREE2.Vector3();
  showPlumb = true;
  showVectors = false;
  rainActive = false;
  rainStrength = 0;
  elapsed = 0;
  hoveredCell = null;
  lastAnalysis = null;
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE2.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE2.SRGBColorSpace;
    this.renderer.toneMapping = THREE2.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE2.PCFShadowMap;
    this.scene = new THREE2.Scene();
    this.scene.fog = new THREE2.FogExp2(14203542, 0.0155);
    this.camera = new THREE2.PerspectiveCamera(38, 16 / 9, 0.2, 160);
    this.camera.position.set(0.2, 3.1, 10.8);
    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 5;
    this.controls.maxDistance = 24;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.minPolarAngle = 0.18;
    this.controls.target.set(0.1, 2.55, 0);
    this.controls.enabled = false;
    const loader = new THREE2.TextureLoader();
    this.graniteAlbedo = this.configureTex(loader.load("assets/textures/granite_albedo.png"), true, 1.5, 1.5);
    this.graniteNormal = this.configureTex(loader.load("assets/textures/granite_normal.data.png"), false, 1.5, 1.5);
    this.graniteRoughness = this.configureTex(loader.load("assets/textures/granite_roughness.data.png"), false, 1.5, 1.5);
    this.groundAlbedo = this.configureTex(loader.load("assets/textures/ground_albedo.png"), true, 14, 14);
    this.groundNormal = this.configureTex(loader.load("assets/textures/ground_normal.data.png"), false, 14, 14);
    this.groundRoughness = this.configureTex(loader.load("assets/textures/ground_roughness.data.png"), false, 14, 14);
    this.drainInteriorMat = new THREE2.MeshStandardMaterial({
      color: 2107178,
      roughness: 0.9,
      metalness: 0.05
    });
    this.chevronMat = new THREE2.MeshStandardMaterial({
      map: this.graniteAlbedo,
      color: 14600356,
      roughness: 0.72,
      metalness: 0.04
    });
    this.waterPoolMat = new THREE2.MeshStandardMaterial({
      color: 4106436,
      emissive: 1396062,
      emissiveIntensity: 0.22,
      roughness: 0.18,
      metalness: 0.08,
      transparent: true,
      opacity: 0.62,
      side: THREE2.DoubleSide
    });
    this.waterJetMat = new THREE2.MeshStandardMaterial({
      color: 8249589,
      emissive: 3909828,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      transparent: true,
      opacity: 0.78
    });
    for (let r = 0; r < GRID_ROWS; r++) {
      this.cellVisuals.push(Array.from({ length: GRID_COLS }, () => null));
      const matRow = [];
      for (let c = 0; c < GRID_COLS; c++) {
        matRow.push(
          new THREE2.MeshStandardMaterial({
            map: this.graniteAlbedo,
            normalMap: this.graniteNormal,
            normalScale: new THREE2.Vector2(0.85, 0.85),
            roughnessMap: this.graniteRoughness,
            roughness: 0.84,
            metalness: 0.04,
            color: new THREE2.Color(10194298),
            emissive: new THREE2.Color(15087657),
            emissiveIntensity: 0
          })
        );
      }
      this.cellMaterials.push(matRow);
    }
    this.buildSkyDome();
    this.buildLights();
    this.buildGroundAndBlueprint();
    this.buildDistantHills();
    this.scene.add(this.wallRoot);
    this.scene.add(this.gridGuideGroup);
    this.scene.add(this.plumbGroup);
    this.scene.add(this.vectorGroup);
    this.scene.add(this.rainGroup);
    this.scene.add(this.waterJetsGroup);
    this.targetLineMesh = this.buildCutawayBlueprintGrid();
    this.hoverMat = new THREE2.MeshBasicMaterial({
      color: 16041324,
      transparent: true,
      opacity: 0.38,
      depthWrite: false
    });
    this.hoverMesh = new THREE2.Mesh(
      new THREE2.BoxGeometry(CELL_W * 0.94, CELL_H * 0.92, 0.32),
      this.hoverMat
    );
    this.hoverMesh.visible = false;
    this.scene.add(this.hoverMesh);
    const planeW = GRID_COLS * CELL_W;
    const planeH = GRID_ROWS * CELL_H;
    this.raycastPlane = new THREE2.Mesh(
      new THREE2.PlaneGeometry(planeW, planeH),
      new THREE2.MeshBasicMaterial({ visible: false })
    );
    this.raycastPlane.position.set(0, planeH * 0.5, 0.04);
    this.scene.add(this.raycastPlane);
    this.plumbLineMat = new THREE2.LineBasicMaterial({ color: 15911019 });
    this.plumbBobMat = new THREE2.MeshStandardMaterial({
      color: 15119440,
      emissive: 7031570,
      emissiveIntensity: 0.35,
      roughness: 0.3,
      metalness: 0.65
    });
    const plumbGeo = new THREE2.BufferGeometry().setFromPoints([
      new THREE2.Vector3(0, 4, 0.18),
      new THREE2.Vector3(0, 0.15, 0.18)
    ]);
    this.plumbLine = new THREE2.Line(plumbGeo, this.plumbLineMat);
    this.plumbBob = new THREE2.Mesh(new THREE2.ConeGeometry(0.11, 0.24, 12), this.plumbBobMat);
    this.plumbBob.rotation.x = Math.PI;
    this.plumbBob.position.set(0, 0.16, 0.18);
    this.plumbGroup.add(this.plumbLine, this.plumbBob);
    const poolGeo = this.buildCurvedPoolGeometry();
    this.waterPoolMesh = new THREE2.Mesh(poolGeo, this.waterPoolMat);
    this.waterPoolMesh.visible = false;
    this.scene.add(this.waterPoolMesh);
    this.rainPositions = new Float32Array(this.rainCount * 6);
    for (let i = 0; i < this.rainCount; i++) {
      this.resetRainDrop(i, true);
    }
    const rainGeo = new THREE2.BufferGeometry();
    rainGeo.setAttribute("position", new THREE2.BufferAttribute(this.rainPositions, 3));
    this.rainMat = new THREE2.LineBasicMaterial({
      color: 12381951,
      transparent: true,
      opacity: 0.58
    });
    this.rainLines = new THREE2.LineSegments(rainGeo, this.rainMat);
    this.rainGroup.add(this.rainLines);
    this.rainGroup.visible = false;
    this.resize();
    this.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
  }
  configureTex(tex, isColor, repeatX, repeatY) {
    tex.wrapS = THREE2.RepeatWrapping;
    tex.wrapT = THREE2.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    if (isColor) {
      tex.colorSpace = THREE2.SRGBColorSpace;
    }
    return tex;
  }
  buildSkyDome() {
    const skyGeo = new THREE2.SphereGeometry(95, 28, 18);
    const skyMat = new THREE2.ShaderMaterial({
      side: THREE2.BackSide,
      depthWrite: false,
      uniforms: {
        uZenith: { value: new THREE2.Color("#4a6686") },
        uHorizon: { value: new THREE2.Color("#e6bd8d") },
        uGround: { value: new THREE2.Color("#473728") }
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(mat3(modelMatrix) * position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        varying vec3 vWorldDir;
        void main() {
          float h = clamp(vWorldDir.y, -1.0, 1.0);
          vec3 col = h >= 0.0
            ? mix(uHorizon, uZenith, pow(max(h, 1e-4), 0.52))
            : mix(uHorizon, uGround, pow(max(-h, 1e-4), 0.45));
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `
    });
    const sky = new THREE2.Mesh(skyGeo, skyMat);
    this.scene.add(sky);
  }
  buildLights() {
    const hemi = new THREE2.HemisphereLight(16774368, 8743504, 1.55);
    this.scene.add(hemi);
    const sun = new THREE2.DirectionalLight(16771527, 2.65);
    sun.position.set(14, 21, 15);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 55;
    sun.shadow.camera.left = -16;
    sun.shadow.camera.right = 16;
    sun.shadow.camera.top = 16;
    sun.shadow.camera.bottom = -16;
    sun.shadow.bias = -5e-4;
    this.scene.add(sun);
    const rimFill = new THREE2.DirectionalLight(12768744, 0.88);
    rimFill.position.set(-12, 11, 8);
    this.scene.add(rimFill);
  }
  buildGroundAndBlueprint() {
    const groundGeo = new THREE2.CircleGeometry(72, 48);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = new THREE2.MeshStandardMaterial({
      map: this.groundAlbedo,
      normalMap: this.groundNormal,
      normalScale: new THREE2.Vector2(0.7, 0.7),
      roughnessMap: this.groundRoughness,
      roughness: 0.92,
      metalness: 0.02,
      color: 14074018
    });
    const ground = new THREE2.Mesh(groundGeo, groundMat);
    ground.receiveShadow = true;
    this.scene.add(ground);
    const padShape = new THREE2.Shape();
    const innerR = Math.abs(ARC_CENTER_X) - GRID_COLS * CELL_W * 0.5 - 0.55;
    const outerR = Math.abs(ARC_CENTER_X) + GRID_COLS * CELL_W * 0.5 + 0.55;
    const startA = -0.04;
    const endA = ARC_SPAN_RAD + 0.06;
    padShape.absarc(0, 0, outerR, startA, endA, false);
    padShape.absarc(0, 0, innerR, endA, startA, true);
    padShape.closePath();
    const padGeo = new THREE2.ExtrudeGeometry(padShape, {
      depth: 0.12,
      bevelEnabled: false,
      curveSegments: 28
    });
    padGeo.rotateX(-Math.PI / 2);
    const padMat = new THREE2.MeshStandardMaterial({
      map: this.graniteAlbedo,
      roughness: 0.88,
      color: 7036754
    });
    const pad = new THREE2.Mesh(padGeo, padMat);
    pad.position.set(ARC_CENTER_X, -0.02, 0);
    pad.receiveShadow = true;
    this.scene.add(pad);
    const lineMat = new THREE2.LineBasicMaterial({
      color: 15254664,
      transparent: true,
      opacity: 0.42
    });
    for (let c = 0; c <= GRID_COLS; c++) {
      const r = Math.abs(ARC_CENTER_X) + (c - GRID_COLS * 0.5) * CELL_W;
      const pts = [];
      for (let s = 0; s <= 28; s++) {
        const a = s / 28 * (ARC_SPAN_RAD + 0.05);
        pts.push(new THREE2.Vector3(ARC_CENTER_X + r * Math.cos(a), 0.11, -r * Math.sin(a)));
      }
      this.scene.add(new THREE2.Line(new THREE2.BufferGeometry().setFromPoints(pts), lineMat));
    }
    this.addGroundLabel("INNER ENCLOSURE", -3.75, 0.12, 1.35);
    this.addGroundLabel("OUTER SLOPE", 3.55, 0.12, 1.35);
  }
  addGroundLabel(text, x, y, z) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 96;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "rgba(26, 20, 15, 0.65)";
    ctx.fillRect(16, 16, c.width - 32, c.height - 32);
    ctx.strokeStyle = "rgba(232, 196, 136, 0.7)";
    ctx.lineWidth = 3;
    ctx.strokeRect(16, 16, c.width - 32, c.height - 32);
    ctx.fillStyle = "#f4dfb8";
    ctx.font = "bold 30px monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, c.width / 2, c.height / 2 + 2);
    const tex = new THREE2.CanvasTexture(c);
    tex.colorSpace = THREE2.SRGBColorSpace;
    const mat = new THREE2.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false
    });
    const mesh = new THREE2.Mesh(new THREE2.PlaneGeometry(3.1, 0.58), mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
  }
  buildDistantHills() {
    const hillMat = new THREE2.MeshStandardMaterial({
      color: 9403494,
      roughness: 0.96,
      metalness: 0,
      flatShading: true
    });
    const placements = [
      [-28, -32, 12, 6.5, 9],
      [-6, -38, 16, 7.2, 11],
      [22, -34, 14, 5.8, 10],
      [34, -14, 11, 4.8, 9],
      [-34, -8, 10, 5.2, 8]
    ];
    for (const [x, z, sx, sy, sz] of placements) {
      const geo = new THREE2.DodecahedronGeometry(1, 1);
      const mesh = new THREE2.Mesh(geo, hillMat);
      mesh.scale.set(sx, sy, sz);
      mesh.position.set(x, sy * 0.25, z);
      this.scene.add(mesh);
    }
  }
  buildCutawayBlueprintGrid() {
    const halfW = GRID_COLS * CELL_W * 0.5;
    const totalH = GRID_ROWS * CELL_H;
    const z = 0.05;
    const linePositions = [];
    for (let c = 0; c <= GRID_COLS; c++) {
      const x = -halfW + c * CELL_W;
      linePositions.push(x, 0.1, z, x, totalH + 0.1, z);
    }
    for (let r = 0; r <= GRID_ROWS; r++) {
      const y = r * CELL_H + 0.1;
      linePositions.push(-halfW, y, z, halfW, y, z);
    }
    const geo = new THREE2.BufferGeometry();
    geo.setAttribute("position", new THREE2.Float32BufferAttribute(linePositions, 3));
    const mat = new THREE2.LineBasicMaterial({
      color: 15123335,
      transparent: true,
      opacity: 0.36
    });
    this.gridGuideGroup.add(new THREE2.LineSegments(geo, mat));
    const guideGeo = new THREE2.BufferGeometry().setFromPoints([
      new THREE2.Vector3(-halfW + 0.25, 0.1, z + 0.02),
      new THREE2.Vector3(-halfW + 1.45, totalH * 0.88 + 0.1, z + 0.02),
      new THREE2.Vector3(halfW - 0.25, 0.1, z + 0.02),
      new THREE2.Vector3(halfW - 1.45, totalH * 0.88 + 0.1, z + 0.02)
    ]);
    const guideMat = new THREE2.LineDashedMaterial({
      color: 7591072,
      dashSize: 0.22,
      gapSize: 0.16,
      transparent: true,
      opacity: 0.55
    });
    const batterGuides = new THREE2.LineSegments(guideGeo, guideMat);
    batterGuides.computeLineDistances();
    this.gridGuideGroup.add(batterGuides);
    const targetGeo = new THREE2.BufferGeometry().setFromPoints([
      new THREE2.Vector3(-halfW - 0.4, 4 * CELL_H + 0.1, z + 0.03),
      new THREE2.Vector3(halfW + 0.4, 4 * CELL_H + 0.1, z + 0.03)
    ]);
    const targetMat = new THREE2.LineBasicMaterial({
      color: 16105558,
      transparent: true,
      opacity: 0.85
    });
    const targetLine = new THREE2.Line(targetGeo, targetMat);
    this.gridGuideGroup.add(targetLine);
    return targetLine;
  }
  buildCurvedPoolGeometry() {
    const innerR = Math.abs(ARC_CENTER_X) - GRID_COLS * CELL_W * 0.5 - 1.5;
    const outerR = Math.abs(ARC_CENTER_X) - GRID_COLS * CELL_W * 0.5 + 0.15;
    const shape = new THREE2.Shape();
    shape.absarc(0, 0, outerR, 0.01, ARC_SPAN_RAD, false);
    shape.absarc(0, 0, innerR, ARC_SPAN_RAD, 0.01, true);
    shape.closePath();
    const geo = new THREE2.ExtrudeGeometry(shape, {
      depth: 1,
      bevelEnabled: false,
      curveSegments: 22
    });
    geo.rotateX(-Math.PI / 2);
    geo.translate(ARC_CENTER_X, 0.1, 0);
    return geo;
  }
  resetRainDrop(index, randomY) {
    const x = (Math.random() - 0.5) * 18 - 1.5;
    const z = (Math.random() - 0.5) * 18 - 4;
    const y = randomY ? Math.random() * 11 + 0.5 : 10.5 + Math.random() * 2.5;
    const base = index * 6;
    this.rainPositions[base] = x;
    this.rainPositions[base + 1] = y;
    this.rainPositions[base + 2] = z;
    this.rainPositions[base + 3] = x + 0.18;
    this.rainPositions[base + 4] = y - 0.65;
    this.rainPositions[base + 5] = z + 0.08;
  }
  async warmup() {
    await warmupShaders({
      renderer: this.renderer,
      scene: this.scene,
      camera: this.camera,
      textures: [
        this.graniteAlbedo,
        this.graniteNormal,
        this.graniteRoughness,
        this.groundAlbedo,
        this.groundNormal,
        this.groundRoughness
      ]
    });
  }
  setTargetCourses(targetCourses) {
    const halfW = GRID_COLS * CELL_W * 0.5;
    const y = targetCourses * CELL_H + 0.1;
    const pos = this.targetLineMesh.geometry.attributes.position;
    pos.setXYZ(0, -halfW - 0.45, y, 0.08);
    pos.setXYZ(1, halfW + 0.45, y, 0.08);
    pos.needsUpdate = true;
  }
  /** Rebuilds the 3D curved granite wall courses from the 2D cross-section grid. */
  syncWall(grid, analysis) {
    this.lastAnalysis = analysis;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const existing = this.cellVisuals[r][c];
        if (existing) {
          this.wallRoot.remove(existing.group);
          existing.group.traverse((obj) => {
            if (obj instanceof THREE2.Mesh) {
              obj.geometry.dispose();
            }
          });
          this.cellVisuals[r][c] = null;
        }
      }
    }
    while (this.waterJetsGroup.children.length > 0) {
      const child = this.waterJetsGroup.children[0];
      this.waterJetsGroup.remove(child);
      if (child instanceof THREE2.Mesh) child.geometry.dispose();
    }
    this.activeWaterJets = [];
    const halfW = GRID_COLS * CELL_W * 0.5;
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const type = grid[r][c];
        if (!type) continue;
        const mat = this.cellMaterials[r][c];
        const props = BLOCK_CATALOG[type];
        const toneJitter = ((r * 7 + c * 13) % 5 - 2) * 0.025;
        const baseColor = new THREE2.Color(props.color);
        baseColor.offsetHSL(0, 0, toneJitter);
        mat.color.copy(baseColor);
        const group = new THREE2.Group();
        const radius = Math.abs(ARC_CENTER_X) - halfW + (c + 0.5) * CELL_W;
        const yCenter = r * CELL_H + CELL_H * 0.5 + 0.1;
        const segArc = ARC_SPAN_RAD / ARC_SEGMENTS;
        const stagger = r % 2 * 0.35 * segArc;
        const accentMeshes = [];
        for (let s = 0; s < ARC_SEGMENTS; s++) {
          const a0 = s === 0 ? 0 : Math.max(0, s * segArc - stagger * 0.5);
          const a1 = s === ARC_SEGMENTS - 1 ? ARC_SPAN_RAD : Math.min(ARC_SPAN_RAD, (s + 1) * segArc - stagger * 0.5);
          const aMid = (a0 + a1) * 0.5;
          const chordLen = Math.max(0.28, radius * (a1 - a0) - 0.035);
          const blockW = CELL_W * (type === "heavy" ? 0.98 : type === "capstone" ? 0.9 : 0.95);
          const blockH = CELL_H * (type === "capstone" ? 0.84 : 0.94);
          const geo = new THREE2.BoxGeometry(blockW, blockH, chordLen);
          const mesh = new THREE2.Mesh(geo, mat);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          const wx = ARC_CENTER_X + radius * Math.cos(aMid);
          const wz = -radius * Math.sin(aMid);
          mesh.position.set(wx, yCenter, wz);
          mesh.rotation.y = aMid;
          group.add(mesh);
          if (type === "drain" && (s === 0 || s % 3 === 1)) {
            const ductGeo = new THREE2.BoxGeometry(blockW * 1.04, blockH * 0.38, chordLen * 0.42);
            const duct = new THREE2.Mesh(ductGeo, this.drainInteriorMat);
            duct.position.set(wx, yCenter - blockH * 0.05, wz);
            duct.rotation.y = aMid;
            group.add(duct);
            accentMeshes.push(duct);
          }
          if (type === "capstone") {
            const chevGeo = new THREE2.BoxGeometry(blockW * 1.05, blockH * 0.24, chordLen * 0.72);
            const chev = new THREE2.Mesh(chevGeo, this.chevronMat);
            chev.position.set(wx, yCenter + blockH * 0.16, wz);
            chev.rotation.y = aMid;
            group.add(chev);
            accentMeshes.push(chev);
          }
        }
        if (type === "drain") {
          const outerX = -halfW + (GRID_COLS - 0.3) * CELL_W;
          const jetGeo = new THREE2.CylinderGeometry(0.06, 0.12, 1.35, 8);
          jetGeo.rotateZ(-Math.PI * 0.36);
          const jet = new THREE2.Mesh(jetGeo, this.waterJetMat);
          jet.position.set(outerX + 0.55, yCenter - 0.25, -0.35);
          jet.visible = false;
          this.waterJetsGroup.add(jet);
          this.activeWaterJets.push({ mesh: jet, baseY: yCenter - 0.25, baseX: outerX + 0.55 });
        }
        this.wallRoot.add(group);
        this.cellVisuals[r][c] = {
          row: r,
          col: c,
          group,
          material: mat,
          accentMeshes,
          basePos: group.position.clone(),
          fallVel: new THREE2.Vector3(),
          rotVel: new THREE2.Vector3(),
          falling: false,
          leanAngle: 0
        };
      }
    }
    this.updateOverlays(analysis);
  }
  /** Updates stress glow, plumb line, and 3D force-vector arrows from latest statics analysis. */
  updateOverlays(analysis) {
    this.lastAnalysis = analysis;
    const halfW = GRID_COLS * CELL_W * 0.5;
    const cogWorldX = -halfW + analysis.cogX * CELL_W;
    const cogWorldY = Math.max(1.2, analysis.cogY * CELL_H + 0.9);
    const plumbPos = this.plumbLine.geometry.attributes.position;
    plumbPos.setXYZ(0, cogWorldX, cogWorldY, 0.24);
    plumbPos.setXYZ(1, cogWorldX, 0.18, 0.24);
    plumbPos.needsUpdate = true;
    this.plumbBob.position.set(cogWorldX, 0.2, 0.24);
    const plumbDanger = analysis.stabilityScore < 65;
    this.plumbLineMat.color.setHex(plumbDanger ? 15881540 : 15911019);
    this.plumbBobMat.color.setHex(plumbDanger ? 14961727 : 15119440);
    while (this.vectorGroup.children.length > 0) {
      this.vectorGroup.remove(this.vectorGroup.children[0]);
    }
    if (this.showVectors) {
      for (const b of analysis.blocks) {
        const cx = -halfW + (b.col + 0.5) * CELL_W;
        const cy = b.row * CELL_H + CELL_H * 0.5 + 0.1;
        const cz = 0.26;
        const gLen = Math.min(0.62, 0.16 + b.gravityForce * 0.032);
        this.addArrow(cx, cy + 0.1, cz, 0, -1, 0, gLen, this.matGravity);
        if (b.outwardThrust > 0.35) {
          const tLen = Math.min(0.75, 0.14 + b.outwardThrust * 0.085);
          this.addArrow(cx + 0.06, cy, cz + 0.03, 1, 0, 0, tLen, this.matThrust);
        }
        if (b.frictionForce > 0.5) {
          const fLen = Math.min(0.55, 0.12 + b.frictionForce * 0.045);
          this.addArrow(cx - 0.06, cy - 0.14, cz + 0.03, -1, 0, 0, fLen, this.matFriction);
        }
      }
    }
  }
  addArrow(x, y, z, dx, dy, dz, length, mat) {
    const dir = new THREE2.Vector3(dx, dy, dz).normalize();
    const arrow = new THREE2.Group();
    arrow.position.set(x, y, z);
    const shaftLen = Math.max(0.08, length - 0.16);
    const shaft = new THREE2.Mesh(this.shaftGeo, mat);
    shaft.scale.set(1, shaftLen, 1);
    shaft.position.y = shaftLen * 0.5;
    arrow.add(shaft);
    const head = new THREE2.Mesh(this.headGeo, mat);
    head.position.y = shaftLen + 0.08;
    arrow.add(head);
    arrow.quaternion.setFromUnitVectors(new THREE2.Vector3(0, 1, 0), dir);
    this.vectorGroup.add(arrow);
  }
  setTitleMode(active) {
    this.isTitleShowcase = active;
    this.gridGuideGroup.visible = !active && this.cameraMode === "side";
    this.plumbGroup.visible = !active && this.showPlumb;
    if (!active) {
      this.setCameraMode("side", true);
    }
  }
  setCameraMode(mode, instant = false) {
    this.cameraMode = mode;
    this.gridGuideGroup.visible = !this.isTitleShowcase && mode === "side";
    if (mode === "orbit") {
      this.hoverMesh.visible = false;
    }
    const aspect = this.camera.aspect || 1.6;
    const isPortrait = aspect < 0.95;
    if (mode === "side") {
      this.controls.enabled = false;
      this.camGoalPos.set(0.15, isPortrait ? 3.4 : 2.95, isPortrait ? 14.8 : 10.8);
      this.camGoalTarget.set(0.05, isPortrait ? 2.55 : 2.55, 0);
    } else {
      this.controls.enabled = true;
      this.camGoalPos.set(isPortrait ? 9.8 : 8.4, 6.4, isPortrait ? 11.4 : 9.2);
      this.camGoalTarget.set(-2.2, 2.35, -4.2);
    }
    if (instant) {
      this.camera.position.copy(this.camGoalPos);
      this.controls.target.copy(this.camGoalTarget);
      this.camera.lookAt(this.controls.target);
      this.camLerpAlpha = 1;
    } else {
      this.camStartPos.copy(this.camera.position);
      this.camStartTarget.copy(this.controls.target);
      this.camLerpAlpha = 0;
    }
  }
  setPlumbVisible(visible) {
    this.showPlumb = visible;
    this.plumbGroup.visible = !this.isTitleShowcase && visible;
  }
  setVectorsVisible(visible) {
    this.showVectors = visible;
    this.vectorGroup.visible = visible;
    if (this.lastAnalysis) {
      this.updateOverlays(this.lastAnalysis);
    }
  }
  setRainState(active, strength) {
    this.rainActive = active;
    this.rainStrength = strength;
    this.rainGroup.visible = active;
    if (!active) {
      this.waterPoolMesh.visible = false;
      for (const jet of this.activeWaterJets) {
        jet.mesh.visible = false;
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const cv = this.cellVisuals[r][c];
          if (cv) {
            cv.falling = false;
            cv.leanAngle = 0;
            cv.group.position.set(0, 0, 0);
            cv.group.rotation.set(0, 0, 0);
          }
        }
      }
    }
  }
  /** Trigger collapse/lean physics on failed blocks during the rain test. */
  triggerFailures(analysis) {
    let anyTriggered = false;
    for (const b of analysis.blocks) {
      if (b.failed) {
        const cv = this.cellVisuals[b.row][b.col];
        if (cv && !cv.falling) {
          cv.falling = true;
          cv.fallVel.set(1.2 + Math.random() * 1.1, 0.35 + Math.random() * 0.4, (Math.random() - 0.5) * 0.6);
          cv.rotVel.set(0, 0, -(0.65 + Math.random() * 0.6));
          anyTriggered = true;
        }
      }
    }
    return anyTriggered;
  }
  /** Raycasts screen pointer coordinates onto the side-view cutaway grid. */
  pickGridCell(clientX, clientY) {
    if (this.cameraMode !== "side" || this.isTitleShowcase) return null;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    this.ndc.x = (clientX - rect.left) / rect.width * 2 - 1;
    this.ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hits = this.raycaster.intersectObject(this.raycastPlane);
    if (hits.length === 0) return null;
    const p = hits[0].point;
    const halfW = GRID_COLS * CELL_W * 0.5;
    const col = Math.floor((p.x + halfW) / CELL_W);
    const row = Math.floor((p.y - 0.1) / CELL_H);
    if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) return null;
    return { row, col };
  }
  setHoverCell(cell, tool) {
    this.hoveredCell = cell;
    if (!cell || this.cameraMode !== "side" || this.isTitleShowcase || this.rainActive) {
      this.hoverMesh.visible = false;
      return;
    }
    const halfW = GRID_COLS * CELL_W * 0.5;
    const cx = -halfW + (cell.col + 0.5) * CELL_W;
    const cy = cell.row * CELL_H + CELL_H * 0.5 + 0.1;
    this.hoverMesh.position.set(cx, cy, 0.08);
    this.hoverMat.color.setHex(tool === "erase" ? 14699583 : 16041324);
    this.hoverMesh.visible = true;
  }
  getCameraPosition() {
    return {
      x: Math.round(this.camera.position.x * 100) / 100,
      y: Math.round(this.camera.position.y * 100) / 100,
      z: Math.round(this.camera.position.z * 100) / 100
    };
  }
  update(dt) {
    this.elapsed += dt;
    if (this.isTitleShowcase) {
      this.titleAngle += dt * 0.14;
      const r = 12.6;
      this.camera.position.set(
        -2.2 + Math.cos(this.titleAngle) * r,
        5.4 + Math.sin(this.elapsed * 0.35) * 0.35,
        -3.6 + Math.sin(this.titleAngle) * r
      );
      this.camera.lookAt(-2, 2.3, -3.8);
    } else if (this.camLerpAlpha < 1) {
      this.camLerpAlpha = Math.min(1, this.camLerpAlpha + dt * 2.6);
      const ease = 1 - Math.pow(1 - this.camLerpAlpha, 3);
      this.camera.position.lerpVectors(this.camStartPos, this.camGoalPos, ease);
      this.controls.target.lerpVectors(this.camStartTarget, this.camGoalTarget, ease);
      this.camera.lookAt(this.controls.target);
    } else if (this.cameraMode === "orbit") {
      this.controls.update();
    }
    if (this.lastAnalysis) {
      const pulse = 0.78 + Math.sin(this.elapsed * 5.2) * 0.22;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const cv = this.cellVisuals[r][c];
          if (!cv) continue;
          const stat = this.lastAnalysis.blockMap.get(cellKey(r, c));
          if (stat && stat.stress > 0.52) {
            const intensity = Math.min(1.15, (stat.stress - 0.52) * 1.65) * pulse;
            cv.material.emissiveIntensity = intensity;
          } else {
            cv.material.emissiveIntensity = 0;
          }
          if (cv.falling) {
            cv.fallVel.y -= 9.8 * dt;
            cv.group.position.addScaledVector(cv.fallVel, dt);
            cv.group.rotation.z += cv.rotVel.z * dt;
            if (cv.group.position.y < -r * CELL_H) {
              cv.group.position.y = -r * CELL_H;
              cv.fallVel.multiplyScalar(0.3);
              cv.rotVel.multiplyScalar(0.5);
            }
          } else if (this.rainActive && stat && stat.stress > 0.72) {
            const targetLean = -(stat.stress - 0.72) * 0.14;
            cv.leanAngle += (targetLean - cv.leanAngle) * Math.min(1, dt * 4);
            cv.group.rotation.z = cv.leanAngle;
          }
        }
      }
    }
    if (this.rainActive) {
      const speed = 13.5 + this.rainStrength * 5;
      for (let i = 0; i < this.rainCount; i++) {
        const base = i * 6;
        this.rainPositions[base] += 2.2 * dt;
        this.rainPositions[base + 1] -= speed * dt;
        this.rainPositions[base + 3] += 2.2 * dt;
        this.rainPositions[base + 4] -= speed * dt;
        if (this.rainPositions[base + 4] < 0.05) {
          this.resetRainDrop(i, false);
        }
      }
      this.rainLines.geometry.attributes.position.needsUpdate = true;
      const targetWaterH = Math.max(0.12, (this.lastAnalysis?.waterLevelRows ?? 0) * CELL_H * this.rainStrength);
      this.waterPoolMesh.visible = targetWaterH > 0.16;
      const ripple = 1 + Math.sin(this.elapsed * 6) * 0.025;
      this.waterPoolMesh.scale.set(1, targetWaterH * ripple, 1);
      for (let i = 0; i < this.activeWaterJets.length; i++) {
        const jet = this.activeWaterJets[i];
        jet.mesh.visible = this.rainStrength > 0.18;
        const pulseScale = 0.85 + Math.sin(this.elapsed * 14 + i * 1.7) * 0.15;
        jet.mesh.scale.set(pulseScale, 0.7 + this.rainStrength * 0.55, pulseScale);
      }
    }
  }
  render() {
    this.renderer.render(this.scene, this.camera);
  }
  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w <= 0 || h <= 0) return;
    this.camera.aspect = w / h;
    this.camera.fov = w < h ? 46 : 38;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    if (!this.isTitleShowcase && this.cameraMode === "side") {
      this.setCameraMode("side", true);
    }
  }
  dispose() {
    this.controls.dispose();
    this.renderer.dispose();
  }
};

// ../opt/pillowfort/web-kit/audio.ts
function clamp01(v) {
  return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0;
}
async function readSavedMute(key) {
  const val = await loadState(key, null);
  return typeof val === "boolean" ? val : null;
}
function writeSavedMute(key, muted) {
  void saveState(key, muted);
}
function createAudio(options = {}) {
  let bgmVolume = clamp01(options.bgmVolume ?? 0.5);
  let sfxVolume = clamp01(options.sfxVolume ?? 0.8);
  let muted = Boolean(options.muted ?? false);
  const muteStorageKey = options.muteStorageKey;
  const defaultSfxMinGapMs = Math.max(0, options.defaultSfxMinGapMs ?? 40);
  const now = options.now ?? (() => performance.now());
  let ctx = null;
  let masterGain = null;
  let bgmGain = null;
  let sfxGain = null;
  let disposed = false;
  let muteExplicitlySet = false;
  const rawBytes = /* @__PURE__ */ new Map();
  const decoded = /* @__PURE__ */ new Map();
  const pendingLoads = /* @__PURE__ */ new Map();
  const registeredKeys = /* @__PURE__ */ new Set();
  const pendingDecodes = /* @__PURE__ */ new Map();
  const lastSfxAt = /* @__PURE__ */ new Map();
  let currentBgm = null;
  let pendingBgm = null;
  let loadingBgmKey = null;
  let bgmGeneration = 0;
  if (muteStorageKey) {
    void readSavedMute(muteStorageKey).then((saved) => {
      if (!disposed && !muteExplicitlySet && saved !== null) {
        muted = saved;
        syncGains();
      }
    });
  }
  function syncGains() {
    if (masterGain) masterGain.gain.value = muted ? 0 : 1;
    if (bgmGain) bgmGain.gain.value = bgmVolume;
    if (sfxGain) sfxGain.gain.value = sfxVolume;
  }
  function ensureContext() {
    if (disposed) return null;
    if (ctx) return ctx;
    const ctor = options.createContext ?? (() => {
      const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      if (!AudioCtx) throw new Error("AudioContext unavailable");
      return new AudioCtx();
    });
    try {
      ctx = ctor();
      masterGain = ctx.createGain();
      bgmGain = ctx.createGain();
      sfxGain = ctx.createGain();
      bgmGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
      syncGains();
      return ctx;
    } catch {
      ctx = null;
      return null;
    }
  }
  async function fetchBytes(url) {
    try {
      const res = await fetch(String(url));
      if (!res.ok) return null;
      return await res.arrayBuffer();
    } catch {
      return null;
    }
  }
  async function resolveBuffer(keyOrUrl) {
    if (disposed) return null;
    const cached = decoded.get(keyOrUrl);
    if (cached) return cached;
    const inflight = pendingDecodes.get(keyOrUrl);
    if (inflight) return inflight;
    const task = (async () => {
      try {
        const pendingLoad = pendingLoads.get(keyOrUrl);
        if (pendingLoad) {
          await pendingLoad;
          if (disposed) return null;
          const afterLoad = decoded.get(keyOrUrl);
          if (afterLoad) return afterLoad;
        }
        const audioCtx = ensureContext();
        if (!audioCtx) return null;
        let bytes = rawBytes.get(keyOrUrl);
        if (!bytes) {
          if (registeredKeys.has(keyOrUrl)) return null;
          const fetched = await fetchBytes(keyOrUrl);
          if (!fetched || disposed) return null;
          bytes = fetched;
        }
        const buf = await audioCtx.decodeAudioData(bytes.slice(0));
        if (disposed) return null;
        rawBytes.delete(keyOrUrl);
        decoded.set(keyOrUrl, buf);
        return buf;
      } catch {
        rawBytes.delete(keyOrUrl);
        return null;
      } finally {
        pendingDecodes.delete(keyOrUrl);
      }
    })();
    pendingDecodes.set(keyOrUrl, task);
    return task;
  }
  function stopBgm(fadeMs = 0) {
    bgmGeneration++;
    pendingBgm = null;
    loadingBgmKey = null;
    if (!currentBgm) return;
    const active = currentBgm;
    currentBgm = null;
    try {
      if (fadeMs > 0 && ctx && active.gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        active.gain.gain.cancelScheduledValues?.(t);
        active.gain.gain.setValueAtTime?.(active.gain.gain.value, t);
        active.gain.gain.linearRampToValueAtTime(0, t + fadeMs / 1e3);
        active.source.stop(t + fadeMs / 1e3);
      } else {
        active.source.stop();
      }
    } catch {
    }
  }
  function startBgmNow(key, opts, gen) {
    loadingBgmKey = key;
    void resolveBuffer(key).then((buffer) => {
      if (gen === bgmGeneration && loadingBgmKey === key) {
        loadingBgmKey = null;
      }
      if (disposed || gen !== bgmGeneration || !buffer || !ctx || !bgmGain) {
        return;
      }
      if (ctx.state === "suspended") {
        pendingBgm = { key, opts };
        return;
      }
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      const targetVol = clamp01(opts.volume ?? 1);
      source.buffer = buffer;
      source.loop = opts.loop ?? true;
      source.connect(gain);
      gain.connect(bgmGain);
      const fadeMs = Math.max(0, opts.fadeMs ?? 0);
      if (fadeMs > 0 && gain.gain.linearRampToValueAtTime) {
        const t = ctx.currentTime;
        gain.gain.setValueAtTime?.(0, t);
        gain.gain.linearRampToValueAtTime(targetVol, t + fadeMs / 1e3);
      } else {
        gain.gain.value = targetVol;
      }
      source.onended = () => {
        if (currentBgm?.source === source) {
          currentBgm = null;
        }
      };
      source.start();
      currentBgm = { key, source, gain };
    });
  }
  function playBgm(keyOrUrl, opts = {}) {
    if (disposed) return;
    if (currentBgm?.key === keyOrUrl || loadingBgmKey === keyOrUrl) return;
    stopBgm(opts.fadeMs ?? 0);
    const gen = ++bgmGeneration;
    const audioCtx = ensureContext();
    if (!audioCtx || audioCtx.state === "suspended") {
      pendingBgm = { key: keyOrUrl, opts };
      return;
    }
    startBgmNow(keyOrUrl, opts, gen);
  }
  async function unlock() {
    if (disposed) return;
    const audioCtx = ensureContext();
    if (!audioCtx) return;
    if (audioCtx.state === "suspended") {
      try {
        await audioCtx.resume();
      } catch {
        return;
      }
    }
    if (audioCtx.state === "running") {
      abort.abort();
      if (pendingBgm && !disposed) {
        const { key, opts } = pendingBgm;
        pendingBgm = null;
        startBgmNow(key, opts, bgmGeneration);
      }
    }
  }
  const abort = new AbortController();
  const win = globalThis.window;
  if (win?.addEventListener) {
    const onGesture = () => {
      void unlock();
    };
    win.addEventListener("pointerdown", onGesture, { signal: abort.signal });
    win.addEventListener("keydown", onGesture, { signal: abort.signal });
  }
  return {
    get context() {
      return ctx;
    },
    get bgmGain() {
      return bgmGain;
    },
    get sfxGain() {
      return sfxGain;
    },
    unlock,
    async load(tracks) {
      if (disposed) return { loaded: [], failed: Object.keys(tracks) };
      const loaded = [];
      const failed = [];
      await Promise.all(
        Object.entries(tracks).map(([key, url]) => {
          registeredKeys.add(key);
          const task = (async () => {
            const bytes = await fetchBytes(url);
            if (!bytes || disposed) {
              failed.push(key);
              return;
            }
            if (ctx) {
              try {
                const buf = await ctx.decodeAudioData(bytes.slice(0));
                if (disposed) {
                  failed.push(key);
                  return;
                }
                decoded.set(key, buf);
                loaded.push(key);
                return;
              } catch {
                failed.push(key);
                return;
              }
            }
            rawBytes.set(key, bytes);
            loaded.push(key);
          })();
          const tracked = task.finally(() => {
            if (pendingLoads.get(key) === tracked) {
              pendingLoads.delete(key);
            }
          });
          pendingLoads.set(key, tracked);
          return tracked;
        })
      );
      return { loaded, failed };
    },
    playBgm,
    stopBgm,
    playSfx(keyOrUrl, opts = {}) {
      if (disposed || muted) return;
      const audioCtx = ensureContext();
      if (!audioCtx || audioCtx.state === "suspended" || !sfxGain) return;
      const minGap = opts.minGapMs ?? defaultSfxMinGapMs;
      const t = now();
      const prev = lastSfxAt.get(keyOrUrl);
      if (minGap > 0 && prev !== void 0 && t - prev < minGap) return;
      lastSfxAt.set(keyOrUrl, t);
      void resolveBuffer(keyOrUrl).then((buffer) => {
        if (disposed || muted || !buffer || !ctx || !sfxGain) return;
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        const baseRate = opts.rate ?? 1;
        const jitter = opts.jitter ?? 0;
        if (source.playbackRate) {
          source.playbackRate.value = jitter > 0 ? Math.max(0.25, baseRate + (Math.random() * 2 - 1) * jitter) : baseRate;
        }
        gain.gain.value = clamp01(opts.volume ?? 1);
        source.connect(gain);
        gain.connect(sfxGain);
        source.start();
      });
    },
    setMuted(next) {
      muteExplicitlySet = true;
      muted = Boolean(next);
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
    },
    toggleMute() {
      muteExplicitlySet = true;
      muted = !muted;
      syncGains();
      if (muteStorageKey) writeSavedMute(muteStorageKey, muted);
      return muted;
    },
    isMuted: () => muted,
    setBgmVolume(volume) {
      bgmVolume = clamp01(volume);
      syncGains();
    },
    setSfxVolume(volume) {
      sfxVolume = clamp01(volume);
      syncGains();
    },
    dispose() {
      disposed = true;
      stopBgm();
      abort.abort();
      const toClose = ctx;
      ctx = null;
      masterGain = null;
      bgmGain = null;
      sfxGain = null;
      void toClose?.close?.().catch(() => {
      });
    }
  };
}

// src/audio.ts
var SoundController = class {
  audio;
  loaded = false;
  rainSource = null;
  rainGain = null;
  rainBuffer = null;
  constructor() {
    this.audio = createAudio({
      bgmVolume: 0.34,
      sfxVolume: 0.72,
      muteStorageKey: "granite_wall_statics_muted",
      defaultSfxMinGapMs: 45
    });
  }
  async preload() {
    if (this.loaded) return;
    this.loaded = true;
    await this.audio.load({
      bgm: "assets/audio/bgm_savanna.mp3",
      place_heavy: "assets/audio/sfx_place_heavy.wav",
      place_medium: "assets/audio/sfx_place_medium.wav",
      place_drain: "assets/audio/sfx_place_drain.wav",
      remove: "assets/audio/sfx_remove.wav",
      click: "assets/audio/sfx_click.wav",
      advisor: "assets/audio/sfx_advisor.wav",
      rain: "assets/audio/sfx_rain_loop.wav",
      rumble: "assets/audio/sfx_rumble.wav",
      success: "assets/audio/sfx_success.wav"
    });
  }
  unlockAndStartBgm() {
    this.audio.unlock();
    this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
  }
  playPlace(kind) {
    if (kind === "heavy") {
      this.audio.playSfx("place_heavy", { volume: 0.8, jitter: 0.06 });
    } else if (kind === "drain") {
      this.audio.playSfx("place_drain", { volume: 0.72, jitter: 0.06 });
    } else if (kind === "capstone") {
      this.audio.playSfx("place_medium", { volume: 0.65, rate: 1.18, jitter: 0.05 });
    } else {
      this.audio.playSfx("place_medium", { volume: 0.72, jitter: 0.07 });
    }
  }
  playRemove() {
    this.audio.playSfx("remove", { volume: 0.6, jitter: 0.08 });
  }
  playClick() {
    this.audio.playSfx("click", { volume: 0.5, jitter: 0.04 });
  }
  playAdvisor() {
    this.audio.playSfx("advisor", { volume: 0.45 });
  }
  playRumble() {
    this.audio.playSfx("rumble", { volume: 0.85, minGapMs: 400 });
  }
  playSuccess() {
    this.audio.playSfx("success", { volume: 0.8 });
  }
  async startRainAmbience() {
    this.stopRainAmbience();
    const ctx = this.audio.context;
    const bus = this.audio.sfxGain;
    if (!ctx || !bus) return;
    try {
      if (!this.rainBuffer) {
        const resp = await fetch("assets/audio/sfx_rain_loop.wav");
        const arr = await resp.arrayBuffer();
        this.rainBuffer = await ctx.decodeAudioData(arr);
      }
      const src = ctx.createBufferSource();
      src.buffer = this.rainBuffer;
      src.loop = true;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-3, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 0.5);
      src.connect(gain);
      gain.connect(bus);
      src.start();
      this.rainSource = src;
      this.rainGain = gain;
    } catch {
    }
  }
  stopRainAmbience() {
    const ctx = this.audio.context;
    if (this.rainGain && ctx) {
      try {
        this.rainGain.gain.cancelScheduledValues(ctx.currentTime);
        this.rainGain.gain.linearRampToValueAtTime(1e-4, ctx.currentTime + 0.25);
      } catch {
      }
    }
    const src = this.rainSource;
    this.rainSource = null;
    this.rainGain = null;
    if (src) {
      setTimeout(() => {
        try {
          src.stop();
          src.disconnect();
        } catch {
        }
      }, 280);
    }
  }
  toggleMute() {
    this.audio.toggleMute();
    return this.audio.isMuted();
  }
  isMuted() {
    return this.audio.isMuted();
  }
  dispose() {
    this.stopRainAmbience();
    this.audio.dispose();
  }
};

// src/ui.ts
var GameUI = class {
  titleOverlay = document.getElementById("title-overlay");
  btnStart = document.getElementById("btn-start");
  uiRoot = document.getElementById("ui-root");
  stageSelect = document.getElementById("stage-select");
  metricStability = document.getElementById("metric-stability");
  metricHeight = document.getElementById("metric-height");
  metricBatter = document.getElementById("metric-batter");
  metricDrains = document.getElementById("metric-drains");
  metricDrainWrap = document.getElementById("metric-drain-wrap");
  btnCamera = document.getElementById("btn-camera");
  btnPlumb = document.getElementById("btn-plumb");
  btnVectors = document.getElementById("btn-vectors");
  btnGlossary = document.getElementById("btn-glossary");
  btnMute = document.getElementById("btn-mute");
  tutorialBanner = document.getElementById("tutorial-banner");
  tutorialStepTag = document.getElementById("tutorial-step-tag");
  tutorialText = document.getElementById("tutorial-text");
  btnSkipTutorial = document.getElementById("btn-skip-tutorial");
  advisorBar = document.getElementById("advisor-bar");
  advisorText = document.getElementById("advisor-text");
  vectorLegend = document.getElementById("vector-legend");
  paletteBar = document.getElementById("palette-bar");
  blockButtons = [];
  btnGuideFill = document.getElementById("btn-guide-fill");
  btnClear = document.getElementById("btn-clear");
  btnRainTest = document.getElementById("btn-rain-test");
  rainProgressPill = document.getElementById("rain-progress-pill");
  rainBarFill = document.getElementById("rain-bar-fill");
  rainStatusLabel = document.getElementById("rain-status-label");
  modalBackdrop = document.getElementById("modal-backdrop");
  modalKicker = document.getElementById("modal-kicker");
  modalTitle = document.getElementById("modal-title");
  modalBody = document.getElementById("modal-body");
  modalPlainBox = document.getElementById("modal-plain-box");
  modalPlainText = document.getElementById("modal-plain-text");
  modalExtra = document.getElementById("modal-extra");
  modalActions = document.getElementById("modal-actions");
  callbacks;
  modalOpen = false;
  isTouch = window.matchMedia("(pointer: coarse)").matches;
  constructor(callbacks) {
    this.callbacks = callbacks;
    this.blockButtons = Array.from(this.paletteBar.querySelectorAll(".block-btn"));
    for (const st of STAGES) {
      const opt = document.createElement("option");
      opt.value = String(st.id);
      opt.textContent = st.shortName;
      this.stageSelect.appendChild(opt);
    }
    this.btnStart.addEventListener("click", () => this.callbacks.onStartGame());
    this.stageSelect.addEventListener("change", () => {
      this.callbacks.onSelectStage(Number(this.stageSelect.value));
    });
    for (const btn of this.blockButtons) {
      btn.addEventListener("click", () => {
        const tool = btn.dataset.tool;
        if (tool && !btn.disabled) {
          this.callbacks.onSelectTool(tool);
        }
      });
    }
    this.btnCamera.addEventListener("click", () => this.callbacks.onToggleCamera());
    this.btnPlumb.addEventListener("click", () => this.callbacks.onTogglePlumb());
    this.btnVectors.addEventListener("click", () => this.callbacks.onToggleVectors());
    this.btnGlossary.addEventListener("click", () => this.showGlossaryModal());
    this.btnMute.addEventListener("click", () => this.callbacks.onToggleMute());
    this.btnGuideFill.addEventListener("click", () => this.callbacks.onLoadStarter());
    this.btnClear.addEventListener("click", () => this.callbacks.onClearWall());
    this.btnRainTest.addEventListener("click", () => this.callbacks.onRunRainTest());
    this.btnSkipTutorial.addEventListener("click", () => this.callbacks.onSkipTutorial());
  }
  setReady() {
    this.btnStart.disabled = false;
    this.btnStart.dataset.gate = "ready";
    this.btnStart.textContent = "Start Building";
  }
  showGameplay() {
    this.titleOverlay.classList.add("hidden");
    this.uiRoot.classList.remove("hidden");
  }
  isModalOpen() {
    return this.modalOpen;
  }
  closeModal() {
    if (!this.modalOpen) return;
    this.modalOpen = false;
    this.modalBackdrop.classList.add("hidden");
    this.uiRoot.classList.remove("hidden");
    this.callbacks.onModalClosed();
  }
  updateStage(stage, completedStages) {
    this.stageSelect.value = String(stage.id);
    for (let i = 0; i < this.stageSelect.options.length; i++) {
      const st = STAGES[i];
      const done = completedStages.includes(st.id);
      this.stageSelect.options[i].textContent = done ? `\u2713 ${st.shortName}` : st.shortName;
    }
    for (const btn of this.blockButtons) {
      const tool = btn.dataset.tool;
      if (tool === "erase") {
        btn.disabled = false;
      } else {
        btn.disabled = !stage.unlockedTools.includes(tool);
      }
    }
    this.metricDrainWrap.classList.toggle("hidden", !stage.unlockedTools.includes("drain"));
  }
  updateSelectedTool(tool) {
    for (const btn of this.blockButtons) {
      btn.classList.toggle("selected", btn.dataset.tool === tool);
    }
  }
  updateCameraButton(mode) {
    this.btnCamera.textContent = mode === "side" ? "Orbit 3D" : "Side View";
    this.btnCamera.classList.toggle("active", mode === "orbit");
  }
  updatePlumbButton(active) {
    this.btnPlumb.classList.toggle("active", active);
  }
  updateVectorsButton(active) {
    this.btnVectors.classList.toggle("active", active);
    this.vectorLegend.classList.toggle("hidden", !active);
  }
  updateMuteButton(muted) {
    this.btnMute.textContent = muted ? "Muted" : "Sound On";
  }
  updateAnalysis(analysis, stage) {
    this.metricStability.textContent = `${analysis.stabilityScore}%`;
    this.metricStability.className = "metric-val " + (analysis.stabilityScore >= stage.minStability ? "good" : analysis.stabilityScore >= 55 ? "warn" : "bad");
    this.metricHeight.textContent = `${analysis.maxCourseReached} / ${stage.targetCourses}`;
    this.metricHeight.className = "metric-val " + (analysis.maxCourseReached >= stage.targetCourses ? "good" : "");
    this.metricBatter.textContent = `${analysis.batterAngleDeg.toFixed(1)}\xB0`;
    this.metricBatter.className = "metric-val " + (analysis.maxCourseReached < 2 ? "" : analysis.batterAngleDeg >= 5 && analysis.batterAngleDeg <= 18 ? "good" : "warn");
    this.metricDrains.textContent = `${analysis.drainCount}`;
    this.metricDrains.className = "metric-val " + (analysis.drainCount >= stage.minDrainsRecommended ? "good" : "warn");
    this.advisorText.textContent = analysis.advisorMessage;
    this.advisorBar.classList.remove("good", "danger");
    if (analysis.advisorTone === "good") this.advisorBar.classList.add("good");
    if (analysis.advisorTone === "danger") this.advisorBar.classList.add("danger");
  }
  updateTutorialStep(stepIndex) {
    if (stepIndex === null || stepIndex < 0 || stepIndex >= TUTORIAL_STEPS.length) {
      this.tutorialBanner.classList.add("hidden");
      return;
    }
    const step = TUTORIAL_STEPS[stepIndex];
    this.tutorialStepTag.textContent = step.tag;
    this.tutorialText.textContent = this.isTouch ? step.text.replace("Tap or click", "Tap").replace("(or press V)", "").replace("(or press Space)", "") : step.text;
    this.tutorialBanner.classList.remove("hidden");
  }
  updateRainTesting(testing, progress) {
    this.rainProgressPill.classList.toggle("hidden", !testing);
    this.btnRainTest.classList.toggle("testing", testing);
    this.btnRainTest.textContent = testing ? "Stop Rain" : "Run Rain Test";
    this.rainBarFill.style.width = `${Math.round(progress * 100)}%`;
    this.rainStatusLabel.textContent = progress < 0.5 ? "Rain Rising\u2026" : "Peak Runoff!";
    this.btnClear.disabled = testing;
    this.btnGuideFill.disabled = testing;
  }
  showConceptModal(concept, onContinue) {
    this.modalOpen = true;
    this.uiRoot.classList.add("hidden");
    this.modalKicker.textContent = concept.kicker;
    this.modalTitle.textContent = concept.title;
    this.modalBody.textContent = concept.body;
    this.modalPlainBox.classList.remove("hidden");
    this.modalPlainText.textContent = concept.plainWords;
    this.modalExtra.innerHTML = "";
    this.modalActions.innerHTML = "";
    const btn = document.createElement("button");
    btn.className = "btn-primary";
    btn.textContent = "Got It";
    btn.addEventListener("click", () => {
      this.closeModal();
      onContinue?.();
    });
    this.modalActions.appendChild(btn);
    this.modalBackdrop.classList.remove("hidden");
  }
  showGlossaryModal() {
    this.modalOpen = true;
    this.uiRoot.classList.add("hidden");
    this.modalKicker.textContent = "Master Mason Field Guide";
    this.modalTitle.textContent = "Engineering Terms in Plain Words";
    this.modalBody.textContent = "Quick reference for every dry-stone architectural concept used in Granite Wall Statics.";
    this.modalPlainBox.classList.add("hidden");
    const list = document.createElement("div");
    list.className = "glossary-list";
    for (const key of Object.keys(CONCEPTS)) {
      const c = CONCEPTS[key];
      const entry = document.createElement("div");
      entry.className = "glossary-entry";
      entry.innerHTML = `<div class="glossary-term">${c.title}</div><div class="glossary-def">${c.plainWords}</div>`;
      list.appendChild(entry);
    }
    this.modalExtra.innerHTML = "";
    this.modalExtra.appendChild(list);
    this.modalActions.innerHTML = "";
    const closeBtn = document.createElement("button");
    closeBtn.className = "btn-primary";
    closeBtn.textContent = "Back to Blueprint";
    closeBtn.addEventListener("click", () => this.closeModal());
    this.modalActions.appendChild(closeBtn);
    this.modalBackdrop.classList.remove("hidden");
  }
  showRainResultModal(opts) {
    this.modalOpen = true;
    this.uiRoot.classList.add("hidden");
    this.modalKicker.textContent = opts.passed ? "Weather Test Passed!" : "Masonry Unstable";
    this.modalTitle.textContent = opts.passed ? `${opts.stage.shortName} Complete` : "The Wall Needs Reinforcement";
    if (opts.passed) {
      this.modalBody.textContent = `Your dry-stone granite enclosure stood strong against the seasonal storm with ${opts.analysis.stabilityScore}% stability and a ${opts.analysis.batterAngleDeg.toFixed(1)}\xB0 battered slope!`;
      this.modalPlainBox.classList.remove("hidden");
      this.modalPlainText.textContent = opts.analysis.drainCount > 0 ? `Your ${opts.analysis.drainCount} drainage channels vented rainwater safely while your wide base and staggered granite courses locked together through gravity and friction.` : "Your wide foundation and gentle inward batter directed the granite\u2019s weight safely down into the bedrock\u2014no mortar required!";
    } else {
      const reasons = [];
      if (opts.analysis.maxCourseReached < opts.stage.targetCourses) {
        reasons.push(`Height reached ${opts.analysis.maxCourseReached} of ${opts.stage.targetCourses} courses.`);
      }
      if (opts.analysis.failedCount > 0) {
        reasons.push(`${opts.analysis.failedCount} glowing red stone band(s) slipped under water thrust.`);
      }
      if (opts.analysis.stabilityScore < opts.stage.minStability) {
        reasons.push(`Stability was ${opts.analysis.stabilityScore}% (goal: ${opts.stage.minStability}%).`);
      }
      this.modalBody.textContent = reasons.join(" ");
      this.modalPlainBox.classList.remove("hidden");
      this.modalPlainText.textContent = opts.analysis.advisorMessage;
    }
    this.modalExtra.innerHTML = "";
    this.modalActions.innerHTML = "";
    const reviseBtn = document.createElement("button");
    reviseBtn.className = opts.passed ? "btn-secondary" : "btn-primary";
    reviseBtn.textContent = opts.passed ? "Keep Editing" : "Revise Wall";
    reviseBtn.addEventListener("click", () => {
      this.closeModal();
      opts.onRevise();
    });
    this.modalActions.appendChild(reviseBtn);
    if (opts.passed && opts.hasNextStage) {
      const nextBtn = document.createElement("button");
      nextBtn.className = "btn-primary";
      nextBtn.textContent = "Next Stage \u2192";
      nextBtn.addEventListener("click", () => {
        this.closeModal();
        opts.onNextStage();
      });
      this.modalActions.appendChild(nextBtn);
    }
    this.modalBackdrop.classList.remove("hidden");
  }
};

// src/main.ts
var SAVE_KEY = "granite_wall_statics_progress_v1";
var DEFAULT_SAVE = {
  schemaVersion: 1,
  currentStageId: 1,
  completedStages: [],
  seenConcepts: [],
  tutorialDone: false,
  bestStabilityByStage: {}
};
var GraniteWallGame = class {
  scene;
  sound;
  ui;
  timer = new THREE3.Timer();
  screen = "title";
  paused = false;
  stageId = 1;
  cameraMode = "side";
  selectedTool = "heavy";
  showPlumb = true;
  showVectors = false;
  grid = createEmptyGrid();
  analysis;
  progress = structuredClone(DEFAULT_SAVE);
  // Interactive tutorial state (Stage 1)
  tutorialStep = 0;
  tutorialVisitedOrbit = false;
  // Rain simulation state
  rainTesting = false;
  rainElapsed = 0;
  rainRumblePlayed = false;
  conceptQueue = [];
  // Pointer & keyboard blueprint cursor state
  isPainting = false;
  lastPaintedKey = "";
  cursorRow = 1;
  cursorCol = 3;
  constructor() {
    const canvas = document.getElementById("game-canvas");
    this.scene = new GraniteScene(canvas);
    this.sound = new SoundController();
    this.ui = new GameUI({
      onStartGame: () => this.startGame(),
      onSelectStage: (id) => this.selectStage(id),
      onSelectTool: (tool) => this.setTool(tool),
      onToggleCamera: () => this.toggleCameraMode(),
      onTogglePlumb: () => this.togglePlumb(),
      onToggleVectors: () => this.toggleVectors(),
      onToggleMute: () => {
        const muted = this.sound.toggleMute();
        this.ui.updateMuteButton(muted);
      },
      onLoadStarter: () => this.loadStarterWall(),
      onClearWall: () => this.clearWall(),
      onRunRainTest: () => {
        if (this.rainTesting) {
          this.stopRainTest(false);
        } else {
          this.startRainTest();
        }
      },
      onSkipTutorial: () => {
        this.sound.playClick();
        this.progress.tutorialDone = true;
        this.tutorialStep = null;
        this.ui.updateTutorialStep(null);
        void this.persistProgress();
      },
      onModalClosed: () => {
        this.sound.playClick();
        this.showNextQueuedConcept();
      }
    });
    this.grid = buildStarterBlueprint(4);
    this.analysis = analyzeWall(this.grid, 0, this.getStage());
    this.scene.syncWall(this.grid, this.analysis);
    this.bindInputs(canvas);
    this.registerWindowHandle();
    void this.boot();
  }
  async boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const saved = await loadState(SAVE_KEY, DEFAULT_SAVE);
    if (saved && typeof saved === "object") {
      this.progress = {
        ...structuredClone(DEFAULT_SAVE),
        ...saved,
        completedStages: Array.isArray(saved.completedStages) ? saved.completedStages : [],
        seenConcepts: Array.isArray(saved.seenConcepts) ? saved.seenConcepts : [],
        bestStabilityByStage: saved.bestStabilityByStage && typeof saved.bestStabilityByStage === "object" ? saved.bestStabilityByStage : {}
      };
    }
    this.ui.updateMuteButton(this.sound.isMuted());
    await Promise.all([this.scene.warmup(), this.sound.preload()]);
    this.ui.setReady();
    requestAnimationFrame((t) => this.loop(t));
  }
  getStage() {
    return STAGES.find((s) => s.id === this.stageId) ?? STAGES[0];
  }
  startGame() {
    this.sound.unlockAndStartBgm();
    this.sound.playClick();
    this.screen = "playing";
    this.scene.setTitleMode(false);
    this.ui.showGameplay();
    const initialStage = this.progress.currentStageId >= 1 && this.progress.currentStageId <= STAGES.length ? this.progress.currentStageId : 1;
    this.selectStage(initialStage, true);
  }
  selectStage(id, silent = false) {
    if (!silent) this.sound.playClick();
    if (this.rainTesting) this.stopRainTest(false);
    this.stageId = Math.max(1, Math.min(STAGES.length, id));
    this.progress.currentStageId = this.stageId;
    const stage = this.getStage();
    this.scene.setTargetCourses(stage.targetCourses);
    this.ui.updateStage(stage, this.progress.completedStages);
    if (this.selectedTool !== "erase" && !stage.unlockedTools.includes(this.selectedTool)) {
      this.setTool("heavy", true);
    }
    if (stage.autoEnableVectors && !this.showVectors) {
      this.showVectors = true;
      this.scene.setVectorsVisible(true);
      this.ui.updateVectorsButton(true);
    }
    this.grid = createEmptyGrid();
    if (this.stageId === 1) {
      this.grid[0][2] = "heavy";
      this.grid[0][3] = "heavy";
      this.grid[0][4] = "heavy";
    } else {
      this.grid[0][1] = "heavy";
      this.grid[0][2] = "heavy";
      this.grid[0][3] = "heavy";
      this.grid[0][4] = "heavy";
      this.grid[0][5] = "heavy";
    }
    this.recomputeAndSync();
    if (this.stageId === 1 && !this.progress.tutorialDone) {
      this.tutorialStep = 0;
      this.tutorialVisitedOrbit = false;
      this.ui.updateTutorialStep(0);
    } else {
      this.tutorialStep = null;
      this.ui.updateTutorialStep(null);
    }
    if (!silent) {
      this.conceptQueue = stage.conceptsToIntroduce.filter(
        (cid) => !this.progress.seenConcepts.includes(cid) && Boolean(CONCEPTS[cid])
      );
      if (this.conceptQueue.length > 0 && !this.ui.isModalOpen()) {
        this.showNextQueuedConcept();
      }
    }
    void this.persistProgress();
  }
  triggerConceptOnce(conceptId) {
    if (this.progress.seenConcepts.includes(conceptId)) return;
    if (!CONCEPTS[conceptId]) return;
    if (this.ui.isModalOpen()) {
      if (!this.conceptQueue.includes(conceptId)) {
        this.conceptQueue.push(conceptId);
      }
      return;
    }
    this.conceptQueue.push(conceptId);
    this.showNextQueuedConcept();
  }
  showNextQueuedConcept() {
    if (this.conceptQueue.length === 0) return;
    const nextId = this.conceptQueue.shift();
    const concept = CONCEPTS[nextId];
    if (!concept) return;
    if (!this.progress.seenConcepts.includes(nextId)) {
      this.progress.seenConcepts.push(nextId);
      void this.persistProgress();
    }
    this.sound.playAdvisor();
    this.ui.showConceptModal(concept);
  }
  setTool(tool, silent = false) {
    const stage = this.getStage();
    if (tool !== "erase" && !stage.unlockedTools.includes(tool)) return;
    this.selectedTool = tool;
    this.ui.updateSelectedTool(tool);
    if (!silent) this.sound.playClick();
  }
  setCameraMode(mode) {
    this.cameraMode = mode;
    this.scene.setCameraMode(mode);
    this.ui.updateCameraButton(mode);
    if (mode === "orbit") {
      this.tutorialVisitedOrbit = true;
      this.checkTutorialProgress();
    }
  }
  toggleCameraMode() {
    this.sound.playClick();
    this.setCameraMode(this.cameraMode === "side" ? "orbit" : "side");
  }
  togglePlumb() {
    this.sound.playClick();
    this.showPlumb = !this.showPlumb;
    this.scene.setPlumbVisible(this.showPlumb);
    this.ui.updatePlumbButton(this.showPlumb);
  }
  toggleVectors() {
    this.sound.playClick();
    this.showVectors = !this.showVectors;
    this.scene.setVectorsVisible(this.showVectors);
    this.ui.updateVectorsButton(this.showVectors);
  }
  loadStarterWall() {
    if (this.rainTesting) return;
    this.sound.playPlace("heavy");
    this.grid = buildStarterBlueprint(this.stageId);
    this.recomputeAndSync();
    this.checkTutorialProgress();
  }
  clearWall() {
    if (this.rainTesting) return;
    this.sound.playRemove();
    this.grid = createEmptyGrid();
    this.recomputeAndSync();
  }
  applyToolAt(row, col) {
    if (this.rainTesting || this.ui.isModalOpen()) return;
    const current = this.grid[row][col];
    if (this.selectedTool === "erase") {
      if (current === null) return;
      this.grid[row][col] = null;
      this.sound.playRemove();
    } else {
      if (current === this.selectedTool) return;
      this.grid[row][col] = this.selectedTool;
      this.sound.playPlace(this.selectedTool);
    }
    this.recomputeAndSync();
    this.checkTutorialProgress();
  }
  recomputeAndSync() {
    const stage = this.getStage();
    const activeRain = this.rainTesting ? stage.rainIntensity * Math.min(1, this.rainElapsed / (stage.rainDurationSec * 0.45)) : 0;
    this.analysis = analyzeWall(this.grid, activeRain, stage);
    this.scene.syncWall(this.grid, this.analysis);
    this.ui.updateAnalysis(this.analysis, stage);
  }
  checkTutorialProgress() {
    if (this.tutorialStep === null) return;
    const a = this.analysis;
    if (this.tutorialStep === 0 && a.baseWidth >= 4) {
      this.tutorialStep = 1;
      this.setTool("medium", true);
      this.sound.playAdvisor();
      this.ui.updateTutorialStep(1);
    } else if (this.tutorialStep === 1 && a.maxCourseReached >= 4 && a.batterAngleDeg >= 4) {
      this.tutorialStep = 2;
      this.sound.playAdvisor();
      this.ui.updateTutorialStep(2);
    } else if (this.tutorialStep === 2 && this.tutorialVisitedOrbit) {
      this.tutorialStep = 3;
      this.sound.playAdvisor();
      this.ui.updateTutorialStep(3);
    }
  }
  startRainTest() {
    if (this.rainTesting || this.screen !== "playing") return;
    if (this.analysis.blockCount === 0) {
      this.sound.playAdvisor();
      return;
    }
    this.sound.playClick();
    void this.sound.startRainAmbience();
    this.rainTesting = true;
    this.rainElapsed = 0;
    this.rainRumblePlayed = false;
    this.scene.setRainState(true, 0.15);
    this.ui.updateRainTesting(true, 0);
  }
  stopRainTest(evaluateResult) {
    const stage = this.getStage();
    this.rainTesting = false;
    this.sound.stopRainAmbience();
    this.ui.updateRainTesting(false, 0);
    if (!evaluateResult) {
      this.scene.setRainState(false, 0);
      this.recomputeAndSync();
      return;
    }
    const finalAnalysis = analyzeWall(this.grid, stage.rainIntensity, stage);
    this.analysis = finalAnalysis;
    this.ui.updateAnalysis(finalAnalysis, stage);
    const passed = finalAnalysis.maxCourseReached >= stage.targetCourses && finalAnalysis.stabilityScore >= stage.minStability && finalAnalysis.failedCount === 0;
    if (passed) {
      this.sound.playSuccess();
      if (!this.progress.completedStages.includes(stage.id)) {
        this.progress.completedStages.push(stage.id);
      }
      const prevBest = this.progress.bestStabilityByStage[stage.id] ?? 0;
      this.progress.bestStabilityByStage[stage.id] = Math.max(prevBest, finalAnalysis.stabilityScore);
      if (this.stageId === 1) {
        this.progress.tutorialDone = true;
        this.tutorialStep = null;
        this.ui.updateTutorialStep(null);
      }
      this.ui.updateStage(stage, this.progress.completedStages);
      void this.persistProgress();
    } else {
      this.sound.playRumble();
    }
    this.ui.showRainResultModal({
      passed,
      stage,
      analysis: finalAnalysis,
      hasNextStage: this.stageId < STAGES.length,
      onNextStage: () => {
        this.scene.setRainState(false, 0);
        this.selectStage(this.stageId + 1);
      },
      onRevise: () => {
        this.scene.setRainState(false, 0);
        this.recomputeAndSync();
      }
    });
  }
  stepSimulation(dt) {
    if (this.paused) return;
    if (this.rainTesting) {
      const stage = this.getStage();
      this.rainElapsed += dt;
      const progress = Math.min(1, this.rainElapsed / stage.rainDurationSec);
      const currentRain = stage.rainIntensity * Math.min(1, progress * 1.45);
      this.analysis = analyzeWall(this.grid, currentRain, stage);
      this.scene.setRainState(true, currentRain);
      this.scene.updateOverlays(this.analysis);
      this.ui.updateAnalysis(this.analysis, stage);
      this.ui.updateRainTesting(true, progress);
      if (this.analysis.failedCount > 0) {
        const triggered = this.scene.triggerFailures(this.analysis);
        if (triggered && !this.rainRumblePlayed) {
          this.rainRumblePlayed = true;
          this.sound.playRumble();
        }
      }
      if (this.rainElapsed >= stage.rainDurationSec) {
        this.stopRainTest(true);
      }
    }
    this.scene.update(dt);
    this.syncWindowState();
  }
  loop(time) {
    this.timer.update(time);
    const dt = Math.min(this.timer.getDelta(), 0.05);
    this.stepSimulation(dt);
    this.scene.render();
    requestAnimationFrame((t) => this.loop(t));
  }
  bindInputs(canvas) {
    window.addEventListener("resize", () => this.scene.resize());
    canvas.addEventListener("pointerdown", (e) => {
      if (this.screen !== "playing" || this.cameraMode !== "side" || this.ui.isModalOpen()) return;
      if (e.button === 2) return;
      const cell = this.scene.pickGridCell(e.clientX, e.clientY);
      if (cell) {
        this.isPainting = true;
        this.lastPaintedKey = `${cell.row},${cell.col}`;
        this.applyToolAt(cell.row, cell.col);
      }
    });
    canvas.addEventListener("pointermove", (e) => {
      if (this.screen !== "playing" || this.cameraMode !== "side" || this.ui.isModalOpen()) {
        this.scene.setHoverCell(null, this.selectedTool);
        return;
      }
      const cell = this.scene.pickGridCell(e.clientX, e.clientY);
      this.scene.setHoverCell(cell, this.selectedTool);
      if (this.isPainting && cell) {
        const key = `${cell.row},${cell.col}`;
        if (key !== this.lastPaintedKey) {
          this.lastPaintedKey = key;
          this.applyToolAt(cell.row, cell.col);
        }
      }
    });
    const endPaint = () => {
      this.isPainting = false;
      this.lastPaintedKey = "";
    };
    window.addEventListener("pointerup", endPaint);
    window.addEventListener("pointercancel", endPaint);
    window.addEventListener("keydown", (e) => {
      if (this.screen !== "playing") return;
      if (this.ui.isModalOpen()) {
        if (e.key === "Escape" || e.key === "Enter") {
          this.ui.closeModal();
        }
        return;
      }
      const key = e.key.toLowerCase();
      if (e.key === "ArrowLeft" || key === "a") {
        this.cursorCol = Math.max(0, this.cursorCol - 1);
        this.scene.setHoverCell({ row: this.cursorRow, col: this.cursorCol }, this.selectedTool);
        this.syncWindowState();
      } else if (e.key === "ArrowRight" || key === "d") {
        this.cursorCol = Math.min(6, this.cursorCol + 1);
        this.scene.setHoverCell({ row: this.cursorRow, col: this.cursorCol }, this.selectedTool);
        this.syncWindowState();
      } else if (e.key === "ArrowUp" || key === "w") {
        this.cursorRow = Math.min(7, this.cursorRow + 1);
        this.scene.setHoverCell({ row: this.cursorRow, col: this.cursorCol }, this.selectedTool);
        this.syncWindowState();
      } else if (e.key === "ArrowDown" || key === "s") {
        this.cursorRow = Math.max(0, this.cursorRow - 1);
        this.scene.setHoverCell({ row: this.cursorRow, col: this.cursorCol }, this.selectedTool);
        this.syncWindowState();
      } else if (e.key === "Enter" || key === "e") {
        this.applyToolAt(this.cursorRow, this.cursorCol);
        this.syncWindowState();
      } else if (e.key === "1") this.setTool("heavy");
      else if (e.key === "2") this.setTool("medium");
      else if (e.key === "3") this.setTool("drain");
      else if (e.key === "4") this.setTool("capstone");
      else if (e.key === "5" || e.key === "Backspace") this.setTool("erase");
      else if (key === "v") this.toggleCameraMode();
      else if (key === "p") this.togglePlumb();
      else if (key === "f") this.toggleVectors();
      else if (key === "r") this.clearWall();
      else if (e.code === "Space") {
        e.preventDefault();
        if (this.rainTesting) this.stopRainTest(false);
        else this.startRainTest();
      }
    });
  }
  async persistProgress() {
    await saveState(SAVE_KEY, this.progress);
  }
  buildStateSnapshot() {
    const stage = this.getStage();
    const rainProgress = this.rainTesting ? Math.min(1, this.rainElapsed / stage.rainDurationSec) : 0;
    return {
      screen: this.screen,
      score: this.progress.completedStages.length * 100 + this.analysis.stabilityScore,
      lives: 3,
      stageId: this.stageId,
      cameraMode: this.cameraMode,
      selectedTool: this.selectedTool,
      blockCount: this.analysis.blockCount,
      stability: this.analysis.stabilityScore,
      batterAngleDeg: Math.round(this.analysis.batterAngleDeg * 10) / 10,
      maxCourseReached: this.analysis.maxCourseReached,
      rainTesting: this.rainTesting,
      rainProgress: Math.round(rainProgress * 100) / 100,
      player: {
        x: this.cursorCol,
        y: this.cursorRow,
        z: this.scene.getCameraPosition().z
      }
    };
  }
  syncWindowState() {
    if (window.game) {
      window.game.state = this.buildStateSnapshot();
    }
  }
  registerWindowHandle() {
    window.game = {
      state: this.buildStateSnapshot(),
      sim: (seconds) => {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = 1 / 60;
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(dt);
        }
        this.scene.render();
      },
      pause: () => {
        this.paused = true;
      },
      resume: () => {
        this.paused = false;
      },
      loadStarterWall: () => {
        this.loadStarterWall();
      },
      startRainTest: () => {
        this.startRainTest();
      },
      setCameraMode: (mode) => {
        this.setCameraMode(mode);
      },
      selectStage: (id) => {
        this.selectStage(id);
      },
      dismissModal: () => {
        this.ui.closeModal();
      }
    };
  }
};
new GraniteWallGame();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL21haW4udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi9zcmMvc3RhZ2VzLnRzIiwgIi4uL3NyYy90eXBlcy50cyIsICIuLi9zcmMvc3RhdGljcy50cyIsICIuLi9zcmMvc2NlbmUudHMiLCAiLi4vc3JjL3NoYWRlcldhcm11cC50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImltcG9ydCAqIGFzIFRIUkVFIGZyb20gJ3RocmVlJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQge1xuICB0eXBlIEJsb2NrVHlwZSxcbiAgdHlwZSBDYW1lcmFNb2RlLFxuICB0eXBlIEdhbWVTY3JlZW4sXG4gIHR5cGUgR2FtZVN0YXRlU25hcHNob3QsXG4gIHR5cGUgU2F2ZVByb2dyZXNzLFxuICB0eXBlIFRvb2xNb2RlLFxuICB0eXBlIFdhbGxBbmFseXNpcyxcbn0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQge1xuICBidWlsZFN0YXJ0ZXJCbHVlcHJpbnQsXG4gIENPTkNFUFRTLFxuICBTVEFHRVMsXG59IGZyb20gJy4vc3RhZ2VzJztcbmltcG9ydCB7IGFuYWx5emVXYWxsLCBjcmVhdGVFbXB0eUdyaWQgfSBmcm9tICcuL3N0YXRpY3MnO1xuaW1wb3J0IHsgR3Jhbml0ZVNjZW5lIH0gZnJvbSAnLi9zY2VuZSc7XG5pbXBvcnQgeyBTb3VuZENvbnRyb2xsZXIgfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEdhbWVVSSB9IGZyb20gJy4vdWknO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdncmFuaXRlX3dhbGxfc3RhdGljc19wcm9ncmVzc192MSc7XG5jb25zdCBERUZBVUxUX1NBVkU6IFNhdmVQcm9ncmVzcyA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgY3VycmVudFN0YWdlSWQ6IDEsXG4gIGNvbXBsZXRlZFN0YWdlczogW10sXG4gIHNlZW5Db25jZXB0czogW10sXG4gIHR1dG9yaWFsRG9uZTogZmFsc2UsXG4gIGJlc3RTdGFiaWxpdHlCeVN0YWdlOiB7fSxcbn07XG5cbmNsYXNzIEdyYW5pdGVXYWxsR2FtZSB7XG4gIHByaXZhdGUgc2NlbmU6IEdyYW5pdGVTY2VuZTtcbiAgcHJpdmF0ZSBzb3VuZDogU291bmRDb250cm9sbGVyO1xuICBwcml2YXRlIHVpOiBHYW1lVUk7XG4gIHByaXZhdGUgdGltZXIgPSBuZXcgVEhSRUUuVGltZXIoKTtcblxuICBwcml2YXRlIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgc3RhZ2VJZCA9IDE7XG4gIHByaXZhdGUgY2FtZXJhTW9kZTogQ2FtZXJhTW9kZSA9ICdzaWRlJztcbiAgcHJpdmF0ZSBzZWxlY3RlZFRvb2w6IFRvb2xNb2RlID0gJ2hlYXZ5JztcbiAgcHJpdmF0ZSBzaG93UGx1bWIgPSB0cnVlO1xuICBwcml2YXRlIHNob3dWZWN0b3JzID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBncmlkOiAoQmxvY2tUeXBlIHwgbnVsbClbXVtdID0gY3JlYXRlRW1wdHlHcmlkKCk7XG4gIHByaXZhdGUgYW5hbHlzaXM6IFdhbGxBbmFseXNpcztcbiAgcHJpdmF0ZSBwcm9ncmVzczogU2F2ZVByb2dyZXNzID0gc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSk7XG5cbiAgLy8gSW50ZXJhY3RpdmUgdHV0b3JpYWwgc3RhdGUgKFN0YWdlIDEpXG4gIHByaXZhdGUgdHV0b3JpYWxTdGVwOiBudW1iZXIgfCBudWxsID0gMDtcbiAgcHJpdmF0ZSB0dXRvcmlhbFZpc2l0ZWRPcmJpdCA9IGZhbHNlO1xuXG4gIC8vIFJhaW4gc2ltdWxhdGlvbiBzdGF0ZVxuICBwcml2YXRlIHJhaW5UZXN0aW5nID0gZmFsc2U7XG4gIHByaXZhdGUgcmFpbkVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHJhaW5SdW1ibGVQbGF5ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjb25jZXB0UXVldWU6IHN0cmluZ1tdID0gW107XG5cbiAgLy8gUG9pbnRlciAmIGtleWJvYXJkIGJsdWVwcmludCBjdXJzb3Igc3RhdGVcbiAgcHJpdmF0ZSBpc1BhaW50aW5nID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdFBhaW50ZWRLZXkgPSAnJztcbiAgcHJpdmF0ZSBjdXJzb3JSb3cgPSAxO1xuICBwcml2YXRlIGN1cnNvckNvbCA9IDM7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWUtY2FudmFzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQ7XG4gICAgdGhpcy5zY2VuZSA9IG5ldyBHcmFuaXRlU2NlbmUoY2FudmFzKTtcbiAgICB0aGlzLnNvdW5kID0gbmV3IFNvdW5kQ29udHJvbGxlcigpO1xuICAgIHRoaXMudWkgPSBuZXcgR2FtZVVJKHtcbiAgICAgIG9uU3RhcnRHYW1lOiAoKSA9PiB0aGlzLnN0YXJ0R2FtZSgpLFxuICAgICAgb25TZWxlY3RTdGFnZTogKGlkKSA9PiB0aGlzLnNlbGVjdFN0YWdlKGlkKSxcbiAgICAgIG9uU2VsZWN0VG9vbDogKHRvb2wpID0+IHRoaXMuc2V0VG9vbCh0b29sKSxcbiAgICAgIG9uVG9nZ2xlQ2FtZXJhOiAoKSA9PiB0aGlzLnRvZ2dsZUNhbWVyYU1vZGUoKSxcbiAgICAgIG9uVG9nZ2xlUGx1bWI6ICgpID0+IHRoaXMudG9nZ2xlUGx1bWIoKSxcbiAgICAgIG9uVG9nZ2xlVmVjdG9yczogKCkgPT4gdGhpcy50b2dnbGVWZWN0b3JzKCksXG4gICAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy51aS51cGRhdGVNdXRlQnV0dG9uKG11dGVkKTtcbiAgICAgIH0sXG4gICAgICBvbkxvYWRTdGFydGVyOiAoKSA9PiB0aGlzLmxvYWRTdGFydGVyV2FsbCgpLFxuICAgICAgb25DbGVhcldhbGw6ICgpID0+IHRoaXMuY2xlYXJXYWxsKCksXG4gICAgICBvblJ1blJhaW5UZXN0OiAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnJhaW5UZXN0aW5nKSB7XG4gICAgICAgICAgdGhpcy5zdG9wUmFpblRlc3QoZmFsc2UpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc3RhcnRSYWluVGVzdCgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgb25Ta2lwVHV0b3JpYWw6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5Q2xpY2soKTtcbiAgICAgICAgdGhpcy5wcm9ncmVzcy50dXRvcmlhbERvbmUgPSB0cnVlO1xuICAgICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IG51bGw7XG4gICAgICAgIHRoaXMudWkudXBkYXRlVHV0b3JpYWxTdGVwKG51bGwpO1xuICAgICAgICB2b2lkIHRoaXMucGVyc2lzdFByb2dyZXNzKCk7XG4gICAgICB9LFxuICAgICAgb25Nb2RhbENsb3NlZDogKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlDbGljaygpO1xuICAgICAgICB0aGlzLnNob3dOZXh0UXVldWVkQ29uY2VwdCgpO1xuICAgICAgfSxcbiAgICB9KTtcblxuICAgIC8vIFNob3cgYSBtb251bWVudGFsIEdyZWF0IEVuY2xvc3VyZSB3YWxsIG9uIHRoZSBhbmltYXRlZCB0aXRsZSBzY3JlZW5cbiAgICB0aGlzLmdyaWQgPSBidWlsZFN0YXJ0ZXJCbHVlcHJpbnQoNCk7XG4gICAgdGhpcy5hbmFseXNpcyA9IGFuYWx5emVXYWxsKHRoaXMuZ3JpZCwgMCwgdGhpcy5nZXRTdGFnZSgpKTtcbiAgICB0aGlzLnNjZW5lLnN5bmNXYWxsKHRoaXMuZ3JpZCwgdGhpcy5hbmFseXNpcyk7XG5cbiAgICB0aGlzLmJpbmRJbnB1dHMoY2FudmFzKTtcbiAgICB0aGlzLnJlZ2lzdGVyV2luZG93SGFuZGxlKCk7XG4gICAgdm9pZCB0aGlzLmJvb3QoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBjb250aW51ZSBpZiBmb250cyBmYWlsXG4gICAgfVxuXG4gICAgY29uc3Qgc2F2ZWQgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZVByb2dyZXNzPihTQVZFX0tFWSwgREVGQVVMVF9TQVZFKTtcbiAgICBpZiAoc2F2ZWQgJiYgdHlwZW9mIHNhdmVkID09PSAnb2JqZWN0Jykge1xuICAgICAgdGhpcy5wcm9ncmVzcyA9IHtcbiAgICAgICAgLi4uc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSksXG4gICAgICAgIC4uLnNhdmVkLFxuICAgICAgICBjb21wbGV0ZWRTdGFnZXM6IEFycmF5LmlzQXJyYXkoc2F2ZWQuY29tcGxldGVkU3RhZ2VzKSA/IHNhdmVkLmNvbXBsZXRlZFN0YWdlcyA6IFtdLFxuICAgICAgICBzZWVuQ29uY2VwdHM6IEFycmF5LmlzQXJyYXkoc2F2ZWQuc2VlbkNvbmNlcHRzKSA/IHNhdmVkLnNlZW5Db25jZXB0cyA6IFtdLFxuICAgICAgICBiZXN0U3RhYmlsaXR5QnlTdGFnZTpcbiAgICAgICAgICBzYXZlZC5iZXN0U3RhYmlsaXR5QnlTdGFnZSAmJiB0eXBlb2Ygc2F2ZWQuYmVzdFN0YWJpbGl0eUJ5U3RhZ2UgPT09ICdvYmplY3QnXG4gICAgICAgICAgICA/IHNhdmVkLmJlc3RTdGFiaWxpdHlCeVN0YWdlXG4gICAgICAgICAgICA6IHt9LFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0aGlzLnVpLnVwZGF0ZU11dGVCdXR0b24odGhpcy5zb3VuZC5pc011dGVkKCkpO1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFt0aGlzLnNjZW5lLndhcm11cCgpLCB0aGlzLnNvdW5kLnByZWxvYWQoKV0pO1xuICAgIHRoaXMudWkuc2V0UmVhZHkoKTtcblxuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgodCkgPT4gdGhpcy5sb29wKHQpKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0U3RhZ2UoKSB7XG4gICAgcmV0dXJuIFNUQUdFUy5maW5kKChzKSA9PiBzLmlkID09PSB0aGlzLnN0YWdlSWQpID8/IFNUQUdFU1swXTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLnNvdW5kLnBsYXlDbGljaygpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc2NlbmUuc2V0VGl0bGVNb2RlKGZhbHNlKTtcbiAgICB0aGlzLnVpLnNob3dHYW1lcGxheSgpO1xuXG4gICAgLy8gU3RhcnQgYXQgc3RhZ2UgMSBmb3IgZnJlc2ggcGxheWVycyBvciByZXN1bWUgc2F2ZWQgc3RhZ2VcbiAgICBjb25zdCBpbml0aWFsU3RhZ2UgPVxuICAgICAgdGhpcy5wcm9ncmVzcy5jdXJyZW50U3RhZ2VJZCA+PSAxICYmIHRoaXMucHJvZ3Jlc3MuY3VycmVudFN0YWdlSWQgPD0gU1RBR0VTLmxlbmd0aFxuICAgICAgICA/IHRoaXMucHJvZ3Jlc3MuY3VycmVudFN0YWdlSWRcbiAgICAgICAgOiAxO1xuICAgIHRoaXMuc2VsZWN0U3RhZ2UoaW5pdGlhbFN0YWdlLCB0cnVlKTtcbiAgfVxuXG4gIHNlbGVjdFN0YWdlKGlkOiBudW1iZXIsIHNpbGVudCA9IGZhbHNlKTogdm9pZCB7XG4gICAgaWYgKCFzaWxlbnQpIHRoaXMuc291bmQucGxheUNsaWNrKCk7XG4gICAgaWYgKHRoaXMucmFpblRlc3RpbmcpIHRoaXMuc3RvcFJhaW5UZXN0KGZhbHNlKTtcblxuICAgIHRoaXMuc3RhZ2VJZCA9IE1hdGgubWF4KDEsIE1hdGgubWluKFNUQUdFUy5sZW5ndGgsIGlkKSk7XG4gICAgdGhpcy5wcm9ncmVzcy5jdXJyZW50U3RhZ2VJZCA9IHRoaXMuc3RhZ2VJZDtcbiAgICBjb25zdCBzdGFnZSA9IHRoaXMuZ2V0U3RhZ2UoKTtcblxuICAgIHRoaXMuc2NlbmUuc2V0VGFyZ2V0Q291cnNlcyhzdGFnZS50YXJnZXRDb3Vyc2VzKTtcbiAgICB0aGlzLnVpLnVwZGF0ZVN0YWdlKHN0YWdlLCB0aGlzLnByb2dyZXNzLmNvbXBsZXRlZFN0YWdlcyk7XG5cbiAgICAvLyBFbnN1cmUgc2VsZWN0ZWQgdG9vbCBpcyB1bmxvY2tlZCBvbiB0aGlzIHN0YWdlXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRUb29sICE9PSAnZXJhc2UnICYmICFzdGFnZS51bmxvY2tlZFRvb2xzLmluY2x1ZGVzKHRoaXMuc2VsZWN0ZWRUb29sKSkge1xuICAgICAgdGhpcy5zZXRUb29sKCdoZWF2eScsIHRydWUpO1xuICAgIH1cblxuICAgIC8vIEF1dG8tZW5hYmxlIGZvcmNlIHZlY3RvcnMgb24gc3RhZ2VzIHRoYXQgaW50cm9kdWNlIHRoZW1cbiAgICBpZiAoc3RhZ2UuYXV0b0VuYWJsZVZlY3RvcnMgJiYgIXRoaXMuc2hvd1ZlY3RvcnMpIHtcbiAgICAgIHRoaXMuc2hvd1ZlY3RvcnMgPSB0cnVlO1xuICAgICAgdGhpcy5zY2VuZS5zZXRWZWN0b3JzVmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMudWkudXBkYXRlVmVjdG9yc0J1dHRvbih0cnVlKTtcbiAgICB9XG5cbiAgICAvLyBHaXZlIGEgY2xlYW4gZm91bmRhdGlvbiByb3cgb24gU3RhZ2UgMSBzbyB0aGUgcGxheWVyIHNlZXMgdGhlIDNEIGN1cnZlZCB3YWxsIGltbWVkaWF0ZWx5XG4gICAgdGhpcy5ncmlkID0gY3JlYXRlRW1wdHlHcmlkKCk7XG4gICAgaWYgKHRoaXMuc3RhZ2VJZCA9PT0gMSkge1xuICAgICAgdGhpcy5ncmlkWzBdWzJdID0gJ2hlYXZ5JztcbiAgICAgIHRoaXMuZ3JpZFswXVszXSA9ICdoZWF2eSc7XG4gICAgICB0aGlzLmdyaWRbMF1bNF0gPSAnaGVhdnknO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBMb2FkIGEgcGFydGlhbCBiYXNlIGZvciBoaWdoZXIgc3RhZ2VzIHNvIHBsYXllcnMgY2FuIGJ1aWxkIHVwd2FyZCByaWdodCBhd2F5XG4gICAgICB0aGlzLmdyaWRbMF1bMV0gPSAnaGVhdnknO1xuICAgICAgdGhpcy5ncmlkWzBdWzJdID0gJ2hlYXZ5JztcbiAgICAgIHRoaXMuZ3JpZFswXVszXSA9ICdoZWF2eSc7XG4gICAgICB0aGlzLmdyaWRbMF1bNF0gPSAnaGVhdnknO1xuICAgICAgdGhpcy5ncmlkWzBdWzVdID0gJ2hlYXZ5JztcbiAgICB9XG5cbiAgICB0aGlzLnJlY29tcHV0ZUFuZFN5bmMoKTtcblxuICAgIC8vIFR1dG9yaWFsIG9ubHkgb24gU3RhZ2UgMSBpZiBub3QgY29tcGxldGVkXG4gICAgaWYgKHRoaXMuc3RhZ2VJZCA9PT0gMSAmJiAhdGhpcy5wcm9ncmVzcy50dXRvcmlhbERvbmUpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMDtcbiAgICAgIHRoaXMudHV0b3JpYWxWaXNpdGVkT3JiaXQgPSBmYWxzZTtcbiAgICAgIHRoaXMudWkudXBkYXRlVHV0b3JpYWxTdGVwKDApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IG51bGw7XG4gICAgICB0aGlzLnVpLnVwZGF0ZVR1dG9yaWFsU3RlcChudWxsKTtcbiAgICB9XG5cbiAgICAvLyBRdWV1ZSBhbnkgdW5zZWVuIGNvbmNlcHQgcG9wdXBzIHdoZW4gYWR2YW5jaW5nIHRvIGxhdGVyIHN0YWdlcyAobm90IG9uIGluaXRpYWwgYm9vdCBpbnRvIFN0YWdlIDEsXG4gICAgLy8gc28gdGhlIHBsYXllciBsYW5kcyBpbW1lZGlhdGVseSBpbiBsaXZlIGludGVyYWN0aXZlIGdhbWVwbGF5IHdpdGggdGhlIHR1dG9yaWFsIGNvYWNoIGJhbm5lcilcbiAgICBpZiAoIXNpbGVudCkge1xuICAgICAgdGhpcy5jb25jZXB0UXVldWUgPSBzdGFnZS5jb25jZXB0c1RvSW50cm9kdWNlLmZpbHRlcihcbiAgICAgICAgKGNpZCkgPT4gIXRoaXMucHJvZ3Jlc3Muc2VlbkNvbmNlcHRzLmluY2x1ZGVzKGNpZCkgJiYgQm9vbGVhbihDT05DRVBUU1tjaWRdKSxcbiAgICAgICk7XG4gICAgICBpZiAodGhpcy5jb25jZXB0UXVldWUubGVuZ3RoID4gMCAmJiAhdGhpcy51aS5pc01vZGFsT3BlbigpKSB7XG4gICAgICAgIHRoaXMuc2hvd05leHRRdWV1ZWRDb25jZXB0KCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdm9pZCB0aGlzLnBlcnNpc3RQcm9ncmVzcygpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQ29uY2VwdE9uY2UoY29uY2VwdElkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wcm9ncmVzcy5zZWVuQ29uY2VwdHMuaW5jbHVkZXMoY29uY2VwdElkKSkgcmV0dXJuO1xuICAgIGlmICghQ09OQ0VQVFNbY29uY2VwdElkXSkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnVpLmlzTW9kYWxPcGVuKCkpIHtcbiAgICAgIGlmICghdGhpcy5jb25jZXB0UXVldWUuaW5jbHVkZXMoY29uY2VwdElkKSkge1xuICAgICAgICB0aGlzLmNvbmNlcHRRdWV1ZS5wdXNoKGNvbmNlcHRJZCk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuY29uY2VwdFF1ZXVlLnB1c2goY29uY2VwdElkKTtcbiAgICB0aGlzLnNob3dOZXh0UXVldWVkQ29uY2VwdCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93TmV4dFF1ZXVlZENvbmNlcHQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY29uY2VwdFF1ZXVlLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuICAgIGNvbnN0IG5leHRJZCA9IHRoaXMuY29uY2VwdFF1ZXVlLnNoaWZ0KCkhO1xuICAgIGNvbnN0IGNvbmNlcHQgPSBDT05DRVBUU1tuZXh0SWRdO1xuICAgIGlmICghY29uY2VwdCkgcmV0dXJuO1xuICAgIGlmICghdGhpcy5wcm9ncmVzcy5zZWVuQ29uY2VwdHMuaW5jbHVkZXMobmV4dElkKSkge1xuICAgICAgdGhpcy5wcm9ncmVzcy5zZWVuQ29uY2VwdHMucHVzaChuZXh0SWQpO1xuICAgICAgdm9pZCB0aGlzLnBlcnNpc3RQcm9ncmVzcygpO1xuICAgIH1cbiAgICB0aGlzLnNvdW5kLnBsYXlBZHZpc29yKCk7XG4gICAgdGhpcy51aS5zaG93Q29uY2VwdE1vZGFsKGNvbmNlcHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRUb29sKHRvb2w6IFRvb2xNb2RlLCBzaWxlbnQgPSBmYWxzZSk6IHZvaWQge1xuICAgIGNvbnN0IHN0YWdlID0gdGhpcy5nZXRTdGFnZSgpO1xuICAgIGlmICh0b29sICE9PSAnZXJhc2UnICYmICFzdGFnZS51bmxvY2tlZFRvb2xzLmluY2x1ZGVzKHRvb2wpKSByZXR1cm47XG4gICAgdGhpcy5zZWxlY3RlZFRvb2wgPSB0b29sO1xuICAgIHRoaXMudWkudXBkYXRlU2VsZWN0ZWRUb29sKHRvb2wpO1xuICAgIGlmICghc2lsZW50KSB0aGlzLnNvdW5kLnBsYXlDbGljaygpO1xuICB9XG5cbiAgc2V0Q2FtZXJhTW9kZShtb2RlOiBDYW1lcmFNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFNb2RlID0gbW9kZTtcbiAgICB0aGlzLnNjZW5lLnNldENhbWVyYU1vZGUobW9kZSk7XG4gICAgdGhpcy51aS51cGRhdGVDYW1lcmFCdXR0b24obW9kZSk7XG4gICAgaWYgKG1vZGUgPT09ICdvcmJpdCcpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxWaXNpdGVkT3JiaXQgPSB0cnVlO1xuICAgICAgdGhpcy5jaGVja1R1dG9yaWFsUHJvZ3Jlc3MoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRvZ2dsZUNhbWVyYU1vZGUoKTogdm9pZCB7XG4gICAgdGhpcy5zb3VuZC5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnNldENhbWVyYU1vZGUodGhpcy5jYW1lcmFNb2RlID09PSAnc2lkZScgPyAnb3JiaXQnIDogJ3NpZGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgdG9nZ2xlUGx1bWIoKTogdm9pZCB7XG4gICAgdGhpcy5zb3VuZC5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnNob3dQbHVtYiA9ICF0aGlzLnNob3dQbHVtYjtcbiAgICB0aGlzLnNjZW5lLnNldFBsdW1iVmlzaWJsZSh0aGlzLnNob3dQbHVtYik7XG4gICAgdGhpcy51aS51cGRhdGVQbHVtYkJ1dHRvbih0aGlzLnNob3dQbHVtYik7XG4gIH1cblxuICBwcml2YXRlIHRvZ2dsZVZlY3RvcnMoKTogdm9pZCB7XG4gICAgdGhpcy5zb3VuZC5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnNob3dWZWN0b3JzID0gIXRoaXMuc2hvd1ZlY3RvcnM7XG4gICAgdGhpcy5zY2VuZS5zZXRWZWN0b3JzVmlzaWJsZSh0aGlzLnNob3dWZWN0b3JzKTtcbiAgICB0aGlzLnVpLnVwZGF0ZVZlY3RvcnNCdXR0b24odGhpcy5zaG93VmVjdG9ycyk7XG4gIH1cblxuICBsb2FkU3RhcnRlcldhbGwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucmFpblRlc3RpbmcpIHJldHVybjtcbiAgICB0aGlzLnNvdW5kLnBsYXlQbGFjZSgnaGVhdnknKTtcbiAgICB0aGlzLmdyaWQgPSBidWlsZFN0YXJ0ZXJCbHVlcHJpbnQodGhpcy5zdGFnZUlkKTtcbiAgICB0aGlzLnJlY29tcHV0ZUFuZFN5bmMoKTtcbiAgICB0aGlzLmNoZWNrVHV0b3JpYWxQcm9ncmVzcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhcldhbGwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucmFpblRlc3RpbmcpIHJldHVybjtcbiAgICB0aGlzLnNvdW5kLnBsYXlSZW1vdmUoKTtcbiAgICB0aGlzLmdyaWQgPSBjcmVhdGVFbXB0eUdyaWQoKTtcbiAgICB0aGlzLnJlY29tcHV0ZUFuZFN5bmMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlUb29sQXQocm93OiBudW1iZXIsIGNvbDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucmFpblRlc3RpbmcgfHwgdGhpcy51aS5pc01vZGFsT3BlbigpKSByZXR1cm47XG4gICAgY29uc3QgY3VycmVudCA9IHRoaXMuZ3JpZFtyb3ddW2NvbF07XG5cbiAgICBpZiAodGhpcy5zZWxlY3RlZFRvb2wgPT09ICdlcmFzZScpIHtcbiAgICAgIGlmIChjdXJyZW50ID09PSBudWxsKSByZXR1cm47XG4gICAgICB0aGlzLmdyaWRbcm93XVtjb2xdID0gbnVsbDtcbiAgICAgIHRoaXMuc291bmQucGxheVJlbW92ZSgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBpZiAoY3VycmVudCA9PT0gdGhpcy5zZWxlY3RlZFRvb2wpIHJldHVybjtcbiAgICAgIHRoaXMuZ3JpZFtyb3ddW2NvbF0gPSB0aGlzLnNlbGVjdGVkVG9vbDtcbiAgICAgIHRoaXMuc291bmQucGxheVBsYWNlKHRoaXMuc2VsZWN0ZWRUb29sKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlY29tcHV0ZUFuZFN5bmMoKTtcbiAgICB0aGlzLmNoZWNrVHV0b3JpYWxQcm9ncmVzcygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWNvbXB1dGVBbmRTeW5jKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YWdlID0gdGhpcy5nZXRTdGFnZSgpO1xuICAgIGNvbnN0IGFjdGl2ZVJhaW4gPSB0aGlzLnJhaW5UZXN0aW5nXG4gICAgICA/IHN0YWdlLnJhaW5JbnRlbnNpdHkgKiBNYXRoLm1pbigxLCB0aGlzLnJhaW5FbGFwc2VkIC8gKHN0YWdlLnJhaW5EdXJhdGlvblNlYyAqIDAuNDUpKVxuICAgICAgOiAwO1xuXG4gICAgdGhpcy5hbmFseXNpcyA9IGFuYWx5emVXYWxsKHRoaXMuZ3JpZCwgYWN0aXZlUmFpbiwgc3RhZ2UpO1xuICAgIHRoaXMuc2NlbmUuc3luY1dhbGwodGhpcy5ncmlkLCB0aGlzLmFuYWx5c2lzKTtcbiAgICB0aGlzLnVpLnVwZGF0ZUFuYWx5c2lzKHRoaXMuYW5hbHlzaXMsIHN0YWdlKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tUdXRvcmlhbFByb2dyZXNzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gbnVsbCkgcmV0dXJuO1xuICAgIGNvbnN0IGEgPSB0aGlzLmFuYWx5c2lzO1xuXG4gICAgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAwICYmIGEuYmFzZVdpZHRoID49IDQpIHtcbiAgICAgIHRoaXMudHV0b3JpYWxTdGVwID0gMTtcbiAgICAgIHRoaXMuc2V0VG9vbCgnbWVkaXVtJywgdHJ1ZSk7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlBZHZpc29yKCk7XG4gICAgICB0aGlzLnVpLnVwZGF0ZVR1dG9yaWFsU3RlcCgxKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMudHV0b3JpYWxTdGVwID09PSAxICYmIGEubWF4Q291cnNlUmVhY2hlZCA+PSA0ICYmIGEuYmF0dGVyQW5nbGVEZWcgPj0gNCkge1xuICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSAyO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5QWR2aXNvcigpO1xuICAgICAgdGhpcy51aS51cGRhdGVUdXRvcmlhbFN0ZXAoMik7XG4gICAgfSBlbHNlIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMiAmJiB0aGlzLnR1dG9yaWFsVmlzaXRlZE9yYml0KSB7XG4gICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDM7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlBZHZpc29yKCk7XG4gICAgICB0aGlzLnVpLnVwZGF0ZVR1dG9yaWFsU3RlcCgzKTtcbiAgICB9XG4gIH1cblxuICBzdGFydFJhaW5UZXN0KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnJhaW5UZXN0aW5nIHx8IHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBpZiAodGhpcy5hbmFseXNpcy5ibG9ja0NvdW50ID09PSAwKSB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXlBZHZpc29yKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5zb3VuZC5wbGF5Q2xpY2soKTtcbiAgICB2b2lkIHRoaXMuc291bmQuc3RhcnRSYWluQW1iaWVuY2UoKTtcbiAgICB0aGlzLnJhaW5UZXN0aW5nID0gdHJ1ZTtcbiAgICB0aGlzLnJhaW5FbGFwc2VkID0gMDtcbiAgICB0aGlzLnJhaW5SdW1ibGVQbGF5ZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNjZW5lLnNldFJhaW5TdGF0ZSh0cnVlLCAwLjE1KTtcbiAgICB0aGlzLnVpLnVwZGF0ZVJhaW5UZXN0aW5nKHRydWUsIDApO1xuICB9XG5cbiAgcHJpdmF0ZSBzdG9wUmFpblRlc3QoZXZhbHVhdGVSZXN1bHQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBzdGFnZSA9IHRoaXMuZ2V0U3RhZ2UoKTtcbiAgICB0aGlzLnJhaW5UZXN0aW5nID0gZmFsc2U7XG4gICAgdGhpcy5zb3VuZC5zdG9wUmFpbkFtYmllbmNlKCk7XG4gICAgdGhpcy51aS51cGRhdGVSYWluVGVzdGluZyhmYWxzZSwgMCk7XG5cbiAgICBpZiAoIWV2YWx1YXRlUmVzdWx0KSB7XG4gICAgICB0aGlzLnNjZW5lLnNldFJhaW5TdGF0ZShmYWxzZSwgMCk7XG4gICAgICB0aGlzLnJlY29tcHV0ZUFuZFN5bmMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBGaW5hbCBldmFsdWF0aW9uIGF0IGZ1bGwgc3Rvcm0gaW50ZW5zaXR5XG4gICAgY29uc3QgZmluYWxBbmFseXNpcyA9IGFuYWx5emVXYWxsKHRoaXMuZ3JpZCwgc3RhZ2UucmFpbkludGVuc2l0eSwgc3RhZ2UpO1xuICAgIHRoaXMuYW5hbHlzaXMgPSBmaW5hbEFuYWx5c2lzO1xuICAgIHRoaXMudWkudXBkYXRlQW5hbHlzaXMoZmluYWxBbmFseXNpcywgc3RhZ2UpO1xuXG4gICAgY29uc3QgcGFzc2VkID1cbiAgICAgIGZpbmFsQW5hbHlzaXMubWF4Q291cnNlUmVhY2hlZCA+PSBzdGFnZS50YXJnZXRDb3Vyc2VzICYmXG4gICAgICBmaW5hbEFuYWx5c2lzLnN0YWJpbGl0eVNjb3JlID49IHN0YWdlLm1pblN0YWJpbGl0eSAmJlxuICAgICAgZmluYWxBbmFseXNpcy5mYWlsZWRDb3VudCA9PT0gMDtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHRoaXMuc291bmQucGxheVN1Y2Nlc3MoKTtcbiAgICAgIGlmICghdGhpcy5wcm9ncmVzcy5jb21wbGV0ZWRTdGFnZXMuaW5jbHVkZXMoc3RhZ2UuaWQpKSB7XG4gICAgICAgIHRoaXMucHJvZ3Jlc3MuY29tcGxldGVkU3RhZ2VzLnB1c2goc3RhZ2UuaWQpO1xuICAgICAgfVxuICAgICAgY29uc3QgcHJldkJlc3QgPSB0aGlzLnByb2dyZXNzLmJlc3RTdGFiaWxpdHlCeVN0YWdlW3N0YWdlLmlkXSA/PyAwO1xuICAgICAgdGhpcy5wcm9ncmVzcy5iZXN0U3RhYmlsaXR5QnlTdGFnZVtzdGFnZS5pZF0gPSBNYXRoLm1heChwcmV2QmVzdCwgZmluYWxBbmFseXNpcy5zdGFiaWxpdHlTY29yZSk7XG4gICAgICBpZiAodGhpcy5zdGFnZUlkID09PSAxKSB7XG4gICAgICAgIHRoaXMucHJvZ3Jlc3MudHV0b3JpYWxEb25lID0gdHJ1ZTtcbiAgICAgICAgdGhpcy50dXRvcmlhbFN0ZXAgPSBudWxsO1xuICAgICAgICB0aGlzLnVpLnVwZGF0ZVR1dG9yaWFsU3RlcChudWxsKTtcbiAgICAgIH1cbiAgICAgIHRoaXMudWkudXBkYXRlU3RhZ2Uoc3RhZ2UsIHRoaXMucHJvZ3Jlc3MuY29tcGxldGVkU3RhZ2VzKTtcbiAgICAgIHZvaWQgdGhpcy5wZXJzaXN0UHJvZ3Jlc3MoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5UnVtYmxlKCk7XG4gICAgfVxuXG4gICAgdGhpcy51aS5zaG93UmFpblJlc3VsdE1vZGFsKHtcbiAgICAgIHBhc3NlZCxcbiAgICAgIHN0YWdlLFxuICAgICAgYW5hbHlzaXM6IGZpbmFsQW5hbHlzaXMsXG4gICAgICBoYXNOZXh0U3RhZ2U6IHRoaXMuc3RhZ2VJZCA8IFNUQUdFUy5sZW5ndGgsXG4gICAgICBvbk5leHRTdGFnZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnNjZW5lLnNldFJhaW5TdGF0ZShmYWxzZSwgMCk7XG4gICAgICAgIHRoaXMuc2VsZWN0U3RhZ2UodGhpcy5zdGFnZUlkICsgMSk7XG4gICAgICB9LFxuICAgICAgb25SZXZpc2U6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5zZXRSYWluU3RhdGUoZmFsc2UsIDApO1xuICAgICAgICB0aGlzLnJlY29tcHV0ZUFuZFN5bmMoKTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIGlmICh0aGlzLnJhaW5UZXN0aW5nKSB7XG4gICAgICBjb25zdCBzdGFnZSA9IHRoaXMuZ2V0U3RhZ2UoKTtcbiAgICAgIHRoaXMucmFpbkVsYXBzZWQgKz0gZHQ7XG4gICAgICBjb25zdCBwcm9ncmVzcyA9IE1hdGgubWluKDEsIHRoaXMucmFpbkVsYXBzZWQgLyBzdGFnZS5yYWluRHVyYXRpb25TZWMpO1xuICAgICAgY29uc3QgY3VycmVudFJhaW4gPSBzdGFnZS5yYWluSW50ZW5zaXR5ICogTWF0aC5taW4oMSwgcHJvZ3Jlc3MgKiAxLjQ1KTtcblxuICAgICAgdGhpcy5hbmFseXNpcyA9IGFuYWx5emVXYWxsKHRoaXMuZ3JpZCwgY3VycmVudFJhaW4sIHN0YWdlKTtcbiAgICAgIHRoaXMuc2NlbmUuc2V0UmFpblN0YXRlKHRydWUsIGN1cnJlbnRSYWluKTtcbiAgICAgIHRoaXMuc2NlbmUudXBkYXRlT3ZlcmxheXModGhpcy5hbmFseXNpcyk7XG4gICAgICB0aGlzLnVpLnVwZGF0ZUFuYWx5c2lzKHRoaXMuYW5hbHlzaXMsIHN0YWdlKTtcbiAgICAgIHRoaXMudWkudXBkYXRlUmFpblRlc3RpbmcodHJ1ZSwgcHJvZ3Jlc3MpO1xuXG4gICAgICBpZiAodGhpcy5hbmFseXNpcy5mYWlsZWRDb3VudCA+IDApIHtcbiAgICAgICAgY29uc3QgdHJpZ2dlcmVkID0gdGhpcy5zY2VuZS50cmlnZ2VyRmFpbHVyZXModGhpcy5hbmFseXNpcyk7XG4gICAgICAgIGlmICh0cmlnZ2VyZWQgJiYgIXRoaXMucmFpblJ1bWJsZVBsYXllZCkge1xuICAgICAgICAgIHRoaXMucmFpblJ1bWJsZVBsYXllZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5zb3VuZC5wbGF5UnVtYmxlKCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMucmFpbkVsYXBzZWQgPj0gc3RhZ2UucmFpbkR1cmF0aW9uU2VjKSB7XG4gICAgICAgIHRoaXMuc3RvcFJhaW5UZXN0KHRydWUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc2NlbmUudXBkYXRlKGR0KTtcbiAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBsb29wKHRpbWU6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudGltZXIudXBkYXRlKHRpbWUpO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4odGhpcy50aW1lci5nZXREZWx0YSgpLCAwLjA1KTtcblxuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgIHRoaXMuc2NlbmUucmVuZGVyKCk7XG5cbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKHQpID0+IHRoaXMubG9vcCh0KSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRJbnB1dHMoY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudCk6IHZvaWQge1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCAoKSA9PiB0aGlzLnNjZW5lLnJlc2l6ZSgpKTtcblxuICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmNhbWVyYU1vZGUgIT09ICdzaWRlJyB8fCB0aGlzLnVpLmlzTW9kYWxPcGVuKCkpIHJldHVybjtcbiAgICAgIGlmIChlLmJ1dHRvbiA9PT0gMikgcmV0dXJuO1xuICAgICAgY29uc3QgY2VsbCA9IHRoaXMuc2NlbmUucGlja0dyaWRDZWxsKGUuY2xpZW50WCwgZS5jbGllbnRZKTtcbiAgICAgIGlmIChjZWxsKSB7XG4gICAgICAgIHRoaXMuaXNQYWludGluZyA9IHRydWU7XG4gICAgICAgIHRoaXMubGFzdFBhaW50ZWRLZXkgPSBgJHtjZWxsLnJvd30sJHtjZWxsLmNvbH1gO1xuICAgICAgICB0aGlzLmFwcGx5VG9vbEF0KGNlbGwucm93LCBjZWxsLmNvbCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5jYW1lcmFNb2RlICE9PSAnc2lkZScgfHwgdGhpcy51aS5pc01vZGFsT3BlbigpKSB7XG4gICAgICAgIHRoaXMuc2NlbmUuc2V0SG92ZXJDZWxsKG51bGwsIHRoaXMuc2VsZWN0ZWRUb29sKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3QgY2VsbCA9IHRoaXMuc2NlbmUucGlja0dyaWRDZWxsKGUuY2xpZW50WCwgZS5jbGllbnRZKTtcbiAgICAgIHRoaXMuc2NlbmUuc2V0SG92ZXJDZWxsKGNlbGwsIHRoaXMuc2VsZWN0ZWRUb29sKTtcbiAgICAgIGlmICh0aGlzLmlzUGFpbnRpbmcgJiYgY2VsbCkge1xuICAgICAgICBjb25zdCBrZXkgPSBgJHtjZWxsLnJvd30sJHtjZWxsLmNvbH1gO1xuICAgICAgICBpZiAoa2V5ICE9PSB0aGlzLmxhc3RQYWludGVkS2V5KSB7XG4gICAgICAgICAgdGhpcy5sYXN0UGFpbnRlZEtleSA9IGtleTtcbiAgICAgICAgICB0aGlzLmFwcGx5VG9vbEF0KGNlbGwucm93LCBjZWxsLmNvbCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNvbnN0IGVuZFBhaW50ID0gKCkgPT4ge1xuICAgICAgdGhpcy5pc1BhaW50aW5nID0gZmFsc2U7XG4gICAgICB0aGlzLmxhc3RQYWludGVkS2V5ID0gJyc7XG4gICAgfTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcnVwJywgZW5kUGFpbnQpO1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyY2FuY2VsJywgZW5kUGFpbnQpO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzICYgYmx1ZXByaW50IGN1cnNvciBuYXZpZ2F0aW9uXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLnVpLmlzTW9kYWxPcGVuKCkpIHtcbiAgICAgICAgaWYgKGUua2V5ID09PSAnRXNjYXBlJyB8fCBlLmtleSA9PT0gJ0VudGVyJykge1xuICAgICAgICAgIHRoaXMudWkuY2xvc2VNb2RhbCgpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgY29uc3Qga2V5ID0gZS5rZXkudG9Mb3dlckNhc2UoKTtcbiAgICAgIGlmIChlLmtleSA9PT0gJ0Fycm93TGVmdCcgfHwga2V5ID09PSAnYScpIHtcbiAgICAgICAgdGhpcy5jdXJzb3JDb2wgPSBNYXRoLm1heCgwLCB0aGlzLmN1cnNvckNvbCAtIDEpO1xuICAgICAgICB0aGlzLnNjZW5lLnNldEhvdmVyQ2VsbCh7IHJvdzogdGhpcy5jdXJzb3JSb3csIGNvbDogdGhpcy5jdXJzb3JDb2wgfSwgdGhpcy5zZWxlY3RlZFRvb2wpO1xuICAgICAgICB0aGlzLnN5bmNXaW5kb3dTdGF0ZSgpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93UmlnaHQnIHx8IGtleSA9PT0gJ2QnKSB7XG4gICAgICAgIHRoaXMuY3Vyc29yQ29sID0gTWF0aC5taW4oNiwgdGhpcy5jdXJzb3JDb2wgKyAxKTtcbiAgICAgICAgdGhpcy5zY2VuZS5zZXRIb3ZlckNlbGwoeyByb3c6IHRoaXMuY3Vyc29yUm93LCBjb2w6IHRoaXMuY3Vyc29yQ29sIH0sIHRoaXMuc2VsZWN0ZWRUb29sKTtcbiAgICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdBcnJvd1VwJyB8fCBrZXkgPT09ICd3Jykge1xuICAgICAgICB0aGlzLmN1cnNvclJvdyA9IE1hdGgubWluKDcsIHRoaXMuY3Vyc29yUm93ICsgMSk7XG4gICAgICAgIHRoaXMuc2NlbmUuc2V0SG92ZXJDZWxsKHsgcm93OiB0aGlzLmN1cnNvclJvdywgY29sOiB0aGlzLmN1cnNvckNvbCB9LCB0aGlzLnNlbGVjdGVkVG9vbCk7XG4gICAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnQXJyb3dEb3duJyB8fCBrZXkgPT09ICdzJykge1xuICAgICAgICB0aGlzLmN1cnNvclJvdyA9IE1hdGgubWF4KDAsIHRoaXMuY3Vyc29yUm93IC0gMSk7XG4gICAgICAgIHRoaXMuc2NlbmUuc2V0SG92ZXJDZWxsKHsgcm93OiB0aGlzLmN1cnNvclJvdywgY29sOiB0aGlzLmN1cnNvckNvbCB9LCB0aGlzLnNlbGVjdGVkVG9vbCk7XG4gICAgICAgIHRoaXMuc3luY1dpbmRvd1N0YXRlKCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGtleSA9PT0gJ2UnKSB7XG4gICAgICAgIHRoaXMuYXBwbHlUb29sQXQodGhpcy5jdXJzb3JSb3csIHRoaXMuY3Vyc29yQ29sKTtcbiAgICAgICAgdGhpcy5zeW5jV2luZG93U3RhdGUoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcxJykgdGhpcy5zZXRUb29sKCdoZWF2eScpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICcyJykgdGhpcy5zZXRUb29sKCdtZWRpdW0nKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnMycpIHRoaXMuc2V0VG9vbCgnZHJhaW4nKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnNCcpIHRoaXMuc2V0VG9vbCgnY2Fwc3RvbmUnKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnNScgfHwgZS5rZXkgPT09ICdCYWNrc3BhY2UnKSB0aGlzLnNldFRvb2woJ2VyYXNlJyk7XG4gICAgICBlbHNlIGlmIChrZXkgPT09ICd2JykgdGhpcy50b2dnbGVDYW1lcmFNb2RlKCk7XG4gICAgICBlbHNlIGlmIChrZXkgPT09ICdwJykgdGhpcy50b2dnbGVQbHVtYigpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAnZicpIHRoaXMudG9nZ2xlVmVjdG9ycygpO1xuICAgICAgZWxzZSBpZiAoa2V5ID09PSAncicpIHRoaXMuY2xlYXJXYWxsKCk7XG4gICAgICBlbHNlIGlmIChlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBpZiAodGhpcy5yYWluVGVzdGluZykgdGhpcy5zdG9wUmFpblRlc3QoZmFsc2UpO1xuICAgICAgICBlbHNlIHRoaXMuc3RhcnRSYWluVGVzdCgpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBwZXJzaXN0UHJvZ3Jlc3MoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKFNBVkVfS0VZLCB0aGlzLnByb2dyZXNzKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRTdGF0ZVNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBzdGFnZSA9IHRoaXMuZ2V0U3RhZ2UoKTtcbiAgICBjb25zdCByYWluUHJvZ3Jlc3MgPSB0aGlzLnJhaW5UZXN0aW5nXG4gICAgICA/IE1hdGgubWluKDEsIHRoaXMucmFpbkVsYXBzZWQgLyBzdGFnZS5yYWluRHVyYXRpb25TZWMpXG4gICAgICA6IDA7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5wcm9ncmVzcy5jb21wbGV0ZWRTdGFnZXMubGVuZ3RoICogMTAwICsgdGhpcy5hbmFseXNpcy5zdGFiaWxpdHlTY29yZSxcbiAgICAgIGxpdmVzOiAzLFxuICAgICAgc3RhZ2VJZDogdGhpcy5zdGFnZUlkLFxuICAgICAgY2FtZXJhTW9kZTogdGhpcy5jYW1lcmFNb2RlLFxuICAgICAgc2VsZWN0ZWRUb29sOiB0aGlzLnNlbGVjdGVkVG9vbCxcbiAgICAgIGJsb2NrQ291bnQ6IHRoaXMuYW5hbHlzaXMuYmxvY2tDb3VudCxcbiAgICAgIHN0YWJpbGl0eTogdGhpcy5hbmFseXNpcy5zdGFiaWxpdHlTY29yZSxcbiAgICAgIGJhdHRlckFuZ2xlRGVnOiBNYXRoLnJvdW5kKHRoaXMuYW5hbHlzaXMuYmF0dGVyQW5nbGVEZWcgKiAxMCkgLyAxMCxcbiAgICAgIG1heENvdXJzZVJlYWNoZWQ6IHRoaXMuYW5hbHlzaXMubWF4Q291cnNlUmVhY2hlZCxcbiAgICAgIHJhaW5UZXN0aW5nOiB0aGlzLnJhaW5UZXN0aW5nLFxuICAgICAgcmFpblByb2dyZXNzOiBNYXRoLnJvdW5kKHJhaW5Qcm9ncmVzcyAqIDEwMCkgLyAxMDAsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgeDogdGhpcy5jdXJzb3JDb2wsXG4gICAgICAgIHk6IHRoaXMuY3Vyc29yUm93LFxuICAgICAgICB6OiB0aGlzLnNjZW5lLmdldENhbWVyYVBvc2l0aW9uKCkueixcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1dpbmRvd1N0YXRlKCk6IHZvaWQge1xuICAgIGlmICh3aW5kb3cuZ2FtZSkge1xuICAgICAgd2luZG93LmdhbWUuc3RhdGUgPSB0aGlzLmJ1aWxkU3RhdGVTbmFwc2hvdCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVnaXN0ZXJXaW5kb3dIYW5kbGUoKTogdm9pZCB7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZTogdGhpcy5idWlsZFN0YXRlU25hcHNob3QoKSxcbiAgICAgIHNpbTogKHNlY29uZHM6IG51bWJlcikgPT4ge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICAgIGNvbnN0IGR0ID0gMSAvIDYwO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnNjZW5lLnJlbmRlcigpO1xuICAgICAgfSxcbiAgICAgIHBhdXNlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gdHJ1ZTtcbiAgICAgIH0sXG4gICAgICByZXN1bWU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0sXG4gICAgICBsb2FkU3RhcnRlcldhbGw6ICgpID0+IHtcbiAgICAgICAgdGhpcy5sb2FkU3RhcnRlcldhbGwoKTtcbiAgICAgIH0sXG4gICAgICBzdGFydFJhaW5UZXN0OiAoKSA9PiB7XG4gICAgICAgIHRoaXMuc3RhcnRSYWluVGVzdCgpO1xuICAgICAgfSxcbiAgICAgIHNldENhbWVyYU1vZGU6IChtb2RlOiBDYW1lcmFNb2RlKSA9PiB7XG4gICAgICAgIHRoaXMuc2V0Q2FtZXJhTW9kZShtb2RlKTtcbiAgICAgIH0sXG4gICAgICBzZWxlY3RTdGFnZTogKGlkOiBudW1iZXIpID0+IHtcbiAgICAgICAgdGhpcy5zZWxlY3RTdGFnZShpZCk7XG4gICAgICB9LFxuICAgICAgZGlzbWlzc01vZGFsOiAoKSA9PiB7XG4gICAgICAgIHRoaXMudWkuY2xvc2VNb2RhbCgpO1xuICAgICAgfSxcbiAgICB9O1xuICB9XG59XG5cbm5ldyBHcmFuaXRlV2FsbEdhbWUoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEJsb2NrVHlwZSwgQ29uY2VwdERlZmluaXRpb24sIFN0YWdlQ29uZmlnIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHUklEX0NPTFMgPSA3O1xuZXhwb3J0IGNvbnN0IEdSSURfUk9XUyA9IDg7XG5cbmV4cG9ydCBjb25zdCBDT05DRVBUUzogUmVjb3JkPHN0cmluZywgQ29uY2VwdERlZmluaXRpb24+ID0ge1xuICBkcnlfc3RvbmU6IHtcbiAgICBpZDogJ2RyeV9zdG9uZScsXG4gICAga2lja2VyOiAnSGlzdG9yaWNhbCBBcmNoaXRlY3R1cmUgXHUyMDIyIEdyZWF0IEVuY2xvc3VyZScsXG4gICAgdGl0bGU6ICdEcnktU3RvbmUgTWFzb25yeSAoTm8gTW9ydGFyISknLFxuICAgIGJvZHk6XG4gICAgICAnVGhlIGJ1aWxkZXJzIG9mIEdyZWF0IFppbWJhYndlIGNvbnN0cnVjdGVkIHN3ZWVwaW5nIGdyYW5pdGUgd2FsbHMgdXAgdG8gMTEgbWV0ZXJzIHRhbGwgd2l0aG91dCB1c2luZyBhIHNpbmdsZSBkcm9wIG9mIGNlbWVudCBvciBtb3J0YXIuIEV2ZXJ5IHN0b25lIHN0YXlzIGxvY2tlZCBpbiBwbGFjZSB0aHJvdWdoIGdyYXZpdHksIGNhcmVmdWwgYmFsYW5jZSwgYW5kIHN0b25lLW9uLXN0b25lIGZyaWN0aW9uLicsXG4gICAgcGxhaW5Xb3JkczpcbiAgICAgICdJbWFnaW5lIHN0YWNraW5nIGZsYXQgYm9va3Mgb3Igd29vZGVuIGJsb2NrcyB3aXRob3V0IGdsdWUuIElmIHRoZSBiYXNlIGlzIHdpZGUgYW5kIGVhY2ggbGF5ZXIgc2l0cyBzb2xpZGx5IG9uIHRoZSBvbmUgYmVsb3csIGdyYXZpdHkgaG9sZHMgdGhlIHdob2xlIHN0YWNrIHN0ZWFkeSEnLFxuICB9LFxuICBiYXR0ZXJfYW5nbGU6IHtcbiAgICBpZDogJ2JhdHRlcl9hbmdsZScsXG4gICAga2lja2VyOiAnU3RydWN0dXJhbCBUb29sIFx1MjAyMiBQbHVtYiBMaW5lICYgQmF0dGVyIEdhdWdlJyxcbiAgICB0aXRsZTogJ0JhdHRlciBBbmdsZSAoU2xvcGluZyBJbndhcmQpJyxcbiAgICBib2R5OlxuICAgICAgJ0EgXCJiYXR0ZXJlZFwiIHdhbGwgaXMgd2lkZXIgYXQgdGhlIGJvdHRvbSBhbmQgZ2VudGx5IHN0ZXBzIGlud2FyZCBhcyBpdCByaXNlc1x1MjAxNHR5cGljYWxseSBhcm91bmQgNlx1MDBCMCB0byAxNFx1MDBCMC4gVGhpcyBsb3dlcnMgdGhlIHdhbGxcdTIwMTlzIGNlbnRlciBvZiBncmF2aXR5IGFuZCBkaXJlY3RzIHN0b25lIHdlaWdodCBzYWZlbHkgZG93biBpbnRvIHRoZSB3aWRlIGZvdW5kYXRpb24uJyxcbiAgICBwbGFpbldvcmRzOlxuICAgICAgJ0p1c3QgbGlrZSBhIG1vdW50YWluIG9yIGEgcHlyYW1pZCwgYSB3YWxsIHdpdGggYSB3aWRlIGJvdHRvbSBhbmQgbmFycm93ZXIgdG9wIGlzIG11Y2ggaGFyZGVyIHRvIHRpcCBvdmVyIHRoYW4gYSB0YWxsLCBza2lubnkgdG93ZXIuJyxcbiAgfSxcbiAgZm9yY2VfdmVjdG9yczoge1xuICAgIGlkOiAnZm9yY2VfdmVjdG9ycycsXG4gICAga2lja2VyOiAnU3RydWN0dXJhbCBUb29sIFx1MjAyMiBGb3JjZS1WZWN0b3IgSW5zcGVjdG9yJyxcbiAgICB0aXRsZTogJ0ZvcmNlIFZlY3RvcnMgJiBTdHJlc3MgR2xvdycsXG4gICAgYm9keTpcbiAgICAgICdBcnJvd3Mgb24geW91ciBibHVlcHJpbnQgc2hvdyBpbnZpc2libGUgZm9yY2VzIGluc2lkZSB0aGUgZ3Jhbml0ZTogR29sZCBhcnJvd3Mgc2hvdyBkb3dud2FyZCBXZWlnaHQgKEdyYXZpdHkpLCBSZWQtT3JhbmdlIGFycm93cyBzaG93IE91dHdhcmQgVGhydXN0IHRyeWluZyB0byBwdXNoIHN0b25lcyBhcGFydCwgYW5kIFRlYWwgYXJyb3dzIHNob3cgRnJpY3Rpb24gaG9sZGluZyBzdG9uZXMgdG9nZXRoZXIuIFN0b25lcyBnbG93aW5nIHNvZnQgcmVkIGFyZSB1bmRlciBkYW5nZXJvdXMgc3RyZXNzIScsXG4gICAgcGxhaW5Xb3JkczpcbiAgICAgICdUaGluayBvZiBhIHR1Zy1vZi13YXIgaW5zaWRlIHRoZSB3YWxsLiBGcmljdGlvbiBhbmQgd2VpZ2h0IHB1bGwgdG8ga2VlcCB0aGUgc3RvbmVzIHN0ZWFkeSwgd2hpbGUgbGVhbmluZyBvciBoZWF2eSB0b3BzIHB1c2ggdGhlbSBvdXR3YXJkLiBSZWQgZ2xvdyB3YXJucyB5b3Ugd2hlcmUgdGhlIHdhbGwgaXMgbG9zaW5nIHRoYXQgdHVnLW9mLXdhci4nLFxuICB9LFxuICBkcmFpbmFnZToge1xuICAgIGlkOiAnZHJhaW5hZ2UnLFxuICAgIGtpY2tlcjogJ1dlYXRoZXIgRW5naW5lZXJpbmcgXHUyMDIyIFNlYXNvbmFsIFJhaW4nLFxuICAgIHRpdGxlOiAnRHJhaW5hZ2UgQ2hhbm5lbHMgJiBXYXRlciBQcmVzc3VyZScsXG4gICAgYm9keTpcbiAgICAgICdEdXJpbmcgaGVhdnkgc2Vhc29uYWwgcmFpbnMgaW4gU291dGhlcm4gQWZyaWNhLCB3YXRlciBwb29scyBiZWhpbmQgc29saWQgZW5jbG9zdXJlIHdhbGxzLiBUcmFwcGVkIHdhdGVyIGNyZWF0ZXMgaHlkcm9zdGF0aWMgcHJlc3N1cmUgdGhhdCBwdXNoZXMgb3V0d2FyZCBhbmQgbWFrZXMgc3RvbmUgam9pbnRzIHNsaXBwZXJ5LiBQbGFjaW5nIERyYWluYWdlIENoYW5uZWwgYmxvY2tzIGxldHMgd2F0ZXIgc3RyZWFtIGhhcm1sZXNzbHkgdGhyb3VnaCB0aGUgd2FsbC4nLFxuICAgIHBsYWluV29yZHM6XG4gICAgICAnV2F0ZXIgaXMgaGVhdnkhIFdpdGhvdXQgbGl0dGxlIHR1bm5lbHMgKGRyYWluYWdlIGNoYW5uZWxzKSB0byBsZXQgcmFpbndhdGVyIGVzY2FwZSwgcG9vbGVkIHdhdGVyIHB1c2hlcyBvbiB0aGUgd2FsbCBsaWtlIGEgZ2lhbnQgY3Jvd2QgbGVhbmluZyBhZ2FpbnN0IGEgY2xvc2VkIGRvb3IuJyxcbiAgfSxcbiAgY2hldnJvbl9jYXBzdG9uZToge1xuICAgIGlkOiAnY2hldnJvbl9jYXBzdG9uZScsXG4gICAga2lja2VyOiAnTWFzdGVyd29yayBEZXRhaWwgXHUyMDIyIEdyZWF0IEVuY2xvc3VyZSBDcm93bicsXG4gICAgdGl0bGU6ICdMaWdodCBDYXBzdG9uZXMgJiBDaGV2cm9uIEZyaWV6ZScsXG4gICAgYm9keTpcbiAgICAgICdUaGUgdG9wIG9mIHRoZSBHcmVhdCBFbmNsb3N1cmUgaXMgY3Jvd25lZCB3aXRoIGRyZXNzZWQgZ3Jhbml0ZSBjYXBzdG9uZXMgYW5kIGFuIGljb25pYyB6aWd6YWcgQ2hldnJvbiBwYXR0ZXJuLiBLZWVwaW5nIHRoZSB0b3AgY291cnNlIGxpZ2h0ZXIgdGhhbiB0aGUgaGVhdnkgYmFzZSBsb3dlcnMgdGhlIGNlbnRlciBvZiBncmF2aXR5IHNvIHRoZSBtb251bWVudCBzdGFuZHMgZm9yIGNlbnR1cmllcy4nLFxuICAgIHBsYWluV29yZHM6XG4gICAgICAnUHV0IHlvdXIgaGVhdmllc3Qgc3RvbmVzIGF0IHRoZSBib3R0b20gYW5kIHlvdXIgbGlnaHRlc3Qgc3RvbmVzIG9uIHRvcFx1MjAxNGp1c3QgbGlrZSBwYWNraW5nIGEgc3R1cmR5IGJhY2twYWNrIHNvIGl0IG5ldmVyIHRpcHMgb3Zlci4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFNUQUdFUzogU3RhZ2VDb25maWdbXSA9IFtcbiAge1xuICAgIGlkOiAxLFxuICAgIG5hbWU6ICdTdGFnZSAxOiBUaGUgQmF0dGVyZWQgQmFzZScsXG4gICAgc2hvcnROYW1lOiAnMS4gQmF0dGVyZWQgQmFzZScsXG4gICAgdGFyZ2V0Q291cnNlczogNCxcbiAgICBtaW5TdGFiaWxpdHk6IDc1LFxuICAgIHJhaW5JbnRlbnNpdHk6IDAuMzIsXG4gICAgcmFpbkR1cmF0aW9uU2VjOiA0LjUsXG4gICAgdW5sb2NrZWRUb29sczogWydoZWF2eScsICdtZWRpdW0nLCAnY2Fwc3RvbmUnXSxcbiAgICBjb25jZXB0c1RvSW50cm9kdWNlOiBbJ2RyeV9zdG9uZScsICdiYXR0ZXJfYW5nbGUnXSxcbiAgICBvYmplY3RpdmVTdW1tYXJ5OiAnQnVpbGQgYSA0LWNvdXJzZSBiYXR0ZXJlZCB3YWxsICh3aWRlIEhlYXZ5IEJhc2UgdGFwZXJpbmcgdG8gQ2Fwc3RvbmVzKSBhbmQgcGFzcyBhIGxpZ2h0IHJhaW4gY2hlY2suJyxcbiAgICBtaW5EcmFpbnNSZWNvbW1lbmRlZDogMCxcbiAgfSxcbiAge1xuICAgIGlkOiAyLFxuICAgIG5hbWU6ICdTdGFnZSAyOiBGb3JjZSBWZWN0b3JzICYgQmFsYW5jZScsXG4gICAgc2hvcnROYW1lOiAnMi4gRm9yY2UgVmVjdG9ycycsXG4gICAgdGFyZ2V0Q291cnNlczogNSxcbiAgICBtaW5TdGFiaWxpdHk6IDgwLFxuICAgIHJhaW5JbnRlbnNpdHk6IDAuNDUsXG4gICAgcmFpbkR1cmF0aW9uU2VjOiA1LjAsXG4gICAgdW5sb2NrZWRUb29sczogWydoZWF2eScsICdtZWRpdW0nLCAnY2Fwc3RvbmUnXSxcbiAgICBhdXRvRW5hYmxlVmVjdG9yczogdHJ1ZSxcbiAgICBjb25jZXB0c1RvSW50cm9kdWNlOiBbJ2ZvcmNlX3ZlY3RvcnMnXSxcbiAgICBvYmplY3RpdmVTdW1tYXJ5OiAnUmVhY2ggNSBjb3Vyc2VzIHdpdGggPj04MCUgc3RhYmlsaXR5LiBVc2UgRm9yY2UtVmVjdG9yIGFycm93cyB0byBlbGltaW5hdGUgcmVkIHN0cmVzcyBnbG93LicsXG4gICAgbWluRHJhaW5zUmVjb21tZW5kZWQ6IDAsXG4gIH0sXG4gIHtcbiAgICBpZDogMyxcbiAgICBuYW1lOiAnU3RhZ2UgMzogU2Vhc29uYWwgUmFpbiAmIERyYWluYWdlJyxcbiAgICBzaG9ydE5hbWU6ICczLiBSYWluICYgRHJhaW5zJyxcbiAgICB0YXJnZXRDb3Vyc2VzOiA2LFxuICAgIG1pblN0YWJpbGl0eTogODAsXG4gICAgcmFpbkludGVuc2l0eTogMC44NSxcbiAgICByYWluRHVyYXRpb25TZWM6IDYuMCxcbiAgICB1bmxvY2tlZFRvb2xzOiBbJ2hlYXZ5JywgJ21lZGl1bScsICdkcmFpbicsICdjYXBzdG9uZSddLFxuICAgIGF1dG9FbmFibGVWZWN0b3JzOiB0cnVlLFxuICAgIGNvbmNlcHRzVG9JbnRyb2R1Y2U6IFsnZHJhaW5hZ2UnXSxcbiAgICBvYmplY3RpdmVTdW1tYXJ5OiAnQnVpbGQgYSA2LWNvdXJzZSBlbmNsb3N1cmUgd2l0aCBEcmFpbmFnZSBDaGFubmVscyB0byBzdXJ2aXZlIGEgaGVhdnkgc2Vhc29uYWwgbW9uc29vbiEnLFxuICAgIG1pbkRyYWluc1JlY29tbWVuZGVkOiAyLFxuICB9LFxuICB7XG4gICAgaWQ6IDQsXG4gICAgbmFtZTogJ1N0YWdlIDQ6IEdyZWF0IEVuY2xvc3VyZSBNYXN0ZXJ3b3JrJyxcbiAgICBzaG9ydE5hbWU6ICc0LiBNYXN0ZXJ3b3JrJyxcbiAgICB0YXJnZXRDb3Vyc2VzOiA3LFxuICAgIG1pblN0YWJpbGl0eTogODUsXG4gICAgcmFpbkludGVuc2l0eTogMS4wLFxuICAgIHJhaW5EdXJhdGlvblNlYzogNi41LFxuICAgIHVubG9ja2VkVG9vbHM6IFsnaGVhdnknLCAnbWVkaXVtJywgJ2RyYWluJywgJ2NhcHN0b25lJ10sXG4gICAgYXV0b0VuYWJsZVZlY3RvcnM6IHRydWUsXG4gICAgY29uY2VwdHNUb0ludHJvZHVjZTogWydjaGV2cm9uX2NhcHN0b25lJ10sXG4gICAgb2JqZWN0aXZlU3VtbWFyeTogJ0NvbnN0cnVjdCBhIDctY291cnNlIGhpZ2ggY3VydmluZyBtb251bWVudCAoPj04NSUgc3RhYmlsaXR5KSB0aGF0IHN1cnZpdmVzIGEgdG9ycmVudGlhbCBzdG9ybSEnLFxuICAgIG1pbkRyYWluc1JlY29tbWVuZGVkOiAzLFxuICB9LFxuICB7XG4gICAgaWQ6IDUsXG4gICAgbmFtZTogJ1NhbmRib3g6IE1hc3RlciBNYXNvbiBDb3VydHlhcmQnLFxuICAgIHNob3J0TmFtZTogJ1NhbmRib3gnLFxuICAgIHRhcmdldENvdXJzZXM6IDgsXG4gICAgbWluU3RhYmlsaXR5OiA3MCxcbiAgICByYWluSW50ZW5zaXR5OiAwLjksXG4gICAgcmFpbkR1cmF0aW9uU2VjOiA2LjAsXG4gICAgdW5sb2NrZWRUb29sczogWydoZWF2eScsICdtZWRpdW0nLCAnZHJhaW4nLCAnY2Fwc3RvbmUnXSxcbiAgICBhdXRvRW5hYmxlVmVjdG9yczogdHJ1ZSxcbiAgICBjb25jZXB0c1RvSW50cm9kdWNlOiBbXSxcbiAgICBvYmplY3RpdmVTdW1tYXJ5OiAnRXhwZXJpbWVudCBmcmVlbHkgdXAgdG8gOCBjb3Vyc2VzIHRhbGwgd2l0aCBhbGwgZ3Jhbml0ZSBzdG9uZXMsIGZvcmNlIHZlY3RvcnMsIGFuZCBzdG9ybSB0ZXN0cy4nLFxuICAgIG1pbkRyYWluc1JlY29tbWVuZGVkOiAyLFxuICB9LFxuXTtcblxuZXhwb3J0IGludGVyZmFjZSBUdXRvcmlhbFN0ZXAge1xuICBpZDogc3RyaW5nO1xuICB0YWc6IHN0cmluZztcbiAgdGV4dDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgVFVUT1JJQUxfU1RFUFM6IFR1dG9yaWFsU3RlcFtdID0gW1xuICB7XG4gICAgaWQ6ICdiYXNlJyxcbiAgICB0YWc6ICdTdGVwIDEgb2YgNCBcdTIwMjIgRm91bmRhdGlvbicsXG4gICAgdGV4dDogJ1RhcCBvciBjbGljayBhdCBsZWFzdCA0IGNlbGxzIGFsb25nIHRoZSBib3R0b20gcm93IChDb3Vyc2UgMSkgdG8gbGF5IGEgd2lkZSBIZWF2eSBCYXNlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JhdHRlcicsXG4gICAgdGFnOiAnU3RlcCAyIG9mIDQgXHUyMDIyIEJhdHRlcmVkIFNsb3BlJyxcbiAgICB0ZXh0OiAnU3dpdGNoIHRvIE1lZGl1bSBTdG9uZSBhbmQgYnVpbGQgQ291cnNlcyAyXHUyMDEzNCwgc3RlcHBpbmcgaW53YXJkIHNvIHRoZSB3YWxsIHRhcGVycyB1cHdhcmQgbGlrZSBhIGdlbnRsZSBzbG9wZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdvcmJpdCcsXG4gICAgdGFnOiAnU3RlcCAzIG9mIDQgXHUyMDIyIDNEIEJsdWVwcmludCcsXG4gICAgdGV4dDogJ1RhcCBcIk9yYml0IDNEXCIgKG9yIHByZXNzIFYpIHRvIHNwaW4gYXJvdW5kIHlvdXIgY3VydmluZyBncmFuaXRlIGVuY2xvc3VyZSwgdGhlbiBzd2l0Y2ggYmFjayB0byBTaWRlIFZpZXcuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAncmFpbicsXG4gICAgdGFnOiAnU3RlcCA0IG9mIDQgXHUyMDIyIFdlYXRoZXIgVGVzdCcsXG4gICAgdGV4dDogJ1RhcCBcIlJ1biBSYWluIFRlc3RcIiAob3IgcHJlc3MgU3BhY2UpIHRvIHRlc3Qgd2hldGhlciB5b3VyIGRyeS1zdG9uZSB3YWxsIGhvbGRzIGFnYWluc3Qgc2Vhc29uYWwgcmFpbiEnLFxuICB9LFxuXTtcblxuLyoqIEJ1aWxkcyBhIGNsZWFuLCBzdHJ1Y3R1cmFsbHkgc291bmQgc3RhcnRlciB3YWxsIGZvciBhIGdpdmVuIHN0YWdlIChvciBzaG93Y2FzZSkuICovXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRTdGFydGVyQmx1ZXByaW50KHN0YWdlSWQ6IG51bWJlcik6IChCbG9ja1R5cGUgfCBudWxsKVtdW10ge1xuICBjb25zdCBncmlkOiAoQmxvY2tUeXBlIHwgbnVsbClbXVtdID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogR1JJRF9ST1dTIH0sICgpID0+XG4gICAgQXJyYXkuZnJvbSh7IGxlbmd0aDogR1JJRF9DT0xTIH0sICgpID0+IG51bGwpLFxuICApO1xuXG4gIGlmIChzdGFnZUlkID09PSAxKSB7XG4gICAgLy8gNC1jb3Vyc2UgYmF0dGVyZWQgd2FsbFxuICAgIGNvbnN0IHJvd3M6IFtudW1iZXIsIG51bWJlciwgQmxvY2tUeXBlXVtdID0gW1xuICAgICAgWzAsIDEsICdoZWF2eSddLCBbMCwgMiwgJ2hlYXZ5J10sIFswLCAzLCAnaGVhdnknXSwgWzAsIDQsICdoZWF2eSddLCBbMCwgNSwgJ2hlYXZ5J10sXG4gICAgICBbMSwgMSwgJ2hlYXZ5J10sIFsxLCAyLCAnaGVhdnknXSwgWzEsIDMsICdoZWF2eSddLCBbMSwgNCwgJ2hlYXZ5J10sXG4gICAgICBbMiwgMiwgJ21lZGl1bSddLCBbMiwgMywgJ21lZGl1bSddLCBbMiwgNCwgJ21lZGl1bSddLFxuICAgICAgWzMsIDIsICdjYXBzdG9uZSddLCBbMywgMywgJ2NhcHN0b25lJ10sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IFtyLCBjLCB0XSBvZiByb3dzKSBncmlkW3JdW2NdID0gdDtcbiAgICByZXR1cm4gZ3JpZDtcbiAgfVxuXG4gIGlmIChzdGFnZUlkID09PSAyKSB7XG4gICAgY29uc3Qgcm93czogW251bWJlciwgbnVtYmVyLCBCbG9ja1R5cGVdW10gPSBbXG4gICAgICBbMCwgMSwgJ2hlYXZ5J10sIFswLCAyLCAnaGVhdnknXSwgWzAsIDMsICdoZWF2eSddLCBbMCwgNCwgJ2hlYXZ5J10sIFswLCA1LCAnaGVhdnknXSxcbiAgICAgIFsxLCAxLCAnaGVhdnknXSwgWzEsIDIsICdoZWF2eSddLCBbMSwgMywgJ2hlYXZ5J10sIFsxLCA0LCAnaGVhdnknXSwgWzEsIDUsICdoZWF2eSddLFxuICAgICAgWzIsIDEsICdtZWRpdW0nXSwgWzIsIDIsICdtZWRpdW0nXSwgWzIsIDMsICdtZWRpdW0nXSwgWzIsIDQsICdtZWRpdW0nXSxcbiAgICAgIFszLCAyLCAnbWVkaXVtJ10sIFszLCAzLCAnbWVkaXVtJ10sIFszLCA0LCAnbWVkaXVtJ10sXG4gICAgICBbNCwgMiwgJ2NhcHN0b25lJ10sIFs0LCAzLCAnY2Fwc3RvbmUnXSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgW3IsIGMsIHRdIG9mIHJvd3MpIGdyaWRbcl1bY10gPSB0O1xuICAgIHJldHVybiBncmlkO1xuICB9XG5cbiAgaWYgKHN0YWdlSWQgPT09IDMpIHtcbiAgICBjb25zdCByb3dzOiBbbnVtYmVyLCBudW1iZXIsIEJsb2NrVHlwZV1bXSA9IFtcbiAgICAgIFswLCAwLCAnaGVhdnknXSwgWzAsIDEsICdoZWF2eSddLCBbMCwgMiwgJ2hlYXZ5J10sIFswLCAzLCAnaGVhdnknXSwgWzAsIDQsICdoZWF2eSddLCBbMCwgNSwgJ2hlYXZ5J10sXG4gICAgICBbMSwgMSwgJ2RyYWluJ10sIFsxLCAyLCAnaGVhdnknXSwgWzEsIDMsICdoZWF2eSddLCBbMSwgNCwgJ2hlYXZ5J10sIFsxLCA1LCAnZHJhaW4nXSxcbiAgICAgIFsyLCAxLCAnbWVkaXVtJ10sIFsyLCAyLCAnbWVkaXVtJ10sIFsyLCAzLCAnbWVkaXVtJ10sIFsyLCA0LCAnbWVkaXVtJ10sXG4gICAgICBbMywgMSwgJ2RyYWluJ10sIFszLCAyLCAnbWVkaXVtJ10sIFszLCAzLCAnbWVkaXVtJ10sIFszLCA0LCAnZHJhaW4nXSxcbiAgICAgIFs0LCAyLCAnbWVkaXVtJ10sIFs0LCAzLCAnbWVkaXVtJ10sXG4gICAgICBbNSwgMiwgJ2NhcHN0b25lJ10sIFs1LCAzLCAnY2Fwc3RvbmUnXSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgW3IsIGMsIHRdIG9mIHJvd3MpIGdyaWRbcl1bY10gPSB0O1xuICAgIHJldHVybiBncmlkO1xuICB9XG5cbiAgLy8gU3RhZ2UgNCAmIFNhbmRib3ggJiBUaXRsZSBTaG93Y2FzZTogbW9udW1lbnRhbCA3LWNvdXJzZSBHcmVhdCBFbmNsb3N1cmUgd2FsbFxuICBjb25zdCByb3dzOiBbbnVtYmVyLCBudW1iZXIsIEJsb2NrVHlwZV1bXSA9IFtcbiAgICBbMCwgMCwgJ2hlYXZ5J10sIFswLCAxLCAnaGVhdnknXSwgWzAsIDIsICdoZWF2eSddLCBbMCwgMywgJ2hlYXZ5J10sIFswLCA0LCAnaGVhdnknXSwgWzAsIDUsICdoZWF2eSddLCBbMCwgNiwgJ2hlYXZ5J10sXG4gICAgWzEsIDAsICdoZWF2eSddLCBbMSwgMSwgJ2RyYWluJ10sIFsxLCAyLCAnaGVhdnknXSwgWzEsIDMsICdoZWF2eSddLCBbMSwgNCwgJ2hlYXZ5J10sIFsxLCA1LCAnZHJhaW4nXSxcbiAgICBbMiwgMSwgJ21lZGl1bSddLCBbMiwgMiwgJ21lZGl1bSddLCBbMiwgMywgJ21lZGl1bSddLCBbMiwgNCwgJ21lZGl1bSddLCBbMiwgNSwgJ21lZGl1bSddLFxuICAgIFszLCAxLCAnbWVkaXVtJ10sIFszLCAyLCAnZHJhaW4nXSwgWzMsIDMsICdtZWRpdW0nXSwgWzMsIDQsICdtZWRpdW0nXSxcbiAgICBbNCwgMiwgJ21lZGl1bSddLCBbNCwgMywgJ21lZGl1bSddLCBbNCwgNCwgJ21lZGl1bSddLFxuICAgIFs1LCAyLCAnbWVkaXVtJ10sIFs1LCAzLCAnbWVkaXVtJ10sXG4gICAgWzYsIDIsICdjYXBzdG9uZSddLCBbNiwgMywgJ2NhcHN0b25lJ10sXG4gIF07XG4gIGZvciAoY29uc3QgW3IsIGMsIHRdIG9mIHJvd3MpIGdyaWRbcl1bY10gPSB0O1xuICByZXR1cm4gZ3JpZDtcbn1cbiIsICJleHBvcnQgdHlwZSBCbG9ja1R5cGUgPSAnaGVhdnknIHwgJ21lZGl1bScgfCAnZHJhaW4nIHwgJ2NhcHN0b25lJztcbmV4cG9ydCB0eXBlIFRvb2xNb2RlID0gQmxvY2tUeXBlIHwgJ2VyYXNlJztcbmV4cG9ydCB0eXBlIENhbWVyYU1vZGUgPSAnc2lkZScgfCAnb3JiaXQnO1xuZXhwb3J0IHR5cGUgR2FtZVNjcmVlbiA9ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInO1xuXG5leHBvcnQgaW50ZXJmYWNlIEJsb2NrUHJvcHMge1xuICBpZDogQmxvY2tUeXBlO1xuICBsYWJlbDogc3RyaW5nO1xuICBtYXNzOiBudW1iZXI7XG4gIGZyaWN0aW9uOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG4gIGRlc2NyaXB0aW9uOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBCTE9DS19DQVRBTE9HOiBSZWNvcmQ8QmxvY2tUeXBlLCBCbG9ja1Byb3BzPiA9IHtcbiAgaGVhdnk6IHtcbiAgICBpZDogJ2hlYXZ5JyxcbiAgICBsYWJlbDogJ0hlYXZ5IEJhc2UgR3Jhbml0ZScsXG4gICAgbWFzczogMy4wLFxuICAgIGZyaWN0aW9uOiAwLjc4LFxuICAgIGNvbG9yOiAweGEzOTU4MixcbiAgICBkZXNjcmlwdGlvbjogJ0RlbnNlIGZvdW5kYXRpb24gYmxvY2tzIHRoYXQgYW5jaG9yIHRoZSBsb3dlciB3YWxsIGFuZCByZXNpc3Qgc2xpZGluZy4nLFxuICB9LFxuICBtZWRpdW06IHtcbiAgICBpZDogJ21lZGl1bScsXG4gICAgbGFiZWw6ICdNZWRpdW0gQ291cnNlZCBTdG9uZScsXG4gICAgbWFzczogMS44LFxuICAgIGZyaWN0aW9uOiAwLjcyLFxuICAgIGNvbG9yOiAweGMyYjI5YixcbiAgICBkZXNjcmlwdGlvbjogJ1VuaWZvcm0gY2xlZnQgZ3Jhbml0ZSBsYWlkIGluIHN0YWdnZXJlZCBob3Jpem9udGFsIGNvdXJzZXMuJyxcbiAgfSxcbiAgZHJhaW46IHtcbiAgICBpZDogJ2RyYWluJyxcbiAgICBsYWJlbDogJ0RyYWluYWdlIENoYW5uZWwnLFxuICAgIG1hc3M6IDEuMjUsXG4gICAgZnJpY3Rpb246IDAuNTYsXG4gICAgY29sb3I6IDB4N2VhMWFiLFxuICAgIGRlc2NyaXB0aW9uOiAnQ2FydmVkIHN0b25lIHdlZXAtaG9sZSBjaGFubmVsIHRoYXQgdmVudHMgdHJhcHBlZCByYWlud2F0ZXIgc2FmZWx5LicsXG4gIH0sXG4gIGNhcHN0b25lOiB7XG4gICAgaWQ6ICdjYXBzdG9uZScsXG4gICAgbGFiZWw6ICdDaGV2cm9uIENhcHN0b25lJyxcbiAgICBtYXNzOiAxLjAsXG4gICAgZnJpY3Rpb246IDAuNjgsXG4gICAgY29sb3I6IDB4ZGZkMGI0LFxuICAgIGRlc2NyaXB0aW9uOiAnTGlnaHRlciBkcmVzc2VkIGdyYW5pdGUgY3Jvd24gc3RvbmUgd2l0aCBkZWNvcmF0aXZlIGNoZXZyb24gZnJpZXplLicsXG4gIH0sXG59O1xuXG5leHBvcnQgaW50ZXJmYWNlIEJsb2NrU3RhdGljcyB7XG4gIHJvdzogbnVtYmVyO1xuICBjb2w6IG51bWJlcjtcbiAgdHlwZTogQmxvY2tUeXBlO1xuICBzdHJlc3M6IG51bWJlcjsgICAgICAgIC8vIDAuLjEuNSsgKD4wLjU1IHNvZnQgcmVkIGdsb3csID4xLjAgZmFpbHVyZSlcbiAgZ3Jhdml0eUZvcmNlOiBudW1iZXI7ICAvLyBkb3dud2FyZCBsb2FkIGNhcnJpZWRcbiAgb3V0d2FyZFRocnVzdDogbnVtYmVyOyAvLyBvdXR3YXJkIGxhdGVyYWwgcHVzaCAoZnJvbSBiYXR0ZXIgbGVhbiArIHdhdGVyKVxuICBmcmljdGlvbkZvcmNlOiBudW1iZXI7IC8vIHJlc2lzdGluZyBmcmljdGlvblxuICB3YXRlclByZXNzdXJlOiBudW1iZXI7IC8vIGxvY2FsIGh5ZHJvc3RhdGljIHByZXNzdXJlIGJlaGluZCB0aGlzIHJvd1xuICBzdXBwb3J0ZWQ6IGJvb2xlYW47XG4gIHRvcEhlYXZ5OiBib29sZWFuO1xuICBmYWlsZWQ6IGJvb2xlYW47XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgV2FsbEFuYWx5c2lzIHtcbiAgYmxvY2tzOiBCbG9ja1N0YXRpY3NbXTtcbiAgYmxvY2tNYXA6IE1hcDxzdHJpbmcsIEJsb2NrU3RhdGljcz47XG4gIGJsb2NrQ291bnQ6IG51bWJlcjtcbiAgbWF4Q291cnNlUmVhY2hlZDogbnVtYmVyOyAvLyAxLWluZGV4ZWQgaGVpZ2h0IHJlYWNoZWRcbiAgYmFzZVdpZHRoOiBudW1iZXI7XG4gIHRvcFdpZHRoOiBudW1iZXI7XG4gIGJhdHRlckFuZ2xlRGVnOiBudW1iZXI7ICAgLy8gYXZlcmFnZSBpbndhcmQgc2xvcGUgYW5nbGUgaW4gZGVncmVlc1xuICBjb2dYOiBudW1iZXI7ICAgICAgICAgICAgIC8vIGNlbnRlciBvZiBncmF2aXR5IFggaW4gZ3JpZCBjb2x1bW5zXG4gIGNvZ1k6IG51bWJlcjsgICAgICAgICAgICAgLy8gY2VudGVyIG9mIGdyYXZpdHkgWSBpbiBncmlkIHJvd3NcbiAgc3RhYmlsaXR5U2NvcmU6IG51bWJlcjsgICAvLyAwLi4xMDBcbiAgbWF4U3RyZXNzOiBudW1iZXI7XG4gIGRyYWluQ291bnQ6IG51bWJlcjtcbiAgd2F0ZXJMZXZlbFJvd3M6IG51bWJlcjsgICAvLyBoZWlnaHQgb2YgcG9vbGVkIHdhdGVyIGJlaGluZCB3YWxsIGR1cmluZyByYWluXG4gIGZhaWxlZENvdW50OiBudW1iZXI7XG4gIGFkdmlzb3JNZXNzYWdlOiBzdHJpbmc7XG4gIGFkdmlzb3JUb25lOiAnaW5mbycgfCAnZ29vZCcgfCAnZGFuZ2VyJztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDb25jZXB0RGVmaW5pdGlvbiB7XG4gIGlkOiBzdHJpbmc7XG4gIGtpY2tlcjogc3RyaW5nO1xuICB0aXRsZTogc3RyaW5nO1xuICBib2R5OiBzdHJpbmc7XG4gIHBsYWluV29yZHM6IHN0cmluZztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBTdGFnZUNvbmZpZyB7XG4gIGlkOiBudW1iZXI7XG4gIG5hbWU6IHN0cmluZztcbiAgc2hvcnROYW1lOiBzdHJpbmc7XG4gIHRhcmdldENvdXJzZXM6IG51bWJlcjtcbiAgbWluU3RhYmlsaXR5OiBudW1iZXI7XG4gIHJhaW5JbnRlbnNpdHk6IG51bWJlcjsgLy8gMC4zNSB0byAxLjBcbiAgcmFpbkR1cmF0aW9uU2VjOiBudW1iZXI7XG4gIHVubG9ja2VkVG9vbHM6IEJsb2NrVHlwZVtdO1xuICBhdXRvRW5hYmxlVmVjdG9ycz86IGJvb2xlYW47XG4gIGNvbmNlcHRzVG9JbnRyb2R1Y2U6IHN0cmluZ1tdO1xuICBvYmplY3RpdmVTdW1tYXJ5OiBzdHJpbmc7XG4gIG1pbkRyYWluc1JlY29tbWVuZGVkOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2F2ZVByb2dyZXNzIHtcbiAgc2NoZW1hVmVyc2lvbjogbnVtYmVyO1xuICBjdXJyZW50U3RhZ2VJZDogbnVtYmVyO1xuICBjb21wbGV0ZWRTdGFnZXM6IG51bWJlcltdO1xuICBzZWVuQ29uY2VwdHM6IHN0cmluZ1tdO1xuICB0dXRvcmlhbERvbmU6IGJvb2xlYW47XG4gIGJlc3RTdGFiaWxpdHlCeVN0YWdlOiBSZWNvcmQ8bnVtYmVyLCBudW1iZXI+O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgc2NyZWVuOiBHYW1lU2NyZWVuO1xuICBzY29yZTogbnVtYmVyO1xuICBsaXZlczogbnVtYmVyO1xuICBzdGFnZUlkOiBudW1iZXI7XG4gIGNhbWVyYU1vZGU6IENhbWVyYU1vZGU7XG4gIHNlbGVjdGVkVG9vbDogVG9vbE1vZGU7XG4gIGJsb2NrQ291bnQ6IG51bWJlcjtcbiAgc3RhYmlsaXR5OiBudW1iZXI7XG4gIGJhdHRlckFuZ2xlRGVnOiBudW1iZXI7XG4gIG1heENvdXJzZVJlYWNoZWQ6IG51bWJlcjtcbiAgcmFpblRlc3Rpbmc6IGJvb2xlYW47XG4gIHJhaW5Qcm9ncmVzczogbnVtYmVyO1xuICBwbGF5ZXI6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHo6IG51bWJlciB9O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVIYW5kbGUge1xuICBzdGF0ZTogR2FtZVN0YXRlU25hcHNob3Q7XG4gIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkO1xuICBwYXVzZSgpOiB2b2lkO1xuICByZXN1bWUoKTogdm9pZDtcbiAgbG9hZFN0YXJ0ZXJXYWxsKCk6IHZvaWQ7XG4gIHN0YXJ0UmFpblRlc3QoKTogdm9pZDtcbiAgc2V0Q2FtZXJhTW9kZShtb2RlOiBDYW1lcmFNb2RlKTogdm9pZDtcbiAgc2VsZWN0U3RhZ2Uoc3RhZ2VJZDogbnVtYmVyKTogdm9pZDtcbiAgZGlzbWlzc01vZGFsKCk6IHZvaWQ7XG59XG5cbmRlY2xhcmUgZ2xvYmFsIHtcbiAgaW50ZXJmYWNlIFdpbmRvdyB7XG4gICAgZ2FtZT86IEdhbWVIYW5kbGU7XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBCTE9DS19DQVRBTE9HLFxuICB0eXBlIEJsb2NrU3RhdGljcyxcbiAgdHlwZSBCbG9ja1R5cGUsXG4gIHR5cGUgU3RhZ2VDb25maWcsXG4gIHR5cGUgV2FsbEFuYWx5c2lzLFxufSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEdSSURfQ09MUywgR1JJRF9ST1dTIH0gZnJvbSAnLi9zdGFnZXMnO1xuXG5leHBvcnQgZnVuY3Rpb24gY2VsbEtleShyb3c6IG51bWJlciwgY29sOiBudW1iZXIpOiBzdHJpbmcge1xuICByZXR1cm4gYCR7cm93fSwke2NvbH1gO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlRW1wdHlHcmlkKCk6IChCbG9ja1R5cGUgfCBudWxsKVtdW10ge1xuICByZXR1cm4gQXJyYXkuZnJvbSh7IGxlbmd0aDogR1JJRF9ST1dTIH0sICgpID0+XG4gICAgQXJyYXkuZnJvbSh7IGxlbmd0aDogR1JJRF9DT0xTIH0sICgpID0+IG51bGwpLFxuICApO1xufVxuXG4vKipcbiAqIFB1cmUgc3RydWN0dXJhbCBzdGF0aWNzIHNvbHZlciBmb3IgYSBtb3J0YXJsZXNzIGJhdHRlcmVkIGdyYW5pdGUgd2FsbC5cbiAqIEV2YWx1YXRlcyB3ZWlnaHQgZGlzdHJpYnV0aW9uLCBiYXR0ZXIgYW5nbGUsIGNlbnRlciBvZiBncmF2aXR5LCBvdmVyaGFuZyBzdXBwb3J0LFxuICogdG9wLWhlYXZ5IHN0YWNraW5nLCBhbmQgaHlkcm9zdGF0aWMgd2F0ZXIgcHJlc3N1cmUgZnJvbSBzZWFzb25hbCByYWluLlxuICovXG5leHBvcnQgZnVuY3Rpb24gYW5hbHl6ZVdhbGwoXG4gIGdyaWQ6IChCbG9ja1R5cGUgfCBudWxsKVtdW10sXG4gIHJhaW5JbnRlbnNpdHk6IG51bWJlcixcbiAgc3RhZ2U6IFN0YWdlQ29uZmlnLFxuKTogV2FsbEFuYWx5c2lzIHtcbiAgY29uc3QgYmxvY2tzOiBCbG9ja1N0YXRpY3NbXSA9IFtdO1xuICBjb25zdCBibG9ja01hcCA9IG5ldyBNYXA8c3RyaW5nLCBCbG9ja1N0YXRpY3M+KCk7XG5cbiAgbGV0IHRvdGFsTWFzcyA9IDA7XG4gIGxldCB3ZWlnaHRlZFggPSAwO1xuICBsZXQgd2VpZ2h0ZWRZID0gMDtcbiAgbGV0IG1heENvdXJzZVJlYWNoZWQgPSAwO1xuICBsZXQgZHJhaW5Db3VudCA9IDA7XG5cbiAgLy8gUm93IGV4dGVudHMgKG1pbkNvbCwgbWF4Q29sLCBjb3VudCwgZHJhaW5zKVxuICBjb25zdCByb3dTdGF0cyA9IEFycmF5LmZyb20oeyBsZW5ndGg6IEdSSURfUk9XUyB9LCAoKSA9PiAoe1xuICAgIG1pbkNvbDogR1JJRF9DT0xTLFxuICAgIG1heENvbDogLTEsXG4gICAgY291bnQ6IDAsXG4gICAgZHJhaW5zOiAwLFxuICAgIG1hc3M6IDAsXG4gIH0pKTtcblxuICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgY29uc3QgdCA9IGdyaWRbcl1bY107XG4gICAgICBpZiAoIXQpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcHJvcHMgPSBCTE9DS19DQVRBTE9HW3RdO1xuICAgICAgcm93U3RhdHNbcl0ubWluQ29sID0gTWF0aC5taW4ocm93U3RhdHNbcl0ubWluQ29sLCBjKTtcbiAgICAgIHJvd1N0YXRzW3JdLm1heENvbCA9IE1hdGgubWF4KHJvd1N0YXRzW3JdLm1heENvbCwgYyk7XG4gICAgICByb3dTdGF0c1tyXS5jb3VudCsrO1xuICAgICAgcm93U3RhdHNbcl0ubWFzcyArPSBwcm9wcy5tYXNzO1xuICAgICAgaWYgKHQgPT09ICdkcmFpbicpIHtcbiAgICAgICAgcm93U3RhdHNbcl0uZHJhaW5zKys7XG4gICAgICAgIGRyYWluQ291bnQrKztcbiAgICAgIH1cbiAgICAgIHRvdGFsTWFzcyArPSBwcm9wcy5tYXNzO1xuICAgICAgd2VpZ2h0ZWRYICs9IChjICsgMC41KSAqIHByb3BzLm1hc3M7XG4gICAgICB3ZWlnaHRlZFkgKz0gKHIgKyAwLjUpICogcHJvcHMubWFzcztcbiAgICAgIGlmIChyICsgMSA+IG1heENvdXJzZVJlYWNoZWQpIG1heENvdXJzZVJlYWNoZWQgPSByICsgMTtcbiAgICB9XG4gIH1cblxuICBpZiAodG90YWxNYXNzID09PSAwKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGJsb2NrcyxcbiAgICAgIGJsb2NrTWFwLFxuICAgICAgYmxvY2tDb3VudDogMCxcbiAgICAgIG1heENvdXJzZVJlYWNoZWQ6IDAsXG4gICAgICBiYXNlV2lkdGg6IDAsXG4gICAgICB0b3BXaWR0aDogMCxcbiAgICAgIGJhdHRlckFuZ2xlRGVnOiAwLFxuICAgICAgY29nWDogR1JJRF9DT0xTICogMC41LFxuICAgICAgY29nWTogMCxcbiAgICAgIHN0YWJpbGl0eVNjb3JlOiAxMDAsXG4gICAgICBtYXhTdHJlc3M6IDAsXG4gICAgICBkcmFpbkNvdW50OiAwLFxuICAgICAgd2F0ZXJMZXZlbFJvd3M6IDAsXG4gICAgICBmYWlsZWRDb3VudDogMCxcbiAgICAgIGFkdmlzb3JNZXNzYWdlOlxuICAgICAgICAnU3RhcnQgYnkgbGF5aW5nIGEgd2lkZSByb3cgb2YgSGVhdnkgQmFzZSBncmFuaXRlIGFsb25nIENvdXJzZSAxIChib3R0b20gcm93KSB0byBhbmNob3IgeW91ciBlbmNsb3N1cmUuJyxcbiAgICAgIGFkdmlzb3JUb25lOiAnaW5mbycsXG4gICAgfTtcbiAgfVxuXG4gIGNvbnN0IGNvZ1ggPSB3ZWlnaHRlZFggLyB0b3RhbE1hc3M7XG4gIGNvbnN0IGNvZ1kgPSB3ZWlnaHRlZFkgLyB0b3RhbE1hc3M7XG4gIGNvbnN0IGJhc2VSb3cgPSByb3dTdGF0c1swXTtcbiAgY29uc3QgYmFzZVdpZHRoID0gYmFzZVJvdy5jb3VudCA+IDAgPyBiYXNlUm93Lm1heENvbCAtIGJhc2VSb3cubWluQ29sICsgMSA6IDA7XG4gIGNvbnN0IHRvcFJvd0lkeCA9IE1hdGgubWF4KDAsIG1heENvdXJzZVJlYWNoZWQgLSAxKTtcbiAgY29uc3QgdG9wUm93ID0gcm93U3RhdHNbdG9wUm93SWR4XTtcbiAgY29uc3QgdG9wV2lkdGggPSB0b3BSb3cuY291bnQgPiAwID8gdG9wUm93Lm1heENvbCAtIHRvcFJvdy5taW5Db2wgKyAxIDogMDtcblxuICAvLyBDb21wdXRlIGF2ZXJhZ2UgYmF0dGVyIHNsb3BlIGFuZ2xlIChkZWdyZWVzIGlud2FyZCBmcm9tIHZlcnRpY2FsKVxuICAvLyBDZWxsIGFzcGVjdDogZWFjaCBjb3Vyc2UgaGVpZ2h0ID0gMC42OG0sIGNvbCB3aWR0aCA9IDAuODJtXG4gIGxldCBiYXR0ZXJBbmdsZURlZyA9IDA7XG4gIGlmIChtYXhDb3Vyc2VSZWFjaGVkID49IDIgJiYgYmFzZVJvdy5jb3VudCA+IDAgJiYgdG9wUm93LmNvdW50ID4gMCkge1xuICAgIGNvbnN0IGhlaWdodFNwYW4gPSAobWF4Q291cnNlUmVhY2hlZCAtIDEpICogMC42ODtcbiAgICBjb25zdCB3aWR0aERlbHRhID0gKGJhc2VXaWR0aCAtIHRvcFdpZHRoKSAqIDAuODIgKiAwLjU7XG4gICAgYmF0dGVyQW5nbGVEZWcgPSBNYXRoLmF0YW4yKHdpZHRoRGVsdGEsIGhlaWdodFNwYW4pICogKDE4MCAvIE1hdGguUEkpO1xuICB9XG5cbiAgLy8gV2F0ZXIgbGV2ZWwgYmVoaW5kIGlubmVyIGZhY2UgZHVyaW5nIHJhaW5cbiAgY29uc3QgZWZmZWN0aXZlRHJhaW5SZWxpZWYgPSBNYXRoLm1pbigwLjg2LCBkcmFpbkNvdW50ICogMC4yOCk7XG4gIGNvbnN0IHdhdGVyTGV2ZWxSb3dzID1cbiAgICByYWluSW50ZW5zaXR5ID4gMFxuICAgICAgPyBNYXRoLm1pbihtYXhDb3Vyc2VSZWFjaGVkLCBtYXhDb3Vyc2VSZWFjaGVkICogcmFpbkludGVuc2l0eSAqICgxLjAgLSBlZmZlY3RpdmVEcmFpblJlbGllZiAqIDAuNzIpKVxuICAgICAgOiAwO1xuXG4gIC8vIENvbXB1dGUgY3VtdWxhdGl2ZSBsb2FkIGZyb20gdG9wIGRvd24gcGVyIGNvbHVtblxuICBjb25zdCBjb2x1bW5Mb2FkQWJvdmU6IG51bWJlcltdW10gPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiBHUklEX1JPV1MgfSwgKCkgPT5cbiAgICBBcnJheS5mcm9tKHsgbGVuZ3RoOiBHUklEX0NPTFMgfSwgKCkgPT4gMCksXG4gICk7XG4gIGZvciAobGV0IHIgPSBHUklEX1JPV1MgLSAxOyByID49IDA7IHItLSkge1xuICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgIGNvbnN0IHQgPSBncmlkW3JdW2NdO1xuICAgICAgaWYgKCF0KSBjb250aW51ZTtcbiAgICAgIGxldCBhYm92ZSA9IDA7XG4gICAgICBpZiAociArIDEgPCBHUklEX1JPV1MpIHtcbiAgICAgICAgLy8gTG9hZCBzcHJlYWRzIHNsaWdodGx5IHRvIG5laWdoYm9yaW5nIHN0b25lcyBiZWxvdyAoY291cnNlZCBtYXNvbnJ5IGFyY2hpbmcpXG4gICAgICAgIGNvbnN0IGRpcmVjdCA9IGdyaWRbciArIDFdW2NdID8gQkxPQ0tfQ0FUQUxPR1tncmlkW3IgKyAxXVtjXSFdLm1hc3MgKyBjb2x1bW5Mb2FkQWJvdmVbciArIDFdW2NdIDogMDtcbiAgICAgICAgY29uc3QgbGVmdCA9IGMgPiAwICYmIGdyaWRbciArIDFdW2MgLSAxXSA/IChCTE9DS19DQVRBTE9HW2dyaWRbciArIDFdW2MgLSAxXSFdLm1hc3MgKyBjb2x1bW5Mb2FkQWJvdmVbciArIDFdW2MgLSAxXSkgKiAwLjIyIDogMDtcbiAgICAgICAgY29uc3QgcmlnaHQgPSBjICsgMSA8IEdSSURfQ09MUyAmJiBncmlkW3IgKyAxXVtjICsgMV0gPyAoQkxPQ0tfQ0FUQUxPR1tncmlkW3IgKyAxXVtjICsgMV0hXS5tYXNzICsgY29sdW1uTG9hZEFib3ZlW3IgKyAxXVtjICsgMV0pICogMC4yMiA6IDA7XG4gICAgICAgIGFib3ZlID0gZGlyZWN0ICogMC43MiArIGxlZnQgKyByaWdodDtcbiAgICAgIH1cbiAgICAgIGNvbHVtbkxvYWRBYm92ZVtyXVtjXSA9IGFib3ZlO1xuICAgIH1cbiAgfVxuXG4gIC8vIEJhc2UgY2VudGVyICYga2VybiAobWlkZGxlIHRoaXJkKSBlY2NlbnRyaWNpdHkgY2hlY2tcbiAgY29uc3QgYmFzZUNlbnRlciA9IGJhc2VSb3cuY291bnQgPiAwID8gKGJhc2VSb3cubWluQ29sICsgYmFzZVJvdy5tYXhDb2wgKyAxKSAqIDAuNSA6IEdSSURfQ09MUyAqIDAuNTtcbiAgY29uc3QgZWNjZW50cmljaXR5ID0gYmFzZVdpZHRoID4gMCA/IE1hdGguYWJzKGNvZ1ggLSBiYXNlQ2VudGVyKSAvIChiYXNlV2lkdGggKiAwLjUpIDogMS4wO1xuXG4gIC8vIEhlaWdodC10by1iYXNlIHNsZW5kZXJuZXNzIHJhdGlvIChpZGVhbCA8PSAxLjU1IGZvciBkcnktc3RvbmUgZ3Jhbml0ZSlcbiAgY29uc3Qgc2xlbmRlcm5lc3MgPSBiYXNlV2lkdGggPiAwID8gbWF4Q291cnNlUmVhY2hlZCAvIGJhc2VXaWR0aCA6IDQuMDtcbiAgY29uc3QgY29nSGVpZ2h0UmF0aW8gPSBtYXhDb3Vyc2VSZWFjaGVkID4gMCA/IGNvZ1kgLyBtYXhDb3Vyc2VSZWFjaGVkIDogMC41O1xuXG4gIGxldCBtYXhTdHJlc3MgPSAwO1xuICBsZXQgdG90YWxTdHJlc3MgPSAwO1xuICBsZXQgZmFpbGVkQ291bnQgPSAwO1xuICBsZXQgb3ZlcmhhbmdDb3VudCA9IDA7XG4gIGxldCB0b3BIZWF2eUNvdW50ID0gMDtcbiAgbGV0IHdhdGVyT3ZlcmxvYWRDb3VudCA9IDA7XG4gIGxldCB2ZXJ0aWNhbFBlbmFsdHlDb3VudCA9IDA7XG5cbiAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgIC8vIENoZWNrIGxvY2FsIGRyYWluYWdlIHJlbGllZiBmb3IgdGhpcyBjb3Vyc2UgYW5kIG5laWdoYm9yc1xuICAgIGNvbnN0IGxvY2FsRHJhaW5zID1cbiAgICAgIHJvd1N0YXRzW3JdLmRyYWlucyArXG4gICAgICAociA+IDAgPyByb3dTdGF0c1tyIC0gMV0uZHJhaW5zICogMC42NSA6IDApICtcbiAgICAgIChyICsgMSA8IEdSSURfUk9XUyA/IHJvd1N0YXRzW3IgKyAxXS5kcmFpbnMgKiAwLjQ1IDogMCk7XG4gICAgY29uc3QgbG9jYWxEcmFpbkZhY3RvciA9IE1hdGgubWF4KDAuMTQsIDEuMCAtIGxvY2FsRHJhaW5zICogMC40Mik7XG5cbiAgICAvLyBIeWRyb3N0YXRpYyBwcmVzc3VyZSBpbmNyZWFzZXMgd2l0aCBkZXB0aCBiZWxvdyB3YXRlckxldmVsUm93c1xuICAgIGNvbnN0IGRlcHRoQmVsb3dXYXRlciA9IE1hdGgubWF4KDAsIHdhdGVyTGV2ZWxSb3dzIC0gcik7XG4gICAgY29uc3QgY291cnNlV2F0ZXJQcmVzc3VyZSA9XG4gICAgICByYWluSW50ZW5zaXR5ID4gMCA/IGRlcHRoQmVsb3dXYXRlciAqIDAuNTIgKiByYWluSW50ZW5zaXR5ICogbG9jYWxEcmFpbkZhY3RvciA6IDA7XG5cbiAgICAvLyBDaGVjayBpZiB0aGlzIGNvdXJzZSB3aWRlbnMgb3V0d2FyZCBjb21wYXJlZCB0byB0aGUgY291cnNlIGJlbG93IChuZWdhdGl2ZSBiYXR0ZXIgLyBvdmVyaGFuZylcbiAgICBjb25zdCByb3dCZWxvdyA9IHIgPiAwID8gcm93U3RhdHNbciAtIDFdIDogbnVsbDtcbiAgICBjb25zdCBpc1Jvd1dpZGVyVGhhbkJlbG93ID1cbiAgICAgIHJvd0JlbG93ICE9PSBudWxsICYmIHJvd0JlbG93LmNvdW50ID4gMCAmJiByb3dTdGF0c1tyXS5jb3VudCA+IHJvd0JlbG93LmNvdW50O1xuXG4gICAgLy8gQ2hlY2sgaWYgYW4gZW50aXJlIGNvdXJzZSBpcyBPTkxZIGRyYWluIGJsb2NrcyAod2Vha2VucyBzaGVhciBjb250aW51aXR5KVxuICAgIGNvbnN0IGFsbERyYWluc1JvdyA9IHJvd1N0YXRzW3JdLmNvdW50ID4gMCAmJiByb3dTdGF0c1tyXS5kcmFpbnMgPT09IHJvd1N0YXRzW3JdLmNvdW50O1xuXG4gICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgY29uc3QgdCA9IGdyaWRbcl1bY107XG4gICAgICBpZiAoIXQpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBwcm9wcyA9IEJMT0NLX0NBVEFMT0dbdF07XG4gICAgICBjb25zdCBiZWxvd0NlbnRlciA9IHIgPT09IDAgPyB0cnVlIDogZ3JpZFtyIC0gMV1bY10gIT09IG51bGw7XG4gICAgICBjb25zdCBiZWxvd0xlZnQgPSByID09PSAwID8gdHJ1ZSA6IGMgPiAwICYmIGdyaWRbciAtIDFdW2MgLSAxXSAhPT0gbnVsbDtcbiAgICAgIGNvbnN0IGJlbG93UmlnaHQgPSByID09PSAwID8gdHJ1ZSA6IGMgKyAxIDwgR1JJRF9DT0xTICYmIGdyaWRbciAtIDFdW2MgKyAxXSAhPT0gbnVsbDtcbiAgICAgIGNvbnN0IHN1cHBvcnRlZCA9IGJlbG93Q2VudGVyIHx8IChiZWxvd0xlZnQgJiYgYmVsb3dSaWdodCk7XG5cbiAgICAgIC8vIENoZWNrIHRvcC1oZWF2eTogaGVhdnkgc3RvbmUgcGxhY2VkIG9uIHVwcGVyIGhhbGYgb3IgZGlyZWN0bHkgb24gYSBtdWNoIGxpZ2h0ZXIgc3RvbmVcbiAgICAgIGNvbnN0IGJsb2NrQmVsb3cgPSByID4gMCA/IGdyaWRbciAtIDFdW2NdIDogbnVsbDtcbiAgICAgIGNvbnN0IGxpZ2h0ZXJCZWxvdyA9XG4gICAgICAgIGJsb2NrQmVsb3cgIT09IG51bGwgJiYgQkxPQ0tfQ0FUQUxPR1tibG9ja0JlbG93XS5tYXNzIDwgcHJvcHMubWFzcyAtIDAuNTtcbiAgICAgIGNvbnN0IGhlYXZ5VXBIaWdoID0gdCA9PT0gJ2hlYXZ5JyAmJiByID49IE1hdGgubWF4KDMsIE1hdGguZmxvb3Ioc3RhZ2UudGFyZ2V0Q291cnNlcyAqIDAuNjUpKTtcbiAgICAgIGNvbnN0IHRvcEhlYXZ5ID0gbGlnaHRlckJlbG93IHx8IGhlYXZ5VXBIaWdoO1xuICAgICAgaWYgKHRvcEhlYXZ5KSB0b3BIZWF2eUNvdW50Kys7XG5cbiAgICAgIC8vIEdyYXZpdHkgbG9hZFxuICAgICAgY29uc3QgZ3Jhdml0eUZvcmNlID0gcHJvcHMubWFzcyArIGNvbHVtbkxvYWRBYm92ZVtyXVtjXTtcblxuICAgICAgLy8gSW50ZXJsb2NraW5nIGJvbnVzIGlmIGZsYW5rZWQgYnkgbmVpZ2hib3JzIG9uIHRoZSBzYW1lIGNvdXJzZVxuICAgICAgY29uc3QgaGFzTGVmdCA9IGMgPiAwICYmIGdyaWRbcl1bYyAtIDFdICE9PSBudWxsO1xuICAgICAgY29uc3QgaGFzUmlnaHQgPSBjICsgMSA8IEdSSURfQ09MUyAmJiBncmlkW3JdW2MgKyAxXSAhPT0gbnVsbDtcbiAgICAgIGNvbnN0IGludGVybG9ja0JvbnVzID0gKGhhc0xlZnQgPyAwLjEyIDogMCkgKyAoaGFzUmlnaHQgPyAwLjEyIDogMCk7XG5cbiAgICAgIC8vIEZyaWN0aW9uIHJlc2lzdGFuY2UgKHJlZHVjZWQgc2xpZ2h0bHkgaWYgc2F0dXJhdGVkIHdpdGggdHJhcHBlZCB3YXRlcilcbiAgICAgIGNvbnN0IHNhdHVyYXRpb25QZW5hbHR5ID0gTWF0aC5taW4oMC40NSwgY291cnNlV2F0ZXJQcmVzc3VyZSAqIDAuMjIpO1xuICAgICAgY29uc3QgZnJpY3Rpb25Db2VmZiA9IE1hdGgubWF4KDAuMjUsIHByb3BzLmZyaWN0aW9uICsgaW50ZXJsb2NrQm9udXMgLSBzYXR1cmF0aW9uUGVuYWx0eSk7XG4gICAgICBjb25zdCBmcmljdGlvbkZvcmNlID0gZ3Jhdml0eUZvcmNlICogZnJpY3Rpb25Db2VmZjtcblxuICAgICAgLy8gT3V0d2FyZCB0aHJ1c3Q6XG4gICAgICAvLyAxLiBCYXNlIGxhdGVyYWwgc29pbC9tYXNvbnJ5IHRocnVzdCBwcm9wb3J0aW9uYWwgdG8gbG9hZCAmIHBvb3IgYmF0dGVyXG4gICAgICBsZXQgYmF0dGVyRmFjdG9yID0gMC4yNjtcbiAgICAgIGlmIChtYXhDb3Vyc2VSZWFjaGVkID49IDMpIHtcbiAgICAgICAgaWYgKGJhdHRlckFuZ2xlRGVnIDwgMi4wKSB7XG4gICAgICAgICAgLy8gVG9vIHZlcnRpY2FsIG9yIGludmVydGVkIVxuICAgICAgICAgIGJhdHRlckZhY3RvciA9IDAuNjIgKyBNYXRoLm1heCgwLCAtYmF0dGVyQW5nbGVEZWcpICogMC4wNjtcbiAgICAgICAgICBpZiAociA+PSAxKSB2ZXJ0aWNhbFBlbmFsdHlDb3VudCsrO1xuICAgICAgICB9IGVsc2UgaWYgKGJhdHRlckFuZ2xlRGVnIDwgNS4wKSB7XG4gICAgICAgICAgYmF0dGVyRmFjdG9yID0gMC40MjtcbiAgICAgICAgfSBlbHNlIGlmIChiYXR0ZXJBbmdsZURlZyA8PSAxOC4wKSB7XG4gICAgICAgICAgYmF0dGVyRmFjdG9yID0gMC4yMDsgLy8gSWRlYWwgR3JlYXQgWmltYmFid2UgYmF0dGVyZWQgem9uZVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGJhdHRlckZhY3RvciA9IDAuMjQ7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgLy8gT3V0ZXIgZWRnZSBibG9ja3MgZXhwZXJpZW5jZSBtb3JlIG91dHdhcmQgdGlwcGluZyB0aHJ1c3RcbiAgICAgIGNvbnN0IGlzRWRnZSA9ICFoYXNMZWZ0IHx8ICFoYXNSaWdodDtcbiAgICAgIGNvbnN0IGVkZ2VNdWx0aXBsaWVyID0gaXNFZGdlID8gMS4xOCA6IDAuODg7XG5cbiAgICAgIGxldCBvdXR3YXJkVGhydXN0ID1cbiAgICAgICAgZ3Jhdml0eUZvcmNlICogYmF0dGVyRmFjdG9yICogZWRnZU11bHRpcGxpZXIgK1xuICAgICAgICBjb3Vyc2VXYXRlclByZXNzdXJlICogKGMgPT09IHJvd1N0YXRzW3JdLm1heENvbCA/IDEuODUgOiAxLjM1KTtcblxuICAgICAgLy8gRWNjZW50cmljaXR5IC8gbGVhbmluZyBtb21lbnRcbiAgICAgIGlmIChlY2NlbnRyaWNpdHkgPiAwLjM1KSB7XG4gICAgICAgIG91dHdhcmRUaHJ1c3QgKz0gZ3Jhdml0eUZvcmNlICogKGVjY2VudHJpY2l0eSAtIDAuMzUpICogMC45NTtcbiAgICAgIH1cblxuICAgICAgLy8gU2xlbmRlcm5lc3MgcGVuYWx0eSBpZiB0YWxsIGFuZCBza2lubnlcbiAgICAgIGlmIChzbGVuZGVybmVzcyA+IDEuNzUgJiYgbWF4Q291cnNlUmVhY2hlZCA+PSAzKSB7XG4gICAgICAgIG91dHdhcmRUaHJ1c3QgKz0gZ3Jhdml0eUZvcmNlICogKHNsZW5kZXJuZXNzIC0gMS43NSkgKiAwLjM4O1xuICAgICAgfVxuXG4gICAgICAvLyBUb3AtaGVhdnkgcGVuYWx0eVxuICAgICAgaWYgKHRvcEhlYXZ5KSB7XG4gICAgICAgIG91dHdhcmRUaHJ1c3QgKz0gMS40NTtcbiAgICAgIH1cbiAgICAgIGlmIChjb2dIZWlnaHRSYXRpbyA+IDAuNDggJiYgbWF4Q291cnNlUmVhY2hlZCA+PSA0KSB7XG4gICAgICAgIG91dHdhcmRUaHJ1c3QgKz0gKGNvZ0hlaWdodFJhdGlvIC0gMC40OCkgKiAzLjg7XG4gICAgICB9XG5cbiAgICAgIC8vIEludmVydGVkIG92ZXJoYW5nIG9yIHVuc3VwcG9ydGVkIGJsb2NrXG4gICAgICBsZXQgc3RyZXNzID0gZnJpY3Rpb25Gb3JjZSA+IDAuMDEgPyBvdXR3YXJkVGhydXN0IC8gKGZyaWN0aW9uRm9yY2UgKiAxLjE1KSA6IDEuNDtcblxuICAgICAgaWYgKCFzdXBwb3J0ZWQpIHtcbiAgICAgICAgc3RyZXNzID0gTWF0aC5tYXgoc3RyZXNzLCAxLjI1KTtcbiAgICAgICAgb3ZlcmhhbmdDb3VudCsrO1xuICAgICAgfSBlbHNlIGlmIChpc1Jvd1dpZGVyVGhhbkJlbG93ICYmIGlzRWRnZSkge1xuICAgICAgICBzdHJlc3MgKz0gMC4zODtcbiAgICAgICAgb3ZlcmhhbmdDb3VudCsrO1xuICAgICAgfVxuXG4gICAgICBpZiAoYWxsRHJhaW5zUm93ICYmIHIgPCBtYXhDb3Vyc2VSZWFjaGVkIC0gMSkge1xuICAgICAgICBzdHJlc3MgKz0gMC4zMjtcbiAgICAgIH1cblxuICAgICAgLy8gV2F0ZXIgb3ZlcmxvYWQgZmxhZyBmb3IgYWR2aXNvclxuICAgICAgaWYgKGNvdXJzZVdhdGVyUHJlc3N1cmUgPiAwLjU1ICYmIHN0cmVzcyA+IDAuNzIpIHtcbiAgICAgICAgd2F0ZXJPdmVybG9hZENvdW50Kys7XG4gICAgICB9XG5cbiAgICAgIHN0cmVzcyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEuNiwgc3RyZXNzKSk7XG4gICAgICBjb25zdCBmYWlsZWQgPSBzdHJlc3MgPj0gMS4wO1xuICAgICAgaWYgKGZhaWxlZCkgZmFpbGVkQ291bnQrKztcbiAgICAgIGlmIChzdHJlc3MgPiBtYXhTdHJlc3MpIG1heFN0cmVzcyA9IHN0cmVzcztcbiAgICAgIHRvdGFsU3RyZXNzICs9IHN0cmVzcztcblxuICAgICAgY29uc3Qgc3RhdDogQmxvY2tTdGF0aWNzID0ge1xuICAgICAgICByb3c6IHIsXG4gICAgICAgIGNvbDogYyxcbiAgICAgICAgdHlwZTogdCxcbiAgICAgICAgc3RyZXNzLFxuICAgICAgICBncmF2aXR5Rm9yY2UsXG4gICAgICAgIG91dHdhcmRUaHJ1c3QsXG4gICAgICAgIGZyaWN0aW9uRm9yY2UsXG4gICAgICAgIHdhdGVyUHJlc3N1cmU6IGNvdXJzZVdhdGVyUHJlc3N1cmUsXG4gICAgICAgIHN1cHBvcnRlZCxcbiAgICAgICAgdG9wSGVhdnksXG4gICAgICAgIGZhaWxlZCxcbiAgICAgIH07XG4gICAgICBibG9ja3MucHVzaChzdGF0KTtcbiAgICAgIGJsb2NrTWFwLnNldChjZWxsS2V5KHIsIGMpLCBzdGF0KTtcbiAgICB9XG4gIH1cblxuICBjb25zdCBhdmdTdHJlc3MgPSB0b3RhbFN0cmVzcyAvIE1hdGgubWF4KDEsIGJsb2Nrcy5sZW5ndGgpO1xuICAvLyBTdGFiaWxpdHkgc2NvcmU6IDEwMCB3aGVuIGF2Z1N0cmVzcyA8PSAwLjM1IGFuZCBtYXhTdHJlc3MgPD0gMC41NTsgZHJvcHMgc2hhcnBseSBhcyBzdHJlc3MgYXBwcm9hY2hlcyAxLjBcbiAgbGV0IHN0YWJpbGl0eVNjb3JlID0gMTAwIC0gTWF0aC5tYXgoMCwgYXZnU3RyZXNzIC0gMC4yOCkgKiA3OCAtIE1hdGgubWF4KDAsIG1heFN0cmVzcyAtIDAuNTUpICogNTg7XG4gIGlmIChmYWlsZWRDb3VudCA+IDApIHtcbiAgICBzdGFiaWxpdHlTY29yZSA9IE1hdGgubWluKHN0YWJpbGl0eVNjb3JlLCBNYXRoLm1heCg4LCA1MiAtIGZhaWxlZENvdW50ICogMTApKTtcbiAgfVxuICBzdGFiaWxpdHlTY29yZSA9IE1hdGgucm91bmQoTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBzdGFiaWxpdHlTY29yZSkpKTtcblxuICAvLyBNYXN0ZXIgQWR2aXNvciBkaWFnbm9zdGljIG1lc3NhZ2UgKHBsYWluIEstMTIgbGFuZ3VhZ2UhKVxuICBsZXQgYWR2aXNvck1lc3NhZ2UgPSAnJztcbiAgbGV0IGFkdmlzb3JUb25lOiAnaW5mbycgfCAnZ29vZCcgfCAnZGFuZ2VyJyA9ICdpbmZvJztcblxuICBpZiAob3ZlcmhhbmdDb3VudCA+IDApIHtcbiAgICBhZHZpc29yTWVzc2FnZSA9XG4gICAgICAnVW5zdXBwb3J0ZWQgc3RvbmUgb3ZlcmhhbmchIFdpdGhvdXQgbW9ydGFyLCBldmVyeSBzdG9uZSBuZWVkcyBzb2xpZCBncmFuaXRlIGRpcmVjdGx5IGJlbmVhdGggaXQgb3IgaXQgd2lsbCB0aXAuJztcbiAgICBhZHZpc29yVG9uZSA9ICdkYW5nZXInO1xuICB9IGVsc2UgaWYgKHdhdGVyT3ZlcmxvYWRDb3VudCA+IDApIHtcbiAgICBhZHZpc29yTWVzc2FnZSA9XG4gICAgICAnUmFpbndhdGVyIHByZXNzdXJlIGlzIHB1c2hpbmcgeW91ciBzdG9uZXMgb3V0d2FyZCEgUGxhY2UgRHJhaW5hZ2UgQ2hhbm5lbCBibG9ja3MgaW4gdGhlIGxvd2VyIGNvdXJzZXMgdG8gbGV0IHdhdGVyIGVzY2FwZS4nO1xuICAgIGFkdmlzb3JUb25lID0gJ2Rhbmdlcic7XG4gIH0gZWxzZSBpZiAodG9wSGVhdnlDb3VudCA+IDApIHtcbiAgICBhZHZpc29yTWVzc2FnZSA9XG4gICAgICAnWW91ciB3YWxsIGlzIHRvcC1oZWF2eSEgS2VlcCBIZWF2eSBCYXNlIHN0b25lcyBvbiB0aGUgYm90dG9tIGNvdXJzZXMgYW5kIHVzZSBsaWdodGVyIE1lZGl1bSBvciBDYXBzdG9uZXMgdXAgaGlnaC4nO1xuICAgIGFkdmlzb3JUb25lID0gJ2Rhbmdlcic7XG4gIH0gZWxzZSBpZiAodmVydGljYWxQZW5hbHR5Q291bnQgPiAwIHx8IChtYXhDb3Vyc2VSZWFjaGVkID49IDMgJiYgYmF0dGVyQW5nbGVEZWcgPCA0LjUpKSB7XG4gICAgYWR2aXNvck1lc3NhZ2UgPVxuICAgICAgJ1lvdXIgd2FsbCBzaWRlcyBhcmUgdG9vIHZlcnRpY2FsISBXaWRlbiB0aGUgYmFzZSBhbmQgc3RlcCBpbndhcmQgZWFjaCBjb3Vyc2UgZm9yIGEgNlx1MDBCMFx1MjAxMzE0XHUwMEIwIGJhdHRlcmVkIHNsb3BlLic7XG4gICAgYWR2aXNvclRvbmUgPSAnZGFuZ2VyJztcbiAgfSBlbHNlIGlmIChlY2NlbnRyaWNpdHkgPiAwLjM4ICYmIG1heENvdXJzZVJlYWNoZWQgPj0gMikge1xuICAgIGFkdmlzb3JNZXNzYWdlID1cbiAgICAgICdZb3VyIHdhbGwgbGVhbnMgdG9vIGZhciB0byBvbmUgc2lkZSEgQ2VudGVyIHVwcGVyIGNvdXJzZXMgb3ZlciB0aGUgbWlkZGxlIG9mIHlvdXIgZm91bmRhdGlvbi4nO1xuICAgIGFkdmlzb3JUb25lID0gJ2Rhbmdlcic7XG4gIH0gZWxzZSBpZiAobWF4Q291cnNlUmVhY2hlZCA8IHN0YWdlLnRhcmdldENvdXJzZXMpIHtcbiAgICBjb25zdCByZW1haW5pbmcgPSBzdGFnZS50YXJnZXRDb3Vyc2VzIC0gbWF4Q291cnNlUmVhY2hlZDtcbiAgICBpZiAoc3RhZ2UubWluRHJhaW5zUmVjb21tZW5kZWQgPiAwICYmIGRyYWluQ291bnQgPCBzdGFnZS5taW5EcmFpbnNSZWNvbW1lbmRlZCAmJiBtYXhDb3Vyc2VSZWFjaGVkID49IDIpIHtcbiAgICAgIGFkdmlzb3JNZXNzYWdlID0gYEdvb2QgZm91bmRhdGlvbiEgUmVtZW1iZXIgdG8gYWRkIGF0IGxlYXN0ICR7c3RhZ2UubWluRHJhaW5zUmVjb21tZW5kZWR9IERyYWluYWdlIENoYW5uZWxzIGJlZm9yZSBydW5uaW5nIHRoZSBoZWF2eSByYWluIHRlc3QuYDtcbiAgICAgIGFkdmlzb3JUb25lID0gJ2luZm8nO1xuICAgIH0gZWxzZSB7XG4gICAgICBhZHZpc29yTWVzc2FnZSA9IGBTb2xpZCBtYXNvbnJ5IHNvIGZhciAoJHtzdGFiaWxpdHlTY29yZX0lIHN0YWJpbGl0eSkuIEJ1aWxkICR7cmVtYWluaW5nfSBtb3JlICR7cmVtYWluaW5nID09PSAxID8gJ2NvdXJzZScgOiAnY291cnNlcyd9IHVwd2FyZCB3aGlsZSB0YXBlcmluZyBpbndhcmQuYDtcbiAgICAgIGFkdmlzb3JUb25lID0gJ2luZm8nO1xuICAgIH1cbiAgfSBlbHNlIGlmIChzdGFnZS5taW5EcmFpbnNSZWNvbW1lbmRlZCA+IDAgJiYgZHJhaW5Db3VudCA8IHN0YWdlLm1pbkRyYWluc1JlY29tbWVuZGVkKSB7XG4gICAgYWR2aXNvck1lc3NhZ2UgPSBgVGFyZ2V0IGhlaWdodCByZWFjaGVkLCBidXQgaGVhdnkgcmFpbiB3aWxsIHRyYXAgd2F0ZXIgYmVoaW5kIHRoZSB3YWxsISBTd2FwIGluICR7c3RhZ2UubWluRHJhaW5zUmVjb21tZW5kZWQgLSBkcmFpbkNvdW50fSBtb3JlIERyYWluYWdlIENoYW5uZWwocykuYDtcbiAgICBhZHZpc29yVG9uZSA9ICdkYW5nZXInO1xuICB9IGVsc2UgaWYgKHN0YWJpbGl0eVNjb3JlID49IHN0YWdlLm1pblN0YWJpbGl0eSkge1xuICAgIGFkdmlzb3JNZXNzYWdlID0gYEV4Y2VsbGVudCBkcnktc3RvbmUgYmFsYW5jZSAoJHtzdGFiaWxpdHlTY29yZX0lIHN0YWJpbGl0eSwgJHtiYXR0ZXJBbmdsZURlZy50b0ZpeGVkKDEpfVx1MDBCMCBiYXR0ZXIpISBQcmVzcyBcIlJ1biBSYWluIFRlc3RcIiB0byB0ZXN0IHlvdXIgZW5jbG9zdXJlLmA7XG4gICAgYWR2aXNvclRvbmUgPSAnZ29vZCc7XG4gIH0gZWxzZSB7XG4gICAgYWR2aXNvck1lc3NhZ2UgPSBgU3RhYmlsaXR5IGlzICR7c3RhYmlsaXR5U2NvcmV9JSAoZ29hbDogJHtzdGFnZS5taW5TdGFiaWxpdHl9JSkuIFdpZGVuIHRoZSBiYXNlIG9yIHJlcGxhY2UgZ2xvd2luZyByZWQgc3RvbmVzIHRvIHN0cmVuZ3RoZW4gdGhlIHdhbGwuYDtcbiAgICBhZHZpc29yVG9uZSA9ICdkYW5nZXInO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBibG9ja3MsXG4gICAgYmxvY2tNYXAsXG4gICAgYmxvY2tDb3VudDogYmxvY2tzLmxlbmd0aCxcbiAgICBtYXhDb3Vyc2VSZWFjaGVkLFxuICAgIGJhc2VXaWR0aCxcbiAgICB0b3BXaWR0aCxcbiAgICBiYXR0ZXJBbmdsZURlZyxcbiAgICBjb2dYLFxuICAgIGNvZ1ksXG4gICAgc3RhYmlsaXR5U2NvcmUsXG4gICAgbWF4U3RyZXNzLFxuICAgIGRyYWluQ291bnQsXG4gICAgd2F0ZXJMZXZlbFJvd3MsXG4gICAgZmFpbGVkQ291bnQsXG4gICAgYWR2aXNvck1lc3NhZ2UsXG4gICAgYWR2aXNvclRvbmUsXG4gIH07XG59XG4iLCAiaW1wb3J0ICogYXMgVEhSRUUgZnJvbSAndGhyZWUnO1xuaW1wb3J0IHsgT3JiaXRDb250cm9scyB9IGZyb20gJ3RocmVlL2FkZG9ucy9jb250cm9scy9PcmJpdENvbnRyb2xzLmpzJztcbmltcG9ydCB7XG4gIEJMT0NLX0NBVEFMT0csXG4gIHR5cGUgQmxvY2tUeXBlLFxuICB0eXBlIENhbWVyYU1vZGUsXG4gIHR5cGUgVG9vbE1vZGUsXG4gIHR5cGUgV2FsbEFuYWx5c2lzLFxufSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEdSSURfQ09MUywgR1JJRF9ST1dTIH0gZnJvbSAnLi9zdGFnZXMnO1xuaW1wb3J0IHsgY2VsbEtleSB9IGZyb20gJy4vc3RhdGljcyc7XG5pbXBvcnQgeyB3YXJtdXBTaGFkZXJzIH0gZnJvbSAnLi9zaGFkZXJXYXJtdXAnO1xuXG5leHBvcnQgY29uc3QgQ0VMTF9XID0gMC44MjtcbmV4cG9ydCBjb25zdCBDRUxMX0ggPSAwLjY4O1xuY29uc3QgQVJDX0NFTlRFUl9YID0gLTExLjU7XG5jb25zdCBBUkNfU1BBTl9SQUQgPSAxLjA2OyAvLyB+NjEgZGVncmVlcyBzd2VlcGluZyBjdXJ2ZVxuY29uc3QgQVJDX1NFR01FTlRTID0gOTsgICAgLy8gaW5kaXZpZHVhbCBzdG9uZSBzZWdtZW50cyBhbG9uZyB0aGUgY3VydmVcblxuaW50ZXJmYWNlIENlbGxWaXN1YWwge1xuICByb3c6IG51bWJlcjtcbiAgY29sOiBudW1iZXI7XG4gIGdyb3VwOiBUSFJFRS5Hcm91cDtcbiAgbWF0ZXJpYWw6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICBhY2NlbnRNZXNoZXM6IFRIUkVFLk1lc2hbXTtcbiAgYmFzZVBvczogVEhSRUUuVmVjdG9yMztcbiAgLy8gQ29sbGFwc2UgYW5pbWF0aW9uIHN0YXRlXG4gIGZhbGxWZWw6IFRIUkVFLlZlY3RvcjM7XG4gIHJvdFZlbDogVEhSRUUuVmVjdG9yMztcbiAgZmFsbGluZzogYm9vbGVhbjtcbiAgbGVhbkFuZ2xlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBXYXRlckpldCB7XG4gIG1lc2g6IFRIUkVFLk1lc2g7XG4gIGJhc2VZOiBudW1iZXI7XG4gIGJhc2VYOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBHcmFuaXRlU2NlbmUge1xuICByZWFkb25seSBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50O1xuICByZWFkb25seSByZW5kZXJlcjogVEhSRUUuV2ViR0xSZW5kZXJlcjtcbiAgcmVhZG9ubHkgc2NlbmU6IFRIUkVFLlNjZW5lO1xuICByZWFkb25seSBjYW1lcmE6IFRIUkVFLlBlcnNwZWN0aXZlQ2FtZXJhO1xuICByZWFkb25seSBjb250cm9sczogT3JiaXRDb250cm9scztcblxuICBwcml2YXRlIGdyYW5pdGVBbGJlZG86IFRIUkVFLlRleHR1cmU7XG4gIHByaXZhdGUgZ3Jhbml0ZU5vcm1hbDogVEhSRUUuVGV4dHVyZTtcbiAgcHJpdmF0ZSBncmFuaXRlUm91Z2huZXNzOiBUSFJFRS5UZXh0dXJlO1xuICBwcml2YXRlIGdyb3VuZEFsYmVkbzogVEhSRUUuVGV4dHVyZTtcbiAgcHJpdmF0ZSBncm91bmROb3JtYWw6IFRIUkVFLlRleHR1cmU7XG4gIHByaXZhdGUgZ3JvdW5kUm91Z2huZXNzOiBUSFJFRS5UZXh0dXJlO1xuXG4gIHByaXZhdGUgd2FsbFJvb3QgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSBncmlkR3VpZGVHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIHBsdW1iR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSB2ZWN0b3JHcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIHJhaW5Hcm91cCA9IG5ldyBUSFJFRS5Hcm91cCgpO1xuICBwcml2YXRlIHdhdGVyUG9vbE1lc2g6IFRIUkVFLk1lc2g7XG4gIHByaXZhdGUgd2F0ZXJKZXRzR3JvdXAgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgcHJpdmF0ZSB0YXJnZXRMaW5lTWVzaDogVEhSRUUuTGluZTtcblxuICBwcml2YXRlIGNlbGxWaXN1YWxzOiAoQ2VsbFZpc3VhbCB8IG51bGwpW11bXSA9IFtdO1xuICBwcml2YXRlIGNlbGxNYXRlcmlhbHM6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsW11bXSA9IFtdO1xuICBwcml2YXRlIGhvdmVyTWVzaDogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSBob3Zlck1hdDogVEhSRUUuTWVzaEJhc2ljTWF0ZXJpYWw7XG4gIHByaXZhdGUgcmF5Y2FzdFBsYW5lOiBUSFJFRS5NZXNoO1xuICBwcml2YXRlIHJheWNhc3RlciA9IG5ldyBUSFJFRS5SYXljYXN0ZXIoKTtcbiAgcHJpdmF0ZSBuZGMgPSBuZXcgVEhSRUUuVmVjdG9yMigpO1xuXG4gIC8vIFBsdW1iIGJvYiBlbGVtZW50c1xuICBwcml2YXRlIHBsdW1iTGluZTogVEhSRUUuTGluZTtcbiAgcHJpdmF0ZSBwbHVtYkJvYjogVEhSRUUuTWVzaDtcbiAgcHJpdmF0ZSBwbHVtYkxpbmVNYXQ6IFRIUkVFLkxpbmVCYXNpY01hdGVyaWFsO1xuICBwcml2YXRlIHBsdW1iQm9iTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcblxuICAvLyBSYWluIHBhcnRpY2xlc1xuICBwcml2YXRlIHJhaW5MaW5lczogVEhSRUUuTGluZVNlZ21lbnRzO1xuICBwcml2YXRlIHJhaW5Qb3NpdGlvbnM6IEZsb2F0MzJBcnJheTtcbiAgcHJpdmF0ZSByYWluQ291bnQgPSA0MjA7XG4gIHByaXZhdGUgcmFpbk1hdDogVEhSRUUuTGluZUJhc2ljTWF0ZXJpYWw7XG5cbiAgLy8gV2F0ZXIgamV0cyAmIHBvb2xcbiAgcHJpdmF0ZSB3YXRlclBvb2xNYXQ6IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsO1xuICBwcml2YXRlIHdhdGVySmV0TWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSBkcmFpbkludGVyaW9yTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSBjaGV2cm9uTWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbDtcbiAgcHJpdmF0ZSBhY3RpdmVXYXRlckpldHM6IFdhdGVySmV0W10gPSBbXTtcblxuICAvLyBTaGFyZWQgdmVjdG9yIG1hdGVyaWFscyAmIGdlb21ldHJpZXNcbiAgcHJpdmF0ZSBzaGFmdEdlbyA9IG5ldyBUSFJFRS5DeWxpbmRlckdlb21ldHJ5KDAuMDM1LCAwLjAzNSwgMSwgOCk7XG4gIHByaXZhdGUgaGVhZEdlbyA9IG5ldyBUSFJFRS5Db25lR2VvbWV0cnkoMC4wOTUsIDAuMjIsIDEwKTtcbiAgcHJpdmF0ZSBtYXRHcmF2aXR5ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHhmNWI4NDEsXG4gICAgZW1pc3NpdmU6IDB4ZDk5MjE4LFxuICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjQ1LFxuICAgIHJvdWdobmVzczogMC4zNSxcbiAgfSk7XG4gIHByaXZhdGUgbWF0VGhydXN0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICBjb2xvcjogMHhlZTVkNDUsXG4gICAgZW1pc3NpdmU6IDB4ZDgzYjI4LFxuICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjU1LFxuICAgIHJvdWdobmVzczogMC4zNSxcbiAgfSk7XG4gIHByaXZhdGUgbWF0RnJpY3Rpb24gPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgIGNvbG9yOiAweDRlY2RjNCxcbiAgICBlbWlzc2l2ZTogMHgyNjlkOTQsXG4gICAgZW1pc3NpdmVJbnRlbnNpdHk6IDAuNCxcbiAgICByb3VnaG5lc3M6IDAuMzUsXG4gIH0pO1xuXG4gIC8vIENhbWVyYSBzdGF0ZVxuICBwcml2YXRlIGNhbWVyYU1vZGU6IENhbWVyYU1vZGUgPSAnc2lkZSc7XG4gIHByaXZhdGUgaXNUaXRsZVNob3djYXNlID0gdHJ1ZTtcbiAgcHJpdmF0ZSB0aXRsZUFuZ2xlID0gMC4yMjtcbiAgcHJpdmF0ZSBjYW1MZXJwQWxwaGEgPSAxO1xuICBwcml2YXRlIGNhbVN0YXJ0UG9zID0gbmV3IFRIUkVFLlZlY3RvcjMoKTtcbiAgcHJpdmF0ZSBjYW1TdGFydFRhcmdldCA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG4gIHByaXZhdGUgY2FtR29hbFBvcyA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG4gIHByaXZhdGUgY2FtR29hbFRhcmdldCA9IG5ldyBUSFJFRS5WZWN0b3IzKCk7XG5cbiAgcHJpdmF0ZSBzaG93UGx1bWIgPSB0cnVlO1xuICBwcml2YXRlIHNob3dWZWN0b3JzID0gZmFsc2U7XG4gIHByaXZhdGUgcmFpbkFjdGl2ZSA9IGZhbHNlO1xuICBwcml2YXRlIHJhaW5TdHJlbmd0aCA9IDA7XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgaG92ZXJlZENlbGw6IHsgcm93OiBudW1iZXI7IGNvbDogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0QW5hbHlzaXM6IFdhbGxBbmFseXNpcyB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQpIHtcbiAgICB0aGlzLmNhbnZhcyA9IGNhbnZhcztcblxuICAgIHRoaXMucmVuZGVyZXIgPSBuZXcgVEhSRUUuV2ViR0xSZW5kZXJlcih7XG4gICAgICBjYW52YXMsXG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBwb3dlclByZWZlcmVuY2U6ICdoaWdoLXBlcmZvcm1hbmNlJyxcbiAgICB9KTtcbiAgICB0aGlzLnJlbmRlcmVyLnNldFBpeGVsUmF0aW8oTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgMikpO1xuICAgIHRoaXMucmVuZGVyZXIub3V0cHV0Q29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIHRoaXMucmVuZGVyZXIudG9uZU1hcHBpbmcgPSBUSFJFRS5BQ0VTRmlsbWljVG9uZU1hcHBpbmc7XG4gICAgdGhpcy5yZW5kZXJlci50b25lTWFwcGluZ0V4cG9zdXJlID0gMS4wNjtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC5lbmFibGVkID0gdHJ1ZTtcbiAgICB0aGlzLnJlbmRlcmVyLnNoYWRvd01hcC50eXBlID0gVEhSRUUuUENGU2hhZG93TWFwO1xuXG4gICAgdGhpcy5zY2VuZSA9IG5ldyBUSFJFRS5TY2VuZSgpO1xuICAgIHRoaXMuc2NlbmUuZm9nID0gbmV3IFRIUkVFLkZvZ0V4cDIoMHhkOGJhOTYsIDAuMDE1NSk7XG5cbiAgICB0aGlzLmNhbWVyYSA9IG5ldyBUSFJFRS5QZXJzcGVjdGl2ZUNhbWVyYSgzOCwgMTYgLyA5LCAwLjIsIDE2MCk7XG4gICAgdGhpcy5jYW1lcmEucG9zaXRpb24uc2V0KDAuMiwgMy4xLCAxMC44KTtcblxuICAgIHRoaXMuY29udHJvbHMgPSBuZXcgT3JiaXRDb250cm9scyh0aGlzLmNhbWVyYSwgY2FudmFzKTtcbiAgICB0aGlzLmNvbnRyb2xzLmVuYWJsZURhbXBpbmcgPSB0cnVlO1xuICAgIHRoaXMuY29udHJvbHMuZGFtcGluZ0ZhY3RvciA9IDAuMDg7XG4gICAgdGhpcy5jb250cm9scy5taW5EaXN0YW5jZSA9IDUuMDtcbiAgICB0aGlzLmNvbnRyb2xzLm1heERpc3RhbmNlID0gMjQuMDtcbiAgICB0aGlzLmNvbnRyb2xzLm1heFBvbGFyQW5nbGUgPSBNYXRoLlBJICogMC40ODU7XG4gICAgdGhpcy5jb250cm9scy5taW5Qb2xhckFuZ2xlID0gMC4xODtcbiAgICB0aGlzLmNvbnRyb2xzLnRhcmdldC5zZXQoMC4xLCAyLjU1LCAwKTtcbiAgICB0aGlzLmNvbnRyb2xzLmVuYWJsZWQgPSBmYWxzZTtcblxuICAgIC8vIExvYWQgUEJSIHRleHR1cmVzXG4gICAgY29uc3QgbG9hZGVyID0gbmV3IFRIUkVFLlRleHR1cmVMb2FkZXIoKTtcbiAgICB0aGlzLmdyYW5pdGVBbGJlZG8gPSB0aGlzLmNvbmZpZ3VyZVRleChsb2FkZXIubG9hZCgnYXNzZXRzL3RleHR1cmVzL2dyYW5pdGVfYWxiZWRvLnBuZycpLCB0cnVlLCAxLjUsIDEuNSk7XG4gICAgdGhpcy5ncmFuaXRlTm9ybWFsID0gdGhpcy5jb25maWd1cmVUZXgobG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9ncmFuaXRlX25vcm1hbC5kYXRhLnBuZycpLCBmYWxzZSwgMS41LCAxLjUpO1xuICAgIHRoaXMuZ3Jhbml0ZVJvdWdobmVzcyA9IHRoaXMuY29uZmlndXJlVGV4KGxvYWRlci5sb2FkKCdhc3NldHMvdGV4dHVyZXMvZ3Jhbml0ZV9yb3VnaG5lc3MuZGF0YS5wbmcnKSwgZmFsc2UsIDEuNSwgMS41KTtcblxuICAgIHRoaXMuZ3JvdW5kQWxiZWRvID0gdGhpcy5jb25maWd1cmVUZXgobG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9ncm91bmRfYWxiZWRvLnBuZycpLCB0cnVlLCAxNCwgMTQpO1xuICAgIHRoaXMuZ3JvdW5kTm9ybWFsID0gdGhpcy5jb25maWd1cmVUZXgobG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9ncm91bmRfbm9ybWFsLmRhdGEucG5nJyksIGZhbHNlLCAxNCwgMTQpO1xuICAgIHRoaXMuZ3JvdW5kUm91Z2huZXNzID0gdGhpcy5jb25maWd1cmVUZXgobG9hZGVyLmxvYWQoJ2Fzc2V0cy90ZXh0dXJlcy9ncm91bmRfcm91Z2huZXNzLmRhdGEucG5nJyksIGZhbHNlLCAxNCwgMTQpO1xuXG4gICAgLy8gUHJlLWFsbG9jYXRlIHNoYXJlZCBtYXRlcmlhbHNcbiAgICB0aGlzLmRyYWluSW50ZXJpb3JNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4MjAyNzJhLFxuICAgICAgcm91Z2huZXNzOiAwLjksXG4gICAgICBtZXRhbG5lc3M6IDAuMDUsXG4gICAgfSk7XG4gICAgdGhpcy5jaGV2cm9uTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIG1hcDogdGhpcy5ncmFuaXRlQWxiZWRvLFxuICAgICAgY29sb3I6IDB4ZGVjOGE0LFxuICAgICAgcm91Z2huZXNzOiAwLjcyLFxuICAgICAgbWV0YWxuZXNzOiAwLjA0LFxuICAgIH0pO1xuICAgIHRoaXMud2F0ZXJQb29sTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDNlYThjNCxcbiAgICAgIGVtaXNzaXZlOiAweDE1NGQ1ZSxcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjIyLFxuICAgICAgcm91Z2huZXNzOiAwLjE4LFxuICAgICAgbWV0YWxuZXNzOiAwLjA4LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjYyLFxuICAgICAgc2lkZTogVEhSRUUuRG91YmxlU2lkZSxcbiAgICB9KTtcbiAgICB0aGlzLndhdGVySmV0TWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDdkZTBmNSxcbiAgICAgIGVtaXNzaXZlOiAweDNiYThjNCxcbiAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjM1LFxuICAgICAgcm91Z2huZXNzOiAwLjE1LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjc4LFxuICAgIH0pO1xuXG4gICAgLy8gUHJlLWFsbG9jYXRlIDEgbWF0ZXJpYWwgcGVyIGdyaWQgY2VsbCBzbyBzdHJlc3MgZ2xvdyBuZXZlciB0cmlnZ2VycyBydW50aW1lIHJlY29tcGlsZXNcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICB0aGlzLmNlbGxWaXN1YWxzLnB1c2goQXJyYXkuZnJvbSh7IGxlbmd0aDogR1JJRF9DT0xTIH0sICgpID0+IG51bGwpKTtcbiAgICAgIGNvbnN0IG1hdFJvdzogVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWxbXSA9IFtdO1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBtYXRSb3cucHVzaChcbiAgICAgICAgICBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgICAgICAgbWFwOiB0aGlzLmdyYW5pdGVBbGJlZG8sXG4gICAgICAgICAgICBub3JtYWxNYXA6IHRoaXMuZ3Jhbml0ZU5vcm1hbCxcbiAgICAgICAgICAgIG5vcm1hbFNjYWxlOiBuZXcgVEhSRUUuVmVjdG9yMigwLjg1LCAwLjg1KSxcbiAgICAgICAgICAgIHJvdWdobmVzc01hcDogdGhpcy5ncmFuaXRlUm91Z2huZXNzLFxuICAgICAgICAgICAgcm91Z2huZXNzOiAwLjg0LFxuICAgICAgICAgICAgbWV0YWxuZXNzOiAwLjA0LFxuICAgICAgICAgICAgY29sb3I6IG5ldyBUSFJFRS5Db2xvcigweDliOGQ3YSksXG4gICAgICAgICAgICBlbWlzc2l2ZTogbmV3IFRIUkVFLkNvbG9yKDB4ZTYzODI5KSxcbiAgICAgICAgICAgIGVtaXNzaXZlSW50ZW5zaXR5OiAwLjAsXG4gICAgICAgICAgfSksXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICB0aGlzLmNlbGxNYXRlcmlhbHMucHVzaChtYXRSb3cpO1xuICAgIH1cblxuICAgIC8vIEJ1aWxkIGVudmlyb25tZW50XG4gICAgdGhpcy5idWlsZFNreURvbWUoKTtcbiAgICB0aGlzLmJ1aWxkTGlnaHRzKCk7XG4gICAgdGhpcy5idWlsZEdyb3VuZEFuZEJsdWVwcmludCgpO1xuICAgIHRoaXMuYnVpbGREaXN0YW50SGlsbHMoKTtcblxuICAgIC8vIFNjZW5lIGdyb3Vwc1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMud2FsbFJvb3QpO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuZ3JpZEd1aWRlR3JvdXApO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMucGx1bWJHcm91cCk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy52ZWN0b3JHcm91cCk7XG4gICAgdGhpcy5zY2VuZS5hZGQodGhpcy5yYWluR3JvdXApO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMud2F0ZXJKZXRzR3JvdXApO1xuXG4gICAgLy8gQ3V0YXdheSBCbHVlcHJpbnQgR3JpZCAmIFRhcmdldCBIZWlnaHQgTGluZVxuICAgIHRoaXMudGFyZ2V0TGluZU1lc2ggPSB0aGlzLmJ1aWxkQ3V0YXdheUJsdWVwcmludEdyaWQoKTtcblxuICAgIC8vIEhvdmVyIEdob3N0IFByZXZpZXdcbiAgICB0aGlzLmhvdmVyTWF0ID0gbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGY0YzU2YyxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC4zOCxcbiAgICAgIGRlcHRoV3JpdGU6IGZhbHNlLFxuICAgIH0pO1xuICAgIHRoaXMuaG92ZXJNZXNoID0gbmV3IFRIUkVFLk1lc2goXG4gICAgICBuZXcgVEhSRUUuQm94R2VvbWV0cnkoQ0VMTF9XICogMC45NCwgQ0VMTF9IICogMC45MiwgMC4zMiksXG4gICAgICB0aGlzLmhvdmVyTWF0LFxuICAgICk7XG4gICAgdGhpcy5ob3Zlck1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMuaG92ZXJNZXNoKTtcblxuICAgIC8vIFJheWNhc3QgcGxhbmUgb24gdGhlIGN1dGF3YXkgZmFjZSAoeiA9IDAuMDQpXG4gICAgY29uc3QgcGxhbmVXID0gR1JJRF9DT0xTICogQ0VMTF9XO1xuICAgIGNvbnN0IHBsYW5lSCA9IEdSSURfUk9XUyAqIENFTExfSDtcbiAgICB0aGlzLnJheWNhc3RQbGFuZSA9IG5ldyBUSFJFRS5NZXNoKFxuICAgICAgbmV3IFRIUkVFLlBsYW5lR2VvbWV0cnkocGxhbmVXLCBwbGFuZUgpLFxuICAgICAgbmV3IFRIUkVFLk1lc2hCYXNpY01hdGVyaWFsKHsgdmlzaWJsZTogZmFsc2UgfSksXG4gICAgKTtcbiAgICB0aGlzLnJheWNhc3RQbGFuZS5wb3NpdGlvbi5zZXQoMCwgcGxhbmVIICogMC41LCAwLjA0KTtcbiAgICB0aGlzLnNjZW5lLmFkZCh0aGlzLnJheWNhc3RQbGFuZSk7XG5cbiAgICAvLyBQbHVtYiBMaW5lICYgQm9iXG4gICAgdGhpcy5wbHVtYkxpbmVNYXQgPSBuZXcgVEhSRUUuTGluZUJhc2ljTWF0ZXJpYWwoeyBjb2xvcjogMHhmMmM4NmIgfSk7XG4gICAgdGhpcy5wbHVtYkJvYk1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhlNmI0NTAsXG4gICAgICBlbWlzc2l2ZTogMHg2YjRiMTIsXG4gICAgICBlbWlzc2l2ZUludGVuc2l0eTogMC4zNSxcbiAgICAgIHJvdWdobmVzczogMC4zLFxuICAgICAgbWV0YWxuZXNzOiAwLjY1LFxuICAgIH0pO1xuICAgIGNvbnN0IHBsdW1iR2VvID0gbmV3IFRIUkVFLkJ1ZmZlckdlb21ldHJ5KCkuc2V0RnJvbVBvaW50cyhbXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygwLCA0LCAwLjE4KSxcbiAgICAgIG5ldyBUSFJFRS5WZWN0b3IzKDAsIDAuMTUsIDAuMTgpLFxuICAgIF0pO1xuICAgIHRoaXMucGx1bWJMaW5lID0gbmV3IFRIUkVFLkxpbmUocGx1bWJHZW8sIHRoaXMucGx1bWJMaW5lTWF0KTtcbiAgICB0aGlzLnBsdW1iQm9iID0gbmV3IFRIUkVFLk1lc2gobmV3IFRIUkVFLkNvbmVHZW9tZXRyeSgwLjExLCAwLjI0LCAxMiksIHRoaXMucGx1bWJCb2JNYXQpO1xuICAgIHRoaXMucGx1bWJCb2Iucm90YXRpb24ueCA9IE1hdGguUEk7XG4gICAgdGhpcy5wbHVtYkJvYi5wb3NpdGlvbi5zZXQoMCwgMC4xNiwgMC4xOCk7XG4gICAgdGhpcy5wbHVtYkdyb3VwLmFkZCh0aGlzLnBsdW1iTGluZSwgdGhpcy5wbHVtYkJvYik7XG5cbiAgICAvLyBSYWlud2F0ZXIgUG9vbCBiZWhpbmQgaW5uZXIgZW5jbG9zdXJlIGZhY2VcbiAgICBjb25zdCBwb29sR2VvID0gdGhpcy5idWlsZEN1cnZlZFBvb2xHZW9tZXRyeSgpO1xuICAgIHRoaXMud2F0ZXJQb29sTWVzaCA9IG5ldyBUSFJFRS5NZXNoKHBvb2xHZW8sIHRoaXMud2F0ZXJQb29sTWF0KTtcbiAgICB0aGlzLndhdGVyUG9vbE1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIHRoaXMuc2NlbmUuYWRkKHRoaXMud2F0ZXJQb29sTWVzaCk7XG5cbiAgICAvLyBSYWluIHBhcnRpY2xlIHN0cmVha3NcbiAgICB0aGlzLnJhaW5Qb3NpdGlvbnMgPSBuZXcgRmxvYXQzMkFycmF5KHRoaXMucmFpbkNvdW50ICogNik7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnJhaW5Db3VudDsgaSsrKSB7XG4gICAgICB0aGlzLnJlc2V0UmFpbkRyb3AoaSwgdHJ1ZSk7XG4gICAgfVxuICAgIGNvbnN0IHJhaW5HZW8gPSBuZXcgVEhSRUUuQnVmZmVyR2VvbWV0cnkoKTtcbiAgICByYWluR2VvLnNldEF0dHJpYnV0ZSgncG9zaXRpb24nLCBuZXcgVEhSRUUuQnVmZmVyQXR0cmlidXRlKHRoaXMucmFpblBvc2l0aW9ucywgMykpO1xuICAgIHRoaXMucmFpbk1hdCA9IG5ldyBUSFJFRS5MaW5lQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhiY2VlZmYsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuNTgsXG4gICAgfSk7XG4gICAgdGhpcy5yYWluTGluZXMgPSBuZXcgVEhSRUUuTGluZVNlZ21lbnRzKHJhaW5HZW8sIHRoaXMucmFpbk1hdCk7XG4gICAgdGhpcy5yYWluR3JvdXAuYWRkKHRoaXMucmFpbkxpbmVzKTtcbiAgICB0aGlzLnJhaW5Hcm91cC52aXNpYmxlID0gZmFsc2U7XG5cbiAgICB0aGlzLnJlc2l6ZSgpO1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjb25maWd1cmVUZXgoXG4gICAgdGV4OiBUSFJFRS5UZXh0dXJlLFxuICAgIGlzQ29sb3I6IGJvb2xlYW4sXG4gICAgcmVwZWF0WDogbnVtYmVyLFxuICAgIHJlcGVhdFk6IG51bWJlcixcbiAgKTogVEhSRUUuVGV4dHVyZSB7XG4gICAgdGV4LndyYXBTID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgdGV4LndyYXBUID0gVEhSRUUuUmVwZWF0V3JhcHBpbmc7XG4gICAgdGV4LnJlcGVhdC5zZXQocmVwZWF0WCwgcmVwZWF0WSk7XG4gICAgaWYgKGlzQ29sb3IpIHtcbiAgICAgIHRleC5jb2xvclNwYWNlID0gVEhSRUUuU1JHQkNvbG9yU3BhY2U7XG4gICAgfVxuICAgIHJldHVybiB0ZXg7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkU2t5RG9tZSgpOiB2b2lkIHtcbiAgICBjb25zdCBza3lHZW8gPSBuZXcgVEhSRUUuU3BoZXJlR2VvbWV0cnkoOTUsIDI4LCAxOCk7XG4gICAgY29uc3Qgc2t5TWF0ID0gbmV3IFRIUkVFLlNoYWRlck1hdGVyaWFsKHtcbiAgICAgIHNpZGU6IFRIUkVFLkJhY2tTaWRlLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgICB1bmlmb3Jtczoge1xuICAgICAgICB1WmVuaXRoOiB7IHZhbHVlOiBuZXcgVEhSRUUuQ29sb3IoJyM0YTY2ODYnKSB9LFxuICAgICAgICB1SG9yaXpvbjogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKCcjZTZiZDhkJykgfSxcbiAgICAgICAgdUdyb3VuZDogeyB2YWx1ZTogbmV3IFRIUkVFLkNvbG9yKCcjNDczNzI4JykgfSxcbiAgICAgIH0sXG4gICAgICB2ZXJ0ZXhTaGFkZXI6IGBcbiAgICAgICAgdmFyeWluZyB2ZWMzIHZXb3JsZERpcjtcbiAgICAgICAgdm9pZCBtYWluKCkge1xuICAgICAgICAgIHZlYzQgd3AgPSBtb2RlbE1hdHJpeCAqIHZlYzQocG9zaXRpb24sIDEuMCk7XG4gICAgICAgICAgdldvcmxkRGlyID0gbm9ybWFsaXplKG1hdDMobW9kZWxNYXRyaXgpICogcG9zaXRpb24pO1xuICAgICAgICAgIGdsX1Bvc2l0aW9uID0gcHJvamVjdGlvbk1hdHJpeCAqIHZpZXdNYXRyaXggKiB3cDtcbiAgICAgICAgfVxuICAgICAgYCxcbiAgICAgIGZyYWdtZW50U2hhZGVyOiBgXG4gICAgICAgIHVuaWZvcm0gdmVjMyB1WmVuaXRoO1xuICAgICAgICB1bmlmb3JtIHZlYzMgdUhvcml6b247XG4gICAgICAgIHVuaWZvcm0gdmVjMyB1R3JvdW5kO1xuICAgICAgICB2YXJ5aW5nIHZlYzMgdldvcmxkRGlyO1xuICAgICAgICB2b2lkIG1haW4oKSB7XG4gICAgICAgICAgZmxvYXQgaCA9IGNsYW1wKHZXb3JsZERpci55LCAtMS4wLCAxLjApO1xuICAgICAgICAgIHZlYzMgY29sID0gaCA+PSAwLjBcbiAgICAgICAgICAgID8gbWl4KHVIb3Jpem9uLCB1WmVuaXRoLCBwb3cobWF4KGgsIDFlLTQpLCAwLjUyKSlcbiAgICAgICAgICAgIDogbWl4KHVIb3Jpem9uLCB1R3JvdW5kLCBwb3cobWF4KC1oLCAxZS00KSwgMC40NSkpO1xuICAgICAgICAgIGdsX0ZyYWdDb2xvciA9IHZlYzQoY29sLCAxLjApO1xuICAgICAgICAgICNpbmNsdWRlIDx0b25lbWFwcGluZ19mcmFnbWVudD5cbiAgICAgICAgICAjaW5jbHVkZSA8Y29sb3JzcGFjZV9mcmFnbWVudD5cbiAgICAgICAgfVxuICAgICAgYCxcbiAgICB9KTtcbiAgICBjb25zdCBza3kgPSBuZXcgVEhSRUUuTWVzaChza3lHZW8sIHNreU1hdCk7XG4gICAgdGhpcy5zY2VuZS5hZGQoc2t5KTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRMaWdodHMoKTogdm9pZCB7XG4gICAgY29uc3QgaGVtaSA9IG5ldyBUSFJFRS5IZW1pc3BoZXJlTGlnaHQoMHhmZmY0ZTAsIDB4ODU2YTUwLCAxLjU1KTtcbiAgICB0aGlzLnNjZW5lLmFkZChoZW1pKTtcblxuICAgIGNvbnN0IHN1biA9IG5ldyBUSFJFRS5EaXJlY3Rpb25hbExpZ2h0KDB4ZmZlOWM3LCAyLjY1KTtcbiAgICBzdW4ucG9zaXRpb24uc2V0KDE0LCAyMSwgMTUpO1xuICAgIHN1bi5jYXN0U2hhZG93ID0gdHJ1ZTtcbiAgICBzdW4uc2hhZG93Lm1hcFNpemUuc2V0KDIwNDgsIDIwNDgpO1xuICAgIHN1bi5zaGFkb3cuY2FtZXJhLm5lYXIgPSAyO1xuICAgIHN1bi5zaGFkb3cuY2FtZXJhLmZhciA9IDU1O1xuICAgIHN1bi5zaGFkb3cuY2FtZXJhLmxlZnQgPSAtMTY7XG4gICAgc3VuLnNoYWRvdy5jYW1lcmEucmlnaHQgPSAxNjtcbiAgICBzdW4uc2hhZG93LmNhbWVyYS50b3AgPSAxNjtcbiAgICBzdW4uc2hhZG93LmNhbWVyYS5ib3R0b20gPSAtMTY7XG4gICAgc3VuLnNoYWRvdy5iaWFzID0gLTAuMDAwNTtcbiAgICB0aGlzLnNjZW5lLmFkZChzdW4pO1xuXG4gICAgY29uc3QgcmltRmlsbCA9IG5ldyBUSFJFRS5EaXJlY3Rpb25hbExpZ2h0KDB4YzJkNWU4LCAwLjg4KTtcbiAgICByaW1GaWxsLnBvc2l0aW9uLnNldCgtMTIsIDExLCA4KTtcbiAgICB0aGlzLnNjZW5lLmFkZChyaW1GaWxsKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRHcm91bmRBbmRCbHVlcHJpbnQoKTogdm9pZCB7XG4gICAgLy8gU2F2YW5uYSBncmFuaXRlIGJlZHJvY2sgZ3JvdW5kXG4gICAgY29uc3QgZ3JvdW5kR2VvID0gbmV3IFRIUkVFLkNpcmNsZUdlb21ldHJ5KDcyLCA0OCk7XG4gICAgZ3JvdW5kR2VvLnJvdGF0ZVgoLU1hdGguUEkgLyAyKTtcbiAgICBjb25zdCBncm91bmRNYXQgPSBuZXcgVEhSRUUuTWVzaFN0YW5kYXJkTWF0ZXJpYWwoe1xuICAgICAgbWFwOiB0aGlzLmdyb3VuZEFsYmVkbyxcbiAgICAgIG5vcm1hbE1hcDogdGhpcy5ncm91bmROb3JtYWwsXG4gICAgICBub3JtYWxTY2FsZTogbmV3IFRIUkVFLlZlY3RvcjIoMC43LCAwLjcpLFxuICAgICAgcm91Z2huZXNzTWFwOiB0aGlzLmdyb3VuZFJvdWdobmVzcyxcbiAgICAgIHJvdWdobmVzczogMC45MixcbiAgICAgIG1ldGFsbmVzczogMC4wMixcbiAgICAgIGNvbG9yOiAweGQ2YzBhMixcbiAgICB9KTtcbiAgICBjb25zdCBncm91bmQgPSBuZXcgVEhSRUUuTWVzaChncm91bmRHZW8sIGdyb3VuZE1hdCk7XG4gICAgZ3JvdW5kLnJlY2VpdmVTaGFkb3cgPSB0cnVlO1xuICAgIHRoaXMuc2NlbmUuYWRkKGdyb3VuZCk7XG5cbiAgICAvLyBTdWJ0bGUgcmFpc2VkIGdyYW5pdGUgYXJjaGl0ZWN0dXJhbCBmb3VuZGF0aW9uIHBhZCB1bmRlciB0aGUgZW5jbG9zdXJlIHdhbGxcbiAgICBjb25zdCBwYWRTaGFwZSA9IG5ldyBUSFJFRS5TaGFwZSgpO1xuICAgIGNvbnN0IGlubmVyUiA9IE1hdGguYWJzKEFSQ19DRU5URVJfWCkgLSBHUklEX0NPTFMgKiBDRUxMX1cgKiAwLjUgLSAwLjU1O1xuICAgIGNvbnN0IG91dGVyUiA9IE1hdGguYWJzKEFSQ19DRU5URVJfWCkgKyBHUklEX0NPTFMgKiBDRUxMX1cgKiAwLjUgKyAwLjU1O1xuICAgIGNvbnN0IHN0YXJ0QSA9IC0wLjA0O1xuICAgIGNvbnN0IGVuZEEgPSBBUkNfU1BBTl9SQUQgKyAwLjA2O1xuICAgIHBhZFNoYXBlLmFic2FyYygwLCAwLCBvdXRlclIsIHN0YXJ0QSwgZW5kQSwgZmFsc2UpO1xuICAgIHBhZFNoYXBlLmFic2FyYygwLCAwLCBpbm5lclIsIGVuZEEsIHN0YXJ0QSwgdHJ1ZSk7XG4gICAgcGFkU2hhcGUuY2xvc2VQYXRoKCk7XG5cbiAgICBjb25zdCBwYWRHZW8gPSBuZXcgVEhSRUUuRXh0cnVkZUdlb21ldHJ5KHBhZFNoYXBlLCB7XG4gICAgICBkZXB0aDogMC4xMixcbiAgICAgIGJldmVsRW5hYmxlZDogZmFsc2UsXG4gICAgICBjdXJ2ZVNlZ21lbnRzOiAyOCxcbiAgICB9KTtcbiAgICBwYWRHZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgIGNvbnN0IHBhZE1hdCA9IG5ldyBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCh7XG4gICAgICBtYXA6IHRoaXMuZ3Jhbml0ZUFsYmVkbyxcbiAgICAgIHJvdWdobmVzczogMC44OCxcbiAgICAgIGNvbG9yOiAweDZiNWY1MixcbiAgICB9KTtcbiAgICBjb25zdCBwYWQgPSBuZXcgVEhSRUUuTWVzaChwYWRHZW8sIHBhZE1hdCk7XG4gICAgcGFkLnBvc2l0aW9uLnNldChBUkNfQ0VOVEVSX1gsIC0wLjAyLCAwKTtcbiAgICBwYWQucmVjZWl2ZVNoYWRvdyA9IHRydWU7XG4gICAgdGhpcy5zY2VuZS5hZGQocGFkKTtcblxuICAgIC8vIEFyY2hpdGVjdHVyYWwgYmx1ZXByaW50IGNvbmNlbnRyaWMgYXJjIGxpbmVzIGV0Y2hlZCBvbiBncm91bmRcbiAgICBjb25zdCBsaW5lTWF0ID0gbmV3IFRIUkVFLkxpbmVCYXNpY01hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweGU4YzQ4OCxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgb3BhY2l0eTogMC40MixcbiAgICB9KTtcbiAgICBmb3IgKGxldCBjID0gMDsgYyA8PSBHUklEX0NPTFM7IGMrKykge1xuICAgICAgY29uc3QgciA9IE1hdGguYWJzKEFSQ19DRU5URVJfWCkgKyAoYyAtIEdSSURfQ09MUyAqIDAuNSkgKiBDRUxMX1c7XG4gICAgICBjb25zdCBwdHM6IFRIUkVFLlZlY3RvcjNbXSA9IFtdO1xuICAgICAgZm9yIChsZXQgcyA9IDA7IHMgPD0gMjg7IHMrKykge1xuICAgICAgICBjb25zdCBhID0gKHMgLyAyOCkgKiAoQVJDX1NQQU5fUkFEICsgMC4wNSk7XG4gICAgICAgIHB0cy5wdXNoKG5ldyBUSFJFRS5WZWN0b3IzKEFSQ19DRU5URVJfWCArIHIgKiBNYXRoLmNvcyhhKSwgMC4xMSwgLXIgKiBNYXRoLnNpbihhKSkpO1xuICAgICAgfVxuICAgICAgdGhpcy5zY2VuZS5hZGQobmV3IFRIUkVFLkxpbmUobmV3IFRIUkVFLkJ1ZmZlckdlb21ldHJ5KCkuc2V0RnJvbVBvaW50cyhwdHMpLCBsaW5lTWF0KSk7XG4gICAgfVxuXG4gICAgLy8gR3JvdW5kIGJsdWVwcmludCBzdGVuY2lsIGxhYmVscyAoXCJJTk5FUiBFTkNMT1NVUkVcIiAvIFwiT1VURVIgU0xPUEVcIilcbiAgICB0aGlzLmFkZEdyb3VuZExhYmVsKCdJTk5FUiBFTkNMT1NVUkUnLCAtMy43NSwgMC4xMiwgMS4zNSk7XG4gICAgdGhpcy5hZGRHcm91bmRMYWJlbCgnT1VURVIgU0xPUEUnLCAzLjU1LCAwLjEyLCAxLjM1KTtcbiAgfVxuXG4gIHByaXZhdGUgYWRkR3JvdW5kTGFiZWwodGV4dDogc3RyaW5nLCB4OiBudW1iZXIsIHk6IG51bWJlciwgejogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2NhbnZhcycpO1xuICAgIGMud2lkdGggPSA1MTI7XG4gICAgYy5oZWlnaHQgPSA5NjtcbiAgICBjb25zdCBjdHggPSBjLmdldENvbnRleHQoJzJkJykhO1xuICAgIGN0eC5jbGVhclJlY3QoMCwgMCwgYy53aWR0aCwgYy5oZWlnaHQpO1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNiwgMjAsIDE1LCAwLjY1KSc7XG4gICAgY3R4LmZpbGxSZWN0KDE2LCAxNiwgYy53aWR0aCAtIDMyLCBjLmhlaWdodCAtIDMyKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgyMzIsIDE5NiwgMTM2LCAwLjcpJztcbiAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICBjdHguc3Ryb2tlUmVjdCgxNiwgMTYsIGMud2lkdGggLSAzMiwgYy5oZWlnaHQgLSAzMik7XG4gICAgY3R4LmZpbGxTdHlsZSA9ICcjZjRkZmI4JztcbiAgICBjdHguZm9udCA9ICdib2xkIDMwcHggbW9ub3NwYWNlJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgIGN0eC5maWxsVGV4dCh0ZXh0LCBjLndpZHRoIC8gMiwgYy5oZWlnaHQgLyAyICsgMik7XG5cbiAgICBjb25zdCB0ZXggPSBuZXcgVEhSRUUuQ2FudmFzVGV4dHVyZShjKTtcbiAgICB0ZXguY29sb3JTcGFjZSA9IFRIUkVFLlNSR0JDb2xvclNwYWNlO1xuICAgIGNvbnN0IG1hdCA9IG5ldyBUSFJFRS5NZXNoQmFzaWNNYXRlcmlhbCh7XG4gICAgICBtYXA6IHRleCxcbiAgICAgIHRyYW5zcGFyZW50OiB0cnVlLFxuICAgICAgZGVwdGhXcml0ZTogZmFsc2UsXG4gICAgfSk7XG4gICAgY29uc3QgbWVzaCA9IG5ldyBUSFJFRS5NZXNoKG5ldyBUSFJFRS5QbGFuZUdlb21ldHJ5KDMuMSwgMC41OCksIG1hdCk7XG4gICAgbWVzaC5yb3RhdGlvbi54ID0gLU1hdGguUEkgLyAyO1xuICAgIG1lc2gucG9zaXRpb24uc2V0KHgsIHksIHopO1xuICAgIHRoaXMuc2NlbmUuYWRkKG1lc2gpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZERpc3RhbnRIaWxscygpOiB2b2lkIHtcbiAgICAvLyBTb2Z0IGxvdy1wb2x5IGdyYW5pdGUga29wamVzIChvdXRjcm9wcykgZnJhbWluZyB0aGUgU291dGhlcm4gQWZyaWNhbiBwbGF0ZWF1IGhvcml6b25cbiAgICBjb25zdCBoaWxsTWF0ID0gbmV3IFRIUkVFLk1lc2hTdGFuZGFyZE1hdGVyaWFsKHtcbiAgICAgIGNvbG9yOiAweDhmN2M2NixcbiAgICAgIHJvdWdobmVzczogMC45NixcbiAgICAgIG1ldGFsbmVzczogMC4wLFxuICAgICAgZmxhdFNoYWRpbmc6IHRydWUsXG4gICAgfSk7XG4gICAgY29uc3QgcGxhY2VtZW50czogW251bWJlciwgbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgICAgWy0yOCwgLTMyLCAxMiwgNi41LCA5XSxcbiAgICAgIFstNiwgLTM4LCAxNiwgNy4yLCAxMV0sXG4gICAgICBbMjIsIC0zNCwgMTQsIDUuOCwgMTBdLFxuICAgICAgWzM0LCAtMTQsIDExLCA0LjgsIDldLFxuICAgICAgWy0zNCwgLTgsIDEwLCA1LjIsIDhdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbeCwgeiwgc3gsIHN5LCBzel0gb2YgcGxhY2VtZW50cykge1xuICAgICAgY29uc3QgZ2VvID0gbmV3IFRIUkVFLkRvZGVjYWhlZHJvbkdlb21ldHJ5KDEsIDEpO1xuICAgICAgY29uc3QgbWVzaCA9IG5ldyBUSFJFRS5NZXNoKGdlbywgaGlsbE1hdCk7XG4gICAgICBtZXNoLnNjYWxlLnNldChzeCwgc3ksIHN6KTtcbiAgICAgIG1lc2gucG9zaXRpb24uc2V0KHgsIHN5ICogMC4yNSwgeik7XG4gICAgICB0aGlzLnNjZW5lLmFkZChtZXNoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQ3V0YXdheUJsdWVwcmludEdyaWQoKTogVEhSRUUuTGluZSB7XG4gICAgY29uc3QgaGFsZlcgPSAoR1JJRF9DT0xTICogQ0VMTF9XKSAqIDAuNTtcbiAgICBjb25zdCB0b3RhbEggPSBHUklEX1JPV1MgKiBDRUxMX0g7XG4gICAgY29uc3QgeiA9IDAuMDU7XG5cbiAgICBjb25zdCBsaW5lUG9zaXRpb25zOiBudW1iZXJbXSA9IFtdO1xuICAgIC8vIFZlcnRpY2FsIGdyaWQgbGluZXNcbiAgICBmb3IgKGxldCBjID0gMDsgYyA8PSBHUklEX0NPTFM7IGMrKykge1xuICAgICAgY29uc3QgeCA9IC1oYWxmVyArIGMgKiBDRUxMX1c7XG4gICAgICBsaW5lUG9zaXRpb25zLnB1c2goeCwgMC4xLCB6LCB4LCB0b3RhbEggKyAwLjEsIHopO1xuICAgIH1cbiAgICAvLyBIb3Jpem9udGFsIGNvdXJzZSBsaW5lc1xuICAgIGZvciAobGV0IHIgPSAwOyByIDw9IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBjb25zdCB5ID0gciAqIENFTExfSCArIDAuMTtcbiAgICAgIGxpbmVQb3NpdGlvbnMucHVzaCgtaGFsZlcsIHksIHosIGhhbGZXLCB5LCB6KTtcbiAgICB9XG5cbiAgICBjb25zdCBnZW8gPSBuZXcgVEhSRUUuQnVmZmVyR2VvbWV0cnkoKTtcbiAgICBnZW8uc2V0QXR0cmlidXRlKCdwb3NpdGlvbicsIG5ldyBUSFJFRS5GbG9hdDMyQnVmZmVyQXR0cmlidXRlKGxpbmVQb3NpdGlvbnMsIDMpKTtcbiAgICBjb25zdCBtYXQgPSBuZXcgVEhSRUUuTGluZUJhc2ljTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4ZTZjMzg3LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjM2LFxuICAgIH0pO1xuICAgIHRoaXMuZ3JpZEd1aWRlR3JvdXAuYWRkKG5ldyBUSFJFRS5MaW5lU2VnbWVudHMoZ2VvLCBtYXQpKTtcblxuICAgIC8vIElkZWFsIGJhdHRlcmVkIHB5cmFtaWQgZ3VpZGUgbGluZXMgKHN1YnRsZSBkYXNoZWQgcmVmZXJlbmNlKVxuICAgIGNvbnN0IGd1aWRlR2VvID0gbmV3IFRIUkVFLkJ1ZmZlckdlb21ldHJ5KCkuc2V0RnJvbVBvaW50cyhbXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMygtaGFsZlcgKyAwLjI1LCAwLjEsIHogKyAwLjAyKSxcbiAgICAgIG5ldyBUSFJFRS5WZWN0b3IzKC1oYWxmVyArIDEuNDUsIHRvdGFsSCAqIDAuODggKyAwLjEsIHogKyAwLjAyKSxcbiAgICAgIG5ldyBUSFJFRS5WZWN0b3IzKGhhbGZXIC0gMC4yNSwgMC4xLCB6ICsgMC4wMiksXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMyhoYWxmVyAtIDEuNDUsIHRvdGFsSCAqIDAuODggKyAwLjEsIHogKyAwLjAyKSxcbiAgICBdKTtcbiAgICBjb25zdCBndWlkZU1hdCA9IG5ldyBUSFJFRS5MaW5lRGFzaGVkTWF0ZXJpYWwoe1xuICAgICAgY29sb3I6IDB4NzNkNGEwLFxuICAgICAgZGFzaFNpemU6IDAuMjIsXG4gICAgICBnYXBTaXplOiAwLjE2LFxuICAgICAgdHJhbnNwYXJlbnQ6IHRydWUsXG4gICAgICBvcGFjaXR5OiAwLjU1LFxuICAgIH0pO1xuICAgIGNvbnN0IGJhdHRlckd1aWRlcyA9IG5ldyBUSFJFRS5MaW5lU2VnbWVudHMoZ3VpZGVHZW8sIGd1aWRlTWF0KTtcbiAgICBiYXR0ZXJHdWlkZXMuY29tcHV0ZUxpbmVEaXN0YW5jZXMoKTtcbiAgICB0aGlzLmdyaWRHdWlkZUdyb3VwLmFkZChiYXR0ZXJHdWlkZXMpO1xuXG4gICAgLy8gVGFyZ2V0IGhlaWdodCBnb2xkZW4gbGluZVxuICAgIGNvbnN0IHRhcmdldEdlbyA9IG5ldyBUSFJFRS5CdWZmZXJHZW9tZXRyeSgpLnNldEZyb21Qb2ludHMoW1xuICAgICAgbmV3IFRIUkVFLlZlY3RvcjMoLWhhbGZXIC0gMC40LCA0ICogQ0VMTF9IICsgMC4xLCB6ICsgMC4wMyksXG4gICAgICBuZXcgVEhSRUUuVmVjdG9yMyhoYWxmVyArIDAuNCwgNCAqIENFTExfSCArIDAuMSwgeiArIDAuMDMpLFxuICAgIF0pO1xuICAgIGNvbnN0IHRhcmdldE1hdCA9IG5ldyBUSFJFRS5MaW5lQmFzaWNNYXRlcmlhbCh7XG4gICAgICBjb2xvcjogMHhmNWMwNTYsXG4gICAgICB0cmFuc3BhcmVudDogdHJ1ZSxcbiAgICAgIG9wYWNpdHk6IDAuODUsXG4gICAgfSk7XG4gICAgY29uc3QgdGFyZ2V0TGluZSA9IG5ldyBUSFJFRS5MaW5lKHRhcmdldEdlbywgdGFyZ2V0TWF0KTtcbiAgICB0aGlzLmdyaWRHdWlkZUdyb3VwLmFkZCh0YXJnZXRMaW5lKTtcbiAgICByZXR1cm4gdGFyZ2V0TGluZTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRDdXJ2ZWRQb29sR2VvbWV0cnkoKTogVEhSRUUuQnVmZmVyR2VvbWV0cnkge1xuICAgIC8vIEN1cnZlZCByaWJib24gb2Ygd2F0ZXIgaHVnZ2luZyB0aGUgaW5uZXIgZW5jbG9zdXJlIGZhY2VcbiAgICBjb25zdCBpbm5lclIgPSBNYXRoLmFicyhBUkNfQ0VOVEVSX1gpIC0gKEdSSURfQ09MUyAqIENFTExfVykgKiAwLjUgLSAxLjU7XG4gICAgY29uc3Qgb3V0ZXJSID0gTWF0aC5hYnMoQVJDX0NFTlRFUl9YKSAtIChHUklEX0NPTFMgKiBDRUxMX1cpICogMC41ICsgMC4xNTtcbiAgICBjb25zdCBzaGFwZSA9IG5ldyBUSFJFRS5TaGFwZSgpO1xuICAgIHNoYXBlLmFic2FyYygwLCAwLCBvdXRlclIsIDAuMDEsIEFSQ19TUEFOX1JBRCwgZmFsc2UpO1xuICAgIHNoYXBlLmFic2FyYygwLCAwLCBpbm5lclIsIEFSQ19TUEFOX1JBRCwgMC4wMSwgdHJ1ZSk7XG4gICAgc2hhcGUuY2xvc2VQYXRoKCk7XG4gICAgY29uc3QgZ2VvID0gbmV3IFRIUkVFLkV4dHJ1ZGVHZW9tZXRyeShzaGFwZSwge1xuICAgICAgZGVwdGg6IDEuMCxcbiAgICAgIGJldmVsRW5hYmxlZDogZmFsc2UsXG4gICAgICBjdXJ2ZVNlZ21lbnRzOiAyMixcbiAgICB9KTtcbiAgICBnZW8ucm90YXRlWCgtTWF0aC5QSSAvIDIpO1xuICAgIGdlby50cmFuc2xhdGUoQVJDX0NFTlRFUl9YLCAwLjEsIDApO1xuICAgIHJldHVybiBnZW87XG4gIH1cblxuICBwcml2YXRlIHJlc2V0UmFpbkRyb3AoaW5kZXg6IG51bWJlciwgcmFuZG9tWTogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHggPSAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxOCAtIDEuNTtcbiAgICBjb25zdCB6ID0gKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTggLSA0LjA7XG4gICAgY29uc3QgeSA9IHJhbmRvbVkgPyBNYXRoLnJhbmRvbSgpICogMTEgKyAwLjUgOiAxMC41ICsgTWF0aC5yYW5kb20oKSAqIDIuNTtcbiAgICBjb25zdCBiYXNlID0gaW5kZXggKiA2O1xuICAgIHRoaXMucmFpblBvc2l0aW9uc1tiYXNlXSA9IHg7XG4gICAgdGhpcy5yYWluUG9zaXRpb25zW2Jhc2UgKyAxXSA9IHk7XG4gICAgdGhpcy5yYWluUG9zaXRpb25zW2Jhc2UgKyAyXSA9IHo7XG4gICAgdGhpcy5yYWluUG9zaXRpb25zW2Jhc2UgKyAzXSA9IHggKyAwLjE4O1xuICAgIHRoaXMucmFpblBvc2l0aW9uc1tiYXNlICsgNF0gPSB5IC0gMC42NTtcbiAgICB0aGlzLnJhaW5Qb3NpdGlvbnNbYmFzZSArIDVdID0geiArIDAuMDg7XG4gIH1cblxuICBhc3luYyB3YXJtdXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYXdhaXQgd2FybXVwU2hhZGVycyh7XG4gICAgICByZW5kZXJlcjogdGhpcy5yZW5kZXJlcixcbiAgICAgIHNjZW5lOiB0aGlzLnNjZW5lLFxuICAgICAgY2FtZXJhOiB0aGlzLmNhbWVyYSxcbiAgICAgIHRleHR1cmVzOiBbXG4gICAgICAgIHRoaXMuZ3Jhbml0ZUFsYmVkbyxcbiAgICAgICAgdGhpcy5ncmFuaXRlTm9ybWFsLFxuICAgICAgICB0aGlzLmdyYW5pdGVSb3VnaG5lc3MsXG4gICAgICAgIHRoaXMuZ3JvdW5kQWxiZWRvLFxuICAgICAgICB0aGlzLmdyb3VuZE5vcm1hbCxcbiAgICAgICAgdGhpcy5ncm91bmRSb3VnaG5lc3MsXG4gICAgICBdLFxuICAgIH0pO1xuICB9XG5cbiAgc2V0VGFyZ2V0Q291cnNlcyh0YXJnZXRDb3Vyc2VzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBoYWxmVyA9IChHUklEX0NPTFMgKiBDRUxMX1cpICogMC41O1xuICAgIGNvbnN0IHkgPSB0YXJnZXRDb3Vyc2VzICogQ0VMTF9IICsgMC4xO1xuICAgIGNvbnN0IHBvcyA9IHRoaXMudGFyZ2V0TGluZU1lc2guZ2VvbWV0cnkuYXR0cmlidXRlcy5wb3NpdGlvbiBhcyBUSFJFRS5CdWZmZXJBdHRyaWJ1dGU7XG4gICAgcG9zLnNldFhZWigwLCAtaGFsZlcgLSAwLjQ1LCB5LCAwLjA4KTtcbiAgICBwb3Muc2V0WFlaKDEsIGhhbGZXICsgMC40NSwgeSwgMC4wOCk7XG4gICAgcG9zLm5lZWRzVXBkYXRlID0gdHJ1ZTtcbiAgfVxuXG4gIC8qKiBSZWJ1aWxkcyB0aGUgM0QgY3VydmVkIGdyYW5pdGUgd2FsbCBjb3Vyc2VzIGZyb20gdGhlIDJEIGNyb3NzLXNlY3Rpb24gZ3JpZC4gKi9cbiAgc3luY1dhbGwoZ3JpZDogKEJsb2NrVHlwZSB8IG51bGwpW11bXSwgYW5hbHlzaXM6IFdhbGxBbmFseXNpcyk6IHZvaWQge1xuICAgIHRoaXMubGFzdEFuYWx5c2lzID0gYW5hbHlzaXM7XG5cbiAgICAvLyBDbGVhciBleGlzdGluZyBjZWxsIG1lc2hlcyBjbGVhbmx5XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCBleGlzdGluZyA9IHRoaXMuY2VsbFZpc3VhbHNbcl1bY107XG4gICAgICAgIGlmIChleGlzdGluZykge1xuICAgICAgICAgIHRoaXMud2FsbFJvb3QucmVtb3ZlKGV4aXN0aW5nLmdyb3VwKTtcbiAgICAgICAgICBleGlzdGluZy5ncm91cC50cmF2ZXJzZSgob2JqKSA9PiB7XG4gICAgICAgICAgICBpZiAob2JqIGluc3RhbmNlb2YgVEhSRUUuTWVzaCkge1xuICAgICAgICAgICAgICBvYmouZ2VvbWV0cnkuZGlzcG9zZSgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHRoaXMuY2VsbFZpc3VhbHNbcl1bY10gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2xlYXIgd2F0ZXIgamV0c1xuICAgIHdoaWxlICh0aGlzLndhdGVySmV0c0dyb3VwLmNoaWxkcmVuLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IGNoaWxkID0gdGhpcy53YXRlckpldHNHcm91cC5jaGlsZHJlblswXTtcbiAgICAgIHRoaXMud2F0ZXJKZXRzR3JvdXAucmVtb3ZlKGNoaWxkKTtcbiAgICAgIGlmIChjaGlsZCBpbnN0YW5jZW9mIFRIUkVFLk1lc2gpIGNoaWxkLmdlb21ldHJ5LmRpc3Bvc2UoKTtcbiAgICB9XG4gICAgdGhpcy5hY3RpdmVXYXRlckpldHMgPSBbXTtcblxuICAgIGNvbnN0IGhhbGZXID0gKEdSSURfQ09MUyAqIENFTExfVykgKiAwLjU7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHR5cGUgPSBncmlkW3JdW2NdO1xuICAgICAgICBpZiAoIXR5cGUpIGNvbnRpbnVlO1xuXG4gICAgICAgIGNvbnN0IG1hdCA9IHRoaXMuY2VsbE1hdGVyaWFsc1tyXVtjXTtcbiAgICAgICAgY29uc3QgcHJvcHMgPSBCTE9DS19DQVRBTE9HW3R5cGVdO1xuICAgICAgICAvLyBTdWJ0bGUgZGV0ZXJtaW5pc3RpYyB3YXJtIGdyYW5pdGUgdmFyaWF0aW9uIHBlciBjb3Vyc2UvY29sdW1uXG4gICAgICAgIGNvbnN0IHRvbmVKaXR0ZXIgPSAoKHIgKiA3ICsgYyAqIDEzKSAlIDUgLSAyKSAqIDAuMDI1O1xuICAgICAgICBjb25zdCBiYXNlQ29sb3IgPSBuZXcgVEhSRUUuQ29sb3IocHJvcHMuY29sb3IpO1xuICAgICAgICBiYXNlQ29sb3Iub2Zmc2V0SFNMKDAsIDAsIHRvbmVKaXR0ZXIpO1xuICAgICAgICBtYXQuY29sb3IuY29weShiYXNlQ29sb3IpO1xuXG4gICAgICAgIGNvbnN0IGdyb3VwID0gbmV3IFRIUkVFLkdyb3VwKCk7XG4gICAgICAgIGNvbnN0IHJhZGl1cyA9IE1hdGguYWJzKEFSQ19DRU5URVJfWCkgLSBoYWxmVyArIChjICsgMC41KSAqIENFTExfVztcbiAgICAgICAgY29uc3QgeUNlbnRlciA9IHIgKiBDRUxMX0ggKyBDRUxMX0ggKiAwLjUgKyAwLjE7XG4gICAgICAgIGNvbnN0IHNlZ0FyYyA9IEFSQ19TUEFOX1JBRCAvIEFSQ19TRUdNRU5UUztcbiAgICAgICAgY29uc3Qgc3RhZ2dlciA9IChyICUgMikgKiAwLjM1ICogc2VnQXJjO1xuICAgICAgICBjb25zdCBhY2NlbnRNZXNoZXM6IFRIUkVFLk1lc2hbXSA9IFtdO1xuXG4gICAgICAgIC8vIEJ1aWxkIGluZGl2aWR1YWwgY291cnNlZCBncmFuaXRlIGJsb2NrcyBzd2VlcGluZyBhbG9uZyB0aGUgY3VydmVcbiAgICAgICAgZm9yIChsZXQgcyA9IDA7IHMgPCBBUkNfU0VHTUVOVFM7IHMrKykge1xuICAgICAgICAgIGNvbnN0IGEwID0gcyA9PT0gMCA/IDAgOiBNYXRoLm1heCgwLCBzICogc2VnQXJjIC0gc3RhZ2dlciAqIDAuNSk7XG4gICAgICAgICAgY29uc3QgYTEgPSBzID09PSBBUkNfU0VHTUVOVFMgLSAxID8gQVJDX1NQQU5fUkFEIDogTWF0aC5taW4oQVJDX1NQQU5fUkFELCAocyArIDEpICogc2VnQXJjIC0gc3RhZ2dlciAqIDAuNSk7XG4gICAgICAgICAgY29uc3QgYU1pZCA9IChhMCArIGExKSAqIDAuNTtcbiAgICAgICAgICBjb25zdCBjaG9yZExlbiA9IE1hdGgubWF4KDAuMjgsIHJhZGl1cyAqIChhMSAtIGEwKSAtIDAuMDM1KTtcblxuICAgICAgICAgIGNvbnN0IGJsb2NrVyA9IENFTExfVyAqICh0eXBlID09PSAnaGVhdnknID8gMC45OCA6IHR5cGUgPT09ICdjYXBzdG9uZScgPyAwLjkwIDogMC45NSk7XG4gICAgICAgICAgY29uc3QgYmxvY2tIID0gQ0VMTF9IICogKHR5cGUgPT09ICdjYXBzdG9uZScgPyAwLjg0IDogMC45NCk7XG5cbiAgICAgICAgICBjb25zdCBnZW8gPSBuZXcgVEhSRUUuQm94R2VvbWV0cnkoYmxvY2tXLCBibG9ja0gsIGNob3JkTGVuKTtcbiAgICAgICAgICBjb25zdCBtZXNoID0gbmV3IFRIUkVFLk1lc2goZ2VvLCBtYXQpO1xuICAgICAgICAgIG1lc2guY2FzdFNoYWRvdyA9IHRydWU7XG4gICAgICAgICAgbWVzaC5yZWNlaXZlU2hhZG93ID0gdHJ1ZTtcblxuICAgICAgICAgIGNvbnN0IHd4ID0gQVJDX0NFTlRFUl9YICsgcmFkaXVzICogTWF0aC5jb3MoYU1pZCk7XG4gICAgICAgICAgY29uc3Qgd3ogPSAtcmFkaXVzICogTWF0aC5zaW4oYU1pZCk7XG4gICAgICAgICAgbWVzaC5wb3NpdGlvbi5zZXQod3gsIHlDZW50ZXIsIHd6KTtcbiAgICAgICAgICBtZXNoLnJvdGF0aW9uLnkgPSBhTWlkO1xuICAgICAgICAgIGdyb3VwLmFkZChtZXNoKTtcblxuICAgICAgICAgIC8vIERyYWluYWdlIGNoYW5uZWwgYXJjaGl0ZWN0dXJhbCBjdXRvdXQgJiBzdG9uZSBzcG91dFxuICAgICAgICAgIGlmICh0eXBlID09PSAnZHJhaW4nICYmIChzID09PSAwIHx8IHMgJSAzID09PSAxKSkge1xuICAgICAgICAgICAgY29uc3QgZHVjdEdlbyA9IG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShibG9ja1cgKiAxLjA0LCBibG9ja0ggKiAwLjM4LCBjaG9yZExlbiAqIDAuNDIpO1xuICAgICAgICAgICAgY29uc3QgZHVjdCA9IG5ldyBUSFJFRS5NZXNoKGR1Y3RHZW8sIHRoaXMuZHJhaW5JbnRlcmlvck1hdCk7XG4gICAgICAgICAgICBkdWN0LnBvc2l0aW9uLnNldCh3eCwgeUNlbnRlciAtIGJsb2NrSCAqIDAuMDUsIHd6KTtcbiAgICAgICAgICAgIGR1Y3Qucm90YXRpb24ueSA9IGFNaWQ7XG4gICAgICAgICAgICBncm91cC5hZGQoZHVjdCk7XG4gICAgICAgICAgICBhY2NlbnRNZXNoZXMucHVzaChkdWN0KTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBDaGV2cm9uIGZyaWV6ZSBkZWNvcmF0aXZlIHJlbGllZiBvbiBjYXBzdG9uZXNcbiAgICAgICAgICBpZiAodHlwZSA9PT0gJ2NhcHN0b25lJykge1xuICAgICAgICAgICAgY29uc3QgY2hldkdlbyA9IG5ldyBUSFJFRS5Cb3hHZW9tZXRyeShibG9ja1cgKiAxLjA1LCBibG9ja0ggKiAwLjI0LCBjaG9yZExlbiAqIDAuNzIpO1xuICAgICAgICAgICAgY29uc3QgY2hldiA9IG5ldyBUSFJFRS5NZXNoKGNoZXZHZW8sIHRoaXMuY2hldnJvbk1hdCk7XG4gICAgICAgICAgICBjaGV2LnBvc2l0aW9uLnNldCh3eCwgeUNlbnRlciArIGJsb2NrSCAqIDAuMTYsIHd6KTtcbiAgICAgICAgICAgIGNoZXYucm90YXRpb24ueSA9IGFNaWQ7XG4gICAgICAgICAgICBncm91cC5hZGQoY2hldik7XG4gICAgICAgICAgICBhY2NlbnRNZXNoZXMucHVzaChjaGV2KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBBZGQgd2F0ZXIgc3BvdXQgamV0IG1lc2ggZm9yIGRyYWluIGJsb2NrcyAoc2hvd24gZHVyaW5nIHJhaW4gdGVzdClcbiAgICAgICAgaWYgKHR5cGUgPT09ICdkcmFpbicpIHtcbiAgICAgICAgICBjb25zdCBvdXRlclggPSAtaGFsZlcgKyAoR1JJRF9DT0xTIC0gMC4zKSAqIENFTExfVztcbiAgICAgICAgICBjb25zdCBqZXRHZW8gPSBuZXcgVEhSRUUuQ3lsaW5kZXJHZW9tZXRyeSgwLjA2LCAwLjEyLCAxLjM1LCA4KTtcbiAgICAgICAgICBqZXRHZW8ucm90YXRlWigtTWF0aC5QSSAqIDAuMzYpO1xuICAgICAgICAgIGNvbnN0IGpldCA9IG5ldyBUSFJFRS5NZXNoKGpldEdlbywgdGhpcy53YXRlckpldE1hdCk7XG4gICAgICAgICAgamV0LnBvc2l0aW9uLnNldChvdXRlclggKyAwLjU1LCB5Q2VudGVyIC0gMC4yNSwgLTAuMzUpO1xuICAgICAgICAgIGpldC52aXNpYmxlID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy53YXRlckpldHNHcm91cC5hZGQoamV0KTtcbiAgICAgICAgICB0aGlzLmFjdGl2ZVdhdGVySmV0cy5wdXNoKHsgbWVzaDogamV0LCBiYXNlWTogeUNlbnRlciAtIDAuMjUsIGJhc2VYOiBvdXRlclggKyAwLjU1IH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhpcy53YWxsUm9vdC5hZGQoZ3JvdXApO1xuICAgICAgICB0aGlzLmNlbGxWaXN1YWxzW3JdW2NdID0ge1xuICAgICAgICAgIHJvdzogcixcbiAgICAgICAgICBjb2w6IGMsXG4gICAgICAgICAgZ3JvdXAsXG4gICAgICAgICAgbWF0ZXJpYWw6IG1hdCxcbiAgICAgICAgICBhY2NlbnRNZXNoZXMsXG4gICAgICAgICAgYmFzZVBvczogZ3JvdXAucG9zaXRpb24uY2xvbmUoKSxcbiAgICAgICAgICBmYWxsVmVsOiBuZXcgVEhSRUUuVmVjdG9yMygpLFxuICAgICAgICAgIHJvdFZlbDogbmV3IFRIUkVFLlZlY3RvcjMoKSxcbiAgICAgICAgICBmYWxsaW5nOiBmYWxzZSxcbiAgICAgICAgICBsZWFuQW5nbGU6IDAsXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVPdmVybGF5cyhhbmFseXNpcyk7XG4gIH1cblxuICAvKiogVXBkYXRlcyBzdHJlc3MgZ2xvdywgcGx1bWIgbGluZSwgYW5kIDNEIGZvcmNlLXZlY3RvciBhcnJvd3MgZnJvbSBsYXRlc3Qgc3RhdGljcyBhbmFseXNpcy4gKi9cbiAgdXBkYXRlT3ZlcmxheXMoYW5hbHlzaXM6IFdhbGxBbmFseXNpcyk6IHZvaWQge1xuICAgIHRoaXMubGFzdEFuYWx5c2lzID0gYW5hbHlzaXM7XG4gICAgY29uc3QgaGFsZlcgPSAoR1JJRF9DT0xTICogQ0VMTF9XKSAqIDAuNTtcblxuICAgIC8vIDEuIFVwZGF0ZSBQbHVtYiBMaW5lICYgQ2VudGVyIG9mIEdyYXZpdHkgYm9iXG4gICAgY29uc3QgY29nV29ybGRYID0gLWhhbGZXICsgYW5hbHlzaXMuY29nWCAqIENFTExfVztcbiAgICBjb25zdCBjb2dXb3JsZFkgPSBNYXRoLm1heCgxLjIsIGFuYWx5c2lzLmNvZ1kgKiBDRUxMX0ggKyAwLjkpO1xuICAgIGNvbnN0IHBsdW1iUG9zID0gdGhpcy5wbHVtYkxpbmUuZ2VvbWV0cnkuYXR0cmlidXRlcy5wb3NpdGlvbiBhcyBUSFJFRS5CdWZmZXJBdHRyaWJ1dGU7XG4gICAgcGx1bWJQb3Muc2V0WFlaKDAsIGNvZ1dvcmxkWCwgY29nV29ybGRZLCAwLjI0KTtcbiAgICBwbHVtYlBvcy5zZXRYWVooMSwgY29nV29ybGRYLCAwLjE4LCAwLjI0KTtcbiAgICBwbHVtYlBvcy5uZWVkc1VwZGF0ZSA9IHRydWU7XG4gICAgdGhpcy5wbHVtYkJvYi5wb3NpdGlvbi5zZXQoY29nV29ybGRYLCAwLjIsIDAuMjQpO1xuXG4gICAgY29uc3QgcGx1bWJEYW5nZXIgPSBhbmFseXNpcy5zdGFiaWxpdHlTY29yZSA8IDY1O1xuICAgIHRoaXMucGx1bWJMaW5lTWF0LmNvbG9yLnNldEhleChwbHVtYkRhbmdlciA/IDB4ZjI1NTQ0IDogMHhmMmM4NmIpO1xuICAgIHRoaXMucGx1bWJCb2JNYXQuY29sb3Iuc2V0SGV4KHBsdW1iRGFuZ2VyID8gMHhlNDRjM2YgOiAweGU2YjQ1MCk7XG5cbiAgICAvLyAyLiBSZWJ1aWxkIDNEIEZvcmNlLVZlY3RvciBBcnJvd3Mgb24gY3V0YXdheSBwbGFuZVxuICAgIHdoaWxlICh0aGlzLnZlY3Rvckdyb3VwLmNoaWxkcmVuLmxlbmd0aCA+IDApIHtcbiAgICAgIHRoaXMudmVjdG9yR3JvdXAucmVtb3ZlKHRoaXMudmVjdG9yR3JvdXAuY2hpbGRyZW5bMF0pO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNob3dWZWN0b3JzKSB7XG4gICAgICBmb3IgKGNvbnN0IGIgb2YgYW5hbHlzaXMuYmxvY2tzKSB7XG4gICAgICAgIGNvbnN0IGN4ID0gLWhhbGZXICsgKGIuY29sICsgMC41KSAqIENFTExfVztcbiAgICAgICAgY29uc3QgY3kgPSBiLnJvdyAqIENFTExfSCArIENFTExfSCAqIDAuNSArIDAuMTtcbiAgICAgICAgY29uc3QgY3ogPSAwLjI2O1xuXG4gICAgICAgIC8vIEdvbGQgZG93bndhcmQgR3Jhdml0eSBhcnJvd1xuICAgICAgICBjb25zdCBnTGVuID0gTWF0aC5taW4oMC42MiwgMC4xNiArIGIuZ3Jhdml0eUZvcmNlICogMC4wMzIpO1xuICAgICAgICB0aGlzLmFkZEFycm93KGN4LCBjeSArIDAuMSwgY3osIDAsIC0xLCAwLCBnTGVuLCB0aGlzLm1hdEdyYXZpdHkpO1xuXG4gICAgICAgIC8vIFJlZC1vcmFuZ2UgT3V0d2FyZCBUaHJ1c3QgYXJyb3cgKHBvaW50aW5nIHJpZ2h0IHRvd2FyZCBvdXRlciBzbG9wZSlcbiAgICAgICAgaWYgKGIub3V0d2FyZFRocnVzdCA+IDAuMzUpIHtcbiAgICAgICAgICBjb25zdCB0TGVuID0gTWF0aC5taW4oMC43NSwgMC4xNCArIGIub3V0d2FyZFRocnVzdCAqIDAuMDg1KTtcbiAgICAgICAgICB0aGlzLmFkZEFycm93KGN4ICsgMC4wNiwgY3ksIGN6ICsgMC4wMywgMSwgMCwgMCwgdExlbiwgdGhpcy5tYXRUaHJ1c3QpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gVGVhbCBGcmljdGlvbiByZXNpc3RhbmNlIGFycm93IChwb2ludGluZyBsZWZ0IG9wcG9zaW5nIG91dHdhcmQgc2xpZGUpXG4gICAgICAgIGlmIChiLmZyaWN0aW9uRm9yY2UgPiAwLjUpIHtcbiAgICAgICAgICBjb25zdCBmTGVuID0gTWF0aC5taW4oMC41NSwgMC4xMiArIGIuZnJpY3Rpb25Gb3JjZSAqIDAuMDQ1KTtcbiAgICAgICAgICB0aGlzLmFkZEFycm93KGN4IC0gMC4wNiwgY3kgLSAwLjE0LCBjeiArIDAuMDMsIC0xLCAwLCAwLCBmTGVuLCB0aGlzLm1hdEZyaWN0aW9uKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWRkQXJyb3coXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICB6OiBudW1iZXIsXG4gICAgZHg6IG51bWJlcixcbiAgICBkeTogbnVtYmVyLFxuICAgIGR6OiBudW1iZXIsXG4gICAgbGVuZ3RoOiBudW1iZXIsXG4gICAgbWF0OiBUSFJFRS5NZXNoU3RhbmRhcmRNYXRlcmlhbCxcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZGlyID0gbmV3IFRIUkVFLlZlY3RvcjMoZHgsIGR5LCBkeikubm9ybWFsaXplKCk7XG4gICAgY29uc3QgYXJyb3cgPSBuZXcgVEhSRUUuR3JvdXAoKTtcbiAgICBhcnJvdy5wb3NpdGlvbi5zZXQoeCwgeSwgeik7XG5cbiAgICBjb25zdCBzaGFmdExlbiA9IE1hdGgubWF4KDAuMDgsIGxlbmd0aCAtIDAuMTYpO1xuICAgIGNvbnN0IHNoYWZ0ID0gbmV3IFRIUkVFLk1lc2godGhpcy5zaGFmdEdlbywgbWF0KTtcbiAgICBzaGFmdC5zY2FsZS5zZXQoMSwgc2hhZnRMZW4sIDEpO1xuICAgIHNoYWZ0LnBvc2l0aW9uLnkgPSBzaGFmdExlbiAqIDAuNTtcbiAgICBhcnJvdy5hZGQoc2hhZnQpO1xuXG4gICAgY29uc3QgaGVhZCA9IG5ldyBUSFJFRS5NZXNoKHRoaXMuaGVhZEdlbywgbWF0KTtcbiAgICBoZWFkLnBvc2l0aW9uLnkgPSBzaGFmdExlbiArIDAuMDg7XG4gICAgYXJyb3cuYWRkKGhlYWQpO1xuXG4gICAgYXJyb3cucXVhdGVybmlvbi5zZXRGcm9tVW5pdFZlY3RvcnMobmV3IFRIUkVFLlZlY3RvcjMoMCwgMSwgMCksIGRpcik7XG4gICAgdGhpcy52ZWN0b3JHcm91cC5hZGQoYXJyb3cpO1xuICB9XG5cbiAgc2V0VGl0bGVNb2RlKGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuaXNUaXRsZVNob3djYXNlID0gYWN0aXZlO1xuICAgIHRoaXMuZ3JpZEd1aWRlR3JvdXAudmlzaWJsZSA9ICFhY3RpdmUgJiYgdGhpcy5jYW1lcmFNb2RlID09PSAnc2lkZSc7XG4gICAgdGhpcy5wbHVtYkdyb3VwLnZpc2libGUgPSAhYWN0aXZlICYmIHRoaXMuc2hvd1BsdW1iO1xuICAgIGlmICghYWN0aXZlKSB7XG4gICAgICB0aGlzLnNldENhbWVyYU1vZGUoJ3NpZGUnLCB0cnVlKTtcbiAgICB9XG4gIH1cblxuICBzZXRDYW1lcmFNb2RlKG1vZGU6IENhbWVyYU1vZGUsIGluc3RhbnQgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuY2FtZXJhTW9kZSA9IG1vZGU7XG4gICAgdGhpcy5ncmlkR3VpZGVHcm91cC52aXNpYmxlID0gIXRoaXMuaXNUaXRsZVNob3djYXNlICYmIG1vZGUgPT09ICdzaWRlJztcbiAgICBpZiAobW9kZSA9PT0gJ29yYml0Jykge1xuICAgICAgdGhpcy5ob3Zlck1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIGNvbnN0IGFzcGVjdCA9IHRoaXMuY2FtZXJhLmFzcGVjdCB8fCAxLjY7XG4gICAgY29uc3QgaXNQb3J0cmFpdCA9IGFzcGVjdCA8IDAuOTU7XG5cbiAgICBpZiAobW9kZSA9PT0gJ3NpZGUnKSB7XG4gICAgICB0aGlzLmNvbnRyb2xzLmVuYWJsZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuY2FtR29hbFBvcy5zZXQoMC4xNSwgaXNQb3J0cmFpdCA/IDMuNCA6IDIuOTUsIGlzUG9ydHJhaXQgPyAxNC44IDogMTAuOCk7XG4gICAgICB0aGlzLmNhbUdvYWxUYXJnZXQuc2V0KDAuMDUsIGlzUG9ydHJhaXQgPyAyLjU1IDogMi41NSwgMCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY29udHJvbHMuZW5hYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLmNhbUdvYWxQb3Muc2V0KGlzUG9ydHJhaXQgPyA5LjggOiA4LjQsIDYuNCwgaXNQb3J0cmFpdCA/IDExLjQgOiA5LjIpO1xuICAgICAgdGhpcy5jYW1Hb2FsVGFyZ2V0LnNldCgtMi4yLCAyLjM1LCAtNC4yKTtcbiAgICB9XG5cbiAgICBpZiAoaW5zdGFudCkge1xuICAgICAgdGhpcy5jYW1lcmEucG9zaXRpb24uY29weSh0aGlzLmNhbUdvYWxQb3MpO1xuICAgICAgdGhpcy5jb250cm9scy50YXJnZXQuY29weSh0aGlzLmNhbUdvYWxUYXJnZXQpO1xuICAgICAgdGhpcy5jYW1lcmEubG9va0F0KHRoaXMuY29udHJvbHMudGFyZ2V0KTtcbiAgICAgIHRoaXMuY2FtTGVycEFscGhhID0gMTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jYW1TdGFydFBvcy5jb3B5KHRoaXMuY2FtZXJhLnBvc2l0aW9uKTtcbiAgICAgIHRoaXMuY2FtU3RhcnRUYXJnZXQuY29weSh0aGlzLmNvbnRyb2xzLnRhcmdldCk7XG4gICAgICB0aGlzLmNhbUxlcnBBbHBoYSA9IDA7XG4gICAgfVxuICB9XG5cbiAgc2V0UGx1bWJWaXNpYmxlKHZpc2libGU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNob3dQbHVtYiA9IHZpc2libGU7XG4gICAgdGhpcy5wbHVtYkdyb3VwLnZpc2libGUgPSAhdGhpcy5pc1RpdGxlU2hvd2Nhc2UgJiYgdmlzaWJsZTtcbiAgfVxuXG4gIHNldFZlY3RvcnNWaXNpYmxlKHZpc2libGU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNob3dWZWN0b3JzID0gdmlzaWJsZTtcbiAgICB0aGlzLnZlY3Rvckdyb3VwLnZpc2libGUgPSB2aXNpYmxlO1xuICAgIGlmICh0aGlzLmxhc3RBbmFseXNpcykge1xuICAgICAgdGhpcy51cGRhdGVPdmVybGF5cyh0aGlzLmxhc3RBbmFseXNpcyk7XG4gICAgfVxuICB9XG5cbiAgc2V0UmFpblN0YXRlKGFjdGl2ZTogYm9vbGVhbiwgc3RyZW5ndGg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMucmFpbkFjdGl2ZSA9IGFjdGl2ZTtcbiAgICB0aGlzLnJhaW5TdHJlbmd0aCA9IHN0cmVuZ3RoO1xuICAgIHRoaXMucmFpbkdyb3VwLnZpc2libGUgPSBhY3RpdmU7XG5cbiAgICBpZiAoIWFjdGl2ZSkge1xuICAgICAgdGhpcy53YXRlclBvb2xNZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIGZvciAoY29uc3QgamV0IG9mIHRoaXMuYWN0aXZlV2F0ZXJKZXRzKSB7XG4gICAgICAgIGpldC5tZXNoLnZpc2libGUgPSBmYWxzZTtcbiAgICAgIH1cbiAgICAgIC8vIFJlc2V0IGFueSBmYWxsZW4gYmxvY2sgYW5pbWF0aW9ucyBiYWNrIHRvIGJsdWVwcmludCBwb3NpdGlvbnNcbiAgICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICAgIGNvbnN0IGN2ID0gdGhpcy5jZWxsVmlzdWFsc1tyXVtjXTtcbiAgICAgICAgICBpZiAoY3YpIHtcbiAgICAgICAgICAgIGN2LmZhbGxpbmcgPSBmYWxzZTtcbiAgICAgICAgICAgIGN2LmxlYW5BbmdsZSA9IDA7XG4gICAgICAgICAgICBjdi5ncm91cC5wb3NpdGlvbi5zZXQoMCwgMCwgMCk7XG4gICAgICAgICAgICBjdi5ncm91cC5yb3RhdGlvbi5zZXQoMCwgMCwgMCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLyoqIFRyaWdnZXIgY29sbGFwc2UvbGVhbiBwaHlzaWNzIG9uIGZhaWxlZCBibG9ja3MgZHVyaW5nIHRoZSByYWluIHRlc3QuICovXG4gIHRyaWdnZXJGYWlsdXJlcyhhbmFseXNpczogV2FsbEFuYWx5c2lzKTogYm9vbGVhbiB7XG4gICAgbGV0IGFueVRyaWdnZXJlZCA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgYiBvZiBhbmFseXNpcy5ibG9ja3MpIHtcbiAgICAgIGlmIChiLmZhaWxlZCkge1xuICAgICAgICBjb25zdCBjdiA9IHRoaXMuY2VsbFZpc3VhbHNbYi5yb3ddW2IuY29sXTtcbiAgICAgICAgaWYgKGN2ICYmICFjdi5mYWxsaW5nKSB7XG4gICAgICAgICAgY3YuZmFsbGluZyA9IHRydWU7XG4gICAgICAgICAgY3YuZmFsbFZlbC5zZXQoMS4yICsgTWF0aC5yYW5kb20oKSAqIDEuMSwgMC4zNSArIE1hdGgucmFuZG9tKCkgKiAwLjQsIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDAuNik7XG4gICAgICAgICAgY3Yucm90VmVsLnNldCgwLCAwLCAtKDAuNjUgKyBNYXRoLnJhbmRvbSgpICogMC42KSk7XG4gICAgICAgICAgYW55VHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYW55VHJpZ2dlcmVkO1xuICB9XG5cbiAgLyoqIFJheWNhc3RzIHNjcmVlbiBwb2ludGVyIGNvb3JkaW5hdGVzIG9udG8gdGhlIHNpZGUtdmlldyBjdXRhd2F5IGdyaWQuICovXG4gIHBpY2tHcmlkQ2VsbChjbGllbnRYOiBudW1iZXIsIGNsaWVudFk6IG51bWJlcik6IHsgcm93OiBudW1iZXI7IGNvbDogbnVtYmVyIH0gfCBudWxsIHtcbiAgICBpZiAodGhpcy5jYW1lcmFNb2RlICE9PSAnc2lkZScgfHwgdGhpcy5pc1RpdGxlU2hvd2Nhc2UpIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgcmVjdCA9IHRoaXMuY2FudmFzLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGlmIChyZWN0LndpZHRoIDw9IDAgfHwgcmVjdC5oZWlnaHQgPD0gMCkgcmV0dXJuIG51bGw7XG5cbiAgICB0aGlzLm5kYy54ID0gKChjbGllbnRYIC0gcmVjdC5sZWZ0KSAvIHJlY3Qud2lkdGgpICogMiAtIDE7XG4gICAgdGhpcy5uZGMueSA9IC0oKGNsaWVudFkgLSByZWN0LnRvcCkgLyByZWN0LmhlaWdodCkgKiAyICsgMTtcbiAgICB0aGlzLnJheWNhc3Rlci5zZXRGcm9tQ2FtZXJhKHRoaXMubmRjLCB0aGlzLmNhbWVyYSk7XG5cbiAgICBjb25zdCBoaXRzID0gdGhpcy5yYXljYXN0ZXIuaW50ZXJzZWN0T2JqZWN0KHRoaXMucmF5Y2FzdFBsYW5lKTtcbiAgICBpZiAoaGl0cy5sZW5ndGggPT09IDApIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgcCA9IGhpdHNbMF0ucG9pbnQ7XG4gICAgY29uc3QgaGFsZlcgPSAoR1JJRF9DT0xTICogQ0VMTF9XKSAqIDAuNTtcbiAgICBjb25zdCBjb2wgPSBNYXRoLmZsb29yKChwLnggKyBoYWxmVykgLyBDRUxMX1cpO1xuICAgIGNvbnN0IHJvdyA9IE1hdGguZmxvb3IoKHAueSAtIDAuMSkgLyBDRUxMX0gpO1xuXG4gICAgaWYgKHJvdyA8IDAgfHwgcm93ID49IEdSSURfUk9XUyB8fCBjb2wgPCAwIHx8IGNvbCA+PSBHUklEX0NPTFMpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IHJvdywgY29sIH07XG4gIH1cblxuICBzZXRIb3ZlckNlbGwoY2VsbDogeyByb3c6IG51bWJlcjsgY29sOiBudW1iZXIgfSB8IG51bGwsIHRvb2w6IFRvb2xNb2RlKTogdm9pZCB7XG4gICAgdGhpcy5ob3ZlcmVkQ2VsbCA9IGNlbGw7XG4gICAgaWYgKCFjZWxsIHx8IHRoaXMuY2FtZXJhTW9kZSAhPT0gJ3NpZGUnIHx8IHRoaXMuaXNUaXRsZVNob3djYXNlIHx8IHRoaXMucmFpbkFjdGl2ZSkge1xuICAgICAgdGhpcy5ob3Zlck1lc2gudmlzaWJsZSA9IGZhbHNlO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGhhbGZXID0gKEdSSURfQ09MUyAqIENFTExfVykgKiAwLjU7XG4gICAgY29uc3QgY3ggPSAtaGFsZlcgKyAoY2VsbC5jb2wgKyAwLjUpICogQ0VMTF9XO1xuICAgIGNvbnN0IGN5ID0gY2VsbC5yb3cgKiBDRUxMX0ggKyBDRUxMX0ggKiAwLjUgKyAwLjE7XG4gICAgdGhpcy5ob3Zlck1lc2gucG9zaXRpb24uc2V0KGN4LCBjeSwgMC4wOCk7XG4gICAgdGhpcy5ob3Zlck1hdC5jb2xvci5zZXRIZXgodG9vbCA9PT0gJ2VyYXNlJyA/IDB4ZTA0YzNmIDogMHhmNGM1NmMpO1xuICAgIHRoaXMuaG92ZXJNZXNoLnZpc2libGUgPSB0cnVlO1xuICB9XG5cbiAgZ2V0Q2FtZXJhUG9zaXRpb24oKTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgejogbnVtYmVyIH0ge1xuICAgIHJldHVybiB7XG4gICAgICB4OiBNYXRoLnJvdW5kKHRoaXMuY2FtZXJhLnBvc2l0aW9uLnggKiAxMDApIC8gMTAwLFxuICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLmNhbWVyYS5wb3NpdGlvbi55ICogMTAwKSAvIDEwMCxcbiAgICAgIHo6IE1hdGgucm91bmQodGhpcy5jYW1lcmEucG9zaXRpb24ueiAqIDEwMCkgLyAxMDAsXG4gICAgfTtcbiAgfVxuXG4gIHVwZGF0ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuXG4gICAgLy8gMS4gQ2FtZXJhIG1vdmVtZW50XG4gICAgaWYgKHRoaXMuaXNUaXRsZVNob3djYXNlKSB7XG4gICAgICB0aGlzLnRpdGxlQW5nbGUgKz0gZHQgKiAwLjE0O1xuICAgICAgY29uc3QgciA9IDEyLjY7XG4gICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbi5zZXQoXG4gICAgICAgIC0yLjIgKyBNYXRoLmNvcyh0aGlzLnRpdGxlQW5nbGUpICogcixcbiAgICAgICAgNS40ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMC4zNSkgKiAwLjM1LFxuICAgICAgICAtMy42ICsgTWF0aC5zaW4odGhpcy50aXRsZUFuZ2xlKSAqIHIsXG4gICAgICApO1xuICAgICAgdGhpcy5jYW1lcmEubG9va0F0KC0yLjAsIDIuMywgLTMuOCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNhbUxlcnBBbHBoYSA8IDEpIHtcbiAgICAgIHRoaXMuY2FtTGVycEFscGhhID0gTWF0aC5taW4oMSwgdGhpcy5jYW1MZXJwQWxwaGEgKyBkdCAqIDIuNik7XG4gICAgICBjb25zdCBlYXNlID0gMSAtIE1hdGgucG93KDEgLSB0aGlzLmNhbUxlcnBBbHBoYSwgMyk7XG4gICAgICB0aGlzLmNhbWVyYS5wb3NpdGlvbi5sZXJwVmVjdG9ycyh0aGlzLmNhbVN0YXJ0UG9zLCB0aGlzLmNhbUdvYWxQb3MsIGVhc2UpO1xuICAgICAgdGhpcy5jb250cm9scy50YXJnZXQubGVycFZlY3RvcnModGhpcy5jYW1TdGFydFRhcmdldCwgdGhpcy5jYW1Hb2FsVGFyZ2V0LCBlYXNlKTtcbiAgICAgIHRoaXMuY2FtZXJhLmxvb2tBdCh0aGlzLmNvbnRyb2xzLnRhcmdldCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNhbWVyYU1vZGUgPT09ICdvcmJpdCcpIHtcbiAgICAgIHRoaXMuY29udHJvbHMudXBkYXRlKCk7XG4gICAgfVxuXG4gICAgLy8gMi4gU29mdCByZWQgc3RyZXNzIGdsb3cgcHVsc2Ugb24gd2VhayBtYXNvbnJ5XG4gICAgaWYgKHRoaXMubGFzdEFuYWx5c2lzKSB7XG4gICAgICBjb25zdCBwdWxzZSA9IDAuNzggKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA1LjIpICogMC4yMjtcbiAgICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICAgIGNvbnN0IGN2ID0gdGhpcy5jZWxsVmlzdWFsc1tyXVtjXTtcbiAgICAgICAgICBpZiAoIWN2KSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBzdGF0ID0gdGhpcy5sYXN0QW5hbHlzaXMuYmxvY2tNYXAuZ2V0KGNlbGxLZXkociwgYykpO1xuICAgICAgICAgIGlmIChzdGF0ICYmIHN0YXQuc3RyZXNzID4gMC41Mikge1xuICAgICAgICAgICAgY29uc3QgaW50ZW5zaXR5ID0gTWF0aC5taW4oMS4xNSwgKHN0YXQuc3RyZXNzIC0gMC41MikgKiAxLjY1KSAqIHB1bHNlO1xuICAgICAgICAgICAgY3YubWF0ZXJpYWwuZW1pc3NpdmVJbnRlbnNpdHkgPSBpbnRlbnNpdHk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGN2Lm1hdGVyaWFsLmVtaXNzaXZlSW50ZW5zaXR5ID0gMDtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBBbmltYXRlIHN1YnRsZSB3YXJuaW5nIGxlYW4gb3IgY29sbGFwc2UgdHVtYmxlIGR1cmluZyByYWluIHRlc3RcbiAgICAgICAgICBpZiAoY3YuZmFsbGluZykge1xuICAgICAgICAgICAgY3YuZmFsbFZlbC55IC09IDkuOCAqIGR0O1xuICAgICAgICAgICAgY3YuZ3JvdXAucG9zaXRpb24uYWRkU2NhbGVkVmVjdG9yKGN2LmZhbGxWZWwsIGR0KTtcbiAgICAgICAgICAgIGN2Lmdyb3VwLnJvdGF0aW9uLnogKz0gY3Yucm90VmVsLnogKiBkdDtcbiAgICAgICAgICAgIGlmIChjdi5ncm91cC5wb3NpdGlvbi55IDwgLXIgKiBDRUxMX0gpIHtcbiAgICAgICAgICAgICAgY3YuZ3JvdXAucG9zaXRpb24ueSA9IC1yICogQ0VMTF9IO1xuICAgICAgICAgICAgICBjdi5mYWxsVmVsLm11bHRpcGx5U2NhbGFyKDAuMyk7XG4gICAgICAgICAgICAgIGN2LnJvdFZlbC5tdWx0aXBseVNjYWxhcigwLjUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSBpZiAodGhpcy5yYWluQWN0aXZlICYmIHN0YXQgJiYgc3RhdC5zdHJlc3MgPiAwLjcyKSB7XG4gICAgICAgICAgICBjb25zdCB0YXJnZXRMZWFuID0gLShzdGF0LnN0cmVzcyAtIDAuNzIpICogMC4xNDtcbiAgICAgICAgICAgIGN2LmxlYW5BbmdsZSArPSAodGFyZ2V0TGVhbiAtIGN2LmxlYW5BbmdsZSkgKiBNYXRoLm1pbigxLCBkdCAqIDQpO1xuICAgICAgICAgICAgY3YuZ3JvdXAucm90YXRpb24ueiA9IGN2LmxlYW5BbmdsZTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBSYWluIHN0cmVha3MgJiBydW5vZmYgd2F0ZXIgcG9vbCBhbmltYXRpb25cbiAgICBpZiAodGhpcy5yYWluQWN0aXZlKSB7XG4gICAgICBjb25zdCBzcGVlZCA9IDEzLjUgKyB0aGlzLnJhaW5TdHJlbmd0aCAqIDUuMDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5yYWluQ291bnQ7IGkrKykge1xuICAgICAgICBjb25zdCBiYXNlID0gaSAqIDY7XG4gICAgICAgIHRoaXMucmFpblBvc2l0aW9uc1tiYXNlXSArPSAyLjIgKiBkdDtcbiAgICAgICAgdGhpcy5yYWluUG9zaXRpb25zW2Jhc2UgKyAxXSAtPSBzcGVlZCAqIGR0O1xuICAgICAgICB0aGlzLnJhaW5Qb3NpdGlvbnNbYmFzZSArIDNdICs9IDIuMiAqIGR0O1xuICAgICAgICB0aGlzLnJhaW5Qb3NpdGlvbnNbYmFzZSArIDRdIC09IHNwZWVkICogZHQ7XG4gICAgICAgIGlmICh0aGlzLnJhaW5Qb3NpdGlvbnNbYmFzZSArIDRdIDwgMC4wNSkge1xuICAgICAgICAgIHRoaXMucmVzZXRSYWluRHJvcChpLCBmYWxzZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMucmFpbkxpbmVzLmdlb21ldHJ5LmF0dHJpYnV0ZXMucG9zaXRpb24ubmVlZHNVcGRhdGUgPSB0cnVlO1xuXG4gICAgICAvLyBXYXRlciBwb29sIGJlaGluZCBpbm5lciB3YWxsIGZhY2VcbiAgICAgIGNvbnN0IHRhcmdldFdhdGVySCA9IE1hdGgubWF4KDAuMTIsICh0aGlzLmxhc3RBbmFseXNpcz8ud2F0ZXJMZXZlbFJvd3MgPz8gMCkgKiBDRUxMX0ggKiB0aGlzLnJhaW5TdHJlbmd0aCk7XG4gICAgICB0aGlzLndhdGVyUG9vbE1lc2gudmlzaWJsZSA9IHRhcmdldFdhdGVySCA+IDAuMTY7XG4gICAgICBjb25zdCByaXBwbGUgPSAxICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNi4wKSAqIDAuMDI1O1xuICAgICAgdGhpcy53YXRlclBvb2xNZXNoLnNjYWxlLnNldCgxLCB0YXJnZXRXYXRlckggKiByaXBwbGUsIDEpO1xuXG4gICAgICAvLyBBbmltYXRlIGRyYWluYWdlIHNwb3V0IGpldHNcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5hY3RpdmVXYXRlckpldHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3QgamV0ID0gdGhpcy5hY3RpdmVXYXRlckpldHNbaV07XG4gICAgICAgIGpldC5tZXNoLnZpc2libGUgPSB0aGlzLnJhaW5TdHJlbmd0aCA+IDAuMTg7XG4gICAgICAgIGNvbnN0IHB1bHNlU2NhbGUgPSAwLjg1ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMTQgKyBpICogMS43KSAqIDAuMTU7XG4gICAgICAgIGpldC5tZXNoLnNjYWxlLnNldChwdWxzZVNjYWxlLCAwLjcgKyB0aGlzLnJhaW5TdHJlbmd0aCAqIDAuNTUsIHB1bHNlU2NhbGUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJlbmRlcigpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlcmVyLnJlbmRlcih0aGlzLnNjZW5lLCB0aGlzLmNhbWVyYSk7XG4gIH1cblxuICByZXNpemUoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHdpbmRvdy5pbm5lcldpZHRoO1xuICAgIGNvbnN0IGggPSB3aW5kb3cuaW5uZXJIZWlnaHQ7XG4gICAgaWYgKHcgPD0gMCB8fCBoIDw9IDApIHJldHVybjtcblxuICAgIHRoaXMuY2FtZXJhLmFzcGVjdCA9IHcgLyBoO1xuICAgIHRoaXMuY2FtZXJhLmZvdiA9IHcgPCBoID8gNDYgOiAzODtcbiAgICB0aGlzLmNhbWVyYS51cGRhdGVQcm9qZWN0aW9uTWF0cml4KCk7XG4gICAgdGhpcy5yZW5kZXJlci5zZXRTaXplKHcsIGgsIGZhbHNlKTtcblxuICAgIGlmICghdGhpcy5pc1RpdGxlU2hvd2Nhc2UgJiYgdGhpcy5jYW1lcmFNb2RlID09PSAnc2lkZScpIHtcbiAgICAgIHRoaXMuc2V0Q2FtZXJhTW9kZSgnc2lkZScsIHRydWUpO1xuICAgIH1cbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5jb250cm9scy5kaXNwb3NlKCk7XG4gICAgdGhpcy5yZW5kZXJlci5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBUSFJFRSBmcm9tICd0aHJlZSc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgV2FybXVwT3B0aW9ucyB7XG4gIHJlbmRlcmVyOiBUSFJFRS5XZWJHTFJlbmRlcmVyO1xuICBzY2VuZTogVEhSRUUuU2NlbmU7XG4gIGNhbWVyYTogVEhSRUUuQ2FtZXJhO1xuICB0ZXh0dXJlcz86IFRIUkVFLlRleHR1cmVbXTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHdhcm11cFNoYWRlcnMoe1xuICByZW5kZXJlcixcbiAgc2NlbmUsXG4gIGNhbWVyYSxcbiAgdGV4dHVyZXMgPSBbXSxcbn06IFdhcm11cE9wdGlvbnMpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc2F2ZWRTdGF0ZTogQXJyYXk8e1xuICAgIG9iajogVEhSRUUuT2JqZWN0M0Q7XG4gICAgdmlzaWJsZTogYm9vbGVhbjtcbiAgICBmcnVzdHVtQ3VsbGVkOiBib29sZWFuO1xuICB9PiA9IFtdO1xuXG4gIGNvbnN0IGxpdmVWaXNpYmxlTGlnaHRzID0gbmV3IFNldDxUSFJFRS5MaWdodD4oKTtcbiAgc2NlbmUudHJhdmVyc2VWaXNpYmxlKChvYmopID0+IHtcbiAgICBpZiAob2JqIGluc3RhbmNlb2YgVEhSRUUuTGlnaHQpIGxpdmVWaXNpYmxlTGlnaHRzLmFkZChvYmopO1xuICB9KTtcblxuICB0cnkge1xuICAgIHNjZW5lLnRyYXZlcnNlKChvYmopID0+IHtcbiAgICAgIGlmIChvYmogaW5zdGFuY2VvZiBUSFJFRS5MaWdodCkge1xuICAgICAgICBpZiAob2JqLnZpc2libGUgJiYgIWxpdmVWaXNpYmxlTGlnaHRzLmhhcyhvYmopKSB7XG4gICAgICAgICAgc2F2ZWRTdGF0ZS5wdXNoKHtcbiAgICAgICAgICAgIG9iaixcbiAgICAgICAgICAgIHZpc2libGU6IG9iai52aXNpYmxlLFxuICAgICAgICAgICAgZnJ1c3R1bUN1bGxlZDogb2JqLmZydXN0dW1DdWxsZWQsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgb2JqLnZpc2libGUgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAob2JqIGluc3RhbmNlb2YgVEhSRUUuQ2FtZXJhKSByZXR1cm47XG4gICAgICBpZiAoIW9iai52aXNpYmxlIHx8IG9iai5mcnVzdHVtQ3VsbGVkKSB7XG4gICAgICAgIHNhdmVkU3RhdGUucHVzaCh7XG4gICAgICAgICAgb2JqLFxuICAgICAgICAgIHZpc2libGU6IG9iai52aXNpYmxlLFxuICAgICAgICAgIGZydXN0dW1DdWxsZWQ6IG9iai5mcnVzdHVtQ3VsbGVkLFxuICAgICAgICB9KTtcbiAgICAgICAgb2JqLnZpc2libGUgPSB0cnVlO1xuICAgICAgICBvYmouZnJ1c3R1bUN1bGxlZCA9IGZhbHNlO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCB0ZXggb2YgdGV4dHVyZXMpIHJlbmRlcmVyLmluaXRUZXh0dXJlKHRleCk7XG4gICAgYXdhaXQgcmVuZGVyZXIuY29tcGlsZUFzeW5jKHNjZW5lLCBjYW1lcmEpO1xuICAgIHJlbmRlcmVyLnJlbmRlcihzY2VuZSwgY2FtZXJhKTtcbiAgICBhd2FpdCBuZXcgUHJvbWlzZTx2b2lkPigocmVzb2x2ZSkgPT4gcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHJlc29sdmUoKSkpO1xuICB9IGZpbmFsbHkge1xuICAgIGZvciAoY29uc3QgZW50cnkgb2Ygc2F2ZWRTdGF0ZSkge1xuICAgICAgZW50cnkub2JqLnZpc2libGUgPSBlbnRyeS52aXNpYmxlO1xuICAgICAgZW50cnkub2JqLmZydXN0dW1DdWxsZWQgPSBlbnRyeS5mcnVzdHVtQ3VsbGVkO1xuICAgIH1cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIFNvdW5kQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSByYWluU291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByYWluR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByYWluQnVmZmVyOiBBdWRpb0J1ZmZlciB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2dyYW5pdGVfd2FsbF9zdGF0aWNzX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9zYXZhbm5hLm1wMycsXG4gICAgICBwbGFjZV9oZWF2eTogJ2Fzc2V0cy9hdWRpby9zZnhfcGxhY2VfaGVhdnkud2F2JyxcbiAgICAgIHBsYWNlX21lZGl1bTogJ2Fzc2V0cy9hdWRpby9zZnhfcGxhY2VfbWVkaXVtLndhdicsXG4gICAgICBwbGFjZV9kcmFpbjogJ2Fzc2V0cy9hdWRpby9zZnhfcGxhY2VfZHJhaW4ud2F2JyxcbiAgICAgIHJlbW92ZTogJ2Fzc2V0cy9hdWRpby9zZnhfcmVtb3ZlLndhdicsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICAgIGFkdmlzb3I6ICdhc3NldHMvYXVkaW8vc2Z4X2Fkdmlzb3Iud2F2JyxcbiAgICAgIHJhaW46ICdhc3NldHMvYXVkaW8vc2Z4X3JhaW5fbG9vcC53YXYnLFxuICAgICAgcnVtYmxlOiAnYXNzZXRzL2F1ZGlvL3NmeF9ydW1ibGUud2F2JyxcbiAgICAgIHN1Y2Nlc3M6ICdhc3NldHMvYXVkaW8vc2Z4X3N1Y2Nlc3Mud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gIH1cblxuICBwbGF5UGxhY2Uoa2luZDogJ2hlYXZ5JyB8ICdtZWRpdW0nIHwgJ2RyYWluJyB8ICdjYXBzdG9uZScpOiB2b2lkIHtcbiAgICBpZiAoa2luZCA9PT0gJ2hlYXZ5Jykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwbGFjZV9oZWF2eScsIHsgdm9sdW1lOiAwLjgsIGppdHRlcjogMC4wNiB9KTtcbiAgICB9IGVsc2UgaWYgKGtpbmQgPT09ICdkcmFpbicpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGxhY2VfZHJhaW4nLCB7IHZvbHVtZTogMC43Miwgaml0dGVyOiAwLjA2IH0pO1xuICAgIH0gZWxzZSBpZiAoa2luZCA9PT0gJ2NhcHN0b25lJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwbGFjZV9tZWRpdW0nLCB7IHZvbHVtZTogMC42NSwgcmF0ZTogMS4xOCwgaml0dGVyOiAwLjA1IH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BsYWNlX21lZGl1bScsIHsgdm9sdW1lOiAwLjcyLCBqaXR0ZXI6IDAuMDcgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheVJlbW92ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3JlbW92ZScsIHsgdm9sdW1lOiAwLjYsIGppdHRlcjogMC4wOCB9KTtcbiAgfVxuXG4gIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgeyB2b2x1bWU6IDAuNSwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgcGxheUFkdmlzb3IoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdhZHZpc29yJywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gIH1cblxuICBwbGF5UnVtYmxlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncnVtYmxlJywgeyB2b2x1bWU6IDAuODUsIG1pbkdhcE1zOiA0MDAgfSk7XG4gIH1cblxuICBwbGF5U3VjY2VzcygpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N1Y2Nlc3MnLCB7IHZvbHVtZTogMC44IH0pO1xuICB9XG5cbiAgYXN5bmMgc3RhcnRSYWluQW1iaWVuY2UoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5zdG9wUmFpbkFtYmllbmNlKCk7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5hdWRpby5jb250ZXh0O1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhYnVzKSByZXR1cm47XG5cbiAgICB0cnkge1xuICAgICAgaWYgKCF0aGlzLnJhaW5CdWZmZXIpIHtcbiAgICAgICAgY29uc3QgcmVzcCA9IGF3YWl0IGZldGNoKCdhc3NldHMvYXVkaW8vc2Z4X3JhaW5fbG9vcC53YXYnKTtcbiAgICAgICAgY29uc3QgYXJyID0gYXdhaXQgcmVzcC5hcnJheUJ1ZmZlcigpO1xuICAgICAgICB0aGlzLnJhaW5CdWZmZXIgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGFycik7XG4gICAgICB9XG4gICAgICBjb25zdCBzcmMgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBzcmMuYnVmZmVyID0gdGhpcy5yYWluQnVmZmVyO1xuICAgICAgc3JjLmxvb3AgPSB0cnVlO1xuXG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgY3R4LmN1cnJlbnRUaW1lKTtcbiAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjQ1LCBjdHguY3VycmVudFRpbWUgKyAwLjUpO1xuXG4gICAgICBzcmMuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChidXMpO1xuICAgICAgc3JjLnN0YXJ0KCk7XG4gICAgICB0aGlzLnJhaW5Tb3VyY2UgPSBzcmM7XG4gICAgICB0aGlzLnJhaW5HYWluID0gZ2FpbjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGxiYWNrIGdyYWNlZnVsbHkgaWYgYXVkaW8gZGVjb2RlIGlzIHVuYXZhaWxhYmxlXG4gICAgfVxuICB9XG5cbiAgc3RvcFJhaW5BbWJpZW5jZSgpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmF1ZGlvLmNvbnRleHQ7XG4gICAgaWYgKHRoaXMucmFpbkdhaW4gJiYgY3R4KSB7XG4gICAgICB0cnkge1xuICAgICAgICB0aGlzLnJhaW5HYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzKGN0eC5jdXJyZW50VGltZSk7XG4gICAgICAgIHRoaXMucmFpbkdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMDEsIGN0eC5jdXJyZW50VGltZSArIDAuMjUpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIGlnbm9yZVxuICAgICAgfVxuICAgIH1cbiAgICBjb25zdCBzcmMgPSB0aGlzLnJhaW5Tb3VyY2U7XG4gICAgdGhpcy5yYWluU291cmNlID0gbnVsbDtcbiAgICB0aGlzLnJhaW5HYWluID0gbnVsbDtcbiAgICBpZiAoc3JjKSB7XG4gICAgICBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBzcmMuc3RvcCgpO1xuICAgICAgICAgIHNyYy5kaXNjb25uZWN0KCk7XG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIGlnbm9yZVxuICAgICAgICB9XG4gICAgICB9LCAyODApO1xuICAgIH1cbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuc3RvcFJhaW5BbWJpZW5jZSgpO1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUge1xuICBDYW1lcmFNb2RlLFxuICBDb25jZXB0RGVmaW5pdGlvbixcbiAgU3RhZ2VDb25maWcsXG4gIFRvb2xNb2RlLFxuICBXYWxsQW5hbHlzaXMsXG59IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgQ09OQ0VQVFMsIFNUQUdFUywgVFVUT1JJQUxfU1RFUFMgfSBmcm9tICcuL3N0YWdlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgVUlDYWxsYmFja3Mge1xuICBvblN0YXJ0R2FtZTogKCkgPT4gdm9pZDtcbiAgb25TZWxlY3RTdGFnZTogKHN0YWdlSWQ6IG51bWJlcikgPT4gdm9pZDtcbiAgb25TZWxlY3RUb29sOiAodG9vbDogVG9vbE1vZGUpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlQ2FtZXJhOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZVBsdW1iOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZVZlY3RvcnM6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdm9pZDtcbiAgb25Mb2FkU3RhcnRlcjogKCkgPT4gdm9pZDtcbiAgb25DbGVhcldhbGw6ICgpID0+IHZvaWQ7XG4gIG9uUnVuUmFpblRlc3Q6ICgpID0+IHZvaWQ7XG4gIG9uU2tpcFR1dG9yaWFsOiAoKSA9PiB2b2lkO1xuICBvbk1vZGFsQ2xvc2VkOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgR2FtZVVJIHtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290JykgYXMgSFRNTERpdkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBzdGFnZVNlbGVjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGFnZS1zZWxlY3QnKSBhcyBIVE1MU2VsZWN0RWxlbWVudDtcbiAgcHJpdmF0ZSBtZXRyaWNTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWV0cmljLXN0YWJpbGl0eScpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSBtZXRyaWNIZWlnaHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWV0cmljLWhlaWdodCcpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSBtZXRyaWNCYXR0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWV0cmljLWJhdHRlcicpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSBtZXRyaWNEcmFpbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWV0cmljLWRyYWlucycpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSBtZXRyaWNEcmFpbldyYXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWV0cmljLWRyYWluLXdyYXAnKSBhcyBIVE1MRGl2RWxlbWVudDtcblxuICBwcml2YXRlIGJ0bkNhbWVyYSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2FtZXJhJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUGx1bWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBsdW1iJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVmVjdG9ycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdmVjdG9ycycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkdsb3NzYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHR1dG9yaWFsQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3R1dG9yaWFsLWJhbm5lcicpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIHR1dG9yaWFsU3RlcFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC1zdGVwLXRhZycpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIHR1dG9yaWFsVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0dXRvcmlhbC10ZXh0JykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU2tpcFR1dG9yaWFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1za2lwLXR1dG9yaWFsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBhZHZpc29yQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Fkdmlzb3ItYmFyJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgYWR2aXNvclRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWR2aXNvci10ZXh0JykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgdmVjdG9yTGVnZW5kID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZlY3Rvci1sZWdlbmQnKSBhcyBIVE1MRGl2RWxlbWVudDtcblxuICBwcml2YXRlIHBhbGV0dGVCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGFsZXR0ZS1iYXInKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSBibG9ja0J1dHRvbnM6IEhUTUxCdXR0b25FbGVtZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBidG5HdWlkZUZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWd1aWRlLWZpbGwnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5DbGVhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xlYXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SYWluVGVzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmFpbi10ZXN0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmFpblByb2dyZXNzUGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyYWluLXByb2dyZXNzLXBpbGwnKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSByYWluQmFyRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyYWluLWJhci1maWxsJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgcmFpblN0YXR1c0xhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JhaW4tc3RhdHVzLWxhYmVsJykgYXMgSFRNTFNwYW5FbGVtZW50O1xuXG4gIHByaXZhdGUgbW9kYWxCYWNrZHJvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1iYWNrZHJvcCcpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWtpY2tlcicpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtdGl0bGUnKSBhcyBIVE1MSGVhZGluZ0VsZW1lbnQ7XG4gIHByaXZhdGUgbW9kYWxCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWJvZHknKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RhbFBsYWluQm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXBsYWluLWJveCcpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsUGxhaW5UZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXBsYWluLXRleHQnKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSBtb2RhbEV4dHJhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWV4dHJhJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgbW9kYWxBY3Rpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWFjdGlvbnMnKSBhcyBIVE1MRGl2RWxlbWVudDtcblxuICBwcml2YXRlIGNhbGxiYWNrczogVUlDYWxsYmFja3M7XG4gIHByaXZhdGUgbW9kYWxPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgaXNUb3VjaCA9IHdpbmRvdy5tYXRjaE1lZGlhKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBVSUNhbGxiYWNrcykge1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuICAgIHRoaXMuYmxvY2tCdXR0b25zID0gQXJyYXkuZnJvbSh0aGlzLnBhbGV0dGVCYXIucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5ibG9jay1idG4nKSk7XG5cbiAgICAvLyBQb3B1bGF0ZSBzdGFnZSBzZWxlY3RvclxuICAgIGZvciAoY29uc3Qgc3Qgb2YgU1RBR0VTKSB7XG4gICAgICBjb25zdCBvcHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdvcHRpb24nKTtcbiAgICAgIG9wdC52YWx1ZSA9IFN0cmluZyhzdC5pZCk7XG4gICAgICBvcHQudGV4dENvbnRlbnQgPSBzdC5zaG9ydE5hbWU7XG4gICAgICB0aGlzLnN0YWdlU2VsZWN0LmFwcGVuZENoaWxkKG9wdCk7XG4gICAgfVxuXG4gICAgLy8gV2lyZSBldmVudHNcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25TdGFydEdhbWUoKSk7XG4gICAgdGhpcy5zdGFnZVNlbGVjdC5hZGRFdmVudExpc3RlbmVyKCdjaGFuZ2UnLCAoKSA9PiB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdFN0YWdlKE51bWJlcih0aGlzLnN0YWdlU2VsZWN0LnZhbHVlKSk7XG4gICAgfSk7XG5cbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLmJsb2NrQnV0dG9ucykge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB0b29sID0gYnRuLmRhdGFzZXQudG9vbCBhcyBUb29sTW9kZSB8IHVuZGVmaW5lZDtcbiAgICAgICAgaWYgKHRvb2wgJiYgIWJ0bi5kaXNhYmxlZCkge1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2VsZWN0VG9vbCh0b29sKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5idG5DYW1lcmEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZUNhbWVyYSgpKTtcbiAgICB0aGlzLmJ0blBsdW1iLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVQbHVtYigpKTtcbiAgICB0aGlzLmJ0blZlY3RvcnMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblRvZ2dsZVZlY3RvcnMoKSk7XG4gICAgdGhpcy5idG5HbG9zc2FyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2hvd0dsb3NzYXJ5TW9kYWwoKSk7XG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVNdXRlKCkpO1xuICAgIHRoaXMuYnRuR3VpZGVGaWxsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Mb2FkU3RhcnRlcigpKTtcbiAgICB0aGlzLmJ0bkNsZWFyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25DbGVhcldhbGwoKSk7XG4gICAgdGhpcy5idG5SYWluVGVzdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uUnVuUmFpblRlc3QoKSk7XG4gICAgdGhpcy5idG5Ta2lwVHV0b3JpYWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblNraXBUdXRvcmlhbCgpKTtcbiAgfVxuXG4gIHNldFJlYWR5KCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJ0blN0YXJ0LmRhdGFzZXQuZ2F0ZSA9ICdyZWFkeSc7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdTdGFydCBCdWlsZGluZyc7XG4gIH1cblxuICBzaG93R2FtZXBsYXkoKTogdm9pZCB7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy51aVJvb3QuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBpc01vZGFsT3BlbigpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tb2RhbE9wZW47XG4gIH1cblxuICBjbG9zZU1vZGFsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5tb2RhbE9wZW4pIHJldHVybjtcbiAgICB0aGlzLm1vZGFsT3BlbiA9IGZhbHNlO1xuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnVpUm9vdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmNhbGxiYWNrcy5vbk1vZGFsQ2xvc2VkKCk7XG4gIH1cblxuICB1cGRhdGVTdGFnZShzdGFnZTogU3RhZ2VDb25maWcsIGNvbXBsZXRlZFN0YWdlczogbnVtYmVyW10pOiB2b2lkIHtcbiAgICB0aGlzLnN0YWdlU2VsZWN0LnZhbHVlID0gU3RyaW5nKHN0YWdlLmlkKTtcbiAgICAvLyBNYXJrIGNvbXBsZXRlZCBzdGFnZXMgaW4gZHJvcGRvd25cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuc3RhZ2VTZWxlY3Qub3B0aW9ucy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3Qgc3QgPSBTVEFHRVNbaV07XG4gICAgICBjb25zdCBkb25lID0gY29tcGxldGVkU3RhZ2VzLmluY2x1ZGVzKHN0LmlkKTtcbiAgICAgIHRoaXMuc3RhZ2VTZWxlY3Qub3B0aW9uc1tpXS50ZXh0Q29udGVudCA9IGRvbmUgPyBgXHUyNzEzICR7c3Quc2hvcnROYW1lfWAgOiBzdC5zaG9ydE5hbWU7XG4gICAgfVxuXG4gICAgLy8gVW5sb2NrL2xvY2sgcGFsZXR0ZSBidXR0b25zXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy5ibG9ja0J1dHRvbnMpIHtcbiAgICAgIGNvbnN0IHRvb2wgPSBidG4uZGF0YXNldC50b29sIGFzIFRvb2xNb2RlO1xuICAgICAgaWYgKHRvb2wgPT09ICdlcmFzZScpIHtcbiAgICAgICAgYnRuLmRpc2FibGVkID0gZmFsc2U7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBidG4uZGlzYWJsZWQgPSAhc3RhZ2UudW5sb2NrZWRUb29scy5pbmNsdWRlcyh0b29sKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLm1ldHJpY0RyYWluV3JhcC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc3RhZ2UudW5sb2NrZWRUb29scy5pbmNsdWRlcygnZHJhaW4nKSk7XG4gIH1cblxuICB1cGRhdGVTZWxlY3RlZFRvb2wodG9vbDogVG9vbE1vZGUpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLmJsb2NrQnV0dG9ucykge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgYnRuLmRhdGFzZXQudG9vbCA9PT0gdG9vbCk7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlQ2FtZXJhQnV0dG9uKG1vZGU6IENhbWVyYU1vZGUpOiB2b2lkIHtcbiAgICB0aGlzLmJ0bkNhbWVyYS50ZXh0Q29udGVudCA9IG1vZGUgPT09ICdzaWRlJyA/ICdPcmJpdCAzRCcgOiAnU2lkZSBWaWV3JztcbiAgICB0aGlzLmJ0bkNhbWVyYS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBtb2RlID09PSAnb3JiaXQnKTtcbiAgfVxuXG4gIHVwZGF0ZVBsdW1iQnV0dG9uKGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuUGx1bWIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYWN0aXZlKTtcbiAgfVxuXG4gIHVwZGF0ZVZlY3RvcnNCdXR0b24oYWN0aXZlOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5WZWN0b3JzLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGFjdGl2ZSk7XG4gICAgdGhpcy52ZWN0b3JMZWdlbmQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWFjdGl2ZSk7XG4gIH1cblxuICB1cGRhdGVNdXRlQnV0dG9uKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NvdW5kIE9uJztcbiAgfVxuXG4gIHVwZGF0ZUFuYWx5c2lzKGFuYWx5c2lzOiBXYWxsQW5hbHlzaXMsIHN0YWdlOiBTdGFnZUNvbmZpZyk6IHZvaWQge1xuICAgIHRoaXMubWV0cmljU3RhYmlsaXR5LnRleHRDb250ZW50ID0gYCR7YW5hbHlzaXMuc3RhYmlsaXR5U2NvcmV9JWA7XG4gICAgdGhpcy5tZXRyaWNTdGFiaWxpdHkuY2xhc3NOYW1lID0gJ21ldHJpYy12YWwgJyArIChcbiAgICAgIGFuYWx5c2lzLnN0YWJpbGl0eVNjb3JlID49IHN0YWdlLm1pblN0YWJpbGl0eVxuICAgICAgICA/ICdnb29kJ1xuICAgICAgICA6IGFuYWx5c2lzLnN0YWJpbGl0eVNjb3JlID49IDU1XG4gICAgICAgID8gJ3dhcm4nXG4gICAgICAgIDogJ2JhZCdcbiAgICApO1xuXG4gICAgdGhpcy5tZXRyaWNIZWlnaHQudGV4dENvbnRlbnQgPSBgJHthbmFseXNpcy5tYXhDb3Vyc2VSZWFjaGVkfSAvICR7c3RhZ2UudGFyZ2V0Q291cnNlc31gO1xuICAgIHRoaXMubWV0cmljSGVpZ2h0LmNsYXNzTmFtZSA9ICdtZXRyaWMtdmFsICcgKyAoXG4gICAgICBhbmFseXNpcy5tYXhDb3Vyc2VSZWFjaGVkID49IHN0YWdlLnRhcmdldENvdXJzZXMgPyAnZ29vZCcgOiAnJ1xuICAgICk7XG5cbiAgICB0aGlzLm1ldHJpY0JhdHRlci50ZXh0Q29udGVudCA9IGAke2FuYWx5c2lzLmJhdHRlckFuZ2xlRGVnLnRvRml4ZWQoMSl9XHUwMEIwYDtcbiAgICB0aGlzLm1ldHJpY0JhdHRlci5jbGFzc05hbWUgPSAnbWV0cmljLXZhbCAnICsgKFxuICAgICAgYW5hbHlzaXMubWF4Q291cnNlUmVhY2hlZCA8IDJcbiAgICAgICAgPyAnJ1xuICAgICAgICA6IGFuYWx5c2lzLmJhdHRlckFuZ2xlRGVnID49IDUgJiYgYW5hbHlzaXMuYmF0dGVyQW5nbGVEZWcgPD0gMThcbiAgICAgICAgPyAnZ29vZCdcbiAgICAgICAgOiAnd2FybidcbiAgICApO1xuXG4gICAgdGhpcy5tZXRyaWNEcmFpbnMudGV4dENvbnRlbnQgPSBgJHthbmFseXNpcy5kcmFpbkNvdW50fWA7XG4gICAgdGhpcy5tZXRyaWNEcmFpbnMuY2xhc3NOYW1lID0gJ21ldHJpYy12YWwgJyArIChcbiAgICAgIGFuYWx5c2lzLmRyYWluQ291bnQgPj0gc3RhZ2UubWluRHJhaW5zUmVjb21tZW5kZWQgPyAnZ29vZCcgOiAnd2FybidcbiAgICApO1xuXG4gICAgdGhpcy5hZHZpc29yVGV4dC50ZXh0Q29udGVudCA9IGFuYWx5c2lzLmFkdmlzb3JNZXNzYWdlO1xuICAgIHRoaXMuYWR2aXNvckJhci5jbGFzc0xpc3QucmVtb3ZlKCdnb29kJywgJ2RhbmdlcicpO1xuICAgIGlmIChhbmFseXNpcy5hZHZpc29yVG9uZSA9PT0gJ2dvb2QnKSB0aGlzLmFkdmlzb3JCYXIuY2xhc3NMaXN0LmFkZCgnZ29vZCcpO1xuICAgIGlmIChhbmFseXNpcy5hZHZpc29yVG9uZSA9PT0gJ2RhbmdlcicpIHRoaXMuYWR2aXNvckJhci5jbGFzc0xpc3QuYWRkKCdkYW5nZXInKTtcbiAgfVxuXG4gIHVwZGF0ZVR1dG9yaWFsU3RlcChzdGVwSW5kZXg6IG51bWJlciB8IG51bGwpOiB2b2lkIHtcbiAgICBpZiAoc3RlcEluZGV4ID09PSBudWxsIHx8IHN0ZXBJbmRleCA8IDAgfHwgc3RlcEluZGV4ID49IFRVVE9SSUFMX1NURVBTLmxlbmd0aCkge1xuICAgICAgdGhpcy50dXRvcmlhbEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc3RlcCA9IFRVVE9SSUFMX1NURVBTW3N0ZXBJbmRleF07XG4gICAgdGhpcy50dXRvcmlhbFN0ZXBUYWcudGV4dENvbnRlbnQgPSBzdGVwLnRhZztcbiAgICB0aGlzLnR1dG9yaWFsVGV4dC50ZXh0Q29udGVudCA9IHRoaXMuaXNUb3VjaFxuICAgICAgPyBzdGVwLnRleHQucmVwbGFjZSgnVGFwIG9yIGNsaWNrJywgJ1RhcCcpLnJlcGxhY2UoJyhvciBwcmVzcyBWKScsICcnKS5yZXBsYWNlKCcob3IgcHJlc3MgU3BhY2UpJywgJycpXG4gICAgICA6IHN0ZXAudGV4dDtcbiAgICB0aGlzLnR1dG9yaWFsQmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgdXBkYXRlUmFpblRlc3RpbmcodGVzdGluZzogYm9vbGVhbiwgcHJvZ3Jlc3M6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMucmFpblByb2dyZXNzUGlsbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhdGVzdGluZyk7XG4gICAgdGhpcy5idG5SYWluVGVzdC5jbGFzc0xpc3QudG9nZ2xlKCd0ZXN0aW5nJywgdGVzdGluZyk7XG4gICAgdGhpcy5idG5SYWluVGVzdC50ZXh0Q29udGVudCA9IHRlc3RpbmcgPyAnU3RvcCBSYWluJyA6ICdSdW4gUmFpbiBUZXN0JztcbiAgICB0aGlzLnJhaW5CYXJGaWxsLnN0eWxlLndpZHRoID0gYCR7TWF0aC5yb3VuZChwcm9ncmVzcyAqIDEwMCl9JWA7XG4gICAgdGhpcy5yYWluU3RhdHVzTGFiZWwudGV4dENvbnRlbnQgPSBwcm9ncmVzcyA8IDAuNSA/ICdSYWluIFJpc2luZ1x1MjAyNicgOiAnUGVhayBSdW5vZmYhJztcbiAgICB0aGlzLmJ0bkNsZWFyLmRpc2FibGVkID0gdGVzdGluZztcbiAgICB0aGlzLmJ0bkd1aWRlRmlsbC5kaXNhYmxlZCA9IHRlc3Rpbmc7XG4gIH1cblxuICBzaG93Q29uY2VwdE1vZGFsKGNvbmNlcHQ6IENvbmNlcHREZWZpbml0aW9uLCBvbkNvbnRpbnVlPzogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMubW9kYWxPcGVuID0gdHJ1ZTtcbiAgICB0aGlzLnVpUm9vdC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLm1vZGFsS2lja2VyLnRleHRDb250ZW50ID0gY29uY2VwdC5raWNrZXI7XG4gICAgdGhpcy5tb2RhbFRpdGxlLnRleHRDb250ZW50ID0gY29uY2VwdC50aXRsZTtcbiAgICB0aGlzLm1vZGFsQm9keS50ZXh0Q29udGVudCA9IGNvbmNlcHQuYm9keTtcbiAgICB0aGlzLm1vZGFsUGxhaW5Cb3guY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5tb2RhbFBsYWluVGV4dC50ZXh0Q29udGVudCA9IGNvbmNlcHQucGxhaW5Xb3JkcztcbiAgICB0aGlzLm1vZGFsRXh0cmEuaW5uZXJIVE1MID0gJyc7XG4gICAgdGhpcy5tb2RhbEFjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBidG4uY2xhc3NOYW1lID0gJ2J0bi1wcmltYXJ5JztcbiAgICBidG4udGV4dENvbnRlbnQgPSAnR290IEl0JztcbiAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgIG9uQ29udGludWU/LigpO1xuICAgIH0pO1xuICAgIHRoaXMubW9kYWxBY3Rpb25zLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgc2hvd0dsb3NzYXJ5TW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbE9wZW4gPSB0cnVlO1xuICAgIHRoaXMudWlSb290LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMubW9kYWxLaWNrZXIudGV4dENvbnRlbnQgPSAnTWFzdGVyIE1hc29uIEZpZWxkIEd1aWRlJztcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSAnRW5naW5lZXJpbmcgVGVybXMgaW4gUGxhaW4gV29yZHMnO1xuICAgIHRoaXMubW9kYWxCb2R5LnRleHRDb250ZW50ID1cbiAgICAgICdRdWljayByZWZlcmVuY2UgZm9yIGV2ZXJ5IGRyeS1zdG9uZSBhcmNoaXRlY3R1cmFsIGNvbmNlcHQgdXNlZCBpbiBHcmFuaXRlIFdhbGwgU3RhdGljcy4nO1xuICAgIHRoaXMubW9kYWxQbGFpbkJveC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcblxuICAgIGNvbnN0IGxpc3QgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBsaXN0LmNsYXNzTmFtZSA9ICdnbG9zc2FyeS1saXN0JztcbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhDT05DRVBUUykpIHtcbiAgICAgIGNvbnN0IGMgPSBDT05DRVBUU1trZXldO1xuICAgICAgY29uc3QgZW50cnkgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGVudHJ5LmNsYXNzTmFtZSA9ICdnbG9zc2FyeS1lbnRyeSc7XG4gICAgICBlbnRyeS5pbm5lckhUTUwgPSBgPGRpdiBjbGFzcz1cImdsb3NzYXJ5LXRlcm1cIj4ke2MudGl0bGV9PC9kaXY+PGRpdiBjbGFzcz1cImdsb3NzYXJ5LWRlZlwiPiR7Yy5wbGFpbldvcmRzfTwvZGl2PmA7XG4gICAgICBsaXN0LmFwcGVuZENoaWxkKGVudHJ5KTtcbiAgICB9XG4gICAgdGhpcy5tb2RhbEV4dHJhLmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMubW9kYWxFeHRyYS5hcHBlbmRDaGlsZChsaXN0KTtcblxuICAgIHRoaXMubW9kYWxBY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuICAgIGNvbnN0IGNsb3NlQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgY2xvc2VCdG4uY2xhc3NOYW1lID0gJ2J0bi1wcmltYXJ5JztcbiAgICBjbG9zZUJ0bi50ZXh0Q29udGVudCA9ICdCYWNrIHRvIEJsdWVwcmludCc7XG4gICAgY2xvc2VCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNsb3NlTW9kYWwoKSk7XG4gICAgdGhpcy5tb2RhbEFjdGlvbnMuYXBwZW5kQ2hpbGQoY2xvc2VCdG4pO1xuICAgIHRoaXMubW9kYWxCYWNrZHJvcC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHNob3dSYWluUmVzdWx0TW9kYWwob3B0czoge1xuICAgIHBhc3NlZDogYm9vbGVhbjtcbiAgICBzdGFnZTogU3RhZ2VDb25maWc7XG4gICAgYW5hbHlzaXM6IFdhbGxBbmFseXNpcztcbiAgICBoYXNOZXh0U3RhZ2U6IGJvb2xlYW47XG4gICAgb25OZXh0U3RhZ2U6ICgpID0+IHZvaWQ7XG4gICAgb25SZXZpc2U6ICgpID0+IHZvaWQ7XG4gIH0pOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsT3BlbiA9IHRydWU7XG4gICAgdGhpcy51aVJvb3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5tb2RhbEtpY2tlci50ZXh0Q29udGVudCA9IG9wdHMucGFzc2VkID8gJ1dlYXRoZXIgVGVzdCBQYXNzZWQhJyA6ICdNYXNvbnJ5IFVuc3RhYmxlJztcbiAgICB0aGlzLm1vZGFsVGl0bGUudGV4dENvbnRlbnQgPSBvcHRzLnBhc3NlZFxuICAgICAgPyBgJHtvcHRzLnN0YWdlLnNob3J0TmFtZX0gQ29tcGxldGVgXG4gICAgICA6ICdUaGUgV2FsbCBOZWVkcyBSZWluZm9yY2VtZW50JztcblxuICAgIGlmIChvcHRzLnBhc3NlZCkge1xuICAgICAgdGhpcy5tb2RhbEJvZHkudGV4dENvbnRlbnQgPVxuICAgICAgICBgWW91ciBkcnktc3RvbmUgZ3Jhbml0ZSBlbmNsb3N1cmUgc3Rvb2Qgc3Ryb25nIGFnYWluc3QgdGhlIHNlYXNvbmFsIHN0b3JtIHdpdGggJHtvcHRzLmFuYWx5c2lzLnN0YWJpbGl0eVNjb3JlfSUgc3RhYmlsaXR5IGFuZCBhICR7b3B0cy5hbmFseXNpcy5iYXR0ZXJBbmdsZURlZy50b0ZpeGVkKDEpfVx1MDBCMCBiYXR0ZXJlZCBzbG9wZSFgO1xuICAgICAgdGhpcy5tb2RhbFBsYWluQm94LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5tb2RhbFBsYWluVGV4dC50ZXh0Q29udGVudCA9XG4gICAgICAgIG9wdHMuYW5hbHlzaXMuZHJhaW5Db3VudCA+IDBcbiAgICAgICAgICA/IGBZb3VyICR7b3B0cy5hbmFseXNpcy5kcmFpbkNvdW50fSBkcmFpbmFnZSBjaGFubmVscyB2ZW50ZWQgcmFpbndhdGVyIHNhZmVseSB3aGlsZSB5b3VyIHdpZGUgYmFzZSBhbmQgc3RhZ2dlcmVkIGdyYW5pdGUgY291cnNlcyBsb2NrZWQgdG9nZXRoZXIgdGhyb3VnaCBncmF2aXR5IGFuZCBmcmljdGlvbi5gXG4gICAgICAgICAgOiAnWW91ciB3aWRlIGZvdW5kYXRpb24gYW5kIGdlbnRsZSBpbndhcmQgYmF0dGVyIGRpcmVjdGVkIHRoZSBncmFuaXRlXHUyMDE5cyB3ZWlnaHQgc2FmZWx5IGRvd24gaW50byB0aGUgYmVkcm9ja1x1MjAxNG5vIG1vcnRhciByZXF1aXJlZCEnO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCByZWFzb25zOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgaWYgKG9wdHMuYW5hbHlzaXMubWF4Q291cnNlUmVhY2hlZCA8IG9wdHMuc3RhZ2UudGFyZ2V0Q291cnNlcykge1xuICAgICAgICByZWFzb25zLnB1c2goYEhlaWdodCByZWFjaGVkICR7b3B0cy5hbmFseXNpcy5tYXhDb3Vyc2VSZWFjaGVkfSBvZiAke29wdHMuc3RhZ2UudGFyZ2V0Q291cnNlc30gY291cnNlcy5gKTtcbiAgICAgIH1cbiAgICAgIGlmIChvcHRzLmFuYWx5c2lzLmZhaWxlZENvdW50ID4gMCkge1xuICAgICAgICByZWFzb25zLnB1c2goYCR7b3B0cy5hbmFseXNpcy5mYWlsZWRDb3VudH0gZ2xvd2luZyByZWQgc3RvbmUgYmFuZChzKSBzbGlwcGVkIHVuZGVyIHdhdGVyIHRocnVzdC5gKTtcbiAgICAgIH1cbiAgICAgIGlmIChvcHRzLmFuYWx5c2lzLnN0YWJpbGl0eVNjb3JlIDwgb3B0cy5zdGFnZS5taW5TdGFiaWxpdHkpIHtcbiAgICAgICAgcmVhc29ucy5wdXNoKGBTdGFiaWxpdHkgd2FzICR7b3B0cy5hbmFseXNpcy5zdGFiaWxpdHlTY29yZX0lIChnb2FsOiAke29wdHMuc3RhZ2UubWluU3RhYmlsaXR5fSUpLmApO1xuICAgICAgfVxuICAgICAgdGhpcy5tb2RhbEJvZHkudGV4dENvbnRlbnQgPSByZWFzb25zLmpvaW4oJyAnKTtcbiAgICAgIHRoaXMubW9kYWxQbGFpbkJveC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMubW9kYWxQbGFpblRleHQudGV4dENvbnRlbnQgPSBvcHRzLmFuYWx5c2lzLmFkdmlzb3JNZXNzYWdlO1xuICAgIH1cblxuICAgIHRoaXMubW9kYWxFeHRyYS5pbm5lckhUTUwgPSAnJztcbiAgICB0aGlzLm1vZGFsQWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIGNvbnN0IHJldmlzZUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIHJldmlzZUJ0bi5jbGFzc05hbWUgPSBvcHRzLnBhc3NlZCA/ICdidG4tc2Vjb25kYXJ5JyA6ICdidG4tcHJpbWFyeSc7XG4gICAgcmV2aXNlQnRuLnRleHRDb250ZW50ID0gb3B0cy5wYXNzZWQgPyAnS2VlcCBFZGl0aW5nJyA6ICdSZXZpc2UgV2FsbCc7XG4gICAgcmV2aXNlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICBvcHRzLm9uUmV2aXNlKCk7XG4gICAgfSk7XG4gICAgdGhpcy5tb2RhbEFjdGlvbnMuYXBwZW5kQ2hpbGQocmV2aXNlQnRuKTtcblxuICAgIGlmIChvcHRzLnBhc3NlZCAmJiBvcHRzLmhhc05leHRTdGFnZSkge1xuICAgICAgY29uc3QgbmV4dEJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgbmV4dEJ0bi5jbGFzc05hbWUgPSAnYnRuLXByaW1hcnknO1xuICAgICAgbmV4dEJ0bi50ZXh0Q29udGVudCA9ICdOZXh0IFN0YWdlIFx1MjE5Mic7XG4gICAgICBuZXh0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgICAgb3B0cy5vbk5leHRTdGFnZSgpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLm1vZGFsQWN0aW9ucy5hcHBlbmRDaGlsZChuZXh0QnRuKTtcbiAgICB9XG5cbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBQSxZQUFZQSxZQUFXOzs7QUM0RHZCLElBQU0sMEJBQTBCO0FBR2hDLElBQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFNBQVMsZ0JBQThDO0FBQ3JELFNBQVEsV0FBK0M7QUFDekQ7QUFFQSxTQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLE1BQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLFdBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLEVBQzNEO0FBQ0EsU0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFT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QUFNQyxRQUFzQztBQUFBLE1BQzFDLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUNsRixDQUFDLEdBQUcsR0FBRyxPQUFPO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxPQUFPO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxPQUFPO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxPQUFPO0FBQUEsTUFDakUsQ0FBQyxHQUFHLEdBQUcsUUFBUTtBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsUUFBUTtBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsUUFBUTtBQUFBLE1BQ25ELENBQUMsR0FBRyxHQUFHLFVBQVU7QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLFVBQVU7QUFBQSxJQUN2QztBQUNBLGVBQVcsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxLQUFLQSxNQUFNLE1BQUssQ0FBQyxFQUFFLENBQUMsSUFBSTtBQUMzQyxXQUFPO0FBQUEsRUFDVDtBQUVBLE1BQUksWUFBWSxHQUFHO0FBQ2pCLFVBQU1BLFFBQXNDO0FBQUEsTUFDMUMsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQ2xGLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUNsRixDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsTUFDckUsQ0FBQyxHQUFHLEdBQUcsUUFBUTtBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsUUFBUTtBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsUUFBUTtBQUFBLE1BQ25ELENBQUMsR0FBRyxHQUFHLFVBQVU7QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLFVBQVU7QUFBQSxJQUN2QztBQUNBLGVBQVcsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxLQUFLQSxNQUFNLE1BQUssQ0FBQyxFQUFFLENBQUMsSUFBSTtBQUMzQyxXQUFPO0FBQUEsRUFDVDtBQUVBLE1BQUksWUFBWSxHQUFHO0FBQ2pCLFVBQU1BLFFBQXNDO0FBQUEsTUFDMUMsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQ25HLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxNQUNsRixDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsTUFDckUsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsUUFBUTtBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsUUFBUTtBQUFBLE1BQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLE1BQ25FLENBQUMsR0FBRyxHQUFHLFFBQVE7QUFBQSxNQUFHLENBQUMsR0FBRyxHQUFHLFFBQVE7QUFBQSxNQUNqQyxDQUFDLEdBQUcsR0FBRyxVQUFVO0FBQUEsTUFBRyxDQUFDLEdBQUcsR0FBRyxVQUFVO0FBQUEsSUFDdkM7QUFDQSxlQUFXLENBQUMsR0FBRyxHQUFHLENBQUMsS0FBS0EsTUFBTSxNQUFLLENBQUMsRUFBRSxDQUFDLElBQUk7QUFDM0MsV0FBTztBQUFBLEVBQ1Q7QUFHQSxRQUFNLE9BQXNDO0FBQUEsSUFDMUMsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLElBQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLElBQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLElBQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLElBQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLElBQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLElBQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFBLElBQ3BILENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxJQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxJQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxJQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxJQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxJQUFHLENBQUMsR0FBRyxHQUFHLE9BQU87QUFBQSxJQUNuRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsSUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsSUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsSUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsSUFBRyxDQUFDLEdBQUcsR0FBRyxRQUFRO0FBQUEsSUFDdkYsQ0FBQyxHQUFHLEdBQUcsUUFBUTtBQUFBLElBQUcsQ0FBQyxHQUFHLEdBQUcsT0FBTztBQUFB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
