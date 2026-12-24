import type { ConceptKey, CurrencyInfo } from '../types';

export const CURRENCIES: Record<'LT' | 'GR' | 'VG' | 'PD', CurrencyInfo> = {
  LT: {
    code: 'LT',
    name: 'Livre Tournois',
    shortName: 'Livres (LT)',
    region: 'Champagne Fair Standard',
    symbol: '₶',
    accentColor: '#9c6b1f',
  },
  GR: {
    code: 'GR',
    name: 'Flemish Groot',
    shortName: 'Groot (GR)',
    region: 'Bruges & Ghent',
    symbol: 'gr',
    accentColor: '#2c5b84',
  },
  VG: {
    code: 'VG',
    name: 'Venetian Grosso',
    shortName: 'Grosso (VG)',
    region: 'Venice & Italy',
    symbol: 'vg',
    accentColor: '#8d2a2a',
  },
  PD: {
    code: 'PD',
    name: 'Provins Denier',
    shortName: 'Denier (PD)',
    region: 'Local Champagne',
    symbol: 'd',
    accentColor: '#4c6b3c',
  },
};

export interface TutorialStep {
  title: string;
  body: string;
  realWorldTip: string;
  targetSelector?: string;
  tab?: 'bills' | 'contracts' | 'settlement';
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Welcome, Master of Accounts!',
    body: 'It is 1396. Merchants from Flanders, Italy, and France meet at the six Champagne Fairs to trade wool and spices. Your job is to check their paperwork, settle debts fairly, and keep heavy silver chests off the dangerous roads.',
    realWorldTip: 'Just like modern banks and clearinghouses, medieval fairs made long-distance trade safer and faster.',
  },
  {
    title: 'Step 1: Read a Bill of Exchange',
    body: 'In the "Bills of Exchange" tab, each card is a written promise to pay in a foreign silver coin (like Flemish Groot or Venetian Grosso). Check two things: is the guild wax seal intact, and does the merchant\'s math match the Fair\'s exchange rate?',
    realWorldTip: 'A Bill of Exchange was the ancestor of modern checks and bank wire transfers.',
    targetSelector: '#tab-btn-bills',
    tab: 'bills',
  },
  {
    title: 'Step 2: Use the Silver Conversion Dial',
    body: 'Click "Load in Dial" on any bill (or spin the brass dial yourself) to convert foreign silver coins into the Fair\'s standard unit: Livre Tournois (LT). If the claimed LT matches the dial and the seal is intact, Clear it. If the math is wrong or the seal is broken, Flag it!',
    realWorldTip: 'Formula: Foreign Coins ÷ Exchange Rate = Livre Tournois (LT).',
    targetSelector: '#currency-dial-panel',
    tab: 'bills',
  },
  {
    title: 'Step 3: Enforce Guild Contracts',
    body: 'Switch to "Contracts & Shipments" to inspect Flemish wool bales and Italian spice chests. Check the arrival day against the deadline, verify the cargo quality, and check the seal. Approve honest deliveries, or send broken promises to the Merchant Court!',
    realWorldTip: 'Fair courts protected buyers and sellers so merchants trusted strangers from faraway cities.',
    targetSelector: '#tab-btn-contracts',
    tab: 'contracts',
  },
  {
    title: 'Step 4: Net Balances & Save Coin Chests',
    body: 'Finally, open "Settlement & Clearing". Instead of hauling heavy silver chests across Europe, click Netting Offsets to cancel out overlapping debts (for example, if Bruges owes Venice and Venice owes Troyes). Then close the Fair to advance to the next city!',
    realWorldTip: 'Click "Fair Guide" in the top bar anytime to look up terms in plain English.',
    targetSelector: '#tab-btn-settlement',
    tab: 'settlement',
  },
];

export interface ConceptExplanation {
  key: ConceptKey;
  badge: string;
  title: string;
  summary: string;
  howToPlay: string;
  realWorldLink: string;
}

export const CONCEPT_EXPLANATIONS: Record<ConceptKey, ConceptExplanation> = {
  bills_of_exchange: {
    key: 'bills_of_exchange',
    badge: 'New Concept',
    title: 'What Is a Bill of Exchange?',
    summary:
      'Carrying heavy chests of silver coins across medieval Europe risked bandits and muddy roads. Instead, merchants wrote a signed "Bill of Exchange"—a promise that a partner banker at the Fair would pay the debt.',
    howToPlay:
      'Use the Brass Conversion Dial to check if the bill\'s claimed Livre Tournois (LT) matches the Fair\'s official rate, and verify the crimson wax seal is intact.',
    realWorldLink:
      'Real-World Link: Bills of Exchange evolved into modern bank checks, debit transfers, and international wire payments.',
  },
  exchange_rates: {
    key: 'exchange_rates',
    badge: 'Market Shift',
    title: 'Why Do Exchange Rates Shift?',
    summary:
      'Every medieval city minted its own silver coins with slightly different weight and purity. When lots of merchants arrive needing Venetian Grosso or Flemish Groot, that coin\'s value rises or falls compared to the Livre Tournois.',
    howToPlay:
      'Check the new Fair Exchange Rate Board at the top of the Dial each round—rates change between fairs!',
    realWorldLink:
      'Real-World Link: Today\'s foreign exchange (FX) markets work the same way when travelers swap dollars, euros, or yen.',
  },
  merchant_court: {
    key: 'merchant_court',
    badge: 'Guild Law',
    title: 'The Merchant Court (Lex Mercatoria)',
    summary:
      'The Champagne Fairs had their own fast, fair judges called Wardens of the Fair. If a guild delivered late, swapped in damaged wool, or forged a wax seal, the Merchant Court ordered a fair refund or fine.',
    howToPlay:
      'In the Contracts tab, compare Arrived Day vs. Deadline, Delivered Quality vs. Required Quality, and Seal status. Click "Enforce in Court" whenever a contract is breached.',
    realWorldLink:
      'Real-World Link: Modern contract law, warranties, and commercial arbitration grew directly out of medieval Merchant Courts.',
  },
  netting_balances: {
    key: 'netting_balances',
    badge: 'Clearinghouse Magic',
    title: 'Netting Balances Without Hauling Coins',
    summary:
      'Suppose Bruges owes Venice 60 LT, and Venice owes Troyes 60 LT. Instead of shipping two heavy silver wagons, the Fair Master cancels the middle leg so Bruges simply pays Troyes 60 LT—cutting coin transport in half!',
    howToPlay:
      'In the Settlement tab, click each highlighted Netting Offset button to cancel opposing debts and rack up Coin Chests Saved before closing the Fair.',
    realWorldLink:
      'Real-World Link: Modern central banks and credit card networks use "net settlement" every night to clear billions of transactions with minimal cash movement.',
  },
  guild_credit: {
    key: 'guild_credit',
    badge: 'Advanced Finance',
    title: 'Guild Credit & Fair-to-Fair Rollovers',
    summary:
      'Because the Champagne Fairs rotated six times a year, trusted guilds didn\'t even have to settle every last coin at one fair—they could roll a verified balance forward on credit to the next fair!',
    howToPlay:
      'Keep your Guild Trust high (75%+) to unlock extra Treasury bonuses from trusted guild credit settlements during the final fairs.',
    realWorldLink:
      'Real-World Link: Reliable repayment builds a strong credit reputation, just like business credit lines and credit scores today.',
  },
};

export interface GlossaryEntry {
  term: string;
  category: 'Currency' | 'Clearinghouse' | 'Law & Guilds' | 'History';
  plainDefinition: string;
  example: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Champagne Fair Cycle',
    category: 'History',
    plainDefinition:
      'Six rotating international trade fairs held every year across four towns in Champagne, France (Lagny, Bar-sur-Aube, Provins, and Troyes), connecting northern wool weavers with southern spice traders.',
    example: 'A merchant could sell cloth at Lagny in January and collect payment at Troyes in July.',
  },
  {
    term: 'Bill of Exchange',
    category: 'Clearinghouse',
    plainDefinition:
      'A written, sealed payment order instructing a merchant or banker in another city to pay a set amount of money, so traders didn\'t have to carry heavy coin chests on the road.',
    example: 'Bruges Wool Guild writes a 120 Groot bill payable at Troyes as 60 Livre Tournois.',
  },
  {
    term: 'Clearinghouse',
    category: 'Clearinghouse',
    plainDefinition:
      'A central accounting desk where all buyers and sellers bring their bills at the end of a fair to compare who owes whom and settle only the leftover differences.',
    example: 'The Champagne Fair Master\'s desk cleared hundreds of accounts in the final days of each fair.',
  },
  {
    term: 'Netting (Net Balance)',
    category: 'Clearinghouse',
    plainDefinition:
      'Canceling out overlapping debts so only the remaining difference ("net balance") has to be paid in physical silver.',
    example: 'If Venice owes Ghent 50 LT and Ghent owes Venice 50 LT, netting reduces both debts to 0 LT!',
  },
  {
    term: 'Silver Standard',
    category: 'Currency',
    plainDefinition:
      'A money system where coin values are based on the weight and purity of real silver inside each coin.',
    example: 'Because silver coins varied by city, Fair Masters published official conversion rates at every fair.',
  },
  {
    term: 'Livre Tournois (LT)',
    category: 'Currency',
    plainDefinition:
      'The standard unit of account used in our Champagne Fair Ledger to compare prices from different regions on one scale.',
    example: 'All Flemish Groot, Venetian Grosso, and Provins Denier bills are converted into LT for clearing.',
  },
  {
    term: 'Flemish Groot (GR)',
    category: 'Currency',
    plainDefinition:
      'A sturdy silver coin minted in Flanders (modern Belgium), widely used by famous wool-weaving guilds in Bruges and Ghent.',
    example: 'At 2 Groot per 1 LT, a 100 Groot bill equals 50 LT.',
  },
  {
    term: 'Venetian Grosso (VG)',
    category: 'Currency',
    plainDefinition:
      'A high-purity silver coin minted by the Republic of Venice for Mediterranean spice and silk trade.',
    example: 'At 4 Grosso per 1 LT, a 240 Grosso bill equals 60 LT.',
  },
  {
    term: 'Provins Denier (PD)',
    category: 'Currency',
    plainDefinition:
      'A smaller local silver penny minted in Champagne, popular for everyday fair expenses and regional trade.',
    example: 'At 20 Denier per 1 LT, 600 Denier equals 30 LT.',
  },
  {
    term: 'Merchant Court',
    category: 'Law & Guilds',
    plainDefinition:
      'A fast, specialized fair court run by Fair Wardens to settle trade disputes, punish broken seals or late deliveries, and keep trade honest.',
    example: 'If saffron arrives water-damaged, the Merchant Court orders a partial refund to the buyer.',
  },
];
