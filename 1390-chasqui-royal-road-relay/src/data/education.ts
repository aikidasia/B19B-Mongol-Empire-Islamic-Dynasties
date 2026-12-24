import { ConceptPopup, GlossaryEntry, KhipuKnotDef } from '../types';

export const ALTITUDE_STAMINA_COST = {
  valley: 20,
  highland: 34,
  pass: 52,
} as const;

export const ALTITUDE_LABELS = {
  valley: 'Valley (Easy • 20 Stamina)',
  highland: 'Highland Slope (Steep • 34 Stamina)',
  pass: 'High Pass (Thin Air • 52 Stamina)',
} as const;

export const CONCEPTS: Record<string, ConceptPopup> = {
  intro_qhapaq: {
    id: 'intro_qhapaq',
    tag: 'Welcome, Road Superintendent!',
    title: 'The Qhapaq Ñan & Khipu Relay',
    body: 'The Qhapaq Ñan ("Royal Road") stretched 40,000 km across the Andes Mountains. Instead of horses or wheels, the Inca Empire relied on Chasqui — trained relay runners carrying Khipu (knotted wool cords that stored census numbers, harvests, and urgent messages).',
    realWorldTitle: 'Real-World Logistics Connection',
    realWorldBody: 'Just like modern fiber-optic cables or express courier hubs, a relay network moves information far faster than any single traveler could go alone.',
    buttonLabel: 'Start Guided Delivery',
  },
  altitude_tambo: {
    id: 'altitude_tambo',
    tag: 'Mountain Engineering',
    title: 'Tambos & Altitude Fatigue',
    body: 'High in the Andes, thinner air and steep stone staircases tire runners much faster! A Tambo is a stocked waystation where a fresh Chasqui waits to grab the Khipu and sprint the next leg at 100% stamina.',
    realWorldTitle: 'Real-World Civil Engineering',
    realWorldBody: 'Inca engineers spaced Tambos closer together on steep climbs and farther apart in flat valleys — the exact same principle used today for highway rest areas, EV charging stations, and supply depots.',
    buttonLabel: 'Got It!',
  },
  bridge_inspect: {
    id: 'bridge_inspect',
    tag: 'Infrastructure Maintenance',
    title: "Q'eswachaka Grass-Cable Bridges",
    body: "Deep Andean gorges were crossed using suspension bridges hand-woven from tough mountain grass (ichu). Over time, storms fray the ropes. Tap any damaged bridge to inspect it and dispatch builders with fresh grass cables from your nearest Tambo!",
    realWorldTitle: 'Real-World Engineering',
    realWorldBody: 'Placing a Tambo near key bridges lets repair crews arrive much faster. Modern transit agencies likewise stage emergency repair depots right beside critical bridges and tunnels.',
    buttonLabel: 'Inspect & Repair',
  },
  storm_washout: {
    id: 'storm_washout',
    tag: 'Weather Alert!',
    title: 'Mountain Storms & Landslides',
    body: 'Sudden Andean storms can wash out highland roads or snap bridge cables mid-relay! When storm clouds strike a tile, tap the damaged spot right away to send builders and grass cables from the nearest Tambo.',
    realWorldTitle: 'Real-World Resilience',
    realWorldBody: 'Engineers protect vital roads with preventative maintenance and rapid-response crews so communities stay connected even during harsh weather.',
    buttonLabel: 'Ready to Respond!',
  },
  network_redundancy: {
    id: 'network_redundancy',
    tag: 'Advanced Logistics',
    title: 'Network Redundancy & Alternate Routes',
    body: 'In Condor Gorge, multiple golden road paths link Cusco to the coast. If a landslide blocks one canyon bridge, you can either dispatch builders to repair it OR rotate junctions to route your Chasqui around the washout!',
    realWorldTitle: 'Real-World Systems Design',
    realWorldBody: 'Having backup paths is called "redundancy." Both power grids and the internet use redundant loops so one broken link never shuts down the whole network.',
    buttonLabel: 'Master the Network',
  },
};

export const KHIPU_KNOTS: KhipuKnotDef[] = [
  {
    id: 'knot_pisac',
    name: 'Single Knot of Pisac',
    regionName: 'Sacred Valley',
    meaning: 'Represents the tens place in Inca harvest ledgers.',
    colorHex: '#f6c953',
  },
  {
    id: 'knot_ollanta',
    name: 'Long Knot of Ollanta',
    regionName: 'Sacred Valley',
    meaning: 'Coiled turns counting 2 through 9 grain storehouses.',
    colorHex: '#e06b42',
  },
  {
    id: 'knot_machu',
    name: 'Figure-Eight Sun Knot',
    regionName: 'Sacred Valley',
    meaning: 'Marks a single ceremonial calendar milestone.',
    colorHex: '#4fb87a',
  },
  {
    id: 'knot_puno',
    name: 'Indigo Lake Cord',
    regionName: 'High Altiplano',
    meaning: 'Records highland alpaca herds around Lake Titicaca.',
    colorHex: '#4f8be0',
  },
  {
    id: 'knot_tiwanaku',
    name: 'Altiplano Pass Marker',
    regionName: 'High Altiplano',
    meaning: 'Tracks stone masonry crews across high mountain passes.',
    colorHex: '#d4a64a',
  },
  {
    id: 'knot_chucuito',
    name: 'Storm-Watch Braid',
    regionName: 'High Altiplano',
    meaning: 'Urgent weather dispatch alerting regional governors.',
    colorHex: '#c95c7c',
  },
  {
    id: 'knot_nazca',
    name: 'Desert Weaver Cord',
    regionName: 'Coastal Desert',
    meaning: 'Cotton and coastal dye tribute ledger from the valleys.',
    colorHex: '#e6b873',
  },
  {
    id: 'knot_paracas',
    name: 'Ocean Tide Knot',
    regionName: 'Coastal Desert',
    meaning: 'Dried fish and sea-shell courier tally bound for Cusco.',
    colorHex: '#44b3c2',
  },
  {
    id: 'knot_pachacamac',
    name: 'Imperial Relay Seal',
    regionName: 'Coastal Desert',
    meaning: 'Master Superintendent seal completing the Qhapaq Ñan!',
    colorHex: '#f6c953',
  },
];

export const GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Qhapaq Ñan',
    pronunciation: 'KAH-pahk NYAHN',
    definition: 'The "Royal Road" — a 40,000-kilometer network of stone roads, stairways, and bridges uniting the Inca Empire.',
  },
  {
    term: 'Chasqui',
    pronunciation: 'CHAHS-kee',
    definition: 'A swift, highly trained Inca relay runner who sprinted between waystations carrying messages and small parcels.',
  },
  {
    term: 'Tambo',
    pronunciation: 'TAHM-boh',
    definition: 'A roadside waystation stocked with food, fresh runners, and repair supplies, spaced closer together in steep mountains.',
  },
  {
    term: 'Khipu',
    pronunciation: 'KEE-poo',
    definition: 'A recording device made of colored wool or cotton cords with carefully spaced knots used to store numbers and reports.',
  },
  {
    term: "Q'eswachaka",
    pronunciation: 'kehs-wah-CHAH-kah',
    definition: 'A hand-woven suspension bridge made from twisted mountain ichu grass cables, rebuilt by communities every year.',
  },
  {
    term: 'Relay Spacing',
    pronunciation: 'Engineering Concept',
    definition: 'Placing stations closer where terrain is harder (steep climbs, thin air) so runners or vehicles never run out of energy.',
  },
  {
    term: 'Redundancy',
    pronunciation: 'Engineering Concept',
    definition: 'Building backup routes so that if a storm washes out one road or bridge, messages can still get through safely.',
  },
];
