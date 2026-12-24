import type { ClanId, ConceptKey, RoleId } from '../types';

export interface ClanInfo {
  id: ClanId;
  name: string;
  shortName: string;
  colorHex: string;
  colorNum: number;
  lightHex: string;
}

export const CLANS: Record<ClanId, ClanInfo> = {
  falcon: {
    id: 'falcon',
    name: 'Falcon Clan',
    shortName: 'Falcon',
    colorHex: '#B84A39',
    colorNum: 0xb84a39,
    lightHex: '#F3D6CF',
  },
  wolf: {
    id: 'wolf',
    name: 'Wolf Clan',
    shortName: 'Wolf',
    colorHex: '#2F5D7C',
    colorNum: 0x2f5d7c,
    lightHex: '#D0E0EC',
  },
  stag: {
    id: 'stag',
    name: 'Stag Clan',
    shortName: 'Stag',
    colorHex: '#3E6B48',
    colorNum: 0x3e6b48,
    lightHex: '#D5E6D8',
  },
  sun: {
    id: 'sun',
    name: 'Sun Clan',
    shortName: 'Sun',
    colorHex: '#B68228',
    colorNum: 0xb68228,
    lightHex: '#F4E5C4',
  },
};

export const CLAN_IDS: ClanId[] = ['falcon', 'wolf', 'stag', 'sun'];

export interface RoleInfo {
  id: RoleId;
  label: string;
  plural: string;
}

export const ROLES: Record<RoleId, RoleInfo> = {
  rider: { id: 'rider', label: 'Rider', plural: 'Riders' },
  archer: { id: 'archer', label: 'Archer', plural: 'Archers' },
  supply: { id: 'supply', label: 'Supply', plural: 'Supply' },
};

export const ROLE_IDS: RoleId[] = ['rider', 'archer', 'supply'];

export interface GlossaryEntry {
  key: string;
  term: string;
  tag: string;
  definition: string;
  realWorld: string;
}

export const GLOSSARY: GlossaryEntry[] = [
  {
    key: 'arban',
    term: 'Arban',
    tag: '10 People',
    definition:
      'The smallest decimal squad of 10 people from mixed clans who lived, trained, and supported one another as a single team.',
    realWorld: 'Similar to a modern classroom project group, firehouse crew, or small work squad.',
  },
  {
    key: 'jagun',
    term: 'Jagun',
    tag: '100 People (10 Arbans)',
    definition:
      'A company of 100 people formed by grouping 10 Arbans together. In this fast-paced shift, every 3 Arbans you organize promotes to a Jagun!',
    realWorld: 'Like a school grade level or a neighborhood logistics branch coordinating multiple small teams.',
  },
  {
    key: 'mingghan',
    term: 'Mingghan',
    tag: '1,000 People (10 Jaguns)',
    definition:
      'A large regiment of 1,000 people overseen by an appointed commander chosen for merit and skill rather than family birth.',
    realWorld: 'Comparable to a regional hospital network or a 1,000-person city transit department.',
  },
  {
    key: 'tumen',
    term: 'Tumen',
    tag: '10,000 People (10 Mingghans)',
    definition:
      'The grand division of 10,000 people—showing how multiplying by 10 makes huge organizations easy to count, feed, and coordinate.',
    realWorld: 'Like a national disaster-relief corps organized cleanly in powers of 10.',
  },
  {
    key: 'yassa',
    term: 'Yassa',
    tag: 'Imperial Code of Law',
    definition:
      'A shared set of written rules and merit-based standards that applied fairly across all clans so everyone followed the same playbook.',
    realWorld: 'Works like a community charter, school code of conduct, or standard operating handbook.',
  },
  {
    key: 'factionalism',
    term: 'Tribal Factionalism',
    tag: 'Rival Cliques',
    definition:
      'When too many members from one rival group cluster together and put their own clique ahead of the whole community.',
    realWorld: 'Mixing diverse backgrounds on a team builds trust and prevents "us vs. them" conflict.',
  },
  {
    key: 'horse_relay',
    term: 'Horse-Relay (Yam)',
    tag: 'Express Supply Network',
    definition:
      'A network of relay stations stocked with fresh horses, riders, and supplies so messages and aid could travel hundreds of miles rapidly.',
    realWorld: 'An early ancestor of express postal services, relay shipping hubs, and supply-chain logistics.',
  },
];

export interface TutorialStepDef {
  stepTag: string;
  title: string;
  body: string;
  prompt: string;
  vocabKeys: string[];
  /** If true, player clicks Continue instead of waiting for a gameplay action */
  manualNext?: boolean;
}

export const TUTORIAL_STEPS: TutorialStepDef[] = [
  {
    stepTag: 'Step 1 of 4',
    title: 'Welcome, Yassa Organizer',
    body: 'Your mission is to blend four rival steppe clans (Falcon, Wolf, Stag, Sun) into balanced 10-person teams called Arbans. Wooden recruit tiles slide along the ink track toward your sorting gates.',
    prompt: 'Ready? Click Continue to open your first sorting gate.',
    vocabKeys: ['arban', 'yassa'],
    manualNext: true,
  },
  {
    stepTag: 'Step 2 of 4',
    title: 'Toggle a Sorting Gate',
    body: 'Each recruit tile shows its Clan color, Role (Rider, Archer, or Supply), and an optional golden Horse-Relay seal. You can route recruits by clicking any Gate lever or Bin directly—or pressing keys 1, 2, or 3.',
    prompt: 'Action: Switch your route to Arban Beta (click Bin 2 or press key 2).',
    vocabKeys: ['arban'],
  },
  {
    stepTag: 'Step 3 of 4',
    title: 'Mix Clans to Prevent Factionalism',
    body: 'Never pack too many recruits from the same clan into one Arban! If one clan makes up too much of a squad, Tribal Factionalism sparks a dark ink flash and costs Cohesion. Spread rival clans across Arban Alpha (1) and Arban Beta (2).',
    prompt: 'Action: Route 3 recruits into your Arbans to see clan diversity in action.',
    vocabKeys: ['factionalism'],
  },
  {
    stepTag: 'Step 4 of 4',
    title: 'Horse-Relay Reserve (Bin 3)',
    body: 'Bin 3 is your Horse-Relay & Logistics Reserve. Use it both to fulfill Urgent Tribute Orders (timed requests for Riders, Archers, Supply, or Relay Horses) and as a safety lane when a clan would unbalance your Arbans.',
    prompt: 'Action: Route 1 recruit into Reserve (Bin 3 or press key 3) to begin the full shift!',
    vocabKeys: ['horse_relay'],
  },
];

export interface ConceptPopupDef {
  kicker: string;
  title: string;
  body: string;
  realWorld: string;
  vocabKeys: string[];
}

export const CONCEPT_POPUPS: Record<ConceptKey, ConceptPopupDef> = {
  factionalism: {
    kicker: 'Warning: Clan Imbalance',
    title: 'Tribal Factionalism Tension',
    body: 'One clan is starting to dominate this Arban! Putting 4 or more members of the same rival clan in one squad creates tension—and adding a 5th triggers a Factionalism Penalty that costs a Cohesion Seal. Divert repeat clans to your other Arban or Reserve!',
    realWorld:
      'Real-World Connection: Schools, sports leagues, and modern companies intentionally mix teams across departments so people collaborate across boundaries instead of forming competing cliques.',
    vocabKeys: ['factionalism', 'yassa'],
  },
  tribute: {
    kicker: 'New System: Timed Logistics',
    title: 'Urgent Horse-Relay Tribute',
    body: 'An imperial courier post needs specific roles or Relay Horses! Watch the golden banner at the top and route matching recruits into Bin 3 (Reserve). Once Bin 3 holds the requested combination, the tribute dispatches automatically for bonus Imperial Favor!',
    realWorld:
      'Real-World Connection: The steppe Horse-Relay (Yam) worked like a modern express shipping hub—matching the right resources to urgent orders on a deadline without overflowing the warehouse.',
    vocabKeys: ['horse_relay'],
  },
  jagun: {
    kicker: 'Decimal Promotion!',
    title: 'Jagun Formed (100-Scale Tier)',
    body: 'You organized 3 balanced Arbans—promoting your command to a Jagun! Historically, 10 Arbans of 10 warriors formed a Jagun of 100 (scaled to 3 Arbans here for a brisk shift). Every decimal tier makes larger groups easier to coordinate.',
    realWorld:
      'Real-World Connection: Base-10 (decimal) grouping is the same system behind our place-value math (10s, 100s, 1,000s) and large event logistics.',
    vocabKeys: ['arban', 'jagun'],
  },
  mingghan: {
    kicker: 'Shift Goal Reached!',
    title: 'Mingghan Formed (1,000-Scale Tier)',
    body: 'Outstanding work, Organizer! With 2 Jaguns united (6 balanced Arbans), you have assembled a Mingghan—historically 1,000 people organized by merit and teamwork instead of rival clan loyalties.',
    realWorld:
      'Real-World Connection: Scaling from 10 to 100 to 1,000 with consistent rules lets emergency responders and civic planners coordinate huge operations calmly.',
    vocabKeys: ['mingghan', 'tumen'],
  },
  tumen: {
    kicker: 'Grand Decimal Mastery!',
    title: 'Tumen Formed (10,000-Scale Tier)',
    body: 'You reached the legendary Tumen tier—historically 10,000 people united under one decimal matrix! Your sorting gates kept rival clans harmonious and relay stations well supplied.',
    realWorld:
      'Real-World Connection: Mastering nested tiers (10 → 100 → 1,000 → 10,000) is a foundational skill in systems thinking, accounting, and project management.',
    vocabKeys: ['tumen', 'yassa'],
  },
};
