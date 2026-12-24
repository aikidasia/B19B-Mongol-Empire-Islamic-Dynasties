import { ArmorClass, ConceptId, MarchPace, SimConfig } from './types';

export interface ArmorSpec {
  id: ArmorClass;
  label: string;
  weightKg: number;
  baseSpeedMs: number;
  sinkFactor: number;
  fatigueRate: number;
  spriteKey: string;
  spriteScale: number;
}

export const ARMOR_SPECS: Record<ArmorClass, ArmorSpec> = {
  light: {
    id: 'light',
    label: 'Light Archer',
    weightKg: 8,
    baseSpeedMs: 1.95,
    sinkFactor: 0.65,
    fatigueRate: 0.55,
    spriteKey: 'unit_light',
    spriteScale: 0.165,
  },
  medium: {
    id: 'medium',
    label: 'Mail Soldier',
    weightKg: 18,
    baseSpeedMs: 1.62,
    sinkFactor: 1.0,
    fatigueRate: 0.95,
    spriteKey: 'unit_medium',
    spriteScale: 0.172,
  },
  heavy: {
    id: 'heavy',
    label: 'Heavy Plate',
    weightKg: 32,
    baseSpeedMs: 1.38,
    sinkFactor: 1.52,
    fatigueRate: 1.48,
    spriteKey: 'unit_heavy',
    spriteScale: 0.195,
  },
};

export interface PaceSpec {
  id: MarchPace;
  label: string;
  speedMult: number;
  fatigueMult: number;
}

export const PACE_SPECS: Record<MarchPace, PaceSpec> = {
  cautious: { id: 'cautious', label: 'Cautious', speedMult: 0.78, fatigueMult: 0.62 },
  steady: { id: 'steady', label: 'Steady', speedMult: 1.0, fatigueMult: 1.0 },
  forced: { id: 'forced', label: 'Forced', speedMult: 1.24, fatigueMult: 1.68 },
};

export const SCENARIO_PRESETS: Record<'dry' | 'agincourt' | 'storm', SimConfig> = {
  dry: {
    armorClass: 'light',
    armorWeightKg: 8,
    rainfallMmHr: 0,
    dynamicRainCycle: false,
    corridorWidthM: 130,
    marchPace: 'steady',
  },
  agincourt: {
    armorClass: 'heavy',
    armorWeightKg: 32,
    rainfallMmHr: 12,
    dynamicRainCycle: true,
    corridorWidthM: 75,
    marchPace: 'steady',
  },
  storm: {
    armorClass: 'heavy',
    armorWeightKg: 32,
    rainfallMmHr: 24,
    dynamicRainCycle: true,
    corridorWidthM: 45,
    marchPace: 'forced',
  },
};

export interface TutorialStep {
  title: string;
  body: string;
  callout: string;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Welcome, Historical Terrain Physicist!',
    body: 'In October 1415, heavy autumn rain soaked a freshly plowed clay field between two converging forests. Your job is to measure how mud, armor weight, and corridor width affect a 300-meter march.',
    callout: 'Goal: Adjust variables on the left, run trials, and compare transit times and fatigue!',
  },
  {
    title: 'Watch the Soil Color & Gauges',
    body: 'Dry ochre clay is firm and fast to cross. As rainfall rises, soil moisture increases and the ground shifts to dark slate-gray mud with higher viscosity (stickiness).',
    callout: 'Try sliding Rainfall Intensity or toggling Dynamic Rain Cycle to see the field darken.',
  },
  {
    title: 'Armor Weight, Furrows & Bottlenecks',
    body: 'Dark horizontal bands are deep plowing furrows where water pools. Narrowing the forest Bottleneck squeezes soldiers together, while Heavy Plate armor (32 kg) sinks deeper and tires faster.',
    callout: 'When fatigue hits 92%, exhausted units must stop to rest—or click Rest early to pace them.',
  },
  {
    title: 'Run Your First Experiment!',
    body: 'Press "Run Test" to march the squad north from 0 m to 300 m. New science pop-ups will explain each physics concept as it happens in real time.',
    callout: 'Tip: Compare Light Archer (8 kg) vs. Heavy Plate (32 kg) in 1415 Mud!',
  },
];

export interface ConceptEntry {
  id: ConceptId;
  tag: string;
  title: string;
  plain: string;
  history: string;
  modern: string;
}

export const CONCEPTS: Record<ConceptId, ConceptEntry> = {
  viscosity: {
    id: 'viscosity',
    tag: 'SOIL MECHANICS',
    title: 'Clay Soil Viscosity & Drag',
    plain:
      'Viscosity measures how thick and sticky a wet mixture is. When water fills tiny gaps in plowed clay, it turns from firm ochre earth into heavy slate-gray mud that clings to boots and creates strong drag (pulling resistance).',
    history:
      'Overnight autumn rain on October 24–25, 1415 soaked freshly harrowed clay fields in northern France, turning the valley floor into ankle-deep clinging mud.',
    modern:
      'Geotechnical engineers test soil moisture and plastic limits before building roads, bridges, or flood levees so heavy vehicles and foundations do not sink.',
  },
  furrows: {
    id: 'furrows',
    tag: 'TERRAIN HAZARD',
    title: 'Deep Plowing Furrows',
    plain:
      'Plowing furrows are parallel trenches carved into farmland for planting crops. Rainwater collects inside these troughs, making them wetter and deeper than the ridges—creating suction traps for heavy loads.',
    history:
      'Farmers had just plowed the Agincourt field for winter wheat. Every step across a waterlogged furrow forced armored soldiers to pull their boots upward against mud suction.',
    modern:
      'Hydrologists and farmers use contour plowing and drainage channels to control where rainwater pools, preventing soil erosion and muddy runoff.',
  },
  bottleneck: {
    id: 'bottleneck',
    tag: 'FLUID & CROWD DYNAMICS',
    title: 'Corridor Bottleneck',
    plain:
      'A bottleneck happens when a wide path narrows into a tight space. Just like water squeezing through the neck of a bottle, people moving into a narrower corridor bump shoulders and slow down.',
    history:
      'Dense woods on both flanks funneled advancing formations into a narrower gap toward the northern ridge, leaving little room to spread out or sidestep deep mud.',
    modern:
      'Civil engineers and urban planners model bottleneck flow to design safer highway merges, stadium exits, and subway stations.',
  },
  fatigue: {
    id: 'fatigue',
    tag: 'BIOMECHANICS',
    title: 'Fatigue & Strategic Rest',
    plain:
      'Fatigue is the buildup of muscle tiredness when your body uses energy faster than it can recover. Carrying heavy weight through sticky mud multiplies the work of every step, forcing rest stops.',
    history:
      'Carrying 25–35 kg of steel plate through viscous clay exhausted troops before they even crossed the 300-meter field, making steady pacing critical.',
    modern:
      'Sports scientists, firefighters, and Mars rover planners calculate energy budgets and rest intervals to keep humans and machines operating safely on rough terrain.',
  },
  rain_cycle: {
    id: 'rain_cycle',
    tag: 'WEATHER SYSTEMS',
    title: 'Dynamic Rainfall Accumulation',
    plain:
      'Even after a heavy rain shower eases, clay soil drains very slowly. Each new rain squall adds more water on top of what is already trapped underground, steadily thickening the mud.',
    history:
      'Intermittent autumn rainstorms kept saturating the clay valley throughout the morning of 1415, worsening conditions for every later wave.',
    modern:
      'Meteorologists pair radar rainfall gauges with soil-moisture sensors to forecast flash floods and landslides days before slopes fail.',
  },
  armor_load: {
    id: 'armor_load',
    tag: 'GROUND PRESSURE',
    title: 'Armor Weight & Ground Pressure',
    plain:
      'Ground pressure equals weight divided by footprint area. A soldier in 32 kg of plate armor pushes much harder on each boot print than a lightly dressed scout, sinking deeper into soft clay.',
    history:
      'Lightly equipped archers could step across slick clay quickly, while heavily armored men-at-arms sank deep into the plowed soil with every stride.',
    modern:
      'Snowshoes, wide tractor tires, and tracked excavators all spread weight over a larger area to lower ground pressure and avoid getting stuck.',
  },
};
