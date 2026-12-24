import type { ExplanationDialog, GlossaryTerm, PortConfig, TutorialStep } from '../types';

export const MAX_SEASONS = 8;

export const SEASON_LABELS: string[] = [
  'West Monsoon · 1365',
  'East Monsoon · 1365',
  'Harvest Winds · 1366',
  'Grand Festival · 1366',
  'Crisis Monsoon · 1366',
  'Trade Renewal · 1367',
  'High Seas · 1367',
  'Mandala Summit · 1367',
];

export const PORT_CONFIGS: PortConfig[] = [
  {
    id: 'trowulan',
    name: 'Trowulan',
    region: 'East Java · Majapahit Capital',
    rulerTitle: 'Royal Court of Majapahit',
    isCapital: true,
    specialty: 'rice',
    mapX: 0.395,
    mapY: 0.74,
    baseLoyalty: 100,
    baseAutonomy: 100,
    description:
      'Heart of the Majapahit mandala. Fertile volcanic rice plains supply grain ships sailing to spice islands across the archipelago.',
  },
  {
    id: 'pasai',
    name: 'Pasai',
    region: 'Northern Sumatra',
    rulerTitle: 'Sultanate Harbor Council',
    isCapital: false,
    specialty: 'pepper',
    mapX: 0.085,
    mapY: 0.285,
    baseLoyalty: 68,
    baseAutonomy: 72,
    description:
      'Key Strait of Malacca gateway connecting Indian Ocean merchants with Java. Values local autonomy and fair harbor tariffs.',
  },
  {
    id: 'palembang',
    name: 'Palembang',
    region: 'Southeastern Sumatra',
    rulerTitle: 'Musi River Adipati',
    isCapital: false,
    specialty: 'gold',
    mapX: 0.22,
    mapY: 0.56,
    baseLoyalty: 72,
    baseAutonomy: 65,
    description:
      'Historic riverine trading hub controlling western sea lanes. Sends gold tribute when Java honors local merchant charters.',
  },
  {
    id: 'makassar',
    name: 'Makassar',
    region: 'South Sulawesi',
    rulerTitle: 'Gowa Maritime Lords',
    isCapital: false,
    specialty: 'cloves',
    mapX: 0.585,
    mapY: 0.615,
    baseLoyalty: 70,
    baseAutonomy: 70,
    description:
      'Master navigators and vital mid-sea relay port for eastern spices. Relies on Javanese rice shipments during dry monsoons.',
  },
  {
    id: 'maluku',
    name: 'Maluku',
    region: 'Ternate & Tidore Spice Islands',
    rulerTitle: 'Kolano of the Clove Isles',
    isCapital: false,
    specialty: 'cloves',
    mapX: 0.768,
    mapY: 0.435,
    baseLoyalty: 66,
    baseAutonomy: 76,
    description:
      'World source of aromatic cloves. Traders gladly exchange cloves for Javanese rice, provided Majapahit respects island autonomy.',
  },
  {
    id: 'banda',
    name: 'Banda',
    region: 'Banda Sea Islands',
    rulerTitle: 'Orang Kaya Council',
    isCapital: false,
    specialty: 'nutmeg',
    mapX: 0.775,
    mapY: 0.635,
    baseLoyalty: 64,
    baseAutonomy: 78,
    description:
      'Rare volcanic home of nutmeg and mace. Governed by merchant elders who fiercely guard fair local trading rates.',
  },
];

export const SEA_LANES: Array<[string, string]> = [
  ['trowulan', 'palembang'],
  ['palembang', 'pasai'],
  ['trowulan', 'makassar'],
  ['makassar', 'maluku'],
  ['makassar', 'banda'],
  ['trowulan', 'banda'],
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'mandala',
    term: 'Mandala',
    definition:
      'A Southeast Asian political network where a central kingdom (like Majapahit in Java) unites outer islands through trade pacts, diplomacy, and shared prestige rather than strict direct rule.',
    example: 'In-Game: Keep Mandala Stability high by balancing port loyalty and fair trade charters.',
  },
  {
    id: 'tribute',
    term: 'Tribute',
    definition:
      'Goods, spices, or gold sent by outer ports to the capital in exchange for naval protection, royal recognition, and reliable grain supplies.',
    example: 'In-Game: Heavy tribute brings more spice right away, but lowers local autonomy and loyalty.',
  },
  {
    id: 'autonomy',
    term: 'Autonomy',
    definition:
      'The freedom of local rulers and merchants to govern their own harbor affairs and set fair daily market rules.',
    example: 'In-Game: Respecting autonomy keeps outer islands loyal and prevents rebellions.',
  },
  {
    id: 'tariff',
    term: 'Tariff (Port Fee)',
    definition:
      'A tax or fee charged on ships entering a harbor to buy or sell goods. Governments use tariffs to raise revenue or protect local markets.',
    example: 'In-Game: Raising port fees makes trade expensive for rival fleets.',
  },
  {
    id: 'embargo',
    term: 'Embargo',
    definition:
      'A strict trade barrier—such as heavy port fees or a ban—used to block or price a rival group out of a market.',
    example: 'In-Game: Set Heavy Embargo (50% fee) at ports with Rival Fleet posts to drive them out!',
  },
  {
    id: 'compromise',
    term: 'Compromise Rate',
    definition:
      'A negotiated middle-ground agreement where both sides give a little so local merchants stay prosperous while rival fleets remain blocked.',
    example: 'In-Game: Send a Royal Diplomat to exempt local merchants from embargo pushback.',
  },
  {
    id: 'charter',
    term: 'Trade Charter',
    definition:
      'A written, wax-sealed agreement outlining what goods each port exchanges—such as Javanese rice for Maluku cloves or Banda nutmeg.',
    example: 'In-Game: Tap any port to adjust its Trade Charter and stamp the Royal Seal.',
  },
  {
    id: 'reserves',
    term: 'Spice Reserves',
    definition:
      'Stored supplies of high-value cloves and nutmeg kept in the royal warehouses for trade, diplomacy, and emergency gifts.',
    example: 'In-Game: Save cloves and nutmeg for the Regional Festival Crisis!',
  },
];

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Welcome, Mahapatih Envoy!',
    subtitle: 'Interactive Briefing · Step 1 of 3',
    paragraphs: [
      'The year is <strong>1365</strong>. You represent <strong>Majapahit</strong>, the great maritime kingdom of Java. Your mission is to hold together the <strong>Mandala</strong> network of outer-island ports for <strong>8 Monsoon Seasons</strong>.',
      'Java grows abundant <strong>Rice</strong>, while eastern islands like <strong>Maluku</strong> and <strong>Banda</strong> grow prized <strong>Cloves</strong> and <strong>Nutmeg</strong>. Trade connects everyone!',
    ],
    vocabKey: 'mandala',
  },
  {
    title: 'Balancing Autonomy & Tribute',
    subtitle: 'Interactive Briefing · Step 2 of 3',
    paragraphs: [
      'Tap any port on the batik chart to open its <strong>Treaty Scroll</strong>. There you choose how much <strong>Rice</strong> to ship and what <strong>Tribute</strong> level to request.',
      '<strong>Light or Balanced Tribute</strong> respects local <strong>Autonomy</strong> and keeps ports loyal. <strong>Heavy Tribute</strong> brings extra spice, but angers local rulers if you do not send plenty of Rice in return!',
    ],
    vocabKey: 'autonomy',
  },
  {
    title: 'Your First Treaty & Trade Ledger',
    subtitle: 'Interactive Briefing · Step 3 of 3',
    paragraphs: [
      'Try tapping <strong>Maluku</strong> or <strong>Banda</strong> first! Send Rice, choose a fair Tribute rate, and click <strong>Stamp Treaty Seal</strong>. When ready, press <strong>Advance Season</strong> at the bottom right.',
      'You can check the <strong>Ledger</strong> anytime to inspect your economy like a real merchant council, or open the <strong>Glossary</strong> to review any diplomacy term.',
    ],
    vocabKey: 'charter',
  },
];

export const SYSTEM_EXPLANATIONS: Record<string, ExplanationDialog> = {
  rival_embargo: {
    id: 'rival_embargo',
    title: 'New System: Rival Fleet & Port Fees',
    subtitle: 'Season 2 · Trade Competition',
    paragraphs: [
      'Crimson-sailed <strong>Rival Fleet</strong> ships have set up competing trade posts at outer spice ports! If left unchecked, they siphon away your cloves, nutmeg, and port loyalty.',
      '<strong>How to respond:</strong> Open a port with a Rival Post and raise its <strong>Port Fee / Tariff</strong> to <strong>Heavy Embargo (50%)</strong>. Heavy port fees price the rival fleet out of the spice market and force them to withdraw!',
    ],
    vocabKey: 'embargo',
  },
  royal_diplomats: {
    id: 'royal_diplomats',
    title: 'New System: Royal Diplomats & Compromise Rates',
    subtitle: 'Season 3 · Handling Merchant Pushback',
    paragraphs: [
      'Heavy Embargo fees drive away rival fleets, but local outer-island merchants sometimes complain that high harbor fees hurt their own trade—causing <strong>pushback</strong> (loyalty loss).',
      '<strong>How to respond:</strong> Use a <strong>Royal Diplomat</strong> inside the Treaty Scroll to negotiate a <strong>Compromise Rate</strong>. This exempts local merchants while keeping the embargo active against rivals!',
    ],
    vocabKey: 'compromise',
  },
  festival_crisis: {
    id: 'festival_crisis',
    title: 'Diplomatic Crisis: Grand Regional Festival!',
    subtitle: 'Season 4 · Urgent Envoy Action Required',
    paragraphs: [
      'A sudden archipelago-wide <strong>Grand Regional Festival</strong> has begun! Festival leaders at outer ports are demanding <strong>lavish royal gifts of Cloves and Nutmeg</strong> instead of ordinary grain, while rival fleets try to exploit the unrest.',
      '<strong>Your 3-Step Crisis Plan:</strong><br>1. <strong>Pay off Festival Leaders</strong> using your Spice Reserves.<br>2. <strong>Embargo Rival Posts</strong> with Heavy Port Fees.<br>3. <strong>Send Royal Diplomats</strong> to negotiate Compromise Rates for local merchants.',
    ],
    vocabKey: 'reserves',
  },
};
