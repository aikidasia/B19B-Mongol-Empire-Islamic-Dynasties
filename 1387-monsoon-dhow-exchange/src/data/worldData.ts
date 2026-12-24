import type { ConceptId, GoodDef, GoodId, PortDef, PortId } from '../types';

export const GOODS: Record<GoodId, GoodDef> = {
  ivory: {
    id: 'ivory',
    name: 'East African Ivory',
    icon: '🐘',
    originNote: 'Traded at Mombasa & Kilwa; prized in Arabia & India.',
    baseWeight: 1,
  },
  gold: {
    id: 'gold',
    name: 'Sofala Gold',
    icon: '🪙',
    originNote: 'Mined inland and shipped from Sofala & Kilwa.',
    baseWeight: 1,
  },
  cotton: {
    id: 'cotton',
    name: 'Indian Cotton Cloth',
    icon: '🧵',
    originNote: 'Woven in Cambay & Calicut; sought along the Swahili Coast.',
    baseWeight: 1,
  },
  ceramics: {
    id: 'ceramics',
    name: 'Glazed Ceramics',
    icon: '🏺',
    originNote: 'Fine pottery traded through Aden & Muscat bazaars.',
    baseWeight: 1,
  },
};

export const GOOD_LIST: GoodId[] = ['ivory', 'gold', 'cotton', 'ceramics'];

export const PORTS: Record<PortId, PortDef> = {
  kilwa: {
    id: 'kilwa',
    name: 'Kilwa',
    region: 'swahili',
    subtitle: 'Your Home Hub · Coral-Stone Sultanate',
    nx: 0.275,
    ny: 0.685,
    hasBeacon: true,
    exports: ['ivory', 'gold'],
    demands: ['cotton', 'ceramics'],
    buyPrices: { ivory: 45, gold: 70, cotton: 68, ceramics: 74 },
    sellPrices: { ivory: 50, gold: 76, cotton: 118, ceramics: 128 },
  },
  mombasa: {
    id: 'mombasa',
    name: 'Mombasa',
    region: 'swahili',
    subtitle: 'Northern Swahili Island Harbor',
    nx: 0.305,
    ny: 0.535,
    hasBeacon: true,
    exports: ['ivory'],
    demands: ['cotton', 'ceramics'],
    buyPrices: { ivory: 40, gold: 78, cotton: 66, ceramics: 72 },
    sellPrices: { ivory: 46, gold: 92, cotton: 112, ceramics: 122 },
  },
  sofala: {
    id: 'sofala',
    name: 'Sofala',
    region: 'swahili',
    subtitle: 'Southern Gold-Trading Port',
    nx: 0.27,
    ny: 0.825,
    hasBeacon: true,
    exports: ['gold'],
    demands: ['cotton', 'ceramics'],
    buyPrices: { ivory: 52, gold: 58, cotton: 72, ceramics: 78 },
    sellPrices: { ivory: 62, gold: 65, cotton: 124, ceramics: 132 },
  },
  aden: {
    id: 'aden',
    name: 'Aden',
    region: 'overseas',
    subtitle: 'Arabian Sea Spice & Pottery Gateway',
    nx: 0.39,
    ny: 0.205,
    hasBeacon: false,
    exports: ['ceramics', 'cotton'],
    demands: ['ivory', 'gold'],
    buyPrices: { ivory: 76, gold: 108, cotton: 46, ceramics: 42 },
    sellPrices: { ivory: 102, gold: 138, cotton: 52, ceramics: 48 },
  },
  muscat: {
    id: 'muscat',
    name: 'Muscat',
    region: 'overseas',
    subtitle: 'Arabian Gulf Ceramic & Date Port',
    nx: 0.555,
    ny: 0.16,
    hasBeacon: false,
    exports: ['ceramics'],
    demands: ['ivory', 'gold'],
    buyPrices: { ivory: 82, gold: 112, cotton: 48, ceramics: 38 },
    sellPrices: { ivory: 116, gold: 146, cotton: 54, ceramics: 44 },
  },
  cambay: {
    id: 'cambay',
    name: 'Cambay',
    region: 'overseas',
    subtitle: 'Gujarat Cotton Textile Hub',
    nx: 0.83,
    ny: 0.18,
    hasBeacon: false,
    exports: ['cotton'],
    demands: ['gold', 'ivory'],
    buyPrices: { ivory: 86, gold: 120, cotton: 36, ceramics: 52 },
    sellPrices: { ivory: 122, gold: 162, cotton: 44, ceramics: 62 },
  },
  calicut: {
    id: 'calicut',
    name: 'Calicut',
    region: 'overseas',
    subtitle: 'Malabar Coast Cloth & Spice Emporium',
    nx: 0.88,
    ny: 0.375,
    hasBeacon: false,
    exports: ['cotton', 'ceramics'],
    demands: ['gold', 'ivory'],
    buyPrices: { ivory: 88, gold: 122, cotton: 38, ceramics: 44 },
    sellPrices: { ivory: 126, gold: 168, cotton: 46, ceramics: 54 },
  },
};

export const PORT_LIST: PortId[] = [
  'kilwa',
  'mombasa',
  'sofala',
  'aden',
  'muscat',
  'cambay',
  'calicut',
];

/**
 * Returns a quadratic Bezier control point in normalized chart coordinates [0..1]
 * so every sea lane arches gracefully over open turquoise ocean water and never clips land.
 */
export function getRouteControlPoint(a: PortId, b: PortId): { cx: number; cy: number } {
  const pa = PORTS[a];
  const pb = PORTS[b];
  const mx = (pa.nx + pb.nx) * 0.5;
  const my = (pa.ny + pb.ny) * 0.5;

  // Routes touching Aden from Swahili Coast curve east around the Horn of Africa
  const involvesAden = a === 'aden' || b === 'aden';
  const involvesSwahili = pa.region === 'swahili' || pb.region === 'swahili';
  if (involvesAden && involvesSwahili) {
    return { cx: 0.52, cy: 0.38 };
  }

  // Swahili coastal hops bow gently out to sea (eastward)
  if (pa.region === 'swahili' && pb.region === 'swahili') {
    return { cx: Math.max(pa.nx, pb.nx) + 0.065, cy: my };
  }

  // Overseas hops between Arabia and India bow southward into the Arabian Sea
  if (pa.region === 'overseas' && pb.region === 'overseas') {
    return { cx: mx, cy: Math.max(pa.ny, pb.ny) + 0.09 };
  }

  // Open Indian Ocean crossings bow gently toward the central ocean compass
  return {
    cx: mx + 0.04,
    cy: my + 0.07,
  };
}

export interface UpgradeDef {
  key: 'warehouse' | 'lighthouse' | 'shipwright';
  name: string;
  maxLevel: number;
  costs: [number, number]; // cost to upgrade to Lv2, Lv3
  benefitByLevel: [string, string, string];
  realWorldNote: string;
}

export const UPGRADES: UpgradeDef[] = [
  {
    key: 'warehouse',
    name: 'Stone Warehouses',
    maxLevel: 3,
    costs: [180, 340],
    benefitByLevel: [
      'Lv 1: Standard cargo hold (1× cargo units per voyage).',
      'Lv 2: Larger coral-stone vaults (+30% cargo profit per trip).',
      'Lv 3: Grand Kilwa Emporium (+65% cargo profit per trip).',
    ],
    realWorldNote:
      'Bulk warehousing lets traders store seasonal goods until prices peak and fill larger shipments per trip.',
  },
  {
    key: 'lighthouse',
    name: 'Lighthouse Beacons',
    maxLevel: 3,
    costs: [160, 310],
    benefitByLevel: [
      'Lv 1: Coastal beacons burn at normal speed.',
      'Lv 2: Taller coral towers — beacons last 45% longer & cut storm risk.',
      'Lv 3: Grand Coastal Signal Chain — 75% longer burn & pilot rescue discount.',
    ],
    realWorldNote:
      'Navigation infrastructure (lighthouses, buoys, GPS) lowers insurance and accident losses across an entire shipping network.',
  },
  {
    key: 'shipwright',
    name: 'Shipwright Docks',
    maxLevel: 3,
    costs: [220, 420],
    benefitByLevel: [
      'Lv 1: 2 Dhows in fleet, standard lateen sails.',
      'Lv 2: Builds a 3rd Dhow ("Zanzibar Star") + 25% tougher sails.',
      'Lv 3: Builds a 4th Dhow ("Monsoon Swift") + 45% tougher sails & free port repairs.',
    ],
    realWorldNote:
      'Preventive maintenance and fleet capacity let a logistics hub handle peak seasonal demand without breakdowns.',
  },
];

export interface TutorialStepDef {
  title: string;
  body: string;
  hint: string;
}

export const TUTORIAL_STEPS: TutorialStepDef[] = [
  {
    title: 'Welcome, Kilwa Harbor Master!',
    body: 'It is 1387 on the Swahili Coast. Your goal is to guide lateen-rigged dhows between East Africa (Kilwa, Mombasa, Sofala) and Arabia/India (Aden, Muscat, Cambay, Calicut) to build a thriving maritime exchange.',
    hint: 'Tip: Check the Monsoon Clock Dial at the top center!',
  },
  {
    title: 'Ride the Reversing Monsoon Winds',
    body: 'Right now the Kusi (Southwest Monsoon) is blowing Northeast toward Arabia and India! Ships sailing WITH the wind move fast and save water & sails. Never fight a headwind unless you must.',
    hint: 'Green "Tailwind" routes are fast and safe.',
  },
  {
    title: 'Dispatch Your First Dhow',
    body: 'Click or tap "Kilwa" on the chart (or select "Dhow Kilwa Dawn" at the bottom) to choose cargo like Sofala Gold or Ivory, pick an overseas port like Aden or Cambay, and click Set Sail!',
    hint: 'Try sending a dhow to Aden, Muscat, Cambay, or Calicut now!',
  },
  {
    title: 'Tend Coral-Stone Beacons & Plan Ahead',
    body: 'Keep your coastal Coral-Stone Beacons lit to guide dhows safely through storms. When the Monsoon Clock flips to Kaskazi, the wind reverses — bring your dhows home loaded with Cotton Cloth and Glazed Ceramics!',
    hint: 'You can open the Glossary anytime for maritime definitions.',
  },
];

export interface ConceptWizardDef {
  id: ConceptId;
  badge: string;
  title: string;
  body: string;
  realWorld: string;
}

export const CONCEPT_WIZARDS: Record<ConceptId, ConceptWizardDef> = {
  wind_reversal: {
    id: 'wind_reversal',
    badge: 'Seasonal Wind Shift',
    title: 'The Monsoon Winds Have Reversed!',
    body: 'Twice a year, the Indian Ocean monsoon reverses direction. During Kusi (Apr–Oct), winds blow Northeast toward Arabia and India. During Kaskazi (Nov–Mar), winds blow Southwest back to the Swahili Coast! Time your return voyages to ride the new tailwind home.',
    realWorld:
      'Modern global shipping still plans around seasonal weather windows, harvest cycles, and port schedules to save fuel and avoid delays.',
  },
  beacon_dim: {
    id: 'beacon_dim',
    badge: 'Harbor Safety Alert',
    title: 'A Coral-Stone Beacon Is Dimming',
    body: 'Swahili harbors burned resin and oil braziers atop coral-stone towers so dhows could spot reefs and harbor channels at night. Click any dimming beacon on the map (or the Relight Beacons button) to keep your coast safe from storm drift!',
    realWorld:
      'Maintaining shared safety systems — from lighthouses to air-traffic radar — prevents costly delays and cargo loss.',
  },
  storm_scramble: {
    id: 'storm_scramble',
    badge: 'Emergency Logistics',
    title: 'Sudden Monsoon Squall!',
    body: 'Indian Ocean squalls can tear lateen sails or push dhows off course. During a Storm Recovery Scramble, weigh your ship’s sail durability, fresh water rations, and coins to choose the safest recovery plan.',
    realWorld:
      'Supply chain managers keep emergency budgets and contingency plans ready so unexpected storms do not wipe out a whole shipment.',
  },
  harbor_upgrades: {
    id: 'harbor_upgrades',
    badge: 'Growing Your Port',
    title: 'Invest in Kilwa Harbor Upgrades',
    body: 'You have earned enough Dinars to upgrade Kilwa Harbor! Click "Upgrades" in the top bar to expand Stone Warehouses (bigger cargo profits), Lighthouse Beacons (safer seas), or Shipwright Docks (extra dhows & stronger sails).',
    realWorld:
      'Reinvesting early profits into warehouses, tools, and fleet capacity compounds your earnings over future seasons.',
  },
  annual_fair: {
    id: 'annual_fair',
    badge: 'Annual Monsoon Arrival Fair',
    title: 'The Fleet Returns for the Fair!',
    body: 'At the end of each full Kusi + Kaskazi year, merchants gather at Kilwa for the Monsoon Arrival Fair. You earn bonus Dinars and Reputation based on your completed voyages, profits, and harbor safety.',
    realWorld:
      'Annual trade reviews help businesses measure what worked, budget for next year, and reward reliable logistics partners.',
  },
};

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Monsoon',
    definition:
      'A predictable seasonal wind system in the Indian Ocean that reverses direction twice a year, letting sailors plan round-trip ocean voyages.',
  },
  {
    term: 'Kusi (Southwest Monsoon)',
    definition:
      'The April–October wind blowing from East Africa toward Arabia and India — the ideal tailwind for outbound Swahili trade ships.',
  },
  {
    term: 'Kaskazi (Northeast Monsoon)',
    definition:
      'The November–March wind blowing from Arabia and India back toward the Swahili Coast — carrying ships home with cloth and ceramics.',
  },
  {
    term: 'Dhow',
    definition:
      'A traditional wooden sailing vessel of the Indian Ocean with planks sewn together with coconut-husk coir fiber, built for long coastal and open-sea voyages.',
  },
  {
    term: 'Lateen Sail',
    definition:
      'A large triangular sail rigged at an angle on a long yardarm. It catches shifting monsoon breezes efficiently and makes dhows nimble near coastal reefs.',
  },
  {
    term: 'Coral-Stone Beacon',
    definition:
      'A coastal tower built from harvested reef coral blocks (coral rag) with a fire brazier on top to guide ships safely into Swahili harbors.',
  },
  {
    term: 'Swahili Coast',
    definition:
      'The thriving East African coastline stretching from Mogadishu and Mombasa through Kilwa down to Sofala, famous for maritime trade in 1387.',
  },
  {
    term: 'Seasonal Supply Chain',
    definition:
      'Coordinating buying, storing, shipping, and selling goods around predictable calendar cycles so ships travel full in both directions.',
  },
];
