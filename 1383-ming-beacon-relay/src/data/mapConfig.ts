import { TowerNode, WindDir } from '../types';

export const GRID_COLS = 7;
export const GRID_ROWS = 5;

export interface InitialNodeSpec {
  id: string;
  name: string;
  kind: 'pass' | 'tower' | 'garrison';
  gx: number;
  gy: number;
  initialFuel: number;
}

/**
 * 7x5 Ming Northern Frontier Watchtower Network.
 * Outer Passes on the western/northern ridge (col 0),
 * Watchtowers across the mountain passes (cols 1..5),
 * Beijing Garrison citadel on the eastern heartland (col 6).
 */
export const INITIAL_NODES: InitialNodeSpec[] = [
  // Outer Frontier Passes (Sources)
  { id: 'pass_north', name: 'Gubeikou Pass', kind: 'pass', gx: 0, gy: 0.7, initialFuel: 100 },
  { id: 'pass_mid', name: 'Juyong Pass', kind: 'pass', gx: 0, gy: 2.0, initialFuel: 100 },
  { id: 'pass_south', name: 'Yanmen Pass', kind: 'pass', gx: 0, gy: 3.3, initialFuel: 100 },

  // Inner Mountain Ridge Watchtowers
  { id: 't_1a', name: 'Cloud Ridge', kind: 'tower', gx: 1.5, gy: 0.6, initialFuel: 85 },
  { id: 't_1b', name: 'Pine Watch', kind: 'tower', gx: 1.5, gy: 2.0, initialFuel: 90 },
  { id: 't_1c', name: 'Stone Crag', kind: 'tower', gx: 1.5, gy: 3.4, initialFuel: 85 },

  { id: 't_2a', name: 'Eagle Peak', kind: 'tower', gx: 3.0, gy: 0.72, initialFuel: 80 },
  { id: 't_2b', name: 'Dragon Spine', kind: 'tower', gx: 3.0, gy: 1.72, initialFuel: 85 },
  { id: 't_2c', name: 'Mist Valley', kind: 'tower', gx: 3.0, gy: 2.68, initialFuel: 85 },
  { id: 't_2d', name: 'Iron Gate', kind: 'tower', gx: 3.0, gy: 3.6, initialFuel: 80 },

  { id: 't_3a', name: 'North Beacon', kind: 'tower', gx: 4.5, gy: 1.0, initialFuel: 85 },
  { id: 't_3b', name: 'Central Relay', kind: 'tower', gx: 4.5, gy: 2.1, initialFuel: 90 },
  { id: 't_3c', name: 'South Spire', kind: 'tower', gx: 4.5, gy: 3.2, initialFuel: 85 },

  // Destination
  { id: 'beijing', name: 'Beijing Garrison', kind: 'garrison', gx: 6.0, gy: 2.0, initialFuel: 100 },
];

export const MAX_LINK_DISTANCE_GRID = 2.05;

export const CARAVAN_ROUTES: Array<Array<{ gx: number; gy: number }>> = [
  [
    { gx: 0.2, gy: 3.8 },
    { gx: 1.8, gy: 3.1 },
    { gx: 3.2, gy: 2.2 },
    { gx: 4.6, gy: 1.3 },
    { gx: 5.8, gy: 1.9 },
  ],
  [
    { gx: 0.2, gy: 0.4 },
    { gx: 1.7, gy: 1.2 },
    { gx: 3.1, gy: 2.3 },
    { gx: 4.5, gy: 3.0 },
    { gx: 5.8, gy: 2.1 },
  ],
];

export const MIST_CORRIDORS: Array<{ gx: number; gy: number; radius: number }> = [
  { gx: 3.0, gy: 1.5, radius: 0.85 },
  { gx: 3.0, gy: 2.6, radius: 0.85 },
  { gx: 1.5, gy: 2.0, radius: 0.8 },
  { gx: 4.5, gy: 2.1, radius: 0.8 },
];

export const WIND_VECTORS: Record<WindDir, { dx: number; dy: number; angleDeg: number }> = {
  N: { dx: 0, dy: -1, angleDeg: 0 },
  NE: { dx: 0.707, dy: -0.707, angleDeg: 45 },
  E: { dx: 1, dy: 0, angleDeg: 90 },
  SE: { dx: 0.707, dy: 0.707, angleDeg: 135 },
  S: { dx: 0, dy: 1, angleDeg: 180 },
  SW: { dx: -0.707, dy: 0.707, angleDeg: 225 },
  W: { dx: -1, dy: 0, angleDeg: 270 },
  NW: { dx: -0.707, dy: -0.707, angleDeg: 315 },
};

export const WIND_DIRS: WindDir[] = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];

export function createInitialNodes(): TowerNode[] {
  return INITIAL_NODES.map((n) => ({
    id: n.id,
    name: n.name,
    kind: n.kind,
    gx: n.gx,
    gy: n.gy,
    fuel: n.initialFuel,
    maxFuel: 100,
    lit: false,
    inMist: false,
  }));
}
