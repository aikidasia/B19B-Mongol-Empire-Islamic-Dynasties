import { ConceptCard, ConceptId, GlossaryEntry } from '../types';

export const TUTORIAL_STEPS: Array<{
  title: string;
  desktopText: string;
  touchText: string;
}> = [
  {
    title: 'Step 1 of 3 · Dispatch Grain',
    desktopText:
      'Click Jiankang Citadel (top-left fortress) to send your first Light Skiff loaded with rice from Suzhou Paddies.',
    touchText:
      'Tap Jiankang Citadel (top-left fortress) to send your first Light Skiff loaded with rice from Suzhou Paddies.',
  },
  {
    title: 'Step 2 of 3 · Schedule a Lock Gate',
    desktopText:
      'Click the West Lock Gate on the canal to cycle its mode (Open -> Timed Cycle -> Closed). Timed Cycle safely regulates water levels!',
    touchText:
      'Tap the West Lock Gate on the canal to cycle its mode (Open -> Timed Cycle -> Closed). Timed Cycle safely regulates water levels!',
  },
  {
    title: 'Step 3 of 3 · Complete Delivery',
    desktopText:
      'Watch your barge reach the citadel! Deliveries refill city granaries and earn Silver Reserves for future shipments and emergency dredging.',
    touchText:
      'Watch your barge reach the citadel! Deliveries refill city granaries and earn Silver Reserves for future shipments and emergency dredging.',
  },
];

export const CONCEPT_CARDS: Record<ConceptId, ConceptCard> = {
  barge_tonnage: {
    id: 'barge_tonnage',
    kicker: 'Supply-Chain Concept · Tonnage',
    title: 'Barge Tonnage: Speed vs. Capacity',
    definition:
      'Tonnage measures how much cargo weight a vessel can carry safely.',
    body: 'Light Swift Skiffs carry less rice (+22%) but travel fast and float high in shallow canals. Heavy Grain Barges carry twice the grain (+45%) and earn more Silver, but move slower and need deeper, calmer water.',
    realWorld:
      'Modern logistics balances the same trade-off: express delivery vans move small packages quickly, while giant container ships carry massive loads slowly at lower cost per item.',
  },
  lock_gates: {
    id: 'lock_gates',
    kicker: 'Hydraulic Engineering · Lock Gates',
    title: 'How Canal Lock Gates Work',
    definition:
      'A Lock Gate is a gated water chamber that raises or lowers boats between different river heights.',
    body: 'Open gates let barges pass instantly in calm weather. Timed Cycle gates briefly pause barges to equalize water pressure—keeping Heavy Barges safe during floods. Closed gates halt traffic completely.',
    realWorld:
      'The Song-era Grand Canal pioneered double-gate pound locks! Today, the Panama Canal and Erie Canal use the exact same water-elevator principle to lift ships over hills.',
  },
  flood_surge: {
    id: 'flood_surge',
    kicker: 'Seasonal Weather · Flood Management',
    title: 'Summer Monsoon Flood Surge',
    definition:
      'A Flood Surge occurs when heavy seasonal rains swell rivers, creating fast, turbulent currents.',
    body: 'Switch your Lock Gates to TIMED CYCLE during Summer Flood! If a Heavy Grain Barge enters a wide-open lock during a flood surge, rushing water damages its hull and slows its delivery.',
    realWorld:
      'River engineers today monitor rainfall gauges and adjust floodgates and spillways in advance so cargo ships and riverside towns stay protected during storms.',
  },
  emergency_dredging: {
    id: 'emergency_dredging',
    kicker: 'Contingency Budgeting · Dredging',
    title: 'Canal Blockage & Emergency Dredging',
    definition:
      'Dredging means scooping mud, silt, and driftwood off a canal bed so boats can pass again.',
    body: 'A canal segment is blocked! You face a classic budget trade-off: spend 40 Silver Reserves to dredge the direct canal immediately, or save your Silver and let barges take the longer Huaiyin Crossing bypass.',
    realWorld:
      'Keeping an emergency reserve fund—for ports, cities, or family budgets—lets you solve sudden disruptions quickly instead of facing costly delays.',
  },
  low_water_bottlenecks: {
    id: 'low_water_bottlenecks',
    kicker: 'Operations Planning · Draft & Bottlenecks',
    title: 'Autumn Low Water & Bottlenecks',
    definition:
      'Draft is how deep a boat hull sits below the waterline. A Bottleneck is a narrow point that slows down the whole supply line.',
    body: 'In Autumn, river levels drop. Heavy Barges have a deep draft and scrape slowly through shallow canals. Dispatch Light Swift Skiffs for urgent cities, and keep lock queues clear to avoid bottlenecks!',
    realWorld:
      'During droughts on the Mississippi or Rhine rivers, shipping companies load barges lighter so they float higher and avoid getting stuck on sandbars.',
  },
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Granary',
    definition:
      'A fortified storehouse for grain. Each northern Yangtze city relies on its granary meter—if any drops to 0%, the defense line fails.',
  },
  {
    term: 'Tonnage',
    definition:
      'The cargo capacity of a vessel. Higher tonnage delivers more rice per trip but requires deeper water and calmer currents.',
  },
  {
    term: 'Lock Gate',
    definition:
      'A gated canal chamber acting like a water elevator. Open = instant pass; Timed Cycle = safe flood regulation; Closed = halt traffic.',
  },
  {
    term: 'Siltation',
    definition:
      'Mud, sand, and debris carried by river currents that settle on the canal floor and can block passing barges.',
  },
  {
    term: 'Dredging',
    definition:
      'Clearing settled silt and flood debris from a canal bed. Costs 40 Silver Reserves to quickly restore a blocked route.',
  },
  {
    term: 'Draft',
    definition:
      'How deep a barge hull sinks beneath the water surface. Light Skiffs have a shallow draft and stay fast in Autumn Low Water.',
  },
  {
    term: 'Bottleneck',
    definition:
      'A chokepoint—such as a closed lock or blocked canal—where traffic backs up and slows deliveries across the entire network.',
  },
  {
    term: 'Contingency Budget',
    definition:
      'Silver Reserves kept on hand for unexpected emergencies like sudden flood siltation, rather than spending every coin immediately.',
  },
];
