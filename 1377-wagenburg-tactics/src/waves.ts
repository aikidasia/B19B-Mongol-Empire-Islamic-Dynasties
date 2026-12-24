import { WaveDefinition } from './types';

export const WAGON_CONFIG = {
  crossbow: {
    name: 'Crossbow Wagon',
    cost: 40,
    baseHp: 130,
    rangeHexes: 2.65,
    halfArcDeg: 48,
    damage: 18,
    fireInterval: 0.72,
    armorPiercing: false,
    slowDuration: 1.4,
  },
  cannon: {
    name: 'Hand-Cannon Wagon',
    cost: 65,
    baseHp: 175,
    rangeHexes: 1.85,
    halfArcDeg: 38,
    damage: 46,
    fireInterval: 1.35,
    armorPiercing: true,
    slowDuration: 0.4,
  },
} as const;

export const ENEMY_CONFIG = {
  foot: {
    name: 'Foot Soldier',
    hp: 62,
    speed: 44,
    armor: 0,
    damage: 12,
    attackInterval: 1.1,
    reward: 10,
  },
  rider: {
    name: 'Mounted Rider',
    hp: 58,
    speed: 74,
    armor: 0.1,
    damage: 14,
    attackInterval: 0.95,
    reward: 14,
  },
  knight: {
    name: 'Armored Knight',
    hp: 155,
    speed: 33,
    armor: 0.5,
    damage: 22,
    attackInterval: 1.25,
    reward: 22,
  },
} as const;

/**
 * 6 handcrafted waves that progressively introduce enemies & tactical geometry challenges.
 * Spawn indices: 0 = East-NE (4,-2), 1 = SE (2,2), 2 = SW (-2,4), 3 = W-SW (-4,2), 4 = NW (-2,-2), 5 = NE (2,-4)
 */
export const WAVES: WaveDefinition[] = [
  {
    waveNumber: 1,
    title: 'Eastern Probe',
    reward: 55,
    groups: [
      { kind: 'foot', count: 5, interval: 1.5, delay: 0.4, spawnIndex: 0 },
      { kind: 'foot', count: 3, interval: 1.7, delay: 2.5, spawnIndex: 1 },
    ],
  },
  {
    waveNumber: 2,
    title: 'Flanking Riders',
    reward: 65,
    introConcept: 'cavalry_gaps',
    groups: [
      { kind: 'foot', count: 5, interval: 1.3, delay: 0.3, spawnIndex: 0 },
      { kind: 'rider', count: 4, interval: 1.6, delay: 1.8, spawnIndex: 2 },
      { kind: 'foot', count: 4, interval: 1.4, delay: 4.0, spawnIndex: 1 },
    ],
  },
  {
    waveNumber: 3,
    title: 'Iron Vanguard',
    reward: 75,
    introConcept: 'hand_cannon',
    groups: [
      { kind: 'knight', count: 3, interval: 2.3, delay: 0.5, spawnIndex: 0 },
      { kind: 'foot', count: 6, interval: 1.2, delay: 1.2, spawnIndex: 1 },
      { kind: 'rider', count: 3, interval: 1.6, delay: 4.5, spawnIndex: 5 },
    ],
  },
  {
    waveNumber: 4,
    title: 'Three-Way Encirclement',
    reward: 85,
    introConcept: 'redeploy',
    groups: [
      { kind: 'foot', count: 6, interval: 1.15, delay: 0.3, spawnIndex: 3 },
      { kind: 'rider', count: 5, interval: 1.4, delay: 1.5, spawnIndex: 4 },
      { kind: 'knight', count: 3, interval: 2.2, delay: 2.8, spawnIndex: 1 },
    ],
  },
  {
    waveNumber: 5,
    title: 'Heavy Siege Push',
    reward: 95,
    groups: [
      { kind: 'knight', count: 4, interval: 2.0, delay: 0.4, spawnIndex: 0 },
      { kind: 'knight', count: 3, interval: 2.2, delay: 1.6, spawnIndex: 3 },
      { kind: 'rider', count: 5, interval: 1.3, delay: 3.0, spawnIndex: 2 },
      { kind: 'foot', count: 7, interval: 1.0, delay: 4.2, spawnIndex: 5 },
    ],
  },
  {
    waveNumber: 6,
    title: 'Grand Hilltop Assault',
    reward: 120,
    groups: [
      { kind: 'foot', count: 6, interval: 1.0, delay: 0.3, spawnIndex: 0 },
      { kind: 'knight', count: 4, interval: 2.0, delay: 0.9, spawnIndex: 1 },
      { kind: 'rider', count: 5, interval: 1.2, delay: 2.0, spawnIndex: 2 },
      { kind: 'knight', count: 4, interval: 2.0, delay: 3.2, spawnIndex: 3 },
      { kind: 'rider', count: 4, interval: 1.3, delay: 4.6, spawnIndex: 4 },
      { kind: 'foot', count: 6, interval: 1.0, delay: 5.5, spawnIndex: 5 },
    ],
  },
];
