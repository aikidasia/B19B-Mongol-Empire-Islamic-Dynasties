import type { AdvisorPopup, GlossaryTerm, MapEdge, MapNode } from '../types';

export const MAX_CAMPAIGN_DAYS = 42; // 6 weeks

export const MAP_NODES: MapNode[] = [
  {
    id: 'sivas',
    name: 'Sivas Staging Camp',
    shortName: 'Sivas',
    kind: 'start',
    nx: 0.86,
    ny: 0.44,
    spriteKey: 'camp_outpost',
    description: 'Eastern staging camp on the Anatolian plateau. Your expedition departs west toward Ankara.',
    corridor: 'start',
    waterBonus: 0,
    enduranceBonus: 0,
    moraleBonus: 0,
    rivalDenial: 0,
  },
  {
    id: 'bozok_pass',
    name: 'Bozok Dry Pass',
    shortName: 'Bozok Pass',
    kind: 'arid',
    nx: 0.65,
    ny: 0.30,
    spriteKey: 'camp_outpost',
    description: 'Fast northern steppe corridor. Shortens the road to Ankara, but offers no reliable springs.',
    corridor: 'direct',
    waterBonus: 0,
    enduranceBonus: 0,
    moraleBonus: 0,
    rivalDenial: 0,
  },
  {
    id: 'kayseri_spring',
    name: 'Kayseri Oasis Well',
    shortName: 'Kayseri Well',
    kind: 'spring',
    nx: 0.69,
    ny: 0.67,
    spriteKey: 'spring_oasis',
    description: 'Lush southern flanking spring. Longer march, but replenishes water skins and lifts morale.',
    corridor: 'flank',
    waterBonus: 36,
    enduranceBonus: 18,
    moraleBonus: 12,
    rivalDenial: 10,
  },
  {
    id: 'river_ford',
    name: 'Kızılırmak Dry Ford',
    shortName: 'River Ford',
    kind: 'ford',
    nx: 0.50,
    ny: 0.47,
    spriteKey: 'camp_outpost',
    description: 'Central crossing over the sun-baked riverbed. Connects northern direct routes and southern supply bases.',
    corridor: 'central',
    waterBonus: 10,
    enduranceBonus: 6,
    moraleBonus: 4,
    rivalDenial: 0,
  },
  {
    id: 'sun_flats',
    name: 'Sun-Baked Flats',
    shortName: 'Sun Flats',
    kind: 'arid',
    nx: 0.36,
    ny: 0.29,
    spriteKey: 'camp_outpost',
    description: 'Exposed rocky steppe with harsh midday glare. Direct forced marches here drain water rapidly.',
    corridor: 'direct',
    waterBonus: 0,
    enduranceBonus: 0,
    moraleBonus: 0,
    rivalDenial: 0,
  },
  {
    id: 'kirsehir_depot',
    name: 'Kırşehir Supply Base',
    shortName: 'Kırşehir Base',
    kind: 'depot',
    nx: 0.45,
    ny: 0.70,
    spriteKey: 'supply_depot',
    description: 'Fortified caravan supply base with cisterns and grain. Capturing it restores your column and denies supplies.',
    corridor: 'flank',
    waterBonus: 44,
    enduranceBonus: 24,
    moraleBonus: 15,
    rivalDenial: 18,
  },
  {
    id: 'cubuk_wells',
    name: 'Çubuk Valley Springs',
    shortName: 'Çubuk Springs',
    kind: 'spring',
    nx: 0.26,
    ny: 0.63,
    spriteKey: 'spring_oasis',
    description: 'Crucial final water source outside Ankara. Securing these wells denies Bayezid fresh water before battle.',
    corridor: 'flank',
    waterBonus: 42,
    enduranceBonus: 22,
    moraleBonus: 16,
    rivalDenial: 24,
  },
  {
    id: 'ankara',
    name: 'Ankara Citadel',
    shortName: 'Ankara',
    kind: 'objective',
    nx: 0.15,
    ny: 0.41,
    spriteKey: 'ankara_citadel',
    description: 'Decisive plateau fortress and campaign objective. Arrive before Day 42 with endurance and water intact!',
    corridor: 'objective',
    waterBonus: 0,
    enduranceBonus: 0,
    moraleBonus: 20,
    rivalDenial: 0,
  },
];

export const MAP_EDGES: MapEdge[] = [
  // From Sivas
  { from: 'sivas', to: 'bozok_pass', corridor: 'direct', days: 5, forcedDays: 3, waterCost: 22, enduranceCost: 18 },
  { from: 'sivas', to: 'kayseri_spring', corridor: 'flank', days: 6, forcedDays: 4, waterCost: 16, enduranceCost: 14 },

  // From Bozok Pass (Direct North)
  { from: 'bozok_pass', to: 'sun_flats', corridor: 'direct', days: 5, forcedDays: 3, waterCost: 26, enduranceCost: 22 },
  { from: 'bozok_pass', to: 'river_ford', corridor: 'cross', days: 4, forcedDays: 3, waterCost: 18, enduranceCost: 15 },

  // From Kayseri Spring (Flanking South)
  { from: 'kayseri_spring', to: 'kirsehir_depot', corridor: 'flank', days: 6, forcedDays: 4, waterCost: 15, enduranceCost: 14 },
  { from: 'kayseri_spring', to: 'river_ford', corridor: 'cross', days: 5, forcedDays: 3, waterCost: 16, enduranceCost: 14 },

  // From River Ford (Central Hub)
  { from: 'river_ford', to: 'sun_flats', corridor: 'direct', days: 4, forcedDays: 3, waterCost: 22, enduranceCost: 18 },
  { from: 'river_ford', to: 'kirsehir_depot', corridor: 'flank', days: 5, forcedDays: 4, waterCost: 14, enduranceCost: 13 },
  { from: 'river_ford', to: 'ankara', corridor: 'direct', days: 7, forcedDays: 4, waterCost: 30, enduranceCost: 26 },

  // From Sun-Baked Flats
  { from: 'sun_flats', to: 'ankara', corridor: 'direct', days: 5, forcedDays: 3, waterCost: 25, enduranceCost: 22 },
  { from: 'sun_flats', to: 'cubuk_wells', corridor: 'cross', days: 5, forcedDays: 4, waterCost: 18, enduranceCost: 16 },

  // From Kırşehir Supply Base
  { from: 'kirsehir_depot', to: 'cubuk_wells', corridor: 'flank', days: 5, forcedDays: 4, waterCost: 15, enduranceCost: 14 },
  { from: 'kirsehir_depot', to: 'river_ford', corridor: 'cross', days: 4, forcedDays: 3, waterCost: 14, enduranceCost: 12 },

  // From Çubuk Valley Springs
  { from: 'cubuk_wells', to: 'ankara', corridor: 'flank', days: 4, forcedDays: 3, waterCost: 14, enduranceCost: 12 },
];

/** Rival column visual waypoints moving from west/north toward Ankara */
export const RIVAL_WAYPOINTS: Array<{ nx: number; ny: number; label: string }> = [
  { nx: 0.25, ny: 0.19, label: 'Northern Highlands' },
  { nx: 0.42, ny: 0.20, label: 'Searching Eastern Pass' },
  { nx: 0.30, ny: 0.24, label: 'Forced Counter-March' },
  { nx: 0.20, ny: 0.31, label: 'Approaching Ankara' },
  { nx: 0.16, ny: 0.37, label: 'Outside Ankara Citadel' },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'operational_geography',
    term: 'Operational Geography',
    definition: 'Studying how landforms, weather, rivers, and water wells shape where people can travel and succeed.',
    realWorld: 'Modern emergency planners use operational geography to place water stations and rescue hubs during heatwaves or wildfires.',
  },
  {
    id: 'logistics',
    term: 'Logistics',
    definition: 'The careful planning of moving food, water, gear, and people to the right place at the right time.',
    realWorld: 'Everything from grocery store deliveries to school field trips and mountain hikes depends on good logistics.',
  },
  {
    id: 'forced_march',
    term: 'Forced March',
    definition: 'Pushing a group to travel much faster and farther than normal without enough rest or water stops.',
    realWorld: 'Just like sprinting at the start of a long hike without drinking water, moving too fast causes early exhaustion.',
  },
  {
    id: 'flanking_maneuver',
    term: 'Flanking Maneuver',
    definition: 'Taking a clever indirect side route around an obstacle or rival instead of charging straight ahead.',
    realWorld: 'In navigation and sports, taking a slightly longer clear path can beat a crowded or exhausting direct path.',
  },
  {
    id: 'water_well_denial',
    term: 'Water-Well Denial',
    definition: 'Securing or diverting key springs and wells first so a rival force arrives thirsty and worn down.',
    realWorld: 'In 1402, Timur controlled the Çubuk valley water sources near Ankara, leaving Bayezid’s army exhausted before battle began.',
  },
  {
    id: 'attrition',
    term: 'Attrition',
    definition: 'Gradually losing strength, stamina, or supplies over time due to heat, thirst, distance, and rough terrain.',
    realWorld: 'Long-distance athletes manage pacing and hydration to prevent attrition over a multi-day race.',
  },
  {
    id: 'supply_line',
    term: 'Supply Line',
    definition: 'The chain of camps, depots, and wells that keeps a traveling group fed, watered, and ready.',
    realWorld: 'Disaster relief convoys build supply lines from safe warehouses to communities cut off by storms.',
  },
  {
    id: 'dust_storm',
    term: 'Plateau Dust Storm',
    definition: 'Sudden high winds across dry highlands that lift blinding clouds of sand and halt travel safely.',
    realWorld: 'Weather forecasting helps pilots, truck drivers, and hikers shelter early instead of getting trapped in low visibility.',
  },
];

export const ONBOARDING_STEPS: AdvisorPopup[] = [
  {
    id: 'onboard_1',
    tag: 'Step 1 of 3 • Campaign Briefing',
    title: 'Welcome, Operational Geography Analyst!',
    paragraphs: [
      'It is summer 1402 on the sun-baked Anatolian plateau. Your mission is to guide your column from Sivas Staging Camp westward to Ankara Citadel within 42 days (6 weeks).',
      'History shows this campaign was decided by geography and water—not just speed. Tap any glowing map landmark to plan your route.',
    ],
    vocabIds: ['operational_geography', 'logistics'],
    realWorld: 'Real-World Skill: Reading terrain and resource maps helps planners solve real-life travel and emergency supply challenges.',
    stepIndex: 1,
    totalSteps: 3,
    isOnboarding: true,
  },
  {
    id: 'onboard_2',
    tag: 'Step 2 of 3 • Reading Your Gauges',
    title: 'Watch Water, Endurance & Morale',
    paragraphs: [
      'Every march across the dry plateau consumes Water Supply and March Endurance. If your Water drops to 30% or below, exhaustion slowdowns strike—adding extra travel days and draining stamina faster!',
      'At the top, your Multi-Week Timeline tracks your 42-day window and current Plateau Weather.',
    ],
    vocabIds: ['attrition', 'supply_line'],
    realWorld: 'Real-World Skill: Tracking remaining water and energy early prevents dangerous dehydration on hot outdoor trips.',
    stepIndex: 2,
    totalSteps: 3,
    isOnboarding: true,
  },
  {
    id: 'onboard_3',
    tag: 'Step 3 of 3 • Your First Decision',
    title: 'Direct March vs. Flanking Supply Capture',
    paragraphs: [
      'Northward lies Bozok Dry Pass—a fast Direct Forced March, but completely dry. Southward lies Kayseri Oasis Well—a longer Flanking Supply-Base Capture that refills water and weakens Bayezid’s rival column.',
      'Try toggling "Compare Routes" at the top, then tap a glowing destination on the map to execute your first move!',
    ],
    vocabIds: ['forced_march', 'flanking_maneuver', 'water_well_denial'],
    stepIndex: 3,
    totalSteps: 3,
    isOnboarding: true,
  },
];

export const CONTEXT_POPUPS: Record<string, AdvisorPopup> = {
  first_forced_march: {
    id: 'first_forced_march',
    tag: 'New Concept • Forced March',
    title: 'Speed Comes at a Logistics Cost',
    paragraphs: [
      'You just ordered a Direct Forced March! Pushing troops quickly across arid steppe saves precious days on the campaign timeline.',
      'However, marching fast under the Anatolian sun accelerates attrition—draining Water Supply and Endurance sharply. Keep an eye on your gauges before pushing again!',
    ],
    vocabIds: ['forced_march', 'attrition'],
    realWorld: 'Real-World Connection: Rushing a project or hike without breaks can save time at first, but often causes burnout if you do not plan recovery stops.',
  },
  first_flank_capture: {
    id: 'first_flank_capture',
    tag: 'New Concept • Flanking Supply Capture',
    title: 'Water Secured & Rival Denied!',
    paragraphs: [
      'Excellent maneuver! By taking a Flanking Supply-Base route, you refilled your Water Supply, restored March Endurance, and lifted Morale.',
      'Even better, you triggered Water-Well Denial: Bayezid’s rival column can no longer rely on this spring, forcing them into a longer, thirstier counter-march!',
    ],
    vocabIds: ['flanking_maneuver', 'water_well_denial', 'logistics'],
    realWorld: 'Real-World Connection: Smart route planners often choose a slightly longer path with reliable refueling and water stations to arrive stronger and safer.',
  },
  first_low_water: {
    id: 'first_low_water',
    tag: 'Warning • Low Water Supply',
    title: 'Exhaustion Slowdown Triggered!',
    paragraphs: [
      'Your Water Supply has dropped to 30% or below! Without enough hydration in the plateau heat, your column suffers an Exhaustion Slowdown.',
      'Marches now take +2 extra days and drain extra Endurance and Morale. Head for a turquoise Spring Oasis or Supply Depot right away!',
    ],
    vocabIds: ['attrition', 'supply_line'],
    realWorld: 'Real-World Connection: Even mild dehydration reduces physical endurance and slows decision-making in hot weather.',
  },
  first_dust_storm: {
    id: 'first_dust_storm',
    tag: 'Weather Hazard • Dust Storm',
    title: 'Sudden Anatolian Dust Storm!',
    paragraphs: [
      'High plateau winds have kicked up a blinding wall of sand and grit! Visibility has plummeted and marching is halted for this phase.',
      'Select "Shelter & Ration" to ride out the storm safely. Columns sheltered at a Spring or Supply Base lose far less water during storms. Use "Rest & Scout" on clear days to forecast storms ahead!',
    ],
    vocabIds: ['dust_storm', 'operational_geography'],
    realWorld: 'Real-World Connection: Checking weather forecasts before traveling lets teams adjust schedules and shelter safely before hazardous storms hit.',
  },
};

export function getNodeById(id: string): MapNode | undefined {
  return MAP_NODES.find((n) => n.id === id);
}

export function getGlossaryById(id: string): GlossaryTerm | undefined {
  return GLOSSARY_TERMS.find((g) => g.id === id);
}

export function getOutgoingEdges(nodeId: string): MapEdge[] {
  return MAP_EDGES.filter((e) => e.from === nodeId);
}
