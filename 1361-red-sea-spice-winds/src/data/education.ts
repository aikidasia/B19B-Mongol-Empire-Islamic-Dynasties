import type { ConceptId, ToolId } from '../types';

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface ConceptExplanation {
  id: ConceptId;
  kicker: string;
  title: string;
  body: string;
  vocab: string;
}

export interface TutorialStepInfo {
  step: number;
  title: string;
  body: string;
  target: 'wind' | 'dhow' | 'caravan' | 'riverboat' | 'deliver';
}

export interface LogisticsToolInfo {
  id: ToolId;
  name: string;
  shortBenefit: string;
  description: string;
}

export const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
] as const;

export const GLOSSARY_TERMS: GlossaryEntry[] = [
  {
    term: 'Maritime Factor',
    definition: 'A trusted merchant manager who coordinates ships, warehouses, and trade payments across distant ports.',
  },
  {
    term: 'Monsoon',
    definition: 'A seasonal wind that reverses direction twice a year. Sailors timed Indian Ocean and Red Sea voyages to ride these winds like a natural highway.',
  },
  {
    term: 'Dhow',
    definition: 'A fast wooden sailing ship with a triangular lateen sail, ideal for catching Red Sea and Indian Ocean monsoon winds.',
  },
  {
    term: 'Caravan',
    definition: 'A group of traders and pack camels traveling together across the desert for safety, carrying spices from Red Sea ports to the Nile.',
  },
  {
    term: 'Riverboat (Felucca)',
    definition: 'A sleek wooden Nile cargo boat that carries spices and silk north along the river current toward Cairo and Alexandria.',
  },
  {
    term: 'Customhouse',
    definition: 'An official harbor building where clerks weigh incoming goods, inspect quality, and collect trade taxes before cargo enters the market.',
  },
  {
    term: 'Tariff / Duty',
    definition: 'A government tax collected on imported or exported goods at a customhouse. Fatimid Cairo funded schools, fleets, and roads with these duties.',
  },
  {
    term: 'Jettison',
    definition: 'Deliberately tossing lower-value cargo overboard during a storm so a ship floats higher, moves faster, and saves its most precious goods.',
  },
  {
    term: 'Annual Ledger',
    definition: 'A yearly accounting record that subtracts all business expenses (charters, wages, duties, losses) from sales revenue to reveal net profit.',
  },
  {
    term: 'Cargo Manifest',
    definition: 'An official packing list detailing every spice crate and textile bale on board so warehouses and customhouses can process shipments faster.',
  },
];

export const CONCEPT_EXPLANATIONS: Record<ConceptId, ConceptExplanation> = {
  monsoon_dial: {
    id: 'monsoon_dial',
    kicker: 'Navigation & Geography',
    title: 'How the Monsoon Wind Dial Works',
    body: 'Seasonal monsoon winds reverse across the year. From April to September, Southwest Monsoon tailwinds push dhows swiftly north into Aydhab (+35% to +50% speed). From November to February, Northeast headwinds slow dhows down and raise storm risk.',
    vocab: 'Vocabulary — Monsoon: A reliable seasonal wind that shifts direction each half-year, guiding ancient maritime schedules.',
  },
  port_storage: {
    id: 'port_storage',
    kicker: 'Warehouse Logistics',
    title: 'Port Storage & Spice Spoilage',
    body: 'Your port warehouse is filling up! When spices sit stacked in hot coastal sheds above 80% capacity, dampness and heat cause spoilage. Keep cargo flowing along all three legs—Aydhab → Qus → Alexandria—to avoid bottlenecks.',
    vocab: 'Vocabulary — Bottleneck: A slow spot in a supply chain where goods pile up faster than they can be moved forward.',
  },
  storm_jettison: {
    id: 'storm_jettison',
    kicker: 'Risk Management',
    title: 'Sudden Weather Shifts & Jettisoning Cargo',
    body: 'Red Sea squalls can strike without warning. Historical captains practiced "jettison"—tossing heavier, lower-value pepper sacks overboard so the ship rode higher in the waves and saved rare cloves and silk from sinking or spoiling.',
    vocab: 'Vocabulary — Jettison: Throwing less valuable cargo overboard in an emergency to lighten a vessel and outrun danger.',
  },
  customs_duties: {
    id: 'customs_duties',
    kicker: 'Alexandria Customhouse',
    title: 'Clearing Cargo & Paying Customs Duties',
    body: 'Your first riverboat reached Alexandria! Clerks at the Fatimid Customhouse inspect the spices, collect a small percentage tariff (customs duty) for the treasury, and release the rest to Mediterranean buyers for gold ducats.',
    vocab: 'Vocabulary — Tariff (Duty): A percentage tax collected at a port customhouse when trade goods arrive.',
  },
  annual_ledger: {
    id: 'annual_ledger',
    kicker: 'Real-World Accounting',
    title: 'Balancing the Annual Ledger',
    body: 'At the end of every 12-month season, a Maritime Factor prepares an Annual Ledger. Gross sales sound big, but true success is Net Profit—what remains after subtracting dhow charters, caravan wages, Nile tolls, duties, and storm losses.',
    vocab: 'Vocabulary — Net Profit: Total money earned from sales minus every business expense and tax.',
  },
};

export const TUTORIAL_STEPS: TutorialStepInfo[] = [
  {
    step: 0,
    title: 'Step 1: Read the Monsoon Wind Dial',
    body: 'Tap the brass Monsoon Dial on the right to check wind direction and learn when dhows sail fastest.',
    target: 'wind',
  },
  {
    step: 1,
    title: 'Step 2: Schedule a Monsoon Dhow',
    body: 'Tap "Schedule Dhow" (or Aydhab port) to bring Indian Ocean spices & textiles up the Red Sea.',
    target: 'dhow',
  },
  {
    step: 2,
    title: 'Step 3: Dispatch a Camel Caravan',
    body: 'Once spices land at Aydhab, tap "Send Caravan" to carry them across the Eastern Desert to Qus.',
    target: 'caravan',
  },
  {
    step: 3,
    title: 'Step 4: Launch a Nile Riverboat',
    body: 'When your caravan reaches Qus, tap "Launch Riverboat" to sail down the Nile to Alexandria.',
    target: 'riverboat',
  },
  {
    step: 4,
    title: 'Step 5: Clear Customs & Earn Ducats!',
    body: 'Watch your riverboat dock at Alexandria Customhouse to collect gold ducats. Keep all 3 legs flowing until December!',
    target: 'deliver',
  },
];

export const LOGISTICS_TOOLS: Record<ToolId, LogisticsToolInfo> = {
  manifest: {
    id: 'manifest',
    name: 'Standardized Cargo Manifest',
    shortBenefit: '+15% Caravan Capacity',
    description: 'Real-world merchants logged every crate on a written manifest, speeding up desert loading and raising caravan capacity from 40 to 46 units.',
  },
  customs_seal: {
    id: 'customs_seal',
    name: 'Customs Pre-Clearance Seal',
    shortBenefit: 'Tariff 15% → 10%',
    description: 'Pre-sealed customs paperwork lets Alexandria clerks verify your riverboats faster, lowering customs duties from 15% to 10%.',
  },
  almanac: {
    id: 'almanac',
    name: 'Red Sea Monsoon Almanac',
    shortBenefit: '1-Month Wind Forecast',
    description: 'Recorded wind charts from veteran captains add a next-month wind and storm risk forecast directly beneath your Monsoon Dial.',
  },
};
