import {
  ConceptWizard,
  RouteNode,
  TimelinePhaseInfo,
  TutorialStep,
  VocabEntry,
} from '../types';

export const ROUTE_NODES: RouteNode[] = [
  {
    id: 'cairo',
    index: 0,
    name: 'Cairo (Salihiyya Camp)',
    shortName: 'Cairo',
    regionLabel: 'Nile Delta Muster',
    u: 0.165,
    v: 0.72,
    pastureCapacity: 95,
    pastureLabel: 'Rich Nile Pastures',
    hasTreatyCheckpoint: false,
    historicalNote:
      'Sultan Qutuz and commander Baibars muster Mamluk heavy cavalry and supply trains along the Nile Delta edge.',
    realWorldConcept:
      'Pre-staging: Gather supplies and verify team readiness before entering a resource-scarce stretch.',
  },
  {
    id: 'sinai',
    index: 1,
    name: 'Sinai Crossing',
    shortName: 'Sinai',
    regionLabel: 'Arid Desert Corridor',
    u: 0.405,
    v: 0.615,
    pastureCapacity: 35,
    pastureLabel: 'Scarce Desert Wells',
    hasTreatyCheckpoint: false,
    historicalNote:
      'Sparse wells and thin scrub grass make Sinai a severe bottleneck for thousands of warhorses. Do not linger!',
    realWorldConcept:
      'Supply-Chain Bottleneck: Moving quickly through low-capacity zones prevents costly resource drain.',
  },
  {
    id: 'gaza',
    index: 2,
    name: 'Gaza Outpost',
    shortName: 'Gaza',
    regionLabel: 'Levantine Gateway',
    u: 0.615,
    v: 0.515,
    pastureCapacity: 68,
    pastureLabel: 'Coastal Scrub & Wells',
    hasTreatyCheckpoint: true,
    crusaderEnclaveName: 'Southern Coastal Watch',
    historicalNote:
      'Baibars drives off Mongol forward scouts at Gaza. Nearby Crusader coastal garrisons watch nervously.',
    realWorldConcept:
      'Early Stakeholder Alignment: Communicate early with neutral neighbors to prevent misunderstandings.',
  },
  {
    id: 'coast',
    index: 3,
    name: 'Coastal Corridor (Acre)',
    shortName: 'Acre Coast',
    regionLabel: 'Crusader Enclave Border',
    u: 0.648,
    v: 0.365,
    pastureCapacity: 82,
    pastureLabel: 'Fertile Coastal Plains',
    hasTreatyCheckpoint: true,
    crusaderEnclaveName: 'Kingdom of Acre',
    historicalNote:
      'Crusader leaders in Acre grant safe passage and sell provisions—if Mamluk treaties and reserve guards keep trust high.',
    realWorldConcept:
      'Risk Mitigation & Trade-Offs: Combine diplomatic agreements with backup safeguards to keep routes open.',
  },
  {
    id: 'ain_jalut',
    index: 4,
    name: 'Ain Jalut Valley',
    shortName: 'Ain Jalut',
    regionLabel: 'Spring of Goliath Ambush',
    u: 0.742,
    v: 0.255,
    pastureCapacity: 92,
    pastureLabel: 'Lush Spring Meadows',
    hasTreatyCheckpoint: false,
    historicalNote:
      'Well-watered hills surround a narrow valley—perfect for Baibars’ feigned retreat and Qutuz’s hidden counter-ambush.',
    realWorldConcept:
      'Project Timing & Execution: Strong preparation creates a wider margin for success at the decisive moment.',
  },
];

export const MONGOL_APPROACH_POINTS = [
  { u: 0.885, v: 0.225, label: 'Damascus Base' },
  { u: 0.855, v: 0.232, label: 'Golan Plateau' },
  { u: 0.822, v: 0.238, label: 'Jordan Crossing' },
  { u: 0.792, v: 0.246, label: 'Beisan Valley' },
  { u: 0.768, v: 0.252, label: 'Ain Jalut Rim' },
];

export const CRUSADER_ENCLAVE_POS = { u: 0.595, v: 0.275 };

export const TIMELINE_PHASES: TimelinePhaseInfo[] = [
  {
    phase: 1,
    dateLabel: 'Late Jul',
    title: 'Cairo Muster',
    summary: 'Qutuz and Baibars inspect horse herds and water skins before crossing Sinai.',
  },
  {
    phase: 2,
    dateLabel: 'Early Aug',
    title: 'Sinai Push',
    summary: 'Cross the arid Sinai wells swiftly before horse pasture reserves run dry.',
  },
  {
    phase: 3,
    dateLabel: 'Mid Aug',
    title: 'Gaza Scouts',
    summary: 'Baibars’ vanguard clashes with Mongol scouts near Gaza; coastal diplomacy begins.',
  },
  {
    phase: 4,
    dateLabel: 'Late Aug',
    title: 'Acre Envoys',
    summary: 'Negotiate safe passage and trade concessions with Crusader leaders at Acre.',
  },
  {
    phase: 5,
    dateLabel: 'Aug 28',
    title: 'Coastal Flank',
    summary: 'Station reserve garrisons to deter sudden coastal raids while moving north.',
  },
  {
    phase: 6,
    dateLabel: 'Sep 1',
    title: 'Galilee Staging',
    summary: 'Reach Ain Jalut meadows early to rest horses and hide Qutuz’s main army in the hills.',
  },
  {
    phase: 7,
    dateLabel: 'Sep 3',
    title: 'Ain Jalut Dawn',
    summary: 'Kitbuqa’s Mongol vanguard approaches the valley. Spring Baibars’ feigned retreat!',
  },
  {
    phase: 8,
    dateLabel: 'Sep 4',
    title: 'Final Window',
    summary: 'Last chance to engage at Ain Jalut before Mongol forces control the high ground.',
  },
];

export const VOCAB_GLOSSARY: Record<string, VocabEntry> = {
  logistics: {
    id: 'logistics',
    term: 'Logistics',
    plainDefinition:
      'The careful planning of how people, animals, food, and supplies move from one place to another on time.',
    realWorldLink:
      'Real-World Link: Delivery networks, school field trips, and emergency relief all rely on logistics to avoid running out of essentials.',
  },
  forage: {
    id: 'forage',
    term: 'Forage / Pasture',
    plainDefinition:
      'Grass, grain, and water that horses eat along a journey. Thousands of cavalry horses quickly eat all the grass in a dry desert area.',
    realWorldLink:
      'Real-World Link: Like charging stations on a road trip or battery limits—if you stop too long where resources are low, you fall behind.',
  },
  readiness: {
    id: 'readiness',
    term: 'Cavalry Readiness',
    plainDefinition:
      'How rested, fed, and organized the mounted soldiers and their horses are for battle or marching.',
    realWorldLink:
      'Real-World Link: Just like pacing yourself before a big game or exam—rushing without rest lowers performance when it counts.',
  },
  neutrality: {
    id: 'neutrality',
    term: 'Neutrality Treaty',
    plainDefinition:
      'A formal agreement where a neighboring group promises not to attack you—and may even let you pass peacefully—as long as both sides respect the rules.',
    realWorldLink:
      'Real-World Link: Stakeholder agreements in business or community projects keep neighbors cooperative instead of blocking your path.',
  },
  vanguard: {
    id: 'vanguard',
    term: 'Vanguard',
    plainDefinition:
      'The fast, leading scout group riding ahead of the main army to spot danger, clear paths, and test the enemy.',
    realWorldLink:
      'Real-World Link: An advance team that checks weather, traffic, or venue setup before the main group arrives.',
  },
  garrison: {
    id: 'garrison',
    term: 'Reserve Garrison',
    plainDefinition:
      'A small, disciplined backup guard unit left at a checkpoint to keep peace, protect supply roads, and deter surprise attacks.',
    realWorldLink:
      'Real-World Link: Risk mitigation—keeping backup staff or safety buffers at key checkpoints prevents one surprise from ruining the whole plan.',
  },
  concession: {
    id: 'concession',
    term: 'Trade Concession',
    plainDefinition:
      'A mutually helpful deal where both sides trade goods or access—here, Mamluk envoys buy grain and horse feed from Acre’s coastal markets.',
    realWorldLink:
      'Real-World Link: Win-win negotiation—finding a deal where both partners benefit instead of fighting.',
  },
  feigned_retreat: {
    id: 'feigned_retreat',
    term: 'Feigned Retreat',
    plainDefinition:
      'A clever tactic where the vanguard pretends to pull back so the chasing opponent rides straight into a planned valley ambush.',
    realWorldLink:
      'Real-World Link: Strategic timing—knowing when to hold back and when to commit your main effort.',
  },
  staging: {
    id: 'staging',
    term: 'Staging',
    plainDefinition:
      'Organizing supplies, units, and rest stops in planned steps along a route before reaching the final destination.',
    realWorldLink:
      'Real-World Link: Breaking a big project into milestones so each phase prepares you for the next.',
  },
};

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    eyebrow: 'Tutorial 1 of 4 • Mission Briefing',
    title: 'Coordinate the 1260 Ain Jalut Campaign',
    body: 'You are the Mamluk Campaign Planner guiding Sultan Qutuz and vanguard commander Baibars from Cairo to Ain Jalut Valley. Reach the valley before the Mongol vanguard claims the high ground—with rested horses and safe coastal flanks.',
    realWorldTitle: 'Real-World Skill: Project Staging',
    realWorldBody:
      'Big real-life goals work the same way: instead of rushing blindly, you plan checkpoints, pace your energy, and prepare for bottlenecks.',
  },
  {
    eyebrow: 'Tutorial 2 of 4 • Horse Pasture & Forage',
    title: 'Watch Pasture Limits Across Sinai',
    body: 'Every phase, your cavalry consumes Forage. Lush nodes (Cairo, Acre Coast, Ain Jalut) have high Pasture Capacity, while arid Sinai drains Forage fast. Use "Force Rapid March" to cross deserts quickly—but watch Cavalry Readiness!',
    realWorldTitle: 'Real-World Skill: Supply-Chain Bottlenecks',
    realWorldBody:
      'Narrow or scarce stretches in any supply chain require planning ahead so you do not run out of resources mid-journey.',
  },
  {
    eyebrow: 'Tutorial 3 of 4 • Crusader Coastal Treaties',
    title: 'Secure Neutrality & Reserve Garrisons',
    body: 'Along Gaza and the Coastal Corridor, Crusader coastal fortresses guard your flank. Use "Negotiate Treaty" to build trust, "Trade Concessions" to buy extra Forage, and "Station Garrison" to deter sudden flank attacks.',
    realWorldTitle: 'Real-World Skill: Stakeholder Negotiation',
    realWorldBody:
      'Clear communication, fair trade-offs, and backup safeguards keep neighbors cooperative during high-stakes operations.',
  },
  {
    eyebrow: 'Tutorial 4 of 4 • Timeline & Valley Ambush',
    title: 'Time the Ain Jalut Ambush',
    body: 'Use the bottom Timeline to track all 8 campaign phases and Mongol proximity. Tap any dotted green vocabulary word anytime for a plain-language definition. Once at Ain Jalut, launch Baibars’ Feigned Retreat to win!',
    realWorldTitle: 'Ready to Plan!',
    realWorldBody:
      'Tap "Start Planning" to take command at Cairo. You can inspect any map node or past timeline phase at any time.',
  },
];

export const CONCEPT_WIZARDS: Record<string, ConceptWizard> = {
  sinai_pasture: {
    id: 'sinai_pasture',
    eyebrow: 'New System • Horse Pasture Limits',
    title: 'Crossing the Sinai Bottleneck',
    body: 'Sinai has only 35% Pasture Capacity. If your army rests or lingers here, your thousands of horses will quickly eat through your Forage reserves. Marching onward—or using a Force Rapid March—gets your cavalry to greener pastures faster.',
    realWorldTitle: 'Real-World Connection: Bottleneck Management',
    realWorldBody:
      'In real logistics (like shipping or disaster response), planners move through low-supply zones quickly and restock at high-capacity hubs.',
  },
  coastal_treaty: {
    id: 'coastal_treaty',
    eyebrow: 'New System • Crusader Neutrality Treaty',
    title: 'Diplomacy Along the Coastal Corridor',
    body: 'You have reached a Crusader Treaty Checkpoint! If Neutrality falls below 35 without a Reserve Garrison stationed here, coastal raiders may ambush your flank. Negotiate Safe Passage, strike Trade Concessions for Forage, or Station a Reserve Garrison.',
    realWorldTitle: 'Real-World Connection: Risk Mitigation & Diplomacy',
    realWorldBody:
      'Real planners combine friendly agreements (diplomacy) with safety backups (garrisons) so a single surprise cannot derail a mission.',
  },
  ain_jalut_ambush: {
    id: 'ain_jalut_ambush',
    eyebrow: 'Final Phase • Ambush-Valley Timing',
    title: 'Preparing the Spring of Goliath',
    body: 'You have reached Ain Jalut Valley! Qutuz hides the main army in the green hills while Baibars’ vanguard rides forward to lure the Mongol scouts into a Feigned Retreat. Rest if you have time, then tap "Launch Ambush!" when ready.',
    realWorldTitle: 'Real-World Connection: Preparation Pays Off',
    realWorldBody:
      'Higher Cavalry Readiness and secure flanks widen your timing window in the final ambush—showing how good logistics create a bigger margin for success.',
  },
};
