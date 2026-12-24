import { ConceptCard, ConceptId, TutorialStep } from './types';

export const CONCEPT_CARDS: Record<ConceptId, ConceptCard> = {
  high_ground: {
    id: 'high_ground',
    kicker: 'Elevation & Sightlines',
    title: 'High-Ground Advantage',
    body: 'Wagons parked on the elevated hilltop rings (marked with warm ochre contour lines) shoot 25% farther and deal 20% more damage than wagons in the lowlands. Enemies also climb uphill more slowly!',
    realWorld:
      'Real-World Engineering: Surveyors, fire lookouts, and cell-phone towers are built on hilltops for the exact same reason—higher elevation increases line-of-sight distance and signal coverage.',
  },
  chaining: {
    id: 'chaining',
    kicker: 'Perimeter Geometry',
    title: 'Chained Interlocking Walls',
    body: 'When two wagons sit on adjacent hexes, your engineers lock their iron chains together! Chained wagons form a continuous barrier that forces enemies to walk around—and each chain link boosts structural strength by +35%.',
    realWorld:
      'Real-World Engineering: Linking modular blocks together distributes pushing forces across the whole structure, just like interlocking Lego bricks, seawall tetrapods, or bridge trusses.',
  },
  crossfire: {
    id: 'crossfire',
    kicker: 'Overlapping Angles',
    title: 'Interlocking Crossfire Arcs',
    body: 'Each wagon covers a wedge-shaped firing arc. Where two or more arcs overlap (glowing gold on the map), enemies are caught in Crossfire and take +30% bonus damage! Aim neighboring wagons so their arcs cross in front of weak spots.',
    realWorld:
      'Real-World Geometry: Security cameras, lighthouse beams, and stadium floodlights use overlapping angles so there are zero blind spots.',
  },
  redeploy: {
    id: 'redeploy',
    kicker: 'Adaptive Engineering',
    title: 'Rapid Redeployment',
    body: 'A wagon fort is mobile! Between waves, you can freely rotate or move any wagon to face new enemy directions. Even during battle, you can spend 15 Timber to rapidly shift a wagon and plug a sudden gap.',
    realWorld:
      'Real-World Systems: Emergency planners use movable flood barriers and modular hospital tents so defenses can be reconfigured quickly when conditions change.',
  },
  hand_cannon: {
    id: 'hand_cannon',
    kicker: 'Force & Penetration',
    title: 'Hand-Cannon Armor Piercing',
    body: 'Heavy Armored Knights deflect 50% of light crossbow bolts with their steel plate. Place Hand-Cannon Wagons near chokepoints—their short-range black-powder blasts punch straight through armor and knock knights back!',
    realWorld:
      'Real-World Physics: Concentrated impact force over a short distance transfers much higher momentum than light projectiles, similar to how a heavy sledgehammer drives a stubborn wooden stake.',
  },
  cavalry_gaps: {
    id: 'cavalry_gaps',
    kicker: 'Perimeter Security',
    title: 'Mounted Riders & Gap Probing',
    body: 'Fast Mounted Riders gallop around your perimeter hunting for unchained gaps. Use chained wagons to funnel them into narrow lanes, and pin them down with slowing Crossbow volleys!',
    realWorld:
      'Real-World Design: Traffic roundabouts and river levees deliberately guide fast-moving flows along controlled curves rather than letting them cut straight through vulnerable areas.',
  },
  breach_counter: {
    id: 'breach_counter',
    kicker: 'Resilience & Recovery',
    title: 'Repair & Keep Counter-Attack',
    body: 'If enemies batter a wagon wall, use the Repair Tool (15 Timber) to mend cracked oak planks before a breach opens. When your Keep Counter-Attack meter hits 100%, sound the horn to push enemies back and rally all chained wagons!',
    realWorld:
      'Real-World Workflow: Good engineers always pair strong initial design with preventive maintenance and a backup contingency plan.',
  },
};

export const CONCEPT_ORDER: ConceptId[] = [
  'high_ground',
  'chaining',
  'crossfire',
  'cavalry_gaps',
  'redeploy',
  'hand_cannon',
  'breach_counter',
];

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    index: 0,
    title: 'Step 1: Claim the High Ground',
    text: 'Tap the glowing golden hilltop hex (east of the Keep) to snap your first Crossbow Wagon onto High Ground for +25% range!',
    highlightHexes: ['2,-1'],
    requiredAction: 'place_first',
  },
  {
    index: 1,
    title: 'Step 2: Chain an Interlocking Wall',
    text: 'Now place a second Crossbow Wagon right beside it on the glowing hex. Watch the iron chain lock and the golden Crossfire overlap appear!',
    highlightHexes: ['2,0'],
    requiredAction: 'chain_second',
  },
  {
    index: 2,
    title: 'Step 3: Aim & Test Your Geometry',
    text: 'Great! Notice the golden hexes where both firing arcs overlap (+30% Crossfire damage). You can place a 3rd wagon or tap "Start Wave 1" now!',
    highlightHexes: ['1,1'],
    requiredAction: 'start_wave',
  },
];
