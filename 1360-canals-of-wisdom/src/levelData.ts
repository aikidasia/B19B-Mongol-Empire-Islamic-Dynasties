import { CanalShape, Direction, EduPopupData, GridTile, TutorialStep } from './types';

export const GRID_COLS = 9;
export const GRID_ROWS = 7;

export const DREDGE_COST_BASE = 15;
export const DREDGE_COST_WITH_SHIP = 10;
export const REINFORCE_COST = 40;
export const SHIP_COSTS = [65, 110, 160];

export const ENDOW_COSTS: Record<'library' | 'observatory' | 'hospital', number[]> = {
  library: [35, 65, 100],
  observatory: [45, 75, 115],
  hospital: [45, 75, 115],
};

export const NORMAL_FLOW_CAPACITY = 24;
export const DROUGHT_FLOW_CAPACITY = 12;
export const DESTINATION_FLOW_DEMAND = 2; // 10 destinations * 2 = 20 normal demand; drought = 12 (6 destinations max!)

const BASE_PORTS: Record<CanalShape, Direction[]> = {
  straight: ['N', 'S'],
  elbow: ['N', 'E'],
  tee: ['W', 'N', 'E'],
  cross: ['N', 'E', 'S', 'W'],
};

const DIR_ORDER: Direction[] = ['N', 'E', 'S', 'W'];

export function rotateDir(dir: Direction, steps: number): Direction {
  const idx = DIR_ORDER.indexOf(dir);
  return DIR_ORDER[(idx + ((steps % 4) + 4)) % 4];
}

export function oppositeDir(dir: Direction): Direction {
  return rotateDir(dir, 2);
}

export function getTilePorts(tile: GridTile): Direction[] {
  if (tile.kind === 'intake') return ['E'];
  if (tile.kind === 'sluice') {
    if (!tile.sluiceOpen) return [];
    const base = BASE_PORTS.straight;
    return base.map((d) => rotateDir(d, tile.rotation));
  }
  if (tile.kind === 'canal' && tile.shape) {
    if (tile.blocked) return [];
    return BASE_PORTS[tile.shape].map((d) => rotateDir(d, tile.rotation));
  }
  if (
    tile.kind === 'farm' ||
    tile.kind === 'city' ||
    tile.kind === 'library' ||
    tile.kind === 'observatory' ||
    tile.kind === 'hospital'
  ) {
    return ['N', 'E', 'S', 'W'];
  }
  return [];
}

export function getVisualPorts(tile: GridTile): Direction[] {
  if (tile.kind === 'intake') return ['E'];
  if (tile.kind === 'sluice') {
    return BASE_PORTS.straight.map((d) => rotateDir(d, tile.rotation));
  }
  if (tile.kind === 'canal' && tile.shape) {
    return BASE_PORTS[tile.shape].map((d) => rotateDir(d, tile.rotation));
  }
  return [];
}

export function isDestinationTile(tile: GridTile): boolean {
  return (
    tile.kind === 'farm' ||
    tile.kind === 'city' ||
    tile.kind === 'library' ||
    tile.kind === 'observatory' ||
    tile.kind === 'hospital'
  );
}

export function createInitialGrid(): GridTile[][] {
  const grid: GridTile[][] = [];

  for (let row = 0; row < GRID_ROWS; row++) {
    const rowArr: GridTile[] = [];
    for (let col = 0; col < GRID_COLS; col++) {
      rowArr.push({
        col,
        row,
        kind: col === 0 ? 'river' : 'empty',
        rotation: 0,
        sluiceOpen: true,
        reinforced: false,
        silt: 0,
        blocked: false,
        watered: col === 0,
        lowPressure: false,
        flowDist: col === 0 ? 0 : 999,
        yieldPenalty: 0,
        graceTimer: 0,
        hadWater: false,
        label: col === 0 ? 'Tigris River' : '',
      });
    }
    grid.push(rowArr);
  }

  const set = (
    col: number,
    row: number,
    patch: Partial<GridTile>
  ) => {
    Object.assign(grid[row][col], patch);
  };

  // River Intakes along the Tigris (Col 0)
  set(0, 1, { kind: 'intake', label: 'North Tigris Intake', watered: true, flowDist: 0 });
  set(0, 5, { kind: 'intake', label: 'South Tigris Intake', watered: true, flowDist: 0 });

  // Agricultural Fields (4)
  set(3, 0, { kind: 'farm', label: 'North-West Barley Field' });
  set(6, 0, { kind: 'farm', label: 'North-East Date Grove' });
  set(3, 6, { kind: 'farm', label: 'South-West Wheat Field' });
  set(6, 6, { kind: 'farm', label: 'South-East Orchard' });

  // City Sectors (3)
  set(4, 2, { kind: 'city', label: 'Al-Mansur Quarter' });
  set(4, 4, { kind: 'city', label: 'Karkh Market Quarter' });
  set(7, 4, { kind: 'city', label: 'Rusafa Quarter' });

  // House of Wisdom Institutions (3)
  set(8, 1, { kind: 'library', label: 'Grand Library' });
  set(8, 3, { kind: 'observatory', label: 'Baghdad Observatory' });
  set(8, 5, { kind: 'hospital', label: 'Bimaristan Hospital' });

  // North Trunk (Row 1): (1,1) starts rotated N-S (0) for Tutorial Step 1! Solved = 1 (E-W)
  set(1, 1, { kind: 'canal', shape: 'straight', rotation: 0, label: 'North Intake Canal' });
  set(2, 1, { kind: 'sluice', shape: 'straight', rotation: 1, sluiceOpen: true, label: 'North Sluice Gate' });
  set(3, 1, { kind: 'canal', shape: 'cross', rotation: 0, label: 'West Crossroads Canal' });
  set(4, 1, { kind: 'canal', shape: 'straight', rotation: 1, label: 'North Canal' });
  // Tee base is W-N-E. Rotated 2 = E-S-W (connects W, E, S)
  set(5, 1, { kind: 'canal', shape: 'tee', rotation: 2, label: 'Central North Junction' });
  // Tee base is W-N-E. Rotated 0 = W-N-E (connects W, N to Farm, E)
  set(6, 1, { kind: 'canal', shape: 'tee', rotation: 0, label: 'Date Grove Junction' });
  // Starts rotated N-S (0) for Tutorial Step 2! Solved = 1 (E-W)
  set(7, 1, { kind: 'canal', shape: 'straight', rotation: 0, label: 'Library Aqueduct' });

  // South Trunk (Row 5): (1,5) starts rotated N-S (0) so player expands south after tutorial
  set(1, 5, { kind: 'canal', shape: 'straight', rotation: 0, label: 'South Intake Canal' });
  set(2, 5, { kind: 'sluice', shape: 'straight', rotation: 1, sluiceOpen: true, label: 'South Sluice Gate' });
  set(3, 5, { kind: 'canal', shape: 'cross', rotation: 0, label: 'South-West Crossroads' });
  set(4, 5, { kind: 'canal', shape: 'straight', rotation: 1, label: 'South Canal' });
  // Tee base W-N-E (rot 0 connects W, N, E)
  set(5, 5, { kind: 'canal', shape: 'tee', rotation: 0, label: 'Central South Junction' });
  // Tee rot 2 = E-S-W (connects W, S to Farm, E)
  set(6, 5, { kind: 'canal', shape: 'tee', rotation: 2, label: 'Orchard Junction' });
  set(7, 5, { kind: 'canal', shape: 'straight', rotation: 1, label: 'Hospital Aqueduct' });

  // City Connectors (Row 2 & 4)
  // Elbow base is N-E (rot 0 connects N and E)
  set(3, 2, { kind: 'canal', shape: 'elbow', rotation: 0, label: 'Al-Mansur Feeder' });
  // Elbow rot 1 = E-S (connects S and E)
  set(3, 4, { kind: 'canal', shape: 'elbow', rotation: 1, label: 'Karkh Feeder' });

  // Central Spine (Col 5 & Row 3)
  set(5, 2, { kind: 'canal', shape: 'straight', rotation: 0, label: 'North Spine Canal' });
  set(5, 4, { kind: 'canal', shape: 'straight', rotation: 0, label: 'South Spine Canal' });
  // Tee rot 1 = N-E-S (connects N, E, S)
  set(5, 3, { kind: 'canal', shape: 'tee', rotation: 1, label: 'Baghdad Spine Junction' });
  set(6, 3, { kind: 'sluice', shape: 'straight', rotation: 1, sluiceOpen: true, label: 'Observatory Sluice Gate' });
  // Tee rot 2 = E-S-W (connects W, E to Observatory, S to Rusafa City)
  set(7, 3, { kind: 'canal', shape: 'tee', rotation: 2, label: 'East Quarter Junction' });

  return grid;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    index: 0,
    title: 'Route the Tigris River',
    desc: 'Tap the glowing canal tile next to the North Intake to rotate it and send turquoise water to the barley field and Al-Mansur Quarter!',
    highlightTile: { col: 1, row: 1 },
  },
  {
    index: 1,
    title: 'Connect the Grand Library',
    desc: 'Great! Watered fields collect agricultural tax revenue (Dinars). Now tap the glowing Library Aqueduct tile to bring water to the Grand Library.',
    highlightTile: { col: 7, row: 1 },
  },
  {
    index: 2,
    title: 'Endow the House of Wisdom',
    desc: 'Scholars need both water and funding! Tap "Library Lv.0 — Fund 35g" at the bottom right to endow the translation movement and earn Wisdom.',
    highlightButtonId: 'endow-library',
  },
  {
    index: 3,
    title: 'Expand & Govern Baghdad!',
    desc: 'You are ready, Chief Vizier! Connect the South Tigris Intake, watch for river silt buildup, and raise Wisdom to 100% to achieve Baghdad\'s Golden Age.',
    highlightTile: { col: 1, row: 5 },
    requiresContinue: true,
  },
];

export const EDU_POPUPS: Record<string, EduPopupData> = {
  silt: {
    id: 'silt',
    kicker: 'New System • Canal Maintenance',
    title: 'River Silt & Dredging Crews',
    body: 'The Tigris and Euphrates rivers carry fertile mud called silt. Over time, silt settles inside earthen canals and can block water flow! If a canal blocks, connected scholars enter a short Grace Period before penalties apply. Select "Dredge Silt" (or tap a blocked canal directly) to send a Dredging Crew.',
    vocab: '<strong>Silt:</strong> Fine sand and soil carried by flowing rivers. <strong>Dredging:</strong> Scooping sediment out of a waterway so water can flow freely again.',
  },
  upgrades: {
    id: 'upgrades',
    kicker: 'Real-World Engineering • Surplus Investment',
    title: 'Stone Channels & Dredging Ships',
    body: 'Your agricultural taxes have built a healthy surplus! Just like Abbasid civil engineers, you can invest surplus Dinars into Reinforced Stone Channels (which cut silt buildup by 65%) or build Dredging Ships that patrol your canals and clear silt automatically.',
    vocab: '<strong>Endowment (Waqf):</strong> Public funding set aside to sustain libraries, hospitals, and infrastructure over many generations.',
  },
  drought: {
    id: 'drought',
    kicker: 'Weather Event • Water Rationing',
    title: 'Dry Season Drought!',
    body: 'Low rainfall upstream has reduced the Tigris River\'s flow capacity from 24 down to 12! You cannot water every sector at once. Tap brass Sluice Gates to close less-urgent branches and ration water to your highest-priority crops, cities, and scholars. Unwatered crops take a temporary yield penalty.',
    vocab: '<strong>Sluice Gate:</strong> A sliding barrier that opens or closes to control water flow. <strong>Rationing:</strong> Sharing a limited resource carefully during a shortage.',
  },
  guide: {
    id: 'guide',
    kicker: 'Vizier\'s Reference • How to Play',
    title: 'Managing Baghdad\'s Canals',
    body: '1) Tap canals to rotate them and connect Tigris Intakes to Farms (tax income), Cities (population), and House of Wisdom institutions (Library, Observatory, Hospital). 2) Tap brass Sluice Gates to open/close branches during Droughts. 3) Dredge silted canals, upgrade to Stone Channels, and buy Dredging Ships. 4) Fund institutions to reach 100% Wisdom!',
    vocab: '<strong>House of Wisdom (Bayt al-Hikma):</strong> Baghdad\'s famous Abbasid center where scholars translated books, mapped stars, and advanced medicine.',
  },
};
