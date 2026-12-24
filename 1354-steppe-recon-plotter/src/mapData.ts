import type { GridCoord, TerrainType } from './types';

export const GRID_COLS = 10; // A..J
export const GRID_ROWS = 8;  // 1..8
export const COL_LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

// Hand-crafted 10x8 Pontic Steppe map (1223)
// '.' = open steppe, '^' = ridge/hill (+LOS), '~' = river (slow), '=' = ford (crossing), 'T' = shelter grove
const MAP_LAYOUT: string[] = [
  '..^...~..^',
  '.^^..~...^',
  '....T=..^.',
  '...^.~....',
  '..T..~..T.',
  '....^=...^',
  '.^...~....',
  '...T..~..^',
];

const CHAR_TO_TERRAIN: Record<string, TerrainType> = {
  '.': 'steppe',
  '^': 'ridge',
  '~': 'river',
  '=': 'ford',
  'T': 'shelter',
};

export function getTerrain(col: number, row: number): TerrainType {
  if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return 'steppe';
  const ch = MAP_LAYOUT[row][col];
  return CHAR_TO_TERRAIN[ch] ?? 'steppe';
}

export function coordToLabel(col: number, row: number): string {
  const c = COL_LABELS[Math.max(0, Math.min(GRID_COLS - 1, col))] ?? 'A';
  const r = Math.max(1, Math.min(GRID_ROWS, row + 1));
  return `${c}${r}`;
}

export function gridDist(a: GridCoord, b: GridCoord): number {
  return Math.hypot(a.col - b.col, a.row - b.row);
}

export function terrainMoveCost(t: TerrainType): number {
  switch (t) {
    case 'river': return 2;
    case 'ridge': return 1.25;
    case 'ford': return 1;
    case 'shelter': return 1;
    default: return 1;
  }
}

export function terrainLabel(t: TerrainType): string {
  switch (t) {
    case 'ridge': return 'High Ridge (+Sight)';
    case 'river': return 'Deep River (Slows March)';
    case 'ford': return 'Shallow Ford (Crossing)';
    case 'shelter': return 'Timber Hollow (Shelter & Forage)';
    default: return 'Open Steppe';
  }
}

// River spline points in normalized grid coordinates (col + 0.5, row + 0.5) for crisp vector rendering
export const RIVER_CENTERLINE: Array<{ x: number; y: number }> = [
  { x: 6.5, y: -0.2 },
  { x: 6.4, y: 0.5 },
  { x: 5.7, y: 1.5 },
  { x: 5.5, y: 2.5 },
  { x: 5.4, y: 3.5 },
  { x: 5.5, y: 4.5 },
  { x: 5.6, y: 5.5 },
  { x: 5.7, y: 6.5 },
  { x: 6.5, y: 7.5 },
  { x: 6.7, y: 8.2 },
];
