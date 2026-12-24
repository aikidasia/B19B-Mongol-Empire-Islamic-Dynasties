import type { ConceptEntry, HubId, SeasonType, TutorialStep } from '../types';

export const HUB_META: Record<
  HubId,
  {
    name: string;
    shortName: string;
    role: string;
    description: string;
    mapX: number;
    mapY: number;
  }
> = {
  river_port: {
    name: 'Niger River Port',
    shortName: 'River Port',
    role: 'Grain Barges & River Trade',
    description:
      'Wooden pinasse barges bring millet and rice along the Niger River to feed Timbuktu’s scholars and families.',
    mapX: 475,
    mapY: 675,
  },
  caravan_gate: {
    name: 'Saharan Caravan Gate',
    shortName: 'Caravan Gate',
    role: 'Paper Imports & Caravan Tolls',
    description:
      'Camel caravans cross the Sahara carrying fine paper reams and salt slabs—the lifeblood of Sankore’s bookmakers.',
    mapX: 1420,
    mapY: 345,
  },
  sankore: {
    name: 'Sankore University & Archives',
    shortName: 'Sankore',
    role: 'Scribe Patronage & Libraries',
    description:
      'Scholars copy astronomy, medicine, law, and poetry onto imported paper. Expand archive wings to preserve more folios.',
    mapX: 965,
    mapY: 365,
  },
  oasis_wells: {
    name: 'Oasis Wells',
    shortName: 'Oasis Wells',
    role: 'Water Table & Irrigation',
    description:
      'Stone-rimmed wells draw from the underground water table. Keep them dredged and irrigated before dry peaks and sandstorms.',
    mapX: 1270,
    mapY: 585,
  },
  festival_plaza: {
    name: 'Festival Plaza',
    shortName: 'Festival Plaza',
    role: 'Manuscript Festivals & Renown',
    description:
      'Showcase Sankore’s manuscripts under indigo canopies to attract visiting scholars, gifts, and lasting Civic Renown.',
    mapX: 825,
    mapY: 565,
  },
};

export const SEASON_META: Record<
  SeasonType,
  {
    name: string;
    shortLabel: string;
    badgeColor: string;
    summary: string;
  }
> = {
  flood: {
    name: 'Niger Flood Season',
    shortLabel: 'Flood Season',
    badgeColor: '#255c7a',
    summary:
      'High river waters make Grain Barges cheaper and naturally recharge the Oasis Wells.',
  },
  trade_peak: {
    name: 'Dry-Season Trade Peak',
    shortLabel: 'Trade Peak',
    badgeColor: '#b86a24',
    summary:
      'Saharan camel routes bustle! Paper caravans cost less and Caravan Tolls & Festivals earn bonus Cowries, but Water drops faster.',
  },
  sandstorm: {
    name: 'Harmattan Sandstorm',
    shortLabel: 'Sandstorm',
    badgeColor: '#a64d1f',
    summary:
      'Dry Saharan winds blow amber dust and shifting dunes! Water drains rapidly and dunes raise caravan costs until cleared.',
  },
};

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'welcome',
    title: 'Welcome, Steward of Sankore!',
    body: 'It is 1386 in Timbuktu, where the Niger River meets the Sahara. Your mission is to keep the city fed, watered, and supplied with paper so scholars can preserve manuscripts.',
    tip: 'Goal: Reach 120 Civic Renown and Archive Tier 3 within 12 seasons without running out of Grain or Water.',
  },
  {
    id: 'hubs',
    title: 'Tap Any Hub on the Map',
    body: 'Timbuktu has 5 vital hubs: River Port (Grain), Caravan Gate (Paper & Cowries), Sankore University (Scribes & Archives), Oasis Wells (Water), and Festival Plaza (Renown).',
    tip: 'Tap a building directly on the map—or tap its name button at the bottom—to issue Steward Orders.',
    focusHub: 'sankore',
  },
  {
    id: 'ledger',
    title: 'Plan With the Supply Ledger',
    body: 'The top bar shows your current Grain, Paper, Water, Manuscripts, Cowries, and Renown. Open the Ledger anytime to forecast next season’s gains and shortages.',
    tip: 'Real-world stewards budget ahead: always keep Grain and Water reserves above zero before the season ends!',
    focusUi: 'ledger',
  },
  {
    id: 'seasons',
    title: '3 Orders Per Season',
    body: 'You have 3 Steward Orders each season. When you are ready, press Next Season to collect scribe manuscripts, pay upkeep, and face the next weather cycle.',
    tip: 'Try ordering a Grain Barge at the River Port or collecting Caravan Tolls, then advance the season!',
    focusUi: 'next_season',
  },
];

export const CONCEPTS: Record<string, ConceptEntry> = {
  supply_chain: {
    id: 'supply_chain',
    term: 'Supply Chain',
    subtitle: 'Connecting River Farms to Desert Scholars',
    plainDefinition:
      'A supply chain is the connected path that moves raw materials—like grain on river barges and paper on camel caravans—from where they are made to the people who need them.',
    inGameTip:
      'Buy Grain during Flood Season and Paper during Dry-Season Trade Peak when transport costs are lowest.',
    realWorldLink:
      'Modern cities still rely on ports, highways, and warehouses working together so food, medicine, and school supplies arrive on time.',
  },
  patronage: {
    id: 'patronage',
    term: 'Scholarly Patronage',
    subtitle: 'Investing in Knowledge & Scribes',
    plainDefinition:
      'Patronage means funding artists, teachers, or scribes so they can focus on creating books and discoveries instead of worrying about daily expenses.',
    inGameTip:
      'Each Scribe Guild you patronize turns Paper, Grain, and Water into Manuscripts every season—and draws tuition Cowries from visiting students.',
    realWorldLink:
      'Today, public libraries, scholarships, and research grants work like patronage to support learning and science.',
  },
  trade_peak: {
    id: 'trade_peak',
    term: 'Dry-Season Trade Peak',
    subtitle: 'Seasonal Supply & Demand',
    plainDefinition:
      'When desert roads dry out after the rains, hundreds of camel caravans arrive at once. High supply makes Paper cheaper, and busy markets bring higher trade tolls!',
    inGameTip:
      'Collect Caravan Tolls, stock up on Paper, or host a Manuscript Festival now for bonus Civic Renown and Cowries—while watching your Water level.',
    realWorldLink:
      'Seasonal demand still shapes real economies, from harvest markets to holiday shipping peaks.',
  },
  water_table: {
    id: 'water_table',
    term: 'Harmattan Sandstorm & Water Table',
    subtitle: 'Resilience Against Harsh Weather',
    plainDefinition:
      'The Harmattan is a hot, dry Saharan wind that blows fine sand across West Africa. It speeds up evaporation and can lower the water table—the underground layer of rock and soil holding fresh water.',
    inGameTip:
      'Dredge Oasis Wells, build Stone Irrigation Channels, and clear Shifting Dunes at the Caravan Gate to protect your city during sandstorms.',
    realWorldLink:
      'Cities in arid regions use underground aquifers, lined canals, and windbreaks to conserve water during droughts.',
  },
  archive_preservation: {
    id: 'archive_preservation',
    term: 'Archive Preservation',
    subtitle: 'Protecting Shared Knowledge',
    plainDefinition:
      'An archive is a safe, organized library built to protect important records and books from dust, insects, and time so future generations can read them.',
    inGameTip:
      'Expanding Sankore’s Archive Wings raises your storage limit, boosts Civic Renown, and brings steady endowment Cowries every season.',
    realWorldLink:
      'Museums, national archives, and digital backups preserve history, climate records, and literature around the world.',
  },
  civic_renown: {
    id: 'civic_renown',
    term: 'Civic Renown & Cultural Festivals',
    subtitle: 'Turning Knowledge Into Community Pride',
    plainDefinition:
      'Civic Renown is a city’s reputation for wisdom, hospitality, and fairness. Hosting Manuscript Festivals invites scholars and merchants from afar to celebrate learning.',
    inGameTip:
      'Make sure you have extra Grain and Water before hosting a big Festival so your guests are welcomed without draining city reserves.',
    realWorldLink:
      'Book fairs, science expos, and cultural festivals bring communities together and strengthen local economies.',
  },
};
