import { RegionDef } from '../types';

export const REGIONS: RegionDef[] = [
  {
    id: 'sacred_valley',
    index: 0,
    name: 'Sacred Valley',
    subtitle: 'Urubamba Terraces • Learn road circuits, Tambos & bridges',
    backgroundKey: 'bg_sacred_valley',
    cols: 7,
    rows: 5,
    startingSupplies: 3,
    unlockStarsRequired: 0,
    realWorldLesson:
      'You mastered Relay Spacing! Placing Tambos on steep passes keeps runners fresh, just like spacing highway service stations on mountain climbs.',
    tiles: [
      // Row 0 (decorative mountains / upper margin)
      { col: 0, row: 0, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 1, row: 0, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 2, row: 0, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 3, row: 0, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 4, row: 0, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 5, row: 0, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 6, row: 0, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },

      // Row 1 (Upper bridge route to Ollantaytambo)
      { col: 0, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 1, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },
      { col: 2, row: 1, kind: 'road', shape: 'corner', initialRotation: 2, altitude: 'highland' }, // needs rot=1 (E,S)
      { col: 3, row: 1, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'highland' }, // needs rot=0 (W,E)
      { col: 4, row: 1, kind: 'bridge', shape: 'straight', initialRotation: 0, altitude: 'valley', fixed: true, label: "Q'eswachaka" },
      { col: 5, row: 1, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'valley' }, // needs rot=0 (W,E)
      { col: 6, row: 1, kind: 'outpost', shape: 'cross', initialRotation: 0, altitude: 'valley', fixed: true, outpostId: 'ollanta', label: 'Ollanta' },

      // Row 2 (Main Cusco -> Pisac tutorial trunk)
      { col: 0, row: 2, kind: 'cusco', shape: 'cross', initialRotation: 0, altitude: 'valley', fixed: true, label: 'Cusco' },
      { col: 1, row: 2, kind: 'road', shape: 'tee', initialRotation: 1, altitude: 'highland' }, // 1 click -> rot=2 (E,S,W)
      { col: 2, row: 2, kind: 'road', shape: 'tee', initialRotation: 0, altitude: 'pass' }, // connects W, N, E! Tutorial Tambo spot
      { col: 3, row: 2, kind: 'outpost', shape: 'cross', initialRotation: 0, altitude: 'highland', fixed: true, outpostId: 'pisac', label: 'Pisac' },
      { col: 4, row: 2, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 5, row: 2, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 6, row: 2, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },

      // Row 3 (Lower route to Machu Terrace)
      { col: 0, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 1, row: 3, kind: 'road', shape: 'corner', initialRotation: 3, altitude: 'highland' }, // needs rot=0 (N,E)
      { col: 2, row: 3, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'valley' }, // needs rot=0 (W,E)
      { col: 3, row: 3, kind: 'road', shape: 'tee', initialRotation: 2, altitude: 'pass' }, // rot=0 (W,N,E) links Pisac too
      { col: 4, row: 3, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'highland' }, // needs rot=0 (W,E)
      { col: 5, row: 3, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'valley' },
      { col: 6, row: 3, kind: 'outpost', shape: 'cross', initialRotation: 0, altitude: 'valley', fixed: true, outpostId: 'machu', label: 'Machu' },

      // Row 4 (decorative lower margin)
      { col: 0, row: 4, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },
      { col: 1, row: 4, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },
      { col: 2, row: 4, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 3, row: 4, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 4, row: 4, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 5, row: 4, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 6, row: 4, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },
    ],
    dispatches: [
      {
        id: 'sv_1',
        khipuName: 'Harvest Ledger',
        khipuType: 'Single Knot Record',
        targetOutpostId: 'pisac',
        targetName: 'Pisac',
        timeLimitSec: 120,
        knotRewardId: 'knot_pisac',
      },
      {
        id: 'sv_2',
        khipuName: 'Granary Census',
        khipuType: 'Long Knot Record',
        targetOutpostId: 'ollanta',
        targetName: 'Ollanta',
        timeLimitSec: 105,
        knotRewardId: 'knot_ollanta',
        preDamageCoord: { col: 4, row: 1 },
        introConceptId: 'bridge_inspect',
      },
      {
        id: 'sv_3',
        khipuName: 'Solstice Calendar',
        khipuType: 'Sun Knot Record',
        targetOutpostId: 'machu',
        targetName: 'Machu',
        timeLimitSec: 100,
        knotRewardId: 'knot_machu',
        stormTriggerAtSec: 12,
        stormTargetCoord: { col: 4, row: 3 },
        introConceptId: 'storm_washout',
      },
    ],
  },

  {
    id: 'high_altiplano',
    index: 1,
    name: 'High Altiplano',
    subtitle: 'Lake Titicaca • Thin-air passes & sudden mountain storms',
    backgroundKey: 'bg_altiplano',
    cols: 7,
    rows: 5,
    startingSupplies: 4,
    unlockStarsRequired: 1,
    realWorldLesson:
      'High-altitude passes drain stamina twice as fast! Positioning Tambos right before bridges also cuts emergency repair times in half.',
    tiles: [
      // Row 0
      { col: 0, row: 0, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 1, row: 0, kind: 'road', shape: 'corner', initialRotation: 2, altitude: 'pass' }, // rot=1 (E,S)
      { col: 2, row: 0, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'pass' }, // rot=0 (W,E)
      { col: 3, row: 0, kind: 'bridge', shape: 'straight', initialRotation: 0, altitude: 'highland', fixed: true, label: 'North Bridge' },
      { col: 4, row: 0, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'highland' },
      { col: 5, row: 0, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'highland' },
      { col: 6, row: 0, kind: 'outpost', shape: 'cross', initialRotation: 0, altitude: 'valley', fixed: true, outpostId: 'puno', label: 'Puno Pier' },

      // Row 1
      { col: 0, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 1, row: 1, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'highland' }, // rot=1 (N,S)
      { col: 2, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 3, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 4, row: 1, kind: 'road', shape: 'corner', initialRotation: 0, altitude: 'pass' }, // optional link
      { col: 5, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 6, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },

      // Row 2
      { col: 0, row: 2, kind: 'cusco', shape: 'cross', initialRotation: 0, altitude: 'highland', fixed: true, label: 'Cusco Gate' },
      { col: 1, row: 2, kind: 'road', shape: 'cross', initialRotation: 0, altitude: 'highland' },
      { col: 2, row: 2, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'pass' }, // rot=0 (W,E)
      { col: 3, row: 2, kind: 'road', shape: 'tee', initialRotation: 3, altitude: 'pass' }, // rot=2 (E,S,W)
      { col: 4, row: 2, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'pass' },
      { col: 5, row: 2, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'highland' },
      { col: 6, row: 2, kind: 'outpost', shape: 'cross', initialRotation: 0, altitude: 'highland', fixed: true, outpostId: 'tiwanaku', label: 'Tiwanaku' },

      // Row 3
      { col: 0, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 1, row: 3, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'highland' }, // rot=1 (N,S)
      { col: 2, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 3, row: 3, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'pass' }, // rot=1 (N,S)
      { col: 4, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 5, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 6, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },

      // Row 4
      { col: 0, row: 4, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 1, row: 4, kind: 'road', shape: 'corner', initialRotation: 2, altitude: 'highland' }, // rot=0 (N,E)
      { col: 2, row: 4, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'highland' },
      { col: 3, row: 4, kind: 'road', shape: 'tee', initialRotation: 1, altitude: 'highland' }, // rot=0 (W,N,E)
      { col: 4, row: 4, kind: 'bridge', shape: 'straight', initialRotation: 0, altitude: 'valley', fixed: true, label: 'South Bridge' },
      { col: 5, row: 4, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'valley' },
      { col: 6, row: 4, kind: 'outpost', shape: 'cross', initialRotation: 0, altitude: 'valley', fixed: true, outpostId: 'chucuito', label: 'Chucuito' },
    ],
    dispatches: [
      {
        id: 'ha_1',
        khipuName: 'Alpaca Herd Tally',
        khipuType: 'Indigo Lake Cord',
        targetOutpostId: 'puno',
        targetName: 'Puno Pier',
        timeLimitSec: 100,
        knotRewardId: 'knot_puno',
        preDamageCoord: { col: 3, row: 0 },
      },
      {
        id: 'ha_2',
        khipuName: 'Masonry Decree',
        khipuType: 'Altiplano Pass Marker',
        targetOutpostId: 'tiwanaku',
        targetName: 'Tiwanaku',
        timeLimitSec: 95,
        knotRewardId: 'knot_tiwanaku',
        stormTriggerAtSec: 14,
        stormTargetCoord: { col: 4, row: 2 },
      },
      {
        id: 'ha_3',
        khipuName: 'Storm-Watch Alert',
        khipuType: 'Storm-Watch Braid',
        targetOutpostId: 'chucuito',
        targetName: 'Chucuito',
        timeLimitSec: 95,
        knotRewardId: 'knot_chucuito',
        stormTriggerAtSec: 10,
        stormTargetCoord: { col: 4, row: 4 },
      },
    ],
  },

  {
    id: 'coastal_gorge',
    index: 2,
    name: 'Coastal Desert',
    subtitle: 'Condor Gorge • Redundant routes & master logistics',
    backgroundKey: 'bg_coastal_gorge',
    cols: 7,
    rows: 5,
    startingSupplies: 4,
    unlockStarsRequired: 2,
    realWorldLesson:
      'Congratulations, Master Superintendent! You built a resilient, redundant road network capable of surviving storms and crossing every Andean climate.',
    tiles: [
      // Row 0 (Upper canyon loop)
      { col: 0, row: 0, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 1, row: 0, kind: 'road', shape: 'corner', initialRotation: 3, altitude: 'highland' }, // rot=1 (E,S)
      { col: 2, row: 0, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'pass' },
      { col: 3, row: 0, kind: 'bridge', shape: 'straight', initialRotation: 0, altitude: 'highland', fixed: true, label: 'Condor Span' },
      { col: 4, row: 0, kind: 'road', shape: 'tee', initialRotation: 1, altitude: 'highland' }, // rot=2 (E,S,W)
      { col: 5, row: 0, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'valley' },
      { col: 6, row: 0, kind: 'outpost', shape: 'cross', initialRotation: 0, altitude: 'valley', fixed: true, outpostId: 'nazca', label: 'Nazca' },

      // Row 1
      { col: 0, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 1, row: 1, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'highland' }, // rot=1 (N,S)
      { col: 2, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 3, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'pass', fixed: true },
      { col: 4, row: 1, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'highland' }, // rot=1 (N,S)
      { col: 5, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },
      { col: 6, row: 1, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },

      // Row 2 (Central spine with redundant connections north & south)
      { col: 0, row: 2, kind: 'cusco', shape: 'cross', initialRotation: 0, altitude: 'valley', fixed: true, label: 'Cusco West' },
      { col: 1, row: 2, kind: 'road', shape: 'cross', initialRotation: 0, altitude: 'highland' },
      { col: 2, row: 2, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'pass' },
      { col: 3, row: 2, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'pass' },
      { col: 4, row: 2, kind: 'road', shape: 'cross', initialRotation: 0, altitude: 'highland' },
      { col: 5, row: 2, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'valley' },
      { col: 6, row: 2, kind: 'outpost', shape: 'cross', initialRotation: 0, altitude: 'valley', fixed: true, outpostId: 'paracas', label: 'Paracas' },

      // Row 3
      { col: 0, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },
      { col: 1, row: 3, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'valley' }, // rot=1 (N,S)
      { col: 2, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 3, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'highland', fixed: true },
      { col: 4, row: 3, kind: 'road', shape: 'straight', initialRotation: 0, altitude: 'valley' }, // rot=1 (N,S)
      { col: 5, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },
      { col: 6, row: 3, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },

      // Row 4 (Lower coastal bridge loop)
      { col: 0, row: 4, kind: 'blocked', shape: 'end', initialRotation: 0, altitude: 'valley', fixed: true },
      { col: 1, row: 4, kind: 'road', shape: 'corner', initialRotation: 2, altitude: 'valley' }, // rot=0 (N,E)
      { col: 2, row: 4, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'highland' },
      { col: 3, row: 4, kind: 'bridge', shape: 'straight', initialRotation: 0, altitude: 'valley', fixed: true, label: 'Oasis Span' },
      { col: 4, row: 4, kind: 'road', shape: 'tee', initialRotation: 2, altitude: 'valley' }, // rot=0 (W,N,E)
      { col: 5, row: 4, kind: 'road', shape: 'straight', initialRotation: 1, altitude: 'valley' },
      { col: 6, row: 4, kind: 'outpost', shape: 'cross', initialRotation: 0, altitude: 'valley', fixed: true, outpostId: 'pachacamac', label: 'Pachacamac' },
    ],
    dispatches: [
      {
        id: 'cg_1',
        khipuName: 'Coastal Dye Tribute',
        khipuType: 'Desert Weaver Cord',
        targetOutpostId: 'nazca',
        targetName: 'Nazca',
        timeLimitSec: 95,
        knotRewardId: 'knot_nazca',
        preDamageCoord: { col: 3, row: 0 },
        introConceptId: 'network_redundancy',
      },
      {
        id: 'cg_2',
        khipuName: 'Harbor Tide Tally',
        khipuType: 'Ocean Tide Knot',
        targetOutpostId: 'paracas',
        targetName: 'Paracas',
        timeLimitSec: 90,
        knotRewardId: 'knot_paracas',
        stormTriggerAtSec: 12,
        stormTargetCoord: { col: 3, row: 2 },
      },
      {
        id: 'cg_3',
        khipuName: 'Imperial Royal Seal',
        khipuType: 'Imperial Relay Seal',
        targetOutpostId: 'pachacamac',
        targetName: 'Pachacamac',
        timeLimitSec: 90,
        knotRewardId: 'knot_pachacamac',
        stormTriggerAtSec: 10,
        stormTargetCoord: { col: 3, row: 4 },
      },
    ],
  },
];
