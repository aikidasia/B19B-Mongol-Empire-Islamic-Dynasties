import type { MapEdge, MapNode, MissionConfig, TerrainType, TutorialStep } from '../types';
import { termLink } from './glossary';

// Core historical simulation constants (Classic Maya overland porter logistics)
export const PORTER_MAX_LOAD_KG = 35; // ~77 lbs carried with mecapal tumpline
export const MAIZE_KCAL_PER_KG = 3600; // Dried maize kernels energy density
export const PORTER_TOTAL_KCAL = PORTER_MAX_LOAD_KG * MAIZE_KCAL_PER_KG; // 126,000 kcal

export interface TerrainSpec {
  id: TerrainType;
  label: string;
  shortLabel: string;
  kcalPerKmRoundTrip: number; // Outbound loaded + unloaded return + camp rest
  maizeKgPerKm: number;
  dailySpeedKm: number;
  maxReachKm: number;
  colorHex: number;
  cssColor: string;
  summary: string;
}

export const TERRAIN_SPECS: Record<TerrainType, TerrainSpec> = {
  sacbe: {
    id: 'sacbe',
    label: 'Sacbe (Limestone Causeway)',
    shortLabel: 'Sacbe',
    kcalPerKmRoundTrip: 1500,
    maizeKgPerKm: 1500 / MAIZE_KCAL_PER_KG, // ~0.417 kg/km
    dailySpeedKm: 22,
    maxReachKm: Math.floor(PORTER_TOTAL_KCAL / 1500), // 84 km
    colorHex: 0xf4ebd6,
    cssColor: '#e8dcc0',
    summary: 'Raised white limestone road — lowest caloric burn and fastest pace.',
  },
  jungle: {
    id: 'jungle',
    label: 'Dense Petén Jungle Trail',
    shortLabel: 'Jungle',
    kcalPerKmRoundTrip: 2700,
    maizeKgPerKm: 2700 / MAIZE_KCAL_PER_KG, // 0.75 kg/km
    dailySpeedKm: 14,
    maxReachKm: Math.floor(PORTER_TOTAL_KCAL / 2700), // 46 km
    colorHex: 0x3b7a57,
    cssColor: '#3b7a57',
    summary: 'Humid forest canopy with roots and hills — moderate-high caloric burn.',
  },
  bajo: {
    id: 'bajo',
    label: 'Swampy Bajo Crossing',
    shortLabel: 'Bajo',
    kcalPerKmRoundTrip: 3960,
    maizeKgPerKm: 3960 / MAIZE_KCAL_PER_KG, // 1.10 kg/km
    dailySpeedKm: 9,
    maxReachKm: Math.floor(PORTER_TOTAL_KCAL / 3960), // 31 km
    colorHex: 0x4f787d,
    cssColor: '#4f787d',
    summary: 'Muddy seasonal wetland — exhausting footing and highest caloric burn.',
  },
};

export const MAP_WIDTH = 1600;
export const MAP_HEIGHT = 900;
export const PX_PER_KM = 9.5; // Map scale for concentric porter-range rings

export const MAP_NODES: MapNode[] = [
  {
    id: 'calakmul',
    name: 'Calakmul',
    mayaTitle: 'Kaanul (Snake Kingdom)',
    kind: 'capital_origin',
    x: 270,
    y: 300,
    description:
      'Northern Classic Maya superpower. Launch point for overland porter caravans heading south through the Petén.',
    allyNote: 'Home capital granaries — full maize stores ready for dispatch.',
    stagingCost: 0,
  },
  {
    id: 'naachtun',
    name: 'Naachtun',
    mayaTitle: 'Northern Frontier Town',
    kind: 'settlement',
    x: 590,
    y: 280,
    description:
      'Strategic border city sitting between Calakmul and Tikal. Ideal first staging hub along the northern ridge.',
    allyNote: 'Local rulers can cache maize in limestone storehouses if granted a Tribute Seal.',
    stagingCost: 1,
  },
  {
    id: 'el_mirador',
    name: 'El Mirador',
    mayaTitle: 'Ancient Basin Crossroads',
    kind: 'settlement',
    x: 495,
    y: 500,
    description:
      'Historic Preclassic center surrounded by seasonal bajos, famous for its ancient raised limestone sacbeob.',
    allyNote: 'Old stone platforms make an excellent relay depot for southern caravans.',
    stagingCost: 1,
  },
  {
    id: 'rio_azul',
    name: 'Río Azul',
    mayaTitle: 'Eastern River Outpost',
    kind: 'settlement',
    x: 935,
    y: 265,
    description:
      'Eastern Petén trading post linking river valleys to upland forest trails.',
    allyNote: 'Offers a dry eastern corridor bypassing the central swamps.',
    stagingCost: 1,
  },
  {
    id: 'el_tintal',
    name: 'El Tintal',
    mayaTitle: 'Southern Causeway Town',
    kind: 'settlement',
    x: 685,
    y: 660,
    description:
      'Connected to El Mirador by an authentic ancient Maya limestone sacbe across the lowlands.',
    allyNote: 'Well-positioned western staging town for flanking approaches.',
    stagingCost: 1,
  },
  {
    id: 'uaxactun',
    name: 'Uaxactún',
    mayaTitle: 'Gateway to Tikal',
    kind: 'settlement',
    x: 1035,
    y: 435,
    description:
      'Major Classic Maya city just north of Tikal. Controlling or allying with Uaxactún unlocks the final hop.',
    allyNote: 'Essential staging post for any expedition trying to reach Tikal intact.',
    stagingCost: 1,
  },
  {
    id: 'el_zotz',
    name: 'El Zotz',
    mayaTitle: 'Western Ridge Stronghold',
    kind: 'settlement',
    x: 980,
    y: 690,
    description:
      'Hilltop ally town overlooking the western approaches to Tikal.',
    allyNote: 'Provides a high-ground staging depot on the southern forest route.',
    stagingCost: 1,
  },
  {
    id: 'tikal',
    name: 'Tikal',
    mayaTitle: 'Mutul (Southern Rival)',
    kind: 'capital_target',
    x: 1335,
    y: 550,
    description:
      'Rival Classic Maya superpower ~100 km south of Calakmul — completely beyond single-porter reach without relay staging.',
    allyNote: 'Final expedition target for your Petén overland logistics study.',
    stagingCost: 0,
  },
];

export const MAP_EDGES: MapEdge[] = [
  {
    id: 'calakmul-naachtun',
    from: 'calakmul',
    to: 'naachtun',
    distanceKm: 28,
    baseTerrain: 'jungle',
    upgradableToSacbe: true,
    historicalNote: 'Well-worn northern upland forest trail linking Calakmul to Naachtun.',
  },
  {
    id: 'calakmul-el_mirador',
    from: 'calakmul',
    to: 'el_mirador',
    distanceKm: 26,
    baseTerrain: 'bajo',
    upgradableToSacbe: true,
    historicalNote: 'Lowland swamp corridor — brutal on foot unless paved as a raised limestone sacbe.',
  },
  {
    id: 'naachtun-el_mirador',
    from: 'naachtun',
    to: 'el_mirador',
    distanceKm: 22,
    baseTerrain: 'jungle',
    upgradableToSacbe: true,
    historicalNote: 'Hilly jungle trail descending into the Mirador basin.',
  },
  {
    id: 'el_mirador-el_tintal',
    from: 'el_mirador',
    to: 'el_tintal',
    distanceKm: 24,
    baseTerrain: 'sacbe',
    upgradableToSacbe: false,
    historicalNote: 'An authentic ancient Maya white limestone sacbe (~20+ km) built across the wetlands!',
  },
  {
    id: 'naachtun-rio_azul',
    from: 'naachtun',
    to: 'rio_azul',
    distanceKm: 30,
    baseTerrain: 'jungle',
    upgradableToSacbe: true,
    historicalNote: 'Long forest ridge path heading east toward Río Azul.',
  },
  {
    id: 'naachtun-uaxactun',
    from: 'naachtun',
    to: 'uaxactun',
    distanceKm: 34,
    baseTerrain: 'bajo',
    upgradableToSacbe: true,
    historicalNote: 'Direct north-south corridor cut by wide seasonal bajos.',
  },
  {
    id: 'el_mirador-uaxactun',
    from: 'el_mirador',
    to: 'uaxactun',
    distanceKm: 36,
    baseTerrain: 'jungle',
    upgradableToSacbe: true,
    historicalNote: 'Dense rainforest trail cutting southeast across central Petén.',
  },
  {
    id: 'rio_azul-uaxactun',
    from: 'rio_azul',
    to: 'uaxactun',
    distanceKm: 28,
    baseTerrain: 'jungle',
    upgradableToSacbe: true,
    historicalNote: 'Eastern forest trail avoiding the deepest swamps.',
  },
  {
    id: 'el_tintal-el_zotz',
    from: 'el_tintal',
    to: 'el_zotz',
    distanceKm: 29,
    baseTerrain: 'jungle',
    upgradableToSacbe: true,
    historicalNote: 'Southern jungle path linking El Tintal to El Zotz.',
  },
  {
    id: 'uaxactun-tikal',
    from: 'uaxactun',
    to: 'tikal',
    distanceKm: 24,
    baseTerrain: 'sacbe',
    upgradableToSacbe: false,
    historicalNote: 'Short well-cleared limestone corridor connecting Uaxactún directly into Tikal.',
  },
  {
    id: 'el_zotz-tikal',
    from: 'el_zotz',
    to: 'tikal',
    distanceKm: 27,
    baseTerrain: 'jungle',
    upgradableToSacbe: true,
    historicalNote: 'Western forest approach climbing toward Tikal’s central plaza.',
  },
];

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'tut_1',
    title: 'Welcome, Logistics Researcher!',
    bodyHtml: `Around 600 CE, rival Classic Maya cities <strong>Calakmul</strong> and <strong>Tikal</strong> lay ~100 km apart in the Petén rainforest. With no ${termLink('pack_animals', 'pack animals')} (no horses or oxen), every kilogram of food moved on a human porter’s back using a ${termLink('mecapal', 'mecapal')} strap.`,
    hint: 'Click Next to learn how porter range rings work.',
    highlightNodeId: 'calakmul',
  },
  {
    id: 'tut_2',
    title: 'Reading the Porter-Range Rings',
    bodyHtml: `Each porter carries <strong>35 kg of maize</strong>. As they walk, ${termLink('caloric_burn', 'caloric burn')} forces them to eat their own cargo to survive the round trip! The dashed terracotta ring around Calakmul marks their ${termLink('operational_reach', 'operational reach')} — past it, zero food is left to deliver.`,
    hint: 'Click Next to plan your first supply route.',
    highlightNodeId: 'naachtun',
  },
  {
    id: 'tut_3',
    title: 'Plot Your First Route',
    bodyHtml: `Your route starts at <strong>Calakmul</strong>. Tap or click <strong>Naachtun</strong> (inside the green/gold range rings) to connect a supply trail, then press <strong>Dispatch Porters</strong> to test your ${termLink('net_payload', 'net payload')}!`,
    hint: 'Tap Naachtun on the map, then click Dispatch Porters.',
    highlightNodeId: 'naachtun',
  },
];

export const MISSIONS: MissionConfig[] = [
  {
    id: 1,
    code: 'CASE 01',
    title: 'Basic Porter Reach',
    subtitle: 'Calakmul → Naachtun (28 km Jungle)',
    originId: 'calakmul',
    targetId: 'naachtun',
    targetDeliveryKg: 25,
    minNetPerPorterKg: 12,
    maxTotalPorters: 4,
    tributeBudget: 0,
    sacbeBudget: 0,
    unlockedNodes: ['calakmul', 'naachtun', 'el_mirador'],
    unlockedTools: {
      manifest: false,
      sacbeUpgrade: false,
      stagingPosts: false,
      bottleneckInspector: false,
    },
    briefingHtml: `Measure how far a single human porter team can carry maize from <strong>Calakmul</strong> to <strong>Naachtun</strong> without running out of food. Deliver <strong>25 kg</strong> using at most <strong>4 porters</strong>.`,
    conceptWizard: {
      id: 'concept_reach',
      badge: 'CORE CONCEPT 1',
      title: 'Human-Porter Caloric Burn & Operational Reach',
      summaryHtml: `Every porter starts with a <strong>35 kg maize pack</strong> (126,000 kcal). Because they must eat on the way out <em>and</em> the walk back home, longer trips shrink the ${termLink('net_payload', 'net payload')} that arrives.`,
      bulletPoints: [
        'Green inner ring: High efficiency (>50% of pack delivered).',
        'Gold middle ring: Moderate efficiency (25–50% delivered).',
        'Dashed terracotta ring: Operational Reach limit (0 kg left!).',
      ],
      realWorldTieIn:
        'Just like a hiking trip where you carry your own trail food, the farther you hike, the heavier your food bag has to be.',
    },
    successNote:
      'Great work! Each porter burned 21 kg of maize on the 28 km round trip, delivering 14 kg net — so just 2 porters easily delivered 28 kg to Naachtun.',
  },
  {
    id: 2,
    code: 'CASE 02',
    title: 'Terrain & Sacbeob Efficiency',
    subtitle: 'Calakmul → El Tintal (50 km Corridor)',
    originId: 'calakmul',
    targetId: 'el_tintal',
    targetDeliveryKg: 28,
    minNetPerPorterKg: 12,
    maxTotalPorters: 4,
    tributeBudget: 0,
    sacbeBudget: 1,
    unlockedNodes: ['calakmul', 'naachtun', 'el_mirador', 'el_tintal'],
    unlockedTools: {
      manifest: true,
      sacbeUpgrade: true,
      stagingPosts: false,
      bottleneckInspector: false,
    },
    briefingHtml: `<strong>El Tintal</strong> lies 50 km south — outside normal jungle reach! Use your <strong>1 Sacbe Grant</strong> to pave the swampy ${termLink('bajo', 'bajo')} between Calakmul and El Mirador into a white limestone ${termLink('sacbe', 'sacbe')}, then route to El Tintal.`,
    conceptWizard: {
      id: 'concept_sacbe',
      badge: 'NEW SYSTEM UNLOCKED',
      title: 'Terrain Cost & White Limestone Sacbeob',
      summaryHtml: `Not all kilometers cost the same energy! Open the new <strong>Supply Manifest</strong> tool to compare ${termLink('caloric_burn', 'caloric burn')} across terrains:`,
      bulletPoints: [
        'Swampy Bajo: 3,960 kcal/km (1.10 kg maize/km) — drains packs fast!',
        'Dense Jungle: 2,700 kcal/km (0.75 kg maize/km) — standard forest trail.',
        'Paved Sacbe: 1,500 kcal/km (0.42 kg maize/km) — stretches reach to 84 km!',
      ],
      realWorldTieIn:
        'Building a paved sacbe worked like upgrading a dirt logging road into a smooth highway — cutting energy use per kilometer by more than 60%!',
    },
    successNote:
      'By paving the Calakmul–El Mirador bajo into a sacbe and connecting to the ancient El Mirador–El Tintal sacbe, porters cut caloric burn in half and reached 50 km in a single hop!',
  },
  {
    id: 3,
    code: 'CASE 03',
    title: 'Ally-Staging Relay Network',
    subtitle: 'Calakmul → Uaxactún (~62 km Corridor)',
    originId: 'calakmul',
    targetId: 'uaxactun',
    targetDeliveryKg: 40,
    maxTotalPorters: 16,
    tributeBudget: 1,
    sacbeBudget: 1,
    unlockedNodes: ['calakmul', 'naachtun', 'el_mirador', 'rio_azul', 'el_tintal', 'uaxactun'],
    unlockedTools: {
      manifest: true,
      sacbeUpgrade: true,
      stagingPosts: true,
      bottleneckInspector: true,
    },
    briefingHtml: `To reach <strong>Uaxactún</strong>, a single porter team runs out of calories! Click an intermediate town (like <strong>Naachtun</strong> or <strong>El Mirador</strong>) and spend a <strong>Tribute Seal</strong> to build an ${termLink('staging_post', 'Ally-Staging Post')}, then deliver <strong>40 kg</strong> with ≤ <strong>16 porters</strong>.`,
    conceptWizard: {
      id: 'concept_staging',
      badge: 'NEW SYSTEM UNLOCKED',
      title: 'Ally-Staging Posts & Relay Bottlenecks',
      summaryHtml: `When a destination sits outside your outer ring, you must establish an ${termLink('staging_post', 'Ally-Staging Post')}. A staging post spawns a <strong>fresh set of range rings</strong> so a second relay team can pick up cached maize!`,
      bulletPoints: [
        'Tap any mid-route settlement and click "Establish Staging Post".',
        'Leg 1 porters stock the depot; Leg 2 porters carry food the rest of the way.',
        'Check the Relay Bottleneck Inspector: Leg 1 must carry food for BOTH legs!',
      ],
      realWorldTieIn:
        'Modern package delivery uses regional distribution hubs for the exact same reason: splitting one impossible trip into efficient short hops.',
    },
    successNote:
      'Excellent diplomacy! Establishing an Ally-Staging Post reset your concentric porter rings and unlocked deep Petén reach while keeping your porter count under budget.',
  },
  {
    id: 4,
    code: 'CASE 04',
    title: 'Full Calakmul–Tikal Supply Line',
    subtitle: 'Calakmul → Tikal (~100 km Grand Campaign)',
    originId: 'calakmul',
    targetId: 'tikal',
    targetDeliveryKg: 50,
    maxTotalPorters: 32,
    tributeBudget: 2,
    sacbeBudget: 1,
    unlockedNodes: [
      'calakmul',
      'naachtun',
      'el_mirador',
      'rio_azul',
      'el_tintal',
      'uaxactun',
      'el_zotz',
      'tikal',
    ],
    unlockedTools: {
      manifest: true,
      sacbeUpgrade: true,
      stagingPosts: true,
      bottleneckInspector: true,
    },
    briefingHtml: `The ultimate Classic Maya logistics puzzle: span the full <strong>~100 km</strong> Petén corridor from <strong>Calakmul</strong> to <strong>Tikal</strong>! Combine up to <strong>2 Ally-Staging Posts</strong> and <strong>1 Sacbe Grant</strong> to deliver <strong>50 kg</strong> using ≤ <strong>32 porters</strong>.`,
    conceptWizard: {
      id: 'concept_campaign',
      badge: 'FINAL EXPEDITION',
      title: 'The Multi-Hop Supply Chain Challenge',
      summaryHtml: `Spanning 100 km without ${termLink('pack_animals', 'pack animals')} requires chaining multiple allies AND choosing low-burn ${termLink('sacbe', 'sacbe')} corridors. Watch your ${termLink('bottleneck', 'Relay Bottleneck')}!`,
      bulletPoints: [
        'Each extra hop multiplies how many porters are needed on Leg 1.',
        'Use your Sacbe Grant on a swampy bajo or key first-leg bottleneck to slash total porters!',
        'Complete this mission to unlock the Real-World Logistics Connection report.',
      ],
      realWorldTieIn:
        'In both ancient Maya geopolitics and modern global trade, geography and energy-per-kilometer decide which alliances matter most.',
    },
    successNote:
      'Expedition Complete! You solved the Classic Maya Calakmul–Tikal overland logistics problem and proved why alliances and limestone causeways shaped Petén history.',
  },
];

export const REAL_WORLD_CONNECTIONS = [
  {
    title: 'Hub-and-Spoke Distribution Networks',
    ancient: 'Calakmul allied with towns like Naachtun, El Mirador, and Uaxactún as maize relay depots.',
    modern:
      'Parcel carriers and grocery chains build regional warehouses every few hundred miles so local trucks stay inside efficient daily range rings.',
  },
  {
    title: 'Infrastructure Cuts Energy per Kilometer',
    ancient: 'Paving a swampy bajo into a raised white limestone sacbe cut porter caloric burn by ~62%.',
    modern:
      'Freight rail, paved highways, and container ports reduce fuel burned per ton-kilometer, lowering food prices and emissions.',
  },
  {
    title: 'The "Tyranny of Payload vs. Fuel"',
    ancient: 'A human porter carrying 35 kg of maize eats their own cargo—leaving 0 kg past ~46 km of jungle.',
    modern:
      'Space rockets face the exact same math (the Tsiolkovsky rocket equation): carrying fuel to lift more fuel is why rockets use multi-stage boosters!',
  },
  {
    title: 'Emergency & Disaster-Relief Staging',
    ancient: 'Rulers had to pre-stock granaries at allied staging posts before any long expedition began.',
    modern:
      'Red Cross and FEMA teams pre-position water, food, and generators at regional staging hubs before hurricanes hit so last-mile crews can reach cut-off towns.',
  },
];
