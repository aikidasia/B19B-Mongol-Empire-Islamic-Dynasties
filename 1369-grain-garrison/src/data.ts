import { DecreeDef, EventDef, GlossaryEntry, PillarId, RankDef, SeasonName, WeightDef, WeightType } from './types';

export const SAFE_MIN = 30;
export const SAFE_MAX = 70;
export const IDEAL_VALUE = 50;

export const SEASONS: SeasonName[] = ['Harvest', 'Winter', 'Spring', 'Monsoon'];

export const PILLAR_INFO: Record<
  PillarId,
  {
    label: string;
    shortLabel: string;
    subtitle: string;
    lowWarning: string;
    highWarning: string;
    accentHex: string;
    accentNum: number;
  }
> = {
  food: {
    label: 'Urban Food Affordability',
    shortLabel: 'Urban Food',
    subtitle: 'Grain Markets & Price Controls',
    lowWarning: 'Grain Shortage — Bread prices spike!',
    highWarning: 'Price Crash — Farmers cannot afford seed!',
    accentHex: '#d97724',
    accentNum: 0xd97724,
  },
  tax: {
    label: 'Provincial Tax Collection',
    shortLabel: 'Provincial Tax',
    subtitle: 'Iqta Land-Revenue Grants',
    lowWarning: 'Empty Treasury — Provinces under-paying!',
    highWarning: 'Tax Revolt — Over-taxed nobles resist!',
    accentHex: '#2f6b8e',
    accentNum: 0x2f6b8e,
  },
  cavalry: {
    label: 'Cavalry Supply',
    shortLabel: 'Cavalry Supply',
    subtitle: 'Indus Frontier Garrisons',
    lowWarning: 'Weak Frontier — Garrisons lack mounts!',
    highWarning: 'Over-Militarized — Upkeep strains realm!',
    accentHex: '#8d3b32',
    accentNum: 0x8d3b32,
  },
};

export const WEIGHT_DEFS: Record<WeightType, WeightDef> = {
  grain: {
    id: 'grain',
    name: 'Grain Sack',
    shortName: 'Grain',
    spriteKey: 'weight_grain',
    spritePath: 'assets/sprites/weight_grain.png',
    unlockSeason: 1,
    baseCount: 2,
    boostEffect: { food: 18, tax: -6, cavalry: 5 },
    easeEffect: { food: -16, tax: 7, cavalry: -4 },
    description: 'Releases affordable grain into city markets, feeding townsfolk and horses while trimming merchant tax revenue.',
    realWorldNote: 'Food subsidies help families afford groceries, funded by slightly lower market tax revenue.',
  },
  tax: {
    id: 'tax',
    name: 'Silver Tanka Seal',
    shortName: 'Tax Seal',
    spriteKey: 'weight_tax',
    spritePath: 'assets/sprites/weight_tax.png',
    unlockSeason: 1,
    baseCount: 2,
    boostEffect: { food: -7, tax: 18, cavalry: 6 },
    easeEffect: { food: 8, tax: -16, cavalry: -5 },
    description: 'Collects iqta land-revenue in silver tankas to fund frontier defenses, while tightening household budgets.',
    realWorldNote: 'Taxes fund public services and defense, but overly high taxes reduce household spending power.',
  },
  cavalry: {
    id: 'cavalry',
    name: 'Cavalry Crate',
    shortName: 'Cavalry',
    spriteKey: 'weight_cavalry',
    spritePath: 'assets/sprites/weight_cavalry.png',
    unlockSeason: 1,
    baseCount: 2,
    boostEffect: { food: -6, tax: -8, cavalry: 20 },
    easeEffect: { food: 6, tax: 7, cavalry: -18 },
    description: 'Ships fodder, horses, and armor to Indus border forts, drawing grain and silver from the interior.',
    realWorldNote: 'Defense logistics require fuel, food, and funding—demonstrating trade-offs in every national budget.',
  },
  trade: {
    id: 'trade',
    name: 'Caravan Ledger',
    shortName: 'Caravan',
    spriteKey: 'weight_trade',
    spritePath: 'assets/sprites/weight_trade.png',
    unlockSeason: 4,
    baseCount: 1,
    boostEffect: { food: 10, tax: 12, cavalry: -5 },
    easeEffect: { food: -9, tax: -10, cavalry: 6 },
    description: 'Opens secure trade routes that bring both grain and customs revenue, using a few cavalry escorts.',
    realWorldNote: 'Safe trade infrastructure grows both supply and tax revenue at the same time.',
  },
  granary: {
    id: 'granary',
    name: 'Royal Granary Weight',
    shortName: 'Granary',
    spriteKey: 'weight_granary',
    spritePath: 'assets/sprites/weight_granary.png',
    unlockSeason: 8,
    baseCount: 1,
    boostEffect: { food: 14, tax: -2, cavalry: 12 },
    easeEffect: { food: -12, tax: 4, cavalry: -10 },
    description: 'Draws from the Sultan’s central storehouses to nourish cities and border cavalry with minimal tax strain.',
    realWorldNote: 'Public emergency reserves cushion shocks without sudden tax hikes.',
  },
};

export const RANKS: RankDef[] = [
  {
    title: 'Junior Clerk',
    minSeason: 1,
    rewardText: 'Entrusted with the core 3-beam equilibrium scale.',
    treasuryBonus: 0,
  },
  {
    title: 'Quartermaster',
    minSeason: 4,
    rewardText: 'Provincial Expansion! Unlocked the Caravan Ledger weight (+Food & +Tax).',
    treasuryBonus: 15,
    unlockWeight: 'trade',
  },
  {
    title: 'Senior Diwan',
    minSeason: 8,
    rewardText: 'Provincial Expansion! Unlocked the Royal Granary Weight (+Food & +Cavalry).',
    treasuryBonus: 20,
    unlockWeight: 'granary',
  },
  {
    title: 'Chief Diwan-i-Arz',
    minSeason: 12,
    rewardText: 'Master of the Frontier! You balanced the realm for 3 full years. Continue as long as you wish!',
    treasuryBonus: 30,
  },
];

export const EVENTS: EventDef[] = [
  {
    id: 'drought',
    title: 'Monsoon Drought',
    tag: 'Climate Shock',
    description: 'Delayed rains parch the river plains. Grain harvests shrink and provincial tax receipts dip.',
    effects: { food: -20, tax: -8, cavalry: -4 },
    realWorldLink: 'Real-World Supply Shock: When droughts shrink crop supply, food prices climb unless reserves are released.',
    conceptId: 'drought_shock',
    minSeason: 2,
  },
  {
    id: 'incursion',
    title: 'Frontier Raider Incursion',
    tag: 'Border Alert',
    description: 'Swift steppe riders probe the northwestern Indus passes! Garrisons urgently need fresh mounts and supplies.',
    effects: { food: -6, tax: -6, cavalry: -22 },
    realWorldLink: 'Real-World Crisis Logistics: Sudden emergencies require shifting funds and supplies rapidly to frontline teams.',
    conceptId: 'frontier_garrison',
    minSeason: 2,
  },
  {
    id: 'nobles',
    title: 'Restless Iqta Nobles',
    tag: 'Provincial Crisis',
    description: 'Several provincial landholders withhold revenue and hoard grain, testing the Royal Court’s authority.',
    effects: { food: -8, tax: -20, cavalry: 0 },
    realWorldLink: 'Real-World Governance: Fair oversight and transparent accounting keep local tax systems working for everyone.',
    conceptId: 'iqta',
    minSeason: 3,
  },
  {
    id: 'bumper_harvest',
    title: 'Bumper Grain Harvest',
    tag: 'Surplus',
    description: 'Overflowing granaries flood the city markets! Food becomes super cheap—watch out that farmers aren’t squeezed too hard.',
    effects: { food: 22, tax: 6, cavalry: 4 },
    realWorldLink: 'Real-World Market Surplus: Too much supply can push prices so low that producers struggle to cover costs.',
    conceptId: 'price_controls',
    minSeason: 2,
  },
  {
    id: 'caravan',
    title: 'Indus Trade Caravan',
    tag: 'Commerce',
    description: 'Rich merchant caravans cross the frontier toll gates, swelling tax chests and drawing cavalry escorts.',
    effects: { food: 4, tax: 20, cavalry: -10 },
    realWorldLink: 'Real-World Trade: Open trade boosts tax revenue, while requiring security and roads to keep goods moving.',
    minSeason: 3,
  },
  {
    id: 'speculators',
    title: 'Market Speculators',
    tag: 'Market Shift',
    description: 'Hoarders buy up wheat before winter, driving up city food prices while paying brisk trading duties.',
    effects: { food: -18, tax: 12, cavalry: 0 },
    realWorldLink: 'Real-World Price Gouging: Speculation can raise everyday prices; market rules protect consumers from sudden spikes.',
    conceptId: 'price_controls',
    minSeason: 3,
  },
  {
    id: 'musters',
    title: 'Royal Cavalry Review',
    tag: 'Military Muster',
    description: 'The Sultan orders a grand inspection of frontier horsemen. Garrisons surge, straining grain and silver reserves.',
    effects: { food: -10, tax: -12, cavalry: 22 },
    realWorldLink: 'Real-World Opportunity Cost: Spending heavily on one public sector means less budget is available for others.',
    minSeason: 4,
  },
  {
    id: 'winter_frost',
    title: 'Bitter Mountain Frost',
    tag: 'Weather',
    description: 'Snow closes the high frontier passes. Supply wagons slow down and winter fodder runs thin.',
    effects: { food: -10, tax: -4, cavalry: -16 },
    realWorldLink: 'Real-World Supply Chains: Weather disruptions delay deliveries and raise transportation costs.',
    minSeason: 3,
  },
];

export const DECREES: DecreeDef[] = [
  {
    id: 'grain_ceiling',
    name: 'Fixed Grain Ceiling',
    cost: 15,
    unlockSeason: 2,
    effects: { food: 16, tax: -2, cavalry: 0 },
    description: 'Sets an official fair price in city grain markets for this season, easing household food pressure.',
    realWorldLink: 'Real-World Price Ceilings: Caps on essentials keep basics affordable during shortages, though they must be balanced carefully.',
    conceptId: 'price_controls',
  },
  {
    id: 'emergency_granary',
    name: 'Emergency Granary',
    cost: 20,
    unlockSeason: 3,
    effects: { food: 18, tax: 0, cavalry: 12 },
    description: 'Opens the Royal Court’s reserve silos to feed both city residents and Indus frontier cavalry.',
    realWorldLink: 'Real-World Strategic Reserves: Governments keep grain and energy reserves to calm emergencies without raising taxes.',
    conceptId: 'royal_decree',
  },
  {
    id: 'iqta_audit',
    name: 'Iqta Tax Audit',
    cost: 15,
    unlockSeason: 3,
    effects: { food: 0, tax: 20, cavalry: 4 },
    stabilityBonus: 4,
    description: 'Dispatches royal accountants to check provincial land-revenue ledgers and recover unpaid taxes.',
    realWorldLink: 'Real-World Public Audits: Independent audits prevent waste and ensure collected taxes reach public services.',
    conceptId: 'iqta',
  },
  {
    id: 'frontier_muster',
    name: 'Frontier Muster Order',
    cost: 20,
    unlockSeason: 4,
    effects: { food: -2, tax: -2, cavalry: 22 },
    description: 'Mobilizes reserve horse-archers and supply carts straight to the Indus border posts.',
    realWorldLink: 'Real-World Rapid Response: Pre-planned reserve units let communities respond quickly to sudden emergencies.',
    conceptId: 'frontier_garrison',
  },
];

export const GLOSSARY: GlossaryEntry[] = [
  {
    id: 'diwan_i_arz',
    term: 'Diwan-i-Arz',
    category: 'Royal Office',
    plainDefinition: 'The Royal Military & Supply Department responsible for equipping, feeding, and organizing frontier troops.',
    inGameRole: 'You play as its Quartermaster, balancing grain, tax silver, and cavalry logistics every season.',
    realWorldConnection: 'Works like a modern logistics and budget office that plans supplies, salaries, and transport.',
  },
  {
    id: 'iqta',
    term: 'Iqta (Land-Revenue Grant)',
    category: 'Taxation',
    plainDefinition: 'A land assignment where a provincial officer collected farm taxes and used part of the revenue to maintain soldiers for the Sultan.',
    inGameRole: 'Drives the Provincial Tax Collection beam. Too low starves the treasury; too high sparks noble unrest.',
    realWorldConnection: 'Similar to how local property and state taxes fund community infrastructure, schools, and emergency services.',
  },
  {
    id: 'price_controls',
    term: 'Price Controls (Market Ceiling)',
    category: 'Economics',
    plainDefinition: 'Official rules setting a maximum fair price for everyday necessities like wheat and barley so city families and soldiers can afford food.',
    inGameRole: 'Governed by the Urban Food Affordability beam and the Fixed Grain Ceiling decree.',
    realWorldConnection: 'Connects to supply and demand: setting prices too low can discourage farmers, while unchecked spikes hurt families.',
  },
  {
    id: 'frontier_garrison',
    term: 'Frontier Garrison',
    category: 'Defense',
    plainDefinition: 'A fortified outpost along the northwestern Indus border staffed with cavalry scouts to protect trade routes and cities.',
    inGameRole: 'Tracked by the Cavalry Supply beam. Neglecting it invites border collapse; over-funding it drains food and taxes.',
    realWorldConnection: 'Demonstrates opportunity cost—every coin spent on defense cannot be spent elsewhere, so planners seek balance.',
  },
  {
    id: 'royal_decree',
    term: 'Royal Decree',
    category: 'Policy Tool',
    plainDefinition: 'A special policy order issued by the Royal Court to respond quickly to droughts, shortages, or border alerts.',
    inGameRole: 'Spend Silver Tankas from the Treasury in the Decrees menu to apply targeted boosts for the current season.',
    realWorldConnection: 'Comparable to emergency executive actions or disaster-relief funds used when normal budgets aren’t enough.',
  },
  {
    id: 'drought_shock',
    term: 'Supply Shock',
    category: 'Economics',
    plainDefinition: 'A sudden drop in available goods—such as a drought ruining a harvest—that pushes prices up and strains budgets.',
    inGameRole: 'Dynamic events like Monsoon Drought shift your beams downward before you place weights.',
    realWorldConnection: 'Explains why weather events or shipping delays can quickly change grocery prices in real life.',
  },
  {
    id: 'equilibrium',
    term: 'Economic Equilibrium',
    category: 'Core Concept',
    plainDefinition: 'A healthy middle balance where buyers can afford goods, producers earn enough to continue working, and public services stay funded.',
    inGameRole: 'Keeping each beam in the emerald-and-gold 30–70 zone builds Realm Stability and earns Imperial Promotions.',
    realWorldConnection: 'Household, city, and national budgets all aim for sustainable balance rather than extremes.',
  },
];

export interface TutorialStep {
  eyebrow: string;
  title: string;
  body: string;
  calloutTitle: string;
  calloutText: string;
  realWorld: string;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    eyebrow: 'Step 1 of 4 • Welcome',
    title: 'Welcome, Royal Quartermaster!',
    body: 'The Sultan has appointed you to the Diwan-i-Arz—the Royal Supply & Logistics Office on the northwestern Indus frontier. Your desk holds a three-beam equilibrium scale that tracks the health of the realm.',
    calloutTitle: 'Your Goal',
    calloutText: 'Keep all three balance beams inside the green-and-gold Equilibrium Zone (30–70) each season to protect Realm Stability and earn Imperial Promotions.',
    realWorld: 'Real-World Connection: Just like a city or family budget, keeping every need in balance matters more than maxing out just one.',
  },
  {
    eyebrow: 'Step 2 of 4 • The Three Pillars',
    title: 'Three Interconnected Beams',
    body: '1. Urban Food Affordability — keeps city grain markets fair for both families and farmers.\n2. Provincial Tax Collection — collects iqta land-revenue grants without triggering unrest.\n3. Cavalry Supply — equips Indus frontier garrisons without draining the treasury.',
    calloutTitle: 'Why Too High Also Hurts',
    calloutText: 'If a beam drops below 30 (shortage) OR rises above 70 (overextension/price crash), the scale tips into warning red and Realm Stability falls!',
    realWorld: 'Real-World Connection: Extreme price ceilings hurt farmers, extreme taxes spark protests, and excessive military spending strains public funds.',
  },
  {
    eyebrow: 'Step 3 of 4 • Placing Weights',
    title: 'Weights & Cross-Beam Ripples',
    body: 'Look at the Brass Weight Tray at the bottom of your desk. Drag any weight onto a beam’s + Boost pan (right) or − Ease pan (left)—or tap a weight to select it, then tap a pan! Tap any placed weight on a pan to return it.',
    calloutTitle: 'Everything Is Connected',
    calloutText: 'Notice the brass rods linking the beams: adding a Cavalry Crate boosts Cavalry Supply (+20), but ripples into Tax (−8) and Food (−6). Watch the live preview numbers before you drop!',
    realWorld: 'Real-World Connection: Economists call these trade-offs "opportunity costs"—choosing one priority always affects others.',
  },
  {
    eyebrow: 'Step 4 of 4 • Seasons & Decrees',
    title: 'End Season, Events & Decrees',
    body: 'Once all three beams sit safely in the green Equilibrium Zone (30–70), press End Season. Each new season brings a Frontier Dispatch—like a Monsoon Drought, Bumper Harvest, or Raider Incursion.',
    calloutTitle: 'Tools at Your Command',
    calloutText: 'Use Royal Decrees (top bar) to spend Silver Tankas during tough crises, and open the Glossary anytime to review historical & economic terms.',
    realWorld: 'You are ready! Let’s balance Season 1 and earn your first promotion.',
  },
];
