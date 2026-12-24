import type {
  GlossaryTerm,
  HubConfig,
  HubId,
  RouteConfig,
  TutorialStep,
} from './types';

export const SEASONS: string[] = [
  'Dry Harmattan',
  'Caravan Peak',
  'Spring Trade Winds',
  'High Desert Heat',
  'Niger Floodplain',
  'Hajj Caravan Season',
];

export const HUBS: Record<HubId, HubConfig> = {
  taghaza: {
    id: 'taghaza',
    name: 'Taghaza',
    subtitle: 'Rock Salt Mines',
    role: 'salt_mine',
    nx: 0.27,
    ny: 0.19,
    isTollStation: false,
    description:
      'Deep in the northern Sahara, miners carve huge slabs of rock salt—worth nearly their weight in gold south of the desert.',
    historicalFact:
      'In 1385, Taghaza houses were even built from blocks of rock salt and roofed with camel hides!',
  },
  timbuktu: {
    id: 'timbuktu',
    name: 'Timbuktu',
    subtitle: 'Oasis Crossroads',
    role: 'oasis_hub',
    nx: 0.49,
    ny: 0.44,
    isTollStation: true,
    description:
      'Where desert camel trains meet Niger River canoes. Oasis toll stations inspect salt and gold cargoes here.',
    historicalFact:
      'Timbuktu grew into a legendary center of trade and scholarship with libraries holding hundreds of thousands of manuscripts.',
  },
  gao: {
    id: 'gao',
    name: 'Gao',
    subtitle: 'Eastern Hajj Gateway',
    role: 'oasis_hub',
    nx: 0.77,
    ny: 0.56,
    isTollStation: true,
    description:
      'The eastern hub along the Niger bend where royal Hajj caravans assemble before crossing the Sahara toward Cairo and Mecca.',
    historicalFact:
      'Gao connected the Mali Empire to North African and Mediterranean trade networks across the central Sahara.',
  },
  bambuk: {
    id: 'bambuk',
    name: 'Bambuk',
    subtitle: 'Goldfields',
    role: 'gold_field',
    nx: 0.17,
    ny: 0.67,
    isTollStation: false,
    description:
      'Lush southern riverbeds rich in alluvial gold dust. Miners pan gold that funds the Mali Royal Treasury.',
    historicalFact:
      'Mali controlled some of the largest gold deposits in the medieval world, supplying gold across Africa, Europe, and Asia.',
  },
  niani: {
    id: 'niani',
    name: 'Niani',
    subtitle: 'Royal Capital',
    role: 'capital',
    nx: 0.43,
    ny: 0.77,
    isTollStation: false,
    description:
      'Seat of the Mansa and the Royal Treasury. Gold dust arrives from Bambuk while rock salt flows south from Taghaza.',
    historicalFact:
      'The Mansa kept royal gold nuggets in the treasury and allowed gold dust to circulate so money stayed stable.',
  },
};

export const HUB_ORDER: HubId[] = [
  'taghaza',
  'timbuktu',
  'gao',
  'bambuk',
  'niani',
];

export const ROUTES: RouteConfig[] = [
  {
    id: 'taghaza_timbuktu',
    from: 'taghaza',
    to: 'timbuktu',
    label: 'Taghaza → Timbuktu Salt Trail',
    cargo: 'salt',
    curveDx: 0.05,
    curveDy: -0.04,
  },
  {
    id: 'timbuktu_gao',
    from: 'timbuktu',
    to: 'gao',
    label: 'Timbuktu → Gao Niger Bend',
    cargo: 'mixed',
    curveDx: 0.02,
    curveDy: -0.06,
  },
  {
    id: 'timbuktu_niani',
    from: 'timbuktu',
    to: 'niani',
    label: 'Timbuktu → Niani Royal Road',
    cargo: 'salt',
    curveDx: -0.05,
    curveDy: 0.02,
  },
  {
    id: 'bambuk_niani',
    from: 'bambuk',
    to: 'niani',
    label: 'Bambuk → Niani Gold Trail',
    cargo: 'gold',
    curveDx: 0.0,
    curveDy: 0.06,
  },
  {
    id: 'niani_gao',
    from: 'niani',
    to: 'gao',
    label: 'Niani → Gao Hajj Corridor',
    cargo: 'gold',
    curveDx: 0.04,
    curveDy: 0.07,
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'inflation',
    term: 'Inflation',
    shortDef: 'When prices rise because too much money chases too few goods.',
    explanation:
      'If too much gold floods the market all at once—or if a sandstorm cuts off salt supplies—each piece of gold buys less salt, and prices climb rapidly.',
    realWorld:
      'Today, central banks watch inflation closely so groceries and everyday goods stay affordable for families.',
  },
  {
    id: 'tariff',
    term: 'Oasis Toll Tariff',
    shortDef: 'A trade tax paid by caravans passing through oasis hubs.',
    explanation:
      'Low tariffs attract lots of caravans and keep salt flowing, while high tariffs earn more gold per caravan but can scare merchants away if set too high.',
    realWorld:
      'Governments use customs duties and highway tolls to fund public services while trying not to slow down trade.',
  },
  {
    id: 'bullion',
    term: 'Royal Bullion (Mithqals)',
    shortDef: 'Stored gold reserves kept safe in the Mansa’s treasury.',
    explanation:
      'Measured in Mithqals (a classic West African gold weight). You use bullion to fund the Annual Hajj Pilgrimage and pay for emergency relief during sandstorms.',
    realWorld:
      'Just like a family emergency fund or a nation’s central bank reserves, saving bullion helps you survive sudden surprises.',
  },
  {
    id: 'ratio',
    term: 'Gold-to-Salt Ratio',
    shortDef: 'How much gold dust trades for one equal weight of rock salt.',
    explanation:
      'Near 1.00 : 1 means gold and salt are in healthy balance. Above 1.25 means gold is losing value (too much gold or too little salt); below 0.80 means gold is scarce.',
    realWorld:
      'Similar to currency exchange rates today, where supply and demand shift how much one currency buys of another.',
  },
  {
    id: 'gradual_release',
    term: 'Gradual Release',
    shortDef: 'Spreading large gold spending across several cycles instead of all at once.',
    explanation:
      'Instead of dumping 500+ Mithqals into markets on Hajj day (which spikes inflation), releasing a steady amount each cycle lets markets absorb the gold smoothly.',
    realWorld:
      'Central banks and large treasuries phase in big spending programs over months or years to keep prices steady.',
  },
  {
    id: 'supply_demand',
    term: 'Supply & Demand',
    shortDef: 'Prices move based on how much of a good is available vs. how many people want it.',
    explanation:
      'Everyone in West Africa needed Taghaza salt to stay healthy and preserve food. When salt caravans slow down, demand stays high, so salt gets much more expensive!',
    realWorld:
      'If bad weather reduces a fruit harvest, supply drops while shoppers still want fruit—causing grocery prices to rise.',
  },
  {
    id: 'sandstorm',
    term: 'Sandstorm Supply Shock',
    shortDef: 'A sudden weather disruption that delays caravans and shrinks supply.',
    explanation:
      'When a Saharan sandstorm strikes a route, caravans are delayed and salt/gold deliveries fall. Spending Emergency Reserves sends guides and relief camels to restore flow.',
    realWorld:
      'Storms or blocked shipping canals can delay deliveries today, which is why businesses and cities keep backup reserves.',
  },
  {
    id: 'hajj',
    term: 'Annual Hajj Pilgrimage',
    shortDef: 'A grand diplomatic caravan requiring major gold gifts and supplies.',
    explanation:
      'Every 6 cycles, Mali sends a royal pilgrimage caravan east through Gao. Funding it through Gradual Release earns high Diplomacy without crashing prices.',
    realWorld:
      'Historically, Mansa Musa’s 1324 pilgrimage distributed so much gold in Cairo at once that gold prices stayed depressed for over a decade!',
  },
];

export const GLOSSARY_BY_ID: Record<string, GlossaryTerm> = Object.fromEntries(
  GLOSSARY_TERMS.map((t) => [t.id, t]),
);

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'welcome',
    targetSelector: '#header-kpis',
    title: 'Welcome, Chief Treasury Warden!',
    body: 'It is 1385 in the Mali Empire. Watch your Royal Bullion (gold savings), keep Inflation under 20% (never let it hit 30%!), and prepare for the Annual Hajj every 6 cycles.',
    hint: 'Tip: Tap any underlined term like "Inflation" anytime for a plain-English explanation.',
  },
  {
    id: 'map',
    targetSelector: '#map-panel',
    title: 'The Trans-Saharan Caravan Network',
    body: 'Rock salt travels south from Taghaza while gold dust flows from Bambuk to Niani and Gao. Animated caravans carry goods through oasis toll hubs—tap any city on the map to inspect its stocks!',
    hint: 'Healthy caravan flow keeps salt plentiful and prices calm.',
  },
  {
    id: 'controls',
    targetSelector: '#controls-panel',
    title: 'Your Treasury Policy Ledger',
    body: 'Adjust the Oasis Toll Tariff to balance tax income against caravan traffic, choose a Gold-to-Salt Exchange stance, and schedule Gradual Release before the Hajj to prevent inflation spikes.',
    hint: 'Balanced tariffs (7%–11%) keep both the treasury and merchants happy.',
  },
  {
    id: 'advance',
    targetSelector: '#advance-bar',
    title: 'Advance Your First Trade Cycle',
    body: 'Press "Advance Trade Cycle" whenever you are ready to see your policies in action—or toggle "Auto" to let seasons roll automatically. Lead Mali through 18 thriving cycles to win!',
    hint: 'Click "Start Governing" to begin Cycle 1!',
  },
];
