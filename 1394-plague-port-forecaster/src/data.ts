import { CargoType, ConceptId, GlossaryEntry, PortId, PortInfo, TutorialStep } from './types';

export const RAGUSA_POS = { u: 0.415, v: 0.285 };
export const LAZARETTO_POS = { u: 0.376, v: 0.322 };

export const PORTS: Record<PortId, PortInfo> = {
  ragusa: {
    id: 'ragusa',
    name: 'Ragusa (Dubrovnik)',
    region: 'Dalmatian Coast',
    pos: RAGUSA_POS,
    routeToRagusa: [RAGUSA_POS],
    voyageDays: 0,
    baseRisk: 0,
    peakDay: 60,
    preferredCargos: ['Salt & Timber'],
  },
  caffa: {
    id: 'caffa',
    name: 'Caffa',
    region: 'Black Sea',
    pos: { u: 0.855, v: 0.095 },
    routeToRagusa: [
      { u: 0.855, v: 0.095 },
      { u: 0.728, v: 0.295 },
      { u: 0.648, v: 0.455 },
      { u: 0.565, v: 0.655 },
      { u: 0.465, v: 0.565 },
      { u: 0.438, v: 0.420 },
      LAZARETTO_POS,
    ],
    voyageDays: 14,
    baseRisk: 0.68,
    peakDay: 22,
    preferredCargos: ['Grain', 'Silk & Cloth'],
  },
  constantinople: {
    id: 'constantinople',
    name: 'Constantinople',
    region: 'Bosphorus',
    pos: { u: 0.728, v: 0.295 },
    routeToRagusa: [
      { u: 0.728, v: 0.295 },
      { u: 0.655, v: 0.440 },
      { u: 0.595, v: 0.625 },
      { u: 0.475, v: 0.555 },
      { u: 0.442, v: 0.415 },
      LAZARETTO_POS,
    ],
    voyageDays: 11,
    baseRisk: 0.52,
    peakDay: 38,
    preferredCargos: ['Spices', 'Silk & Cloth'],
  },
  alexandria: {
    id: 'alexandria',
    name: 'Alexandria',
    region: 'Nile Delta',
    pos: { u: 0.835, v: 0.865 },
    routeToRagusa: [
      { u: 0.835, v: 0.865 },
      { u: 0.705, v: 0.775 },
      { u: 0.555, v: 0.725 },
      { u: 0.460, v: 0.550 },
      { u: 0.435, v: 0.415 },
      LAZARETTO_POS,
    ],
    voyageDays: 12,
    baseRisk: 0.48,
    peakDay: 55,
    preferredCargos: ['Spices', 'Grain'],
  },
  genoa: {
    id: 'genoa',
    name: 'Genoa',
    region: 'Ligurian Sea',
    pos: { u: 0.145, v: 0.195 },
    routeToRagusa: [
      { u: 0.145, v: 0.195 },
      { u: 0.195, v: 0.410 },
      { u: 0.285, v: 0.565 },
      { u: 0.365, v: 0.650 },
      { u: 0.445, v: 0.545 },
      { u: 0.435, v: 0.415 },
      LAZARETTO_POS,
    ],
    voyageDays: 10,
    baseRisk: 0.42,
    peakDay: 72,
    preferredCargos: ['Silk & Cloth', 'Salt & Timber'],
  },
  venice: {
    id: 'venice',
    name: 'Venice',
    region: 'Northern Adriatic',
    pos: { u: 0.268, v: 0.135 },
    routeToRagusa: [
      { u: 0.268, v: 0.135 },
      { u: 0.305, v: 0.225 },
      { u: 0.345, v: 0.285 },
      LAZARETTO_POS,
    ],
    voyageDays: 6,
    baseRisk: 0.34,
    peakDay: 85,
    preferredCargos: ['Salt & Timber', 'Grain', 'Spices'],
  },
};

export const ORIGIN_PORTS: PortId[] = ['caffa', 'constantinople', 'alexandria', 'genoa', 'venice'];

export const SHIP_NAMES = [
  'Santa Maria',
  'San Marco',
  'Stella Maris',
  'San Biagio',
  'Il Leone',
  'Buona Ventura',
  'La Rondine',
  'San Nicola',
  'Vela d’Oro',
  'Corriere del Mare',
  'Galea Bianca',
  'Adriatico',
  'Speranza',
  'San Giorgio',
  'Ragusina',
  'Perla dell’Est',
];

export const CARGO_PROFILES: Record<CargoType, { value: number; food: number }> = {
  Grain: { value: 130, food: 16 },
  Spices: { value: 240, food: 4 },
  'Silk & Cloth': { value: 210, food: 3 },
  'Salt & Timber': { value: 150, food: 9 },
};

export const GLOSSARY: Record<ConceptId, GlossaryEntry> = {
  bill_of_health: {
    id: 'bill_of_health',
    kicker: 'Maritime Inspection',
    title: 'Bill of Health',
    plain:
      'A written certificate signed by a ship’s home port stating whether the city was free of plague when the ship sailed. Clean papers are reassuring, but outbreaks can start after departure.',
    history:
      'Mediterranean harbors required captains to present sealed health letters before dropping anchor near the city walls.',
    modern:
      'Modern international shipping still uses a Maritime Declaration of Health before vessels enter a port.',
  },
  incubation_period: {
    id: 'incubation_period',
    kicker: 'Epidemiology Basics',
    title: 'Incubation Period',
    plain:
      'The silent delay between catching a germ and feeling sick. On medieval ships, plague also passed from rats to fleas to sailors in hidden chains that could take weeks to appear.',
    history:
      'Because sailors could arrive looking completely healthy and fall ill days later, magistrates realized quick visual checks were not enough.',
    modern:
      'Public health scientists measure incubation periods to set safe isolation lengths for illnesses like flu, measles, or novel viruses.',
  },
  trentino: {
    id: 'trentino',
    kicker: 'Historical Rule (1377)',
    title: 'Trentino (30-Day Hold)',
    plain:
      'A mandatory 30-day waiting period on offshore islands before travelers or ships could enter the city. Thirty days was long enough to reveal most hidden onboard outbreaks.',
    history:
      'In 1377, Ragusa (modern Dubrovnik) passed the world’s first recorded quarantine law—the trentino (from Italian trenta, meaning thirty).',
    modern:
      'Balancing safety duration against economic cost is still the central challenge of public health policy.',
  },
  quarantine: {
    id: 'quarantine',
    kicker: 'Historical Rule (Venice)',
    title: 'Quarantine (40-Day Hold)',
    plain:
      'Extending the waiting period from 30 to 40 days catches almost every lingering onboard transmission chain, but slows down merchant deliveries and food supplies even more.',
    history:
      'Venice later expanded the hold to 40 days—quaranta giorni—giving English the modern word "quarantine."',
    modern:
      'Today, quarantine separates people who may have been exposed to a contagious illness until the risk window has safely passed.',
  },
  trade_disruption: {
    id: 'trade_disruption',
    kicker: 'Economic Trade-Off',
    title: 'Trade Disruption',
    plain:
      'When ships wait offshore for weeks or are turned away, less grain, salt, and commerce reaches the city. Supplies shrink and merchants earn fewer ducats.',
    history:
      'Port republics like Ragusa depended on sea trade for food and taxes; closing the harbor completely could cause famine.',
    modern:
      'Modern supply-chain managers and health agencies coordinate to keep essential food and medicine moving safely during emergencies.',
  },
  asymptomatic: {
    id: 'asymptomatic',
    kicker: 'Hidden Transmission',
    title: 'Hidden / Incubating Carriers',
    plain:
      'People or shipboard pests carrying an illness before visible symptoms appear. On your graph, the amber "Incubating" curve warns you of hidden cases before the crimson "Active" wave spikes!',
    history:
      'Black Death traveled rapidly along trade routes because infected fleas and incubating travelers boarded ships looking healthy.',
    modern:
      'Tracking hidden or pre-symptomatic spread is why epidemiologists use forecasting models instead of waiting for hospitals to fill.',
  },
  origin_alerts: {
    id: 'origin_alerts',
    kicker: 'Port Tool Unlocked • Day 15',
    title: 'Origin-Port Risk Alerts',
    plain:
      'Fast dispatch boats now warn Ragusa which Mediterranean ports currently have active plague waves! High-risk shipping lanes glow amber or crimson on your map.',
    history:
      'Ragusa maintained consuls and merchant networks across the Adriatic and Levant to share early outbreak news.',
    modern:
      'Similar to today’s international travel health notices and global disease surveillance networks (like WHO & CDC alerts).',
  },
  symptom_screening: {
    id: 'symptom_screening',
    kicker: 'Port Tool Unlocked • Day 35',
    title: 'Crew Symptom Screening',
    plain:
      'Harbor physicians now row out to inspect arriving crews for fever and swelling. Clicking "Inspect" on a ship immediately reveals if any sailors are already symptomatic.',
    history:
      'Port health boards hired dedicated physicians (medici) to board vessels at the outer anchorage before unloading.',
    modern:
      'Comparable to airport and seaport health screening checkpoints that identify visibly ill travelers early.',
  },
  cargo_separation: {
    id: 'cargo_separation',
    kicker: 'Port Tool Unlocked • Day 60',
    title: 'Cargo vs. Crew Separation',
    plain:
      'You can now air out and unload vital cargo from held ships while keeping the crew safely in quarantine! Look for the "Unload Cargo Only" button on held ships.',
    history:
      'Lazaretto warehouses fumigated cloth and grain with herbs and sea air so trade goods could enter the city safely.',
    modern:
      'Mirrors modern contactless freight logistics—keeping food and supplies flowing without exposing port workers.',
  },
};

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Welcome, Port Health Magistrate!',
    body: 'It is 1347, and the Black Death is spreading along Mediterranean trade lanes. Your job in Ragusa (Dubrovnik) is to protect citizens from plague while keeping vital grain and trade flowing.',
    highlightSelector: '#hud-stats',
  },
  {
    title: 'Watch the Mediterranean Trade Lanes',
    body: 'Merchant cogs sail from Caffa, Constantinople, Alexandria, Genoa, and Venice into Ragusa’s harbor. Tap any ship on the map or in the queue to inspect its origin, cargo, and Bill of Health.',
    highlightSelector: '#map-panel',
  },
  {
    title: 'Test Quarantine Policies & Forecast',
    body: 'Compare No Hold (0d), Dubrovnik’s 30-day Trentino, Venice’s 40-day Quarantine, or any custom hold. Adjust the slider to see the 30-day Forecast preview of outbreak risk vs. trade disruption!',
    highlightSelector: '[data-section="policy"]',
  },
  {
    title: 'Read the Epidemiological Graphs',
    body: 'Watch the amber Incubating curve (hidden cases) and crimson Active Cases curve against your Supplies & Trade graph. Longer holds catch hidden outbreaks before they reach the city.',
    highlightSelector: '[data-section="graphs"]',
  },
  {
    title: 'Survive 120 Days to Win',
    body: 'As weeks pass, you will unlock real-world port tools like Risk Alerts and Cargo Separation. Click "Start Governing" to unpause time and guide Ragusa safely through the wave!',
    highlightSelector: '.speed-controls',
  },
];
