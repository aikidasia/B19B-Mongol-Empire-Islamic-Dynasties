import type {
  CaravanOffer,
  ConceptId,
  ConceptPopup,
  DebateTopic,
  GlossaryTerm,
  PlotDefinition,
  PlotId,
  Season,
  TutorialStep,
} from './types';

export const SEASONS: Season[] = ['Spring', 'Summer', 'Autumn', 'Winter'];

export const PRESTIGE_GOAL = 100;
export const SEASON_DURATION_SECONDS = 22;

export const PLOT_DEFINITIONS: Record<PlotId, PlotDefinition> = {
  kiln: {
    id: 'kiln',
    name: 'Tile Kiln Workshop',
    subtitle: 'Master Glazers Guild',
    spriteKey: 'kiln',
    mapX: 1024,
    mapY: 690,
    description:
      'Artisan brick kilns where master potters fire Samarkand’s famous turquoise and lapis glazed tiles.',
    realWorldNote:
      'Just like a local factory or supply chain today, making your own materials lowers costs for big city projects.',
    levels: [
      {
        level: 1,
        title: 'Clay & Turquoise Kiln',
        goldCost: 30,
        tileCost: 0,
        prestigeGain: 8,
        goldPerSeason: 0,
        tilesPerSeason: 6,
        prestigePerSeason: 0,
        summary: 'Produces +6 Turquoise Tiles every season.',
      },
      {
        level: 2,
        title: 'Imperial Glaze Guild',
        goldCost: 55,
        tileCost: 6,
        prestigeGain: 14,
        goldPerSeason: 0,
        tilesPerSeason: 12,
        prestigePerSeason: 2,
        summary: 'Produces +12 Turquoise Tiles and +2 Prestige each season.',
      },
      {
        level: 3,
        title: 'Grand Ceramic Quarter',
        goldCost: 85,
        tileCost: 12,
        prestigeGain: 22,
        goldPerSeason: 5,
        tilesPerSeason: 18,
        prestigePerSeason: 4,
        summary: 'Produces +18 Tiles, +5 Gold, and +4 Prestige each season.',
      },
    ],
  },
  bazaar: {
    id: 'bazaar',
    name: 'Grand Bazaar',
    subtitle: 'Silk Road Market',
    spriteKey: 'bazaar',
    mapX: 880,
    mapY: 512,
    description:
      'A domed marketplace where merchants trade silk, spices, and paper, filling the city Treasury with taxes.',
    realWorldNote:
      'Like a thriving downtown market, a busy bazaar creates steady tax revenue to pay for schools and emergency reserves.',
    levels: [
      {
        level: 1,
        title: 'Covered Spice Market',
        goldCost: 35,
        tileCost: 4,
        prestigeGain: 8,
        goldPerSeason: 22,
        tilesPerSeason: 0,
        prestigePerSeason: 1,
        summary: 'Earns +22 Gold Dinars and +1 Prestige every season.',
      },
      {
        level: 2,
        title: 'Silk Road Exchange',
        goldCost: 65,
        tileCost: 10,
        prestigeGain: 15,
        goldPerSeason: 40,
        tilesPerSeason: 0,
        prestigePerSeason: 3,
        summary: 'Earns +40 Gold Dinars and +3 Prestige every season.',
      },
      {
        level: 3,
        title: 'Imperial Caravanserai Dome',
        goldCost: 95,
        tileCost: 16,
        prestigeGain: 24,
        goldPerSeason: 60,
        tilesPerSeason: 0,
        prestigePerSeason: 5,
        summary: 'Earns +60 Gold Dinars and +5 Prestige every season.',
      },
    ],
  },
  madrasa: {
    id: 'madrasa',
    name: 'Turquoise Madrasa',
    subtitle: 'Academy of Scholars',
    spriteKey: 'madrasa',
    mapX: 1165,
    mapY: 512,
    description:
      'A tile-domed school and library where mathematicians, doctors, and poets gather from across Asia.',
    realWorldNote:
      'Investing in schools and libraries raises a community’s reputation and creates new ideas that help everyone.',
    levels: [
      {
        level: 1,
        title: 'Courtyard School',
        goldCost: 40,
        tileCost: 8,
        prestigeGain: 14,
        goldPerSeason: 0,
        tilesPerSeason: 0,
        prestigePerSeason: 5,
        summary: 'Earns +5 Civic Prestige every season and boosts Scholar Debates.',
      },
      {
        level: 2,
        title: 'Turquoise Dome Academy',
        goldCost: 70,
        tileCost: 14,
        prestigeGain: 22,
        goldPerSeason: 0,
        tilesPerSeason: 0,
        prestigePerSeason: 9,
        summary: 'Earns +9 Civic Prestige every season.',
      },
      {
        level: 3,
        title: 'Great Registan College',
        goldCost: 105,
        tileCost: 22,
        prestigeGain: 32,
        goldPerSeason: 10,
        tilesPerSeason: 0,
        prestigePerSeason: 14,
        summary: 'Earns +14 Prestige and +10 Gold from visiting scholars.',
      },
    ],
  },
  observatory: {
    id: 'observatory',
    name: 'Star Observatory',
    subtitle: 'Celestial Sanctuary',
    spriteKey: 'observatory',
    mapX: 1024,
    mapY: 360,
    description:
      'A circular stone and lapis tower with brass astrolabes used to chart the stars and predict seasonal weather.',
    realWorldNote:
      'Just like modern weather satellites, early astronomers tracked seasons so farmers and herders knew when winter would arrive.',
    levels: [
      {
        level: 1,
        title: 'Astrolabe Terrace',
        goldCost: 50,
        tileCost: 10,
        prestigeGain: 16,
        goldPerSeason: 0,
        tilesPerSeason: 0,
        prestigePerSeason: 6,
        summary: 'Earns +6 Prestige per season and reduces Winter Blizzard herd loss by 3.',
      },
      {
        level: 2,
        title: 'Lapis Star Tower',
        goldCost: 85,
        tileCost: 18,
        prestigeGain: 26,
        goldPerSeason: 0,
        tilesPerSeason: 0,
        prestigePerSeason: 11,
        summary: 'Earns +11 Prestige per season and reduces Winter Blizzard herd loss by 6.',
      },
      {
        level: 3,
        title: 'Grand Celestial Dome',
        goldCost: 120,
        tileCost: 26,
        prestigeGain: 36,
        goldPerSeason: 0,
        tilesPerSeason: 0,
        prestigePerSeason: 16,
        summary: 'Earns +16 Prestige per season and reduces Winter Blizzard herd loss by 9.',
      },
    ],
  },
};

export const PASTURE_SITES = [
  { id: 'west_pasture', name: 'Zarafshan West Meadow', mapX: 335, mapY: 650 },
  { id: 'east_pasture', name: 'River Valley Pastures', mapX: 1745, mapY: 395 },
] as const;

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    step: 0,
    title: 'Welcome, Imperial Vizier!',
    body: 'It is 1378 in Samarkand. Look at the top Imperial Ledger: Gold Dinars (your budget), Turquoise Tiles (for domes), Herd Reserves (winter food), and Civic Prestige (reach 100 to win!).',
    objectiveText: 'Click "Next Step" to begin your first municipal budget project.',
    highlightTarget: 'hud',
  },
  {
    step: 1,
    title: 'Fund a Municipal Tile Project',
    body: 'Great monuments need Turquoise Tiles! Tap the glowing Tile Kiln Workshop plot inside Samarkand’s southern courtyard (or press "Projects") to build it under your starting budget.',
    objectiveText: 'Build the Tile Kiln Workshop (30 Gold Dinars).',
    highlightTarget: 'plot',
  },
  {
    step: 2,
    title: 'Prepare for the Winter Blizzard',
    body: 'Transoxiana winters bring fierce snowstorms that test your Herd Reserves. Tap a Steppe Pasture camp outside the city walls (or press "Pastures") to stockpile winter reserves!',
    objectiveText: 'Bolster your Herd Reserves at least once.',
    highlightTarget: 'pasture',
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'budget',
    term: 'Budget',
    plainDefinition:
      'A plan for how to spend and save your money (Gold Dinars) so you can afford needs before wants.',
    realWorldLink:
      'Real-World Link: Families and city mayors make budgets to pay for essentials like food and roads before luxury projects.',
  },
  {
    id: 'tribute',
    term: 'Tribute',
    plainDefinition:
      'Wealth, goods, or gifts paid by merchants or neighboring regions to show respect and keep trade routes safe.',
    realWorldLink:
      'Real-World Link: Works similarly to customs duties or highway tolls that help pay for safe bridges and roads.',
  },
  {
    id: 'patronage',
    term: 'Patronage',
    plainDefinition:
      'Financial support given by a ruler or city to artists, builders, and scholars so they can create great works.',
    realWorldLink:
      'Real-World Link: Today, museums, science grants, and school scholarships are modern forms of patronage.',
  },
  {
    id: 'pasture_reserve',
    term: 'Pasture Reserve',
    plainDefinition:
      'Extra herds, hay, and sheltered grazing land saved up during warm seasons to keep everyone fed during winter blizzards.',
    realWorldLink:
      'Real-World Link: Just like keeping an emergency savings fund or storm supply kit before bad weather hits.',
  },
  {
    id: 'guild',
    term: 'Builder Guild',
    plainDefinition:
      'An organized group of skilled craftspeople—like tile glazers and stone masons—who share training and set quality standards.',
    realWorldLink:
      'Real-World Link: Similar to modern trade unions and professional associations for engineers, plumbers, and electricians.',
  },
  {
    id: 'madrasa',
    term: 'Madrasa',
    plainDefinition:
      'A historic center of higher learning where students studied astronomy, mathematics, medicine, history, and art.',
    realWorldLink:
      'Real-World Link: Think of a university campus with classrooms, dormitories, and a public library around a courtyard.',
  },
  {
    id: 'prestige',
    term: 'Civic Prestige',
    plainDefinition:
      'The pride and worldwide admiration a city earns through beautiful architecture, wise scholars, and fair trade.',
    realWorldLink:
      'Real-World Link: Cities earn prestige today through famous landmarks, universities, clean parks, and welcoming communities.',
  },
  {
    id: 'transoxiana',
    term: 'Transoxiana',
    plainDefinition:
      'The historic Silk Road region of fertile river valleys and grassy steppes surrounding Samarkand in Central Asia.',
    realWorldLink:
      'Real-World Link: Today this area includes Uzbekistan and neighboring Central Asian nations along ancient trade corridors.',
  },
];

export const CONCEPT_POPUPS: Record<ConceptId, ConceptPopup> = {
  caravan: {
    id: 'caravan',
    kicker: 'New System • Silk Road Diplomacy',
    title: 'A Silk Road Caravan Approaches!',
    body: 'Merchants have crossed the deserts and mountain passes to reach Samarkand’s gates! When a caravan arrives, you can choose how to welcome them—collecting a fair trade tariff, exchanging royal gifts for Civic Prestige, or trading for rare supplies.',
    realWorld:
      'Just like international trade agreements today, fair rules encourage more partners to return next year, while heavy taxes can give quick cash but less goodwill.',
    vocabIds: ['tribute', 'budget'],
  },
  scholar: {
    id: 'scholar',
    kicker: 'New System • Scholar Patronage',
    title: 'Hosting a Scholar Debate',
    body: 'By funding a Scholar Debate, you invite astronomers, mathematicians, and master glazers to share discoveries. Each debate grants Civic Prestige AND a lasting city-wide bonus to your workshops, trade, or pastures!',
    realWorld:
      'Funding research and education costs money upfront, just like real-world science grants, but the inventions pay back the community for years.',
    vocabIds: ['patronage', 'madrasa'],
  },
  blizzard: {
    id: 'blizzard',
    kicker: 'Seasonal Hazard • Winter Blizzard',
    title: 'Steppe Blizzard Sweeps Transoxiana!',
    body: 'Snowstorms have rolled down from the Pamir mountains! Each Winter, your city consumes Herd Reserves to keep families and livestock warm and fed. If your Herd Reserves ever drop to 0 in Winter, Samarkand faces a severe crisis.',
    realWorld:
      'Seasonal stockpiling works just like real-life emergency preparedness—saving food, water, and funds during sunny months keeps a community safe when storms strike.',
    vocabIds: ['pasture_reserve', 'transoxiana'],
  },
  kiln_harvest: {
    id: 'kiln_harvest',
    kicker: 'Workshop System • Builder Guilds',
    title: 'Your First Turquoise Tiles Fired!',
    body: 'Your Tile Kiln Workshop is glowing! Each season it produces gleaming Turquoise Tiles for Samarkand’s domes. You can also pay a small Guild Bonus inside the workshop panel to double a season’s output.',
    realWorld:
      'Investing in tools and skilled teams early lets a city build larger projects later without running out of budget.',
    vocabIds: ['guild', 'prestige'],
  },
  monument: {
    id: 'monument',
    kicker: 'Milestone • Civic Architecture',
    title: 'Samarkand’s Skyline Shines!',
    body: 'Travelers along the Silk Road can now spot your turquoise domes from miles across the steppe! Upgrading monuments increases your seasonal income and pushes you closer to 100 Civic Prestige.',
    realWorld:
      'Public landmarks and gathering spaces attract visitors, inspire pride, and strengthen a city’s local economy.',
    vocabIds: ['prestige', 'madrasa'],
  },
};

export const CARAVAN_OFFERS: CaravanOffer[] = [
  {
    id: 'kashgar_silk',
    origin: 'Kashgar (Eastern Silk Road)',
    title: 'Kashgar Silk & Tea Merchants',
    story: 'A camel train loaded with rolled silk and mountain tea awaits at the East Gate.',
    route: 'east',
    choices: [
      {
        id: 'fair_tariff',
        label: 'Fair Trade Tariff',
        description: '+32 Gold Dinars, +4 Civic Prestige',
        goldDelta: 32,
        tileDelta: 0,
        herdDelta: 0,
        prestigeDelta: 4,
        realWorldLesson: 'Balanced trade fees earn steady income while keeping partners eager to return.',
      },
      {
        id: 'barter_tiles',
        label: 'Trade for Cobalt & Glaze Minerals',
        description: '+15 Gold Dinars, +8 Turquoise Tiles',
        goldDelta: 15,
        tileDelta: 8,
        herdDelta: 0,
        prestigeDelta: 2,
        realWorldLesson: 'Importing raw materials directly can speed up construction projects.',
      },
      {
        id: 'royal_feast',
        label: 'Host Royal Envoy Feast (-10 Gold)',
        description: '-10 Gold Dinars, +12 Civic Prestige, +6 Herd Reserves',
        goldDelta: -10,
        tileDelta: 0,
        herdDelta: 6,
        prestigeDelta: 12,
        realWorldLesson: 'Diplomacy and hospitality build lasting alliances and reputation.',
      },
    ],
  },
  {
    id: 'bukhara_spices',
    origin: 'Bukhara (Western Oasis)',
    title: 'Bukhara Spice & Wool Guild',
    story: 'Western merchants bring saffron, warm wool blankets, and silver dinars to the West Gate.',
    route: 'west',
    choices: [
      {
        id: 'market_tax',
        label: 'Collect Market Tribute',
        description: '+38 Gold Dinars, +2 Civic Prestige',
        goldDelta: 38,
        tileDelta: 0,
        herdDelta: 0,
        prestigeDelta: 2,
        realWorldLesson: 'Higher taxes bring immediate budget relief for urgent civic bills.',
      },
      {
        id: 'winter_supplies',
        label: 'Stockpile Winter Wool & Fodder',
        description: '+12 Gold Dinars, +16 Herd Reserves',
        goldDelta: 12,
        tileDelta: 0,
        herdDelta: 16,
        prestigeDelta: 2,
        realWorldLesson: 'Using trade deals to stock emergency reserves protects against winter shortages.',
      },
      {
        id: 'artisan_exchange',
        label: 'Invite Master Tile Carvers',
        description: '+10 Gold Dinars, +6 Tiles, +6 Civic Prestige',
        goldDelta: 10,
        tileDelta: 6,
        herdDelta: 0,
        prestigeDelta: 6,
        realWorldLesson: 'Welcoming skilled newcomers enriches a city’s crafts and culture.',
      },
    ],
  },
  {
    id: 'herat_scholars',
    origin: 'Herat (Southern Road)',
    title: 'Herat Manuscript & Brass Caravan',
    story: 'Scholars and brass-smiths arrive from the south with star charts and glazed pottery.',
    route: 'south',
    choices: [
      {
        id: 'customs_toll',
        label: 'Standard Gate Toll',
        description: '+30 Gold Dinars, +4 Tiles',
        goldDelta: 30,
        tileDelta: 4,
        herdDelta: 0,
        prestigeDelta: 2,
        realWorldLesson: 'Predictable fees help both merchants and city planners budget smoothly.',
      },
      {
        id: 'sponsor_books',
        label: 'Buy Manuscripts for Madrasa (-12 Gold)',
        description: '-12 Gold Dinars, +14 Civic Prestige',
        goldDelta: -12,
        tileDelta: 0,
        herdDelta: 0,
        prestigeDelta: 14,
        realWorldLesson: 'Investing in books and learning yields long-term civic prestige.',
      },
      {
        id: 'pasture_trade',
        label: 'Trade Brassware for Steppe Hay',
        description: '+14 Gold Dinars, +14 Herd Reserves',
        goldDelta: 14,
        tileDelta: 0,
        herdDelta: 14,
        prestigeDelta: 2,
        realWorldLesson: 'Smart resource swaps turn surplus goods into essential winter supplies.',
      },
    ],
  },
];

export const DEBATE_TOPICS: DebateTopic[] = [
  {
    id: 'cobalt_chemistry',
    title: 'Turquoise Glaze Chemistry',
    goldCost: 30,
    prestigeGain: 10,
    bonusLabel: '+3 Bonus Tiles every season',
    bonusType: 'kiln',
    description:
      'Potters and alchemists refine copper-cobalt glazes so Samarkand’s domes gleam even brighter.',
    realWorldNote: 'Chemistry and materials science make buildings stronger and more efficient.',
  },
  {
    id: 'pasture_rotation',
    title: 'Steppe Irrigation & Pasture Rotation',
    goldCost: 30,
    prestigeGain: 10,
    bonusLabel: 'Pasture Reserves cost 5 less Gold',
    bonusType: 'pasture',
    description:
      'Water engineers map Zarafshan river canals to grow thicker winter hay for Transoxiana’s herds.',
    realWorldNote: 'Good environmental planning stretches natural resources further.',
  },
  {
    id: 'silk_accounting',
    title: 'Silk Road Ledger & Fair Weights',
    goldCost: 35,
    prestigeGain: 12,
    bonusLabel: '+12 Bonus Gold from every Caravan',
    bonusType: 'trade',
    description:
      'Mathematicians introduce standard brass scales and clear accounting ledgers at the Grand Bazaar.',
    realWorldNote: 'Honest measurements and clear math build trust in any marketplace.',
  },
  {
    id: 'celestial_calendar',
    title: 'Grand Celestial Almanac',
    goldCost: 45,
    prestigeGain: 18,
    bonusLabel: '+18 Immediate Civic Prestige',
    bonusType: 'prestige',
    description:
      'Astronomers publish a golden star almanac admired from Baghdad to Beijing.',
    realWorldNote: 'Sharing knowledge puts a city on the map as a center of science and culture.',
  },
];
