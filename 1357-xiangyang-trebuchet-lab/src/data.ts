import { GlossaryTerm, StageConfig, WizardCard } from './types';

export interface UpgradeTierInfo {
  name: string;
  cost: number;
  summary: string;
  valueLabel: string;
}

export const ARM_TIERS: (UpgradeTierInfo & { maxKg: number })[] = [
  {
    name: 'Pine Throwing Beam',
    cost: 0,
    maxKg: 650,
    summary: 'Standard timber arm for light river calibration.',
    valueLabel: 'Safe up to 650 kg',
  },
  {
    name: 'Iron-Banded Elm Arm',
    cost: 120,
    maxKg: 1100,
    summary: 'Wrought-iron collars brace the fulcrum against heavy drops.',
    valueLabel: 'Safe up to 1,100 kg',
  },
  {
    name: 'Bronze-Reinforced Cedar',
    cost: 240,
    maxKg: 1650,
    summary: 'Cast-bronze pivot sleeves carry massive siege counterweights.',
    valueLabel: 'Safe up to 1,650 kg',
  },
  {
    name: 'Huihui Pao Composite Truss',
    cost: 380,
    maxKg: 2200,
    summary: 'Masterwork Song-era laminated beam engineered for fortress walls.',
    valueLabel: 'Safe up to 2,200 kg',
  },
];

export const ASTROLABE_TIERS: (UpgradeTierInfo & { arcClarity: number; windSight: number })[] = [
  {
    name: 'Chalk Sighting Board',
    cost: 0,
    arcClarity: 0.78,
    windSight: 0.4,
    summary: 'Shows clear parabolic arc in calm air; fades in thick river fog.',
    valueLabel: '78% arc length',
  },
  {
    name: 'Brass Wind Quadrant',
    cost: 110,
    arcClarity: 0.84,
    windSight: 0.75,
    summary: 'Calibrated brass plumb line reveals wind drift along the arc.',
    valueLabel: '84% arc + wind drift',
  },
  {
    name: 'Imperial Ballistics Astrolabe',
    cost: 220,
    arcClarity: 1.0,
    windSight: 1.0,
    summary: 'Full parabolic preview with drag and wind compensation even in fog.',
    valueLabel: '100% full arc sight',
  },
];

export const SLING_TIERS: (UpgradeTierInfo & { efficiencyBonus: number })[] = [
  {
    name: 'Hemp Rope Sling',
    cost: 0,
    efficiencyBonus: 1.0,
    summary: 'Reliable twisted hemp pouch for steady launches.',
    valueLabel: '100% transfer',
  },
  {
    name: 'Waxed Linen Whip-Sling',
    cost: 100,
    efficiencyBonus: 1.07,
    summary: 'Smoother release pin adds +7% launch velocity.',
    valueLabel: '107% transfer',
  },
  {
    name: 'Braided Silk Siege Sling',
    cost: 210,
    efficiencyBonus: 1.14,
    summary: 'High-tensile silk whip maximizes whip speed (+14%).',
    valueLabel: '114% transfer',
  },
];

export const STAGES: StageConfig[] = [
  {
    id: 1,
    name: 'Riverbank Calibration',
    subtitle: 'Calm Han River · Supply Barge',
    windBaseMs: 0,
    windShiftMs: 0,
    dragFactor: 0.0004,
    fogDensity: 0,
    shotsAllowed: 6,
    targets: [
      {
        id: 's1-barge',
        kind: 'barge',
        label: 'Supply Barge',
        xMeters: 138,
        widthMeters: 22,
        heightMeters: 13,
        hp: 1,
        points: 120,
        isWater: true,
      },
    ],
    debrief:
      'Well engineered! In calm air, a counterweight converts stored gravitational energy into a smooth parabolic arc. Notice how 42°–45° gives the longest reach for a given speed.',
  },
  {
    id: 2,
    name: 'East Bank Watchtower',
    subtitle: 'Steady Tailwind · Barge & Watchtower',
    windBaseMs: 4.5,
    windShiftMs: 0.8,
    dragFactor: 0.0012,
    fogDensity: 0,
    shotsAllowed: 6,
    conceptWizardId: 'wind_fronts',
    targets: [
      {
        id: 's2-barge',
        kind: 'barge',
        label: 'River Barge',
        xMeters: 126,
        widthMeters: 21,
        heightMeters: 13,
        hp: 1,
        points: 95,
        isWater: true,
      },
      {
        id: 's2-tower',
        kind: 'watchtower',
        label: 'Timber Watchtower',
        xMeters: 186,
        widthMeters: 18,
        heightMeters: 22,
        hp: 1,
        points: 130,
        isWater: false,
      },
    ],
    debrief:
      'Tailwind pushes the stone forward while it flies, stretching your parabolic arc farther than in still air. Higher release angles keep the stone in the wind longer!',
  },
  {
    id: 3,
    name: 'Shifting River Gusts',
    subtitle: 'Strong Headwind · Dual Targets',
    windBaseMs: -6.5,
    windShiftMs: 2.0,
    dragFactor: 0.0016,
    fogDensity: 0.08,
    shotsAllowed: 6,
    conceptWizardId: 'headwind_shift',
    targets: [
      {
        id: 's3-barge',
        kind: 'barge',
        label: 'Armored Barge',
        xMeters: 148,
        widthMeters: 21,
        heightMeters: 13,
        hp: 1,
        points: 110,
        isWater: true,
      },
      {
        id: 's3-tower',
        kind: 'watchtower',
        label: 'Signal Watchtower',
        xMeters: 205,
        widthMeters: 18,
        heightMeters: 22,
        hp: 1,
        points: 145,
        isWater: false,
      },
    ],
    debrief:
      'Strong headwinds push back against the stone. Lowering the release angle slightly (around 36°–40°) cuts under the wind with less flight time, while heavier counterweights add punch.',
  },
  {
    id: 4,
    name: 'Han River Morning Fog',
    subtitle: 'Dense Mist & Air Resistance',
    windBaseMs: -3.2,
    windShiftMs: 1.4,
    dragFactor: 0.0024,
    fogDensity: 0.72,
    shotsAllowed: 6,
    conceptWizardId: 'air_resistance_fog',
    targets: [
      {
        id: 's4-tower',
        kind: 'watchtower',
        label: 'Fogged Watchtower',
        xMeters: 175,
        widthMeters: 18,
        heightMeters: 22,
        hp: 1,
        points: 135,
        isWater: false,
      },
      {
        id: 's4-wall',
        kind: 'wall',
        label: 'Outer Wall Bastion',
        xMeters: 232,
        widthMeters: 24,
        heightMeters: 24,
        hp: 2,
        points: 175,
        isWater: false,
      },
    ],
    debrief:
      'Dense, humid air creates stronger air resistance (drag), slowing the stone and bending the far side of the arc steeper downward. Upgrading your Brass Astrolabe helps sight through fog!',
  },
  {
    id: 5,
    name: 'Fortress Bastion Breach',
    subtitle: 'Long Range · Heavy Counterweights',
    windBaseMs: -5.5,
    windShiftMs: 1.8,
    dragFactor: 0.0019,
    fogDensity: 0.25,
    shotsAllowed: 7,
    conceptWizardId: 'reinforced_arms',
    targets: [
      {
        id: 's5-barge',
        kind: 'barge',
        label: 'Munitions Barge',
        xMeters: 162,
        widthMeters: 21,
        heightMeters: 13,
        hp: 1,
        points: 120,
        isWater: true,
      },
      {
        id: 's5-wall',
        kind: 'wall',
        label: 'Xiangyang Gate Bastion',
        xMeters: 256,
        widthMeters: 25,
        heightMeters: 25,
        hp: 2,
        points: 220,
        isWater: false,
      },
    ],
    debrief:
      'Reaching 250+ meters against wind demands massive counterweight energy—just like the historical Huihui Pao! Reinforcing the pivoting arm keeps the timber from snapping under heavy loads.',
  },
  {
    id: 6,
    name: 'Breaking the Xiangyang Deadlock',
    subtitle: 'Full Riverine Siege · All Systems',
    windBaseMs: -7.0,
    windShiftMs: 2.6,
    dragFactor: 0.0022,
    fogDensity: 0.45,
    shotsAllowed: 8,
    targets: [
      {
        id: 's6-barge',
        kind: 'barge',
        label: 'Supply Barge',
        xMeters: 142,
        widthMeters: 20,
        heightMeters: 13,
        hp: 1,
        points: 125,
        isWater: true,
      },
      {
        id: 's6-tower',
        kind: 'watchtower',
        label: 'River Watchtower',
        xMeters: 204,
        widthMeters: 18,
        heightMeters: 22,
        hp: 1,
        points: 160,
        isWater: false,
      },
      {
        id: 's6-wall',
        kind: 'wall',
        label: 'Main Citadel Wall',
        xMeters: 266,
        widthMeters: 26,
        heightMeters: 26,
        hp: 2,
        points: 260,
        isWater: false,
      },
    ],
    debrief:
      'Master Siege Engineer! You combined counterweight energy, sling leverage, release geometry, and weather compensation to break the Xiangyang riverine deadlock.',
  },
];

export const WIZARD_CARDS: Record<string, WizardCard> = {
  wind_fronts: {
    id: 'wind_fronts',
    tag: 'NEW SYSTEM · WEATHER PHYSICS',
    title: 'Wind Fronts on the Han River',
    body: 'Wind is moving air pushing on your boulder while it flies. A tailwind (blowing right, + m/s) carries your stone farther. Watch the drifting ink wind ribbons in the sky and the Wind readout at the top.',
    tip: 'Tip: With a tailwind, you need slightly less counterweight mass than in calm air. Check the dashed arc to see how far the wind carries your shot!',
  },
  headwind_shift: {
    id: 'headwind_shift',
    tag: 'NEW CHALLENGE · SHIFTING GUSTS',
    title: 'Headwinds & Shifting Gusts',
    body: 'Now the river breeze blows back toward you (a headwind, − m/s) and shifts slightly after each launch! Headwinds slow the stone down and drop it short of the target.',
    tip: 'Tip: Try a slightly lower Release Angle (35°–40°) so the boulder slices under the wind quickly, and check the Wind meter before every shot.',
  },
  air_resistance_fog: {
    id: 'air_resistance_fog',
    tag: 'NEW SYSTEM · DRAG & VISIBILITY',
    title: 'Air Resistance & River Fog',
    body: 'Air resistance (drag) is friction between the flying stone and air molecules. Thick morning fog adds extra drag and hides the far end of your chalk sighting arc.',
    tip: 'Tip: Use your previous shot’s landing distance ("12m SHORT" or "8m LONG") to calibrate your next shot—just like real engineers! Upgrading the Brass Astrolabe in the Workshop also reveals more of the arc.',
  },
  reinforced_arms: {
    id: 'reinforced_arms',
    tag: 'WORKSHOP ENGINEERING · STRUCTURAL LOAD',
    title: 'Reinforced Pivoting Arms',
    body: 'Heavy stone walls far across the river need massive counterweights (over 1,000 kg). If you load more weight than your wooden throwing arm can handle, the beam will crack and snap!',
    tip: 'Tip: Watch the "Safe limit" indicator under Counterweight Mass. Spend Engineering Points in the Workshop to upgrade your Pivoting Arm before testing heavier loads.',
  },
};

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'counterweight',
    term: 'Counterweight Mass (kg)',
    definition:
      'The heavy box of stones hanging on the short end of the trebuchet arm. When it drops, gravity turns its stored height energy into launch speed.',
  },
  {
    id: 'fulcrum',
    term: 'Fulcrum (Pivot Axle)',
    definition:
      'The bronze axle at the top of the A-frame where the throwing beam balances and rotates—just like the center hinge of a playground seesaw.',
  },
  {
    id: 'sling',
    term: 'Sling Length (m)',
    definition:
      'The rope pouch tied to the long end of the throwing arm. A longer sling acts like a whip, giving the stone extra speed before it lets go.',
  },
  {
    id: 'angle',
    term: 'Release Angle (°)',
    definition:
      'The upward tilt of the stone the instant it leaves the sling. Around 42°–45° gives maximum distance in calm air; lower angles slice faster through headwinds.',
  },
  {
    id: 'parabola',
    term: 'Parabolic Arc',
    definition:
      'The smooth U-shaped curve every thrown object follows as forward motion combines with gravity pulling it downward.',
  },
  {
    id: 'gravity',
    term: 'Gravity (9.81 m/s²)',
    definition:
      'Earth’s steady downward pull. Gravity both drops the heavy counterweight to power the machine and curves the flying stone back down to the river.',
  },
  {
    id: 'drag',
    term: 'Air Resistance (Drag)',
    definition:
      'The invisible push of air rubbing against a moving object. Faster stones and thicker, foggy air feel stronger drag, shortening the landing range.',
  },
  {
    id: 'wind',
    term: 'Wind Front (m/s)',
    definition:
      'Moving river air that pushes your stone in flight. Tailwinds (+ m/s) boost range; headwinds (− m/s) push back and shorten range.',
  },
  {
    id: 'load',
    term: 'Structural Load Limit',
    definition:
      'The maximum counterweight a wooden beam can safely hold without snapping. Reinforcing the arm with iron or bronze raises this safe limit.',
  },
];

export interface TutorialStep {
  id: string;
  label: string;
  text: string;
  highlightId: string;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'mass',
    label: 'GUIDED LAB · STEP 1 OF 4',
    text: 'Welcome, Engineer! First, drag the Counterweight slider (or tap +/−) to set how much gravity powers your throw.',
    highlightId: 'ctrl-mass',
  },
  {
    id: 'sling',
    label: 'GUIDED LAB · STEP 2 OF 4',
    text: 'Great! Now adjust Sling Length to tune the whip leverage—watch the dashed parabolic arc stretch across the Han River.',
    highlightId: 'ctrl-sling',
  },
  {
    id: 'angle',
    label: 'GUIDED LAB · STEP 3 OF 4',
    text: 'Next, tune the Release Angle so the dashed arc lands right on the wooden Supply Barge (~138 m away).',
    highlightId: 'ctrl-angle',
  },
  {
    id: 'launch',
    label: 'GUIDED LAB · STEP 4 OF 4',
    text: 'Your arc is lined up! Press LAUNCH (or Spacebar) to drop the counterweight and fire your stone across the river.',
    highlightId: 'btn-launch',
  },
];
