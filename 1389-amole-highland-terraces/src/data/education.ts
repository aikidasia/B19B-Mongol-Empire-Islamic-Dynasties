import type {
  ConceptWizard,
  CropType,
  ElevationZone,
  GlossaryEntry,
  SeasonId,
  TollLevel,
  TutorialStep,
} from '../types';

export interface CropInfo {
  id: CropType;
  name: string;
  idealZone: ElevationZone;
  seedCost: number;
  growSeconds: number;
  basePrice: number;
  granaryValue: number; // food units if stored in granary
  spriteFrame: number; // 1=coffee, 2=teff, 3=barley
  summary: string;
  monsoonNote: string;
}

export const CROPS: Record<CropType, CropInfo> = {
  coffee: {
    id: 'coffee',
    name: 'Highland Coffee',
    idealZone: 'valley',
    seedCost: 8,
    growSeconds: 18,
    basePrice: 22,
    granaryValue: 0,
    spriteFrame: 1,
    summary: 'High trade value in amole! Thrives on warm Lower Valley slopes.',
    monsoonNote: 'Sensitive to heavy Kiremt flooding in low valleys.',
  },
  teff: {
    id: 'teff',
    name: 'Golden Teff',
    idealZone: 'terrace',
    seedCost: 5,
    growSeconds: 14,
    basePrice: 13,
    granaryValue: 18,
    spriteFrame: 2,
    summary: 'Nutritious highland staple grain. Feeds the Granary or sells well.',
    monsoonNote: 'Grows steadily on Mid-Terraces with good drainage.',
  },
  barley: {
    id: 'barley',
    name: 'Highland Barley',
    idealZone: 'plateau',
    seedCost: 5,
    growSeconds: 13,
    basePrice: 11,
    granaryValue: 16,
    spriteFrame: 3,
    summary: 'Hardy cool-climate grain. Flourishes on the High Plateau even in storms.',
    monsoonNote: 'Loves cool Kiremt monsoon moisture (+25% bonus!).',
  },
};

export const ZONE_INFO: Record<
  ElevationZone,
  { name: string; altitude: string; idealCrop: CropType; climate: string }
> = {
  valley: {
    name: 'Lower Valley',
    altitude: '1,600m – 1,900m',
    idealCrop: 'coffee',
    climate: 'Warm, river-fed slopes ideal for Coffee.',
  },
  terrace: {
    name: 'Mid-Terrace',
    altitude: '1,900m – 2,400m',
    idealCrop: 'teff',
    climate: 'Mild sunlit stone terraces ideal for Golden Teff.',
  },
  plateau: {
    name: 'High Plateau',
    altitude: '2,400m – 3,000m',
    idealCrop: 'barley',
    climate: 'Cool, breezy tableland ideal for hardy Barley.',
  },
};

export interface SeasonInfo {
  id: SeasonId;
  name: string;
  shortName: string;
  weather: string;
  cropEffects: string;
  priceMultiplier: Record<CropType, number>;
}

export const SEASONS: SeasonInfo[] = [
  {
    id: 'bega',
    name: 'Bega (Dry Harvest)',
    shortName: 'Bega',
    weather: 'Warm dry skies & busy caravan roads.',
    cropEffects: 'Normal growth; steady caravan traffic.',
    priceMultiplier: { coffee: 1.0, teff: 1.0, barley: 1.0 },
  },
  {
    id: 'belg',
    name: 'Belg (Spring Rains)',
    shortName: 'Belg',
    weather: 'Gentle showers nourish terraced soil.',
    cropEffects: '+15% growth speed across all terraces.',
    priceMultiplier: { coffee: 1.15, teff: 1.0, barley: 0.95 },
  },
  {
    id: 'kiremt',
    name: 'Kiremt (Monsoon)',
    shortName: 'Kiremt',
    weather: 'Heavy highland rains & mist.',
    cropEffects: 'Barley thrives (+25%); Lower Valley Coffee slows unless Archive Lv.3.',
    priceMultiplier: { coffee: 1.25, teff: 1.15, barley: 0.9 },
  },
  {
    id: 'tseday',
    name: 'Tseday (Blossom)',
    shortName: 'Tseday',
    weather: 'Bright skies & lively Market Jubilees.',
    cropEffects: 'High caravan demand & Market Jubilee bonuses!',
    priceMultiplier: { coffee: 1.1, teff: 1.2, barley: 1.15 },
  },
];

export const TOLL_CONFIG: Record<
  TollLevel,
  { label: string; fee: number; caravanInterval: number; stabilityDelta: number; desc: string }
> = {
  low: {
    label: 'Low Toll (4 Amole)',
    fee: 4,
    caravanInterval: 10.5,
    stabilityDelta: 1,
    desc: 'Attracts frequent caravans & boosts merchant goodwill.',
  },
  fair: {
    label: 'Fair Toll (8 Amole)',
    fee: 8,
    caravanInterval: 14,
    stabilityDelta: 0,
    desc: 'Balanced pass revenue and steady trade flow.',
  },
  high: {
    label: 'High Toll (14 Amole)',
    fee: 14,
    caravanInterval: 20,
    stabilityDelta: -2,
    desc: 'High fee per caravan, but fewer merchants choose this pass.',
  },
};

export const ARCHIVE_TIERS = [
  {
    tier: 0,
    name: 'Carved Sanctuary (Base)',
    cost: 0,
    benefit: 'Preserves basic provincial records.',
  },
  {
    tier: 1,
    name: 'Weather Scriptorium',
    cost: 35,
    benefit: 'Unlocks Seasonal Weather & Monsoon Forecast in the top bar.',
  },
  {
    tier: 2,
    name: 'Trade Ledger Vault',
    cost: 65,
    benefit: 'Unlocks Market Price Trends & raises Province Stability (+12%).',
  },
  {
    tier: 3,
    name: 'Royal Highland Almanac',
    cost: 100,
    benefit: 'Cuts monsoon crop damage by 50%, expands Granary (+40), & +250 Score!',
  },
];

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    index: 0,
    title: 'Welcome, Highland Steward!',
    body: 'Your highland province spans three elevation zones: Lower Valley (Coffee), Mid-Terrace (Teff), and High Plateau (Barley). Tap any stone terrace plot on the map to plant a crop that matches its elevation!',
    actionHint: 'Tap a terrace plot and plant a crop (or click Next).',
    highlightTarget: 'plot',
  },
  {
    index: 1,
    title: 'Protect Your Granary Reserve',
    body: 'Every season, your settlement eats grain from the circular Granary Storehouse. Keeping at least 30% in reserve (your Reserve Ratio) protects families during sudden monsoons or trade delays.',
    actionHint: 'Tap the Granary button or building to inspect reserves.',
    highlightTarget: 'granary',
  },
  {
    index: 2,
    title: 'Amole Currency & Pass Tolls',
    body: 'Caravans cross your Stone-Arch Pass carrying rectangular salt bars called amole—historical Ethiopian highland currency. Set fair pass tolls and sell surplus Coffee, Teff, or Barley for amole!',
    actionHint: 'Tap the Stone-Arch Pass or Trade & Tolls to set tolls.',
    highlightTarget: 'pass',
  },
  {
    index: 3,
    title: 'Preserve the Monastic Archive',
    body: 'Invest amole at the red Rock-Hewn Archive on the High Plateau to copy manuscripts. Higher Archive tiers unlock real weather forecasts and market price trends. Thrive across 3 full years to win!',
    actionHint: 'You are ready! Click Finish to steward freely.',
    highlightTarget: 'archive',
  },
];

export const CONCEPT_WIZARDS: Record<string, ConceptWizard> = {
  first_caravan: {
    id: 'first_caravan',
    eyebrow: 'New System: Highland Trade',
    title: 'First Caravan at the Stone-Arch Pass!',
    body: 'A highland merchant caravan has crossed your Stone-Arch Pass and paid a toll in amole (salt bars). You can adjust your pass toll rate anytime—lower tolls bring more caravans, while high tolls earn more per trip but discourage traffic.',
    vocabTerm: 'Amole (Salt-Bar Currency)',
    vocabDef: 'Standardized bars of rock salt mined in the Danakil lowlands and used across the Ethiopian highlands as reliable money for centuries.',
    realWorldTip: 'Real-world economics: Tolls and taxes balance revenue per customer against how many customers choose to visit!',
  },
  first_monsoon: {
    id: 'first_monsoon',
    eyebrow: 'Weather Shift: Kiremt Monsoon',
    title: 'The Highland Monsoon Has Arrived!',
    body: 'Kiremt brings heavy rains and cool mist. High Plateau Barley loves the extra moisture (+25% yield), while Lower Valley Coffee can slow down in waterlogged soil. Make sure your Granary has enough grain stored!',
    vocabTerm: 'Elevation Microclimate',
    vocabDef: 'A local weather zone shaped by altitude. In mountains, valleys stay warm while high plateaus stay cool, letting farmers grow different crops just miles apart.',
    realWorldTip: 'Real-world farming: Diversifying crops across elevations reduces the risk of losing an entire harvest to one storm.',
  },
  first_archive: {
    id: 'first_archive',
    eyebrow: 'Knowledge Unlocked',
    title: 'Monastic Archive Preserved!',
    body: 'Scribes at your rock-hewn archive have preserved agricultural almanacs and trade records. You can now see upcoming seasonal forecasts and plan planting before weather or market prices shift!',
    vocabTerm: 'Monastic Archive',
    vocabDef: 'Stone-carved highland sanctuaries where scholars carefully copied manuscripts on history, astronomy, calendars, and farming wisdom.',
    realWorldTip: 'Real-world planning: Keeping organized records and forecasts helps communities prepare before emergencies happen.',
  },
  first_jubilee: {
    id: 'first_jubilee',
    eyebrow: 'Special Event: Celebration',
    title: 'Market Jubilee in the Highlands!',
    body: 'Music and banners fill the mountain pass! Merchants from distant plateaus are celebrating and paying +50% more amole for all Coffee, Teff, and Barley. Open Trade & Tolls to sell your surplus!',
    vocabTerm: 'Market Jubilee',
    vocabDef: 'A seasonal festival and trade fair where high buyer demand temporarily raises market prices for local farmers and artisans.',
    realWorldTip: 'Real-world budgeting: Saving surplus goods until peak demand lets a business earn more without working extra hours.',
  },
  first_shortage: {
    id: 'first_shortage',
    eyebrow: 'Emergency Workflow',
    title: 'Low Granary Reserve Alert!',
    body: 'Your Granary has fallen below the 30% safe Reserve Ratio! Open the Granary Planner right away to store harvested Teff/Barley, distribute emergency rations, or buy relief grain with amole.',
    vocabTerm: 'Reserve Ratio',
    vocabDef: 'The percentage of your storage kept set aside as a safety cushion for emergencies instead of being spent or sold right away.',
    realWorldTip: 'Real-world finance: Families, cities, and banks all keep emergency reserves so one tough season does not cause a crisis.',
  },
  first_disruption: {
    id: 'first_disruption',
    eyebrow: 'Logistics Disruption',
    title: 'Highland Pass Rockslide!',
    body: 'Loose sandstone has partially blocked the caravan pass, slowing trade and toll income. You can spend 15 amole at the Stone-Arch Pass (or Trade & Tolls) to clear the trail immediately, or wait for crews to clear it.',
    vocabTerm: 'Supply Chain Bottleneck',
    vocabDef: 'A single narrow point—like a mountain pass or bridge—where a blockage slows down deliveries for an entire region.',
    realWorldTip: 'Real-world logistics: Investing a small amount in infrastructure repairs quickly pays back through restored trade.',
  },
};

export const GLOSSARY_TERMS: GlossaryEntry[] = [
  {
    term: 'Amole (Salt-Bar Currency)',
    plainDefinition: 'Cut rectangular bars of rock salt used as everyday currency in the Ethiopian highlands.',
    realWorldLink: 'Like modern coins or digital currency, amole worked because everyone agreed on its value and could easily carry it.',
  },
  {
    term: 'Terrace Farming',
    plainDefinition: 'Carving flat, stone-walled steps into steep mountainsides so rainwater soaks in instead of washing soil away.',
    realWorldLink: 'Used across the Ethiopian highlands, Andes, and Asia to prevent erosion and farm steep hills sustainably.',
  },
  {
    term: 'Teff',
    plainDefinition: 'A tiny, nutrient-rich ancient grain native to the Ethiopian highlands, used to make injera flatbread.',
    realWorldLink: 'Teff thrives in mid-elevation climates and stores well in granaries for months without spoiling.',
  },
  {
    term: 'Elevation Microclimate',
    plainDefinition: 'How height above sea level changes temperature and rainfall—warm valleys grow Coffee while cool high plateaus grow Barley.',
    realWorldLink: 'Geographers study elevation zones to understand why mountain regions have diverse ecosystems and farms.',
  },
  {
    term: 'Monastic Archive',
    plainDefinition: 'Rock-hewn highland sanctuaries that preserved parchment manuscripts, calendars, and regional history.',
    realWorldLink: 'Similar to modern libraries and weather bureaus, preserving data helps future generations make smarter choices.',
  },
  {
    term: 'Reserve Ratio',
    plainDefinition: 'The share of grain or savings kept safely in storage (target: 30%+) to handle unexpected shortages.',
    realWorldLink: 'A core practical life skill for household emergency funds, food banks, and community resilience.',
  },
  {
    term: 'Highland Pass Toll',
    plainDefinition: 'A small fee paid by passing caravans to maintain safe mountain roads and stone-arch checkpoints.',
    realWorldLink: 'Similar to highway or bridge tolls that fund road upkeep—set too high, travelers look for another route!',
  },
  {
    term: 'Kiremt Monsoon',
    plainDefinition: 'The major summer rainy season in the Ethiopian highlands that fills rivers and nourishes high-elevation grains.',
    realWorldLink: 'Understanding seasonal weather cycles helps farmers decide what to plant and when to harvest.',
  },
  {
    term: 'Provincial Ledger',
    plainDefinition: 'An organized written record of every amole earned (income) and spent (expenses) to track net balance.',
    realWorldLink: 'The foundation of personal budgeting and accounting—knowing where money comes from and where it goes.',
  },
];
