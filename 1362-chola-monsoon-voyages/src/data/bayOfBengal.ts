import {
  EduPopupSpec,
  GlossaryEntry,
  LandmassPolygon,
  PortNode,
  RiverNode,
  ShoalZone,
  TutorialStep,
  VoyageContract,
} from '../types';

export const WORLD_W = 2000;
export const WORLD_H = 1280;

export const LANDMASSES: LandmassPolygon[] = [
  // South India & Coromandel Coast (West)
  {
    id: 'coromandel',
    name: 'COROMANDEL COAST',
    labelPos: { x: 175, y: 690 },
    points: [
      { x: 0, y: 0 },
      { x: 470, y: 0 },
      { x: 430, y: 185 },
      { x: 380, y: 370 },
      { x: 350, y: 550 },
      { x: 345, y: 740 },
      { x: 325, y: 890 },
      { x: 255, y: 1030 },
      { x: 180, y: 1120 },
      { x: 0, y: 1140 },
    ],
  },
  // Sri Lanka / Ilam (Southwest)
  {
    id: 'sri_lanka',
    name: 'ILAM',
    labelPos: { x: 412, y: 1075 },
    points: [
      { x: 385, y: 975 },
      { x: 435, y: 995 },
      { x: 465, y: 1065 },
      { x: 448, y: 1155 },
      { x: 392, y: 1175 },
      { x: 355, y: 1110 },
      { x: 360, y: 1025 },
    ],
  },
  // Northern Bay / Bengal & Arakan Coast (North)
  {
    id: 'arakan',
    name: 'ARAKAN & IRRAWADDY',
    labelPos: { x: 1160, y: 110 },
    points: [
      { x: 470, y: 0 },
      { x: 2000, y: 0 },
      { x: 2000, y: 240 },
      { x: 1620, y: 250 },
      { x: 1470, y: 210 },
      { x: 1320, y: 245 },
      { x: 1140, y: 205 },
      { x: 960, y: 180 },
      { x: 760, y: 145 },
      { x: 560, y: 120 },
    ],
  },
  // Malay Peninsula / Kedah & Malacca Strait (East)
  {
    id: 'malay',
    name: 'MALAY PENINSULA',
    labelPos: { x: 1805, y: 600 },
    points: [
      { x: 1620, y: 245 },
      { x: 2000, y: 235 },
      { x: 2000, y: 1070 },
      { x: 1850, y: 1045 },
      { x: 1750, y: 920 },
      { x: 1690, y: 780 },
      { x: 1640, y: 640 },
      { x: 1615, y: 470 },
      { x: 1580, y: 340 },
    ],
  },
  // Sumatra / Srivijaya (Southeast)
  {
    id: 'sumatra',
    name: 'SRIVIJAYA (SUMATRA)',
    labelPos: { x: 1515, y: 1160 },
    points: [
      { x: 1245, y: 945 },
      { x: 1370, y: 965 },
      { x: 1520, y: 1035 },
      { x: 1680, y: 1135 },
      { x: 1770, y: 1280 },
      { x: 1320, y: 1280 },
      { x: 1235, y: 1110 },
      { x: 1205, y: 1015 },
    ],
  },
  // North Andaman Island
  {
    id: 'andaman_north',
    name: 'ANDAMAN',
    labelPos: { x: 1085, y: 425 },
    points: [
      { x: 1045, y: 445 },
      { x: 1095, y: 460 },
      { x: 1105, y: 545 },
      { x: 1068, y: 585 },
      { x: 1035, y: 540 },
    ],
  },
  // Little Andaman Island
  {
    id: 'andaman_south',
    name: '',
    points: [
      { x: 1065, y: 635 },
      { x: 1108, y: 650 },
      { x: 1100, y: 710 },
      { x: 1058, y: 695 },
    ],
  },
  // Great Nicobar Island
  {
    id: 'nicobar',
    name: 'NICOBAR',
    labelPos: { x: 1130, y: 902 },
    points: [
      { x: 1105, y: 785 },
      { x: 1152, y: 798 },
      { x: 1162, y: 868 },
      { x: 1115, y: 878 },
      { x: 1095, y: 832 },
    ],
  },
];

export const PORTS: PortNode[] = [
  {
    id: 'nagapattinam',
    name: 'Nagapattinam',
    subtitle: 'Chola Royal Harbor',
    kind: 'coromandel',
    x: 372,
    y: 830,
    dockRadius: 64,
  },
  {
    id: 'kaveripattinam',
    name: 'Kaveripattinam',
    subtitle: 'Coromandel Spice Port',
    kind: 'coromandel',
    x: 378,
    y: 660,
    dockRadius: 62,
  },
  {
    id: 'mamallapuram',
    name: 'Mamallapuram',
    subtitle: 'Northern Chola Port',
    kind: 'coromandel',
    x: 392,
    y: 485,
    dockRadius: 62,
  },
  {
    id: 'kedah',
    name: 'Kedah (Kadaram)',
    subtitle: 'Malacca Trade Guild',
    kind: 'srivijaya',
    x: 1620,
    y: 675,
    dockRadius: 68,
  },
  {
    id: 'palembang',
    name: 'Srivijaya Port',
    subtitle: 'Sumatra Spice Guild',
    kind: 'srivijaya',
    x: 1585,
    y: 1045,
    dockRadius: 68,
  },
  {
    id: 'temasek',
    name: 'Malacca Strait Guild',
    subtitle: 'Eastern Sea Crossroads',
    kind: 'srivijaya',
    x: 1768,
    y: 968,
    dockRadius: 68,
  },
];

export const RIVERS: RiverNode[] = [
  {
    id: 'north_andaman_cove',
    name: 'Andaman River Mouth',
    x: 1018,
    y: 520,
    refillRadius: 68,
  },
  {
    id: 'little_andaman_spring',
    name: 'Little Andaman Spring',
    x: 1126,
    y: 675,
    refillRadius: 66,
  },
  {
    id: 'great_nicobar_river',
    name: 'Great Nicobar River',
    x: 1178,
    y: 830,
    refillRadius: 68,
  },
  {
    id: 'aceh_river',
    name: 'North Sumatra Delta',
    x: 1320,
    y: 938,
    refillRadius: 66,
  },
  {
    id: 'irrawaddy_delta',
    name: 'Irrawaddy River Mouth',
    x: 1295,
    y: 265,
    refillRadius: 68,
  },
];

// Shallow draft hazards with bronze depth rings that lighten & expand at low tide
export const SHOALS: ShoalZone[] = [
  { id: 'palk_shoal', x: 358, y: 942, baseRadius: 56, label: 'Palk Shoals' },
  { id: 'lanka_east_reef', x: 492, y: 1035, baseRadius: 46 },
  { id: 'coromandel_bar', x: 404, y: 745, baseRadius: 40 },
  { id: 'andaman_west_reef', x: 968, y: 585, baseRadius: 48, label: 'Coral Reef' },
  { id: 'andaman_channel', x: 1138, y: 590, baseRadius: 42 },
  { id: 'nicobar_shoal', x: 1058, y: 810, baseRadius: 46 },
  { id: 'sumatra_north_bar', x: 1225, y: 905, baseRadius: 50, label: 'Sumatra Shoals' },
  { id: 'strait_sandbank', x: 1545, y: 825, baseRadius: 52, label: 'Strait Sandbank' },
  { id: 'kedah_outer_bar', x: 1558, y: 575, baseRadius: 44 },
  { id: 'irrawaddy_silt', x: 1190, y: 245, baseRadius: 50 },
];

export const VOYAGE_CONTRACTS: VoyageContract[] = [
  {
    id: 1,
    fromPortId: 'nagapattinam',
    toPortId: 'kedah',
    title: 'Voyage 1: Nagapattinam to Kedah Guild',
    cargo: 'Fine Chola Cotton & Bronze Lamps',
    idealPhase: 'sw_monsoon',
    rewardGold: 250,
    hint: 'Ride the Southwest Monsoon northeast across the bay. Stop at an Andaman river mouth for fresh water!',
  },
  {
    id: 2,
    fromPortId: 'kedah',
    toPortId: 'nagapattinam',
    title: 'Voyage 2: Return to Nagapattinam',
    cargo: 'Srivijaya Camphor, Cloves & Tin',
    idealPhase: 'ne_monsoon',
    rewardGold: 350,
    hint: 'Use the Northeast Monsoon reversal blowing southwest to carry spices swiftly home to Coromandel!',
  },
  {
    id: 3,
    fromPortId: 'nagapattinam',
    toPortId: 'palembang',
    title: 'Voyage 3: Grand Srivijaya Expedition',
    cargo: 'Royal Guild Charter & Silk',
    idealPhase: 'sw_monsoon',
    rewardGold: 500,
    hint: 'Chart a southern route via Great Nicobar River, avoiding Sumatra shoals at Low Tide to reach Srivijaya Port.',
  },
];

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Welcome, Chola Master Navigator',
    body: 'Your fleet is anchored at Nagapattinam on India\'s Coromandel Coast. Your first mission is to sail northeast across the Bay of Bengal to the Kedah Trade Guild.',
    vocab: 'Monsoon: A seasonal wind that reverses direction twice a year, allowing ancient sailors to sail out in one season and return in the next.',
    focusPos: { x: 430, y: 810 },
  },
  {
    title: 'Read the Wind Arrows & Set Course',
    body: 'Watch the bronze wind streamlines drifting northeast. Click or tap anywhere on the sea to plot waypoints (or steer directly with WASD / Arrow keys). Sailing WITH the wind gives a major speed boost!',
    vocab: 'Tailwind vs. Headwind: A tailwind pushes from behind for fast sailing; a headwind blows against your bow, slowing your ship and burning extra water.',
    focusPos: { x: 760, y: 690 },
  },
  {
    title: 'Refill Fresh Water at River Mouths',
    body: 'Your crew drinks fresh water every league. Stop by emerald Tropical River Mouths along the Andaman & Nicobar Islands to refill your barrels before crossing open water.',
    vocab: 'River Mouth: Where a freshwater river meets the sea—essential watering stops for wooden fleets on long ocean voyages.',
    focusPos: { x: 1018, y: 520 },
  },
  {
    title: 'Watch the Bronze Depth Rings',
    body: 'Concentric bronze rings mark shallow reefs and sandbanks. During Low Tide, those rings shift to a bright pale-gold shade and expand—steer around them to protect your wooden hull!',
    vocab: 'Draft: How deep a ship\'s hull sits below the waterline. Shallow water at Low Tide can scrape a ship\'s keel.',
    focusPos: { x: 968, y: 585 },
  },
];

export const EDU_POPUPS: Record<string, EduPopupSpec> = {
  calm: {
    id: 'calm',
    kicker: 'Weather Event • Doldrums',
    title: 'Sudden Calm — The Wind Has Dropped!',
    body: 'The breeze across the Bay of Bengal has vanished, leaving your sails limp. Your crew can row slowly with oars, but fresh water will keep draining while you wait for the wind.',
    termLabel: 'Doldrums (Calm) & Water Rationing',
    termDef: 'Equatorial ocean zones sometimes experience sudden windless spells called calms. Tap "Ration: Off" in the bottom bar to turn on Water Rationing—cutting water use in half until the winds return!',
    ctaLabel: 'Understood',
  },
  low_tide: {
    id: 'low_tide',
    kicker: 'Coastal Hazard • Tides & Draft',
    title: 'Shallow Draft Warning at Low Tide!',
    body: 'Your hull scraped a submerged sandbank! Notice how the bronze depth rings around reefs and river mouths turn bright pale-gold during Low Tide, signaling dangerous shallow water.',
    termLabel: 'Draft & Tidal Depth',
    termDef: 'A loaded trading ship has a deep "draft" (the depth of hull underwater). Wait for High Tide or steer wider around pale bronze rings to keep your keel safe.',
    ctaLabel: 'Steer Clear',
  },
  monsoon_reversal: {
    id: 'monsoon_reversal',
    kicker: 'Seasonal Shift • Wind Reversal',
    title: 'The Monsoon Winds Have Reversed!',
    body: 'As the seasons change, unequal heating between Asian land and the Indian Ocean flips the prevailing winds by 180°. Check the Wind Dial in the top-left to see your new sailing window!',
    termLabel: 'Seasonal Monsoon Reversal',
    termDef: 'From May to September, the Southwest Monsoon blows northeast toward Southeast Asia. From November to March, the Northeast Monsoon blows southwest back toward India!',
    ctaLabel: 'Chart New Course',
  },
  trade_guild: {
    id: 'trade_guild',
    kicker: 'Historical Trade Link',
    title: 'Welcome to the Southeast Asian Trade Guild!',
    body: 'Medieval Chola navigators linked Tamil merchant guilds with Srivijaya and Malay ports—trading cotton textiles, pearls, and bronze for camphor, cloves, sandalwood, and tin.',
    termLabel: 'Maritime Trade Winds',
    termDef: 'By timing departures to seasonal monsoons, merchants turned a vast ocean into a reliable two-way highway connecting India, Southeast Asia, and China.',
    ctaLabel: 'Next Voyage',
  },
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Monsoon',
    definition: 'A seasonal wind system over the Indian Ocean that reverses direction twice a year—blowing northeast in summer (SW Monsoon) and southwest in winter (NE Monsoon).',
  },
  {
    term: 'Trade Winds & Wind Alignment',
    definition: 'Steady winds used by sailing ships. Sailing with a tailwind boosts speed and saves water; sailing into a headwind slows your fleet and drains supplies faster.',
  },
  {
    term: 'Doldrums / Sudden Calm',
    definition: 'A temporary drop in wind over tropical seas. Turn on Water Rationing during calms so your crew does not run dry while rowing.',
  },
  {
    term: 'Draft (Ship Hull Depth)',
    definition: 'The vertical distance from the waterline to the bottom of a ship\'s keel. Ships with deeper draft must avoid shallow coastlines and coral reefs.',
  },
  {
    term: 'Tides & Bronze Depth Rings',
    definition: 'Ocean water rises (High Tide) and falls (Low Tide) rhythmically. On your chart, bronze depth rings turn bright pale-gold at Low Tide to warn of shallow draft hazards.',
  },
  {
    term: 'Tropical River Mouth',
    definition: 'Where a freshwater river flows into the bay (such as on the Andaman & Nicobar Islands). Sailing into the sheltered cove refills your fleet\'s fresh-water barrels.',
  },
];
