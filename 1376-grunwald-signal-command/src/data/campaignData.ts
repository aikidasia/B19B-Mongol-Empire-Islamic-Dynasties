import { BannerConfig, BriefingTopic, PhaseConfig, Vec2 } from '../types';

export const COMMAND_TENT_POS: Vec2 = { x: 0.5, y: 0.82 };

export const TERRAIN_SPEED: Record<'field' | 'woods' | 'marsh', number> = {
  field: 1.25,
  woods: 0.95,
  marsh: 0.55,
};

export const TERRAIN_LABELS: Record<'field' | 'woods' | 'marsh', string> = {
  field: 'Open Field (Fast)',
  woods: 'Wooded Clearing (Normal)',
  marsh: 'Marshy Flank (Slow Bottleneck)',
};

export const BANNER_CONFIGS: BannerConfig[] = [
  {
    id: 'polish_left',
    name: 'Polish Left Wing',
    shortName: 'Polish Left',
    faction: 'polish',
    emblemKey: 'emblem_polish',
    position: { x: 0.16, y: 0.52 },
    terrain: 'marsh',
    waypoints: [
      { x: 0.5, y: 0.82 },
      { x: 0.35, y: 0.78 },
      { x: 0.22, y: 0.69 },
      { x: 0.16, y: 0.52 },
    ],
    defaultOrder: 'HOLD',
  },
  {
    id: 'polish_center',
    name: 'Polish Crown Center',
    shortName: 'Crown Center',
    faction: 'polish',
    emblemKey: 'emblem_polish',
    position: { x: 0.34, y: 0.43 },
    terrain: 'field',
    waypoints: [
      { x: 0.5, y: 0.82 },
      { x: 0.44, y: 0.67 },
      { x: 0.38, y: 0.54 },
      { x: 0.34, y: 0.43 },
    ],
    defaultOrder: 'HOLD',
  },
  {
    id: 'royal_reserve',
    name: 'Royal Reserve Banner',
    shortName: 'Royal Reserve',
    faction: 'polish',
    emblemKey: 'emblem_polish',
    position: { x: 0.5, y: 0.60 },
    terrain: 'field',
    waypoints: [
      { x: 0.5, y: 0.82 },
      { x: 0.5, y: 0.71 },
      { x: 0.5, y: 0.60 },
    ],
    isReserve: true,
    defaultOrder: 'HOLD',
  },
  {
    id: 'allied_center',
    name: 'Allied Coalition Center',
    shortName: 'Allied Center',
    faction: 'allied',
    emblemKey: 'emblem_allied',
    position: { x: 0.66, y: 0.44 },
    terrain: 'woods',
    waypoints: [
      { x: 0.5, y: 0.82 },
      { x: 0.58, y: 0.68 },
      { x: 0.64, y: 0.55 },
      { x: 0.66, y: 0.44 },
    ],
    defaultOrder: 'HOLD',
  },
  {
    id: 'lithuanian_right',
    name: 'Lithuanian Right Wing',
    shortName: 'Lithuanian Wing',
    faction: 'lithuanian',
    emblemKey: 'emblem_lithuanian',
    position: { x: 0.84, y: 0.52 },
    terrain: 'marsh',
    waypoints: [
      { x: 0.5, y: 0.82 },
      { x: 0.67, y: 0.77 },
      { x: 0.79, y: 0.68 },
      { x: 0.84, y: 0.52 },
    ],
    defaultOrder: 'HOLD',
  },
];

export const RIVAL_CONFIGS = [
  {
    id: 'rival_west',
    name: 'Order West Wing',
    targetBannerId: 'polish_left',
    homePos: { x: 0.17, y: 0.25 },
  },
  {
    id: 'rival_center_l',
    name: 'Order Heavy Knights',
    targetBannerId: 'polish_center',
    homePos: { x: 0.35, y: 0.21 },
  },
  {
    id: 'rival_center_r',
    name: 'Order Center Column',
    targetBannerId: 'allied_center',
    homePos: { x: 0.65, y: 0.21 },
  },
  {
    id: 'rival_east',
    name: 'Order East Vanguard',
    targetBannerId: 'lithuanian_right',
    homePos: { x: 0.83, y: 0.25 },
  },
];

export const PHASES: PhaseConfig[] = [
  {
    index: 0,
    title: 'Phase 1: Dawn Reconnaissance',
    shortTitle: 'P1: Dawn Contact',
    duration: 42,
    fogIntensity: 0.35,
    enemyPressure: 0.62,
    courierCount: 3,
    activeRivals: ['rival_center_l', 'rival_east'],
  },
  {
    index: 1,
    title: 'Phase 2: Lithuanian Flank Feint',
    shortTitle: 'P2: Flank Feint',
    duration: 48,
    fogIntensity: 0.58,
    enemyPressure: 0.85,
    courierCount: 3,
    activeRivals: ['rival_west', 'rival_center_l', 'rival_east'],
  },
  {
    index: 2,
    title: 'Phase 3: Reserve Commitment',
    shortTitle: 'P3: Reserve Push',
    duration: 48,
    fogIntensity: 0.65,
    enemyPressure: 1.02,
    courierCount: 4,
    activeRivals: ['rival_west', 'rival_center_l', 'rival_center_r', 'rival_east'],
  },
  {
    index: 3,
    title: 'Phase 4: Coalition Encirclement',
    shortTitle: 'P4: Final Victory',
    duration: 45,
    fogIntensity: 0.45,
    enemyPressure: 1.08,
    courierCount: 4,
    activeRivals: ['rival_west', 'rival_center_l', 'rival_center_r', 'rival_east'],
  },
];

export const BRIEFING_TOPICS: Record<string, BriefingTopic> = {
  signal_intro: {
    id: 'signal_intro',
    eyebrow: 'Concept 1 • Command & Signals',
    title: 'Welcome, Signal Officer!',
    body: 'In 1410, armies had no radios. Commanders coordinated Polish, Lithuanian, and Allied banners by sending mounted couriers from the Royal Command Tent with written or horn orders.',
    tip: 'Tap any Allied Banner on the map, then choose an order (ADVANCE, HOLD, FEINT, or RALLY) to dispatch a courier horse.',
    realWorld: 'Just like modern emergency dispatchers or project coordinators, keeping every team updated prevents confusion when plans change.',
  },
  supply_bottleneck: {
    id: 'supply_bottleneck',
    eyebrow: 'Concept 2 • Logistics & Bottlenecks',
    title: 'Supply Lines & Marshy Bottlenecks',
    body: 'A "supply line" is the route that carries messages and help to a unit. You only have a few courier horses, and muddy marshes on the left and right flanks slow riders down to half speed!',
    tip: 'Watch each banner\'s gold Signal bar. If a flank banner drops low, send a courier early because marsh trails take longer.',
    realWorld: 'In real-world delivery networks and traffic systems, a single narrow bridge or slow road creates a "bottleneck" that delays everything behind it.',
  },
  speed_dash: {
    id: 'speed_dash',
    eyebrow: 'Concept 3 • Urgency & Tradeoffs',
    title: 'Speed Dash (Full Gallop)',
    body: 'When a banner urgently needs new orders, you can command your riding couriers to Speed Dash at full gallop across the field! This uses Horse Stamina, which needs time to recover.',
    tip: 'Tap SPEED DASH (or press SPACE) while a courier is riding to double their speed and clear nearby morning fog.',
    realWorld: 'Using express shipping or overtime solves an urgent deadline, but overusing it drains your budget and energy—so save it for key moments.',
  },
  morning_fog: {
    id: 'morning_fog',
    eyebrow: 'Concept 4 • Incomplete Information',
    title: 'Shifting Morning Fog',
    body: 'Thick July mist drifts across the clearings at Grunwald, temporarily hiding rival knight blocks from view. When fog covers an area, you must rely on scouting couriers and banner status.',
    tip: 'Couriers riding near fog reveal hidden rival blocks briefly. Keep vulnerable wings on HOLD or RALLY if you lose sight of the enemy.',
    realWorld: 'Decision-makers rarely have 100% of the facts at once—good planning uses check-ins and scouting to reduce uncertainty.',
  },
  flank_feint: {
    id: 'flank_feint',
    eyebrow: 'Concept 5 • Tactical Maneuver',
    title: 'Flank-Feint Recovery Window!',
    body: 'At Grunwald, the Lithuanian Right Wing pulled back in a tactical "feint" (a planned mock retreat) to draw rival knights out of formation, then rallied to trap them!',
    tip: 'First send FEINT to the Lithuanian Right Wing, then send RALLY before the golden timer runs out to crush the overextended enemy.',
    realWorld: 'In chess, sports, and negotiation, drawing an opponent out of position only works if your team regroups on schedule!',
  },
  reserve_window: {
    id: 'reserve_window',
    eyebrow: 'Concept 6 • Resource Timing',
    title: 'Reserve Commitment Window!',
    body: 'A "reserve" is a fresh unit held back until the decisive moment. An extra 4th courier horse has joined your tent! Commit the Royal Reserve Banner now while the enemy center is stretched thin.',
    tip: 'Select the Royal Reserve Banner (center-south) and dispatch ADVANCE before the golden window closes to turn the tide of battle!',
    realWorld: 'Saving backup resources—like a relief pitcher, emergency fund, or backup generator—gives you the power to act when it matters most.',
  },
};
