import type {
  ConceptPopupData,
  EraConfig,
  Faction,
  Region,
  SeasonId,
  SupplyRoute,
  TreatyType,
  TutorialStep,
  VocabEntry,
} from './types';

export const ERAS: EraConfig[] = [
  {
    index: 1,
    roman: 'I',
    name: 'Era I: River Valley Foundations',
    shortName: 'River Valleys',
    startTurn: 1,
    endTurn: 3,
    summary: 'Connect fertile river granaries to your capital and frontier outposts before the first seasonal floods arrive.',
    realWorldTitle: 'Real-World Connection: Household & City Reserves',
    realWorldText:
      'Just like an ancient granary stores surplus harvest for lean months, modern families build emergency savings and cities maintain food and water reserves before storms strike.',
    demandMultiplier: 1.0,
  },
  {
    index: 2,
    roman: 'II',
    name: 'Era II: Mountain & Road Networks',
    shortName: 'Road Networks',
    startTurn: 4,
    endTurn: 6,
    summary: 'Expanding garrisons raise food demand across steep mountain passes. Invest in paved roads and stone bridges to clear bottlenecks.',
    realWorldTitle: 'Real-World Connection: Highways & Bottlenecks',
    realWorldText:
      'Upgrading a dirt mountain pass into a paved imperial road works just like widening a busy highway or rail line—higher throughput prevents traffic jams and keeps goods affordable.',
    demandMultiplier: 1.12,
  },
  {
    index: 3,
    roman: 'III',
    name: 'Era III: Monsoon & Maritime Trade',
    shortName: 'Monsoon Trade',
    startTurn: 7,
    endTurn: 9,
    summary: 'Seasonal monsoon winds reshape river crossings and coastal ports. Balance maritime tariffs with flood-proof river bridges.',
    realWorldTitle: 'Real-World Connection: Seasonal Supply Chains',
    realWorldText:
      'Today’s container ships and freight airlines still plan schedules around hurricane seasons, winter storms, and port congestion—flexibility keeps shelves stocked year-round.',
    demandMultiplier: 1.24,
  },
  {
    index: 4,
    roman: 'IV',
    name: 'Era IV: Continental Alliances',
    shortName: 'Alliances',
    startTurn: 10,
    endTurn: 12,
    summary: 'Border pressures peak across all four frontiers. Renew diplomatic treaties to prevent raids and keep supply corridors open.',
    realWorldTitle: 'Real-World Connection: Trade Agreements & Cooperation',
    realWorldText:
      'Modern nations sign trade pacts and mutual-aid agreements so goods cross borders smoothly without costly tariffs or supply disruptions.',
    demandMultiplier: 1.35,
  },
  {
    index: 5,
    roman: 'V',
    name: 'Era V: Grand Imperial Cohesion',
    shortName: 'Grand Cohesion',
    startTurn: 13,
    endTurn: 15,
    summary: 'Unite every theater—granaries, paved corridors, and treaties—through the final three seasons to secure a lasting Golden Age.',
    realWorldTitle: 'Real-World Connection: Systems Thinking',
    realWorldText:
      'Real-world infrastructure, budgets, weather, and diplomacy never work in isolation. Strong communities succeed by coordinating all of them together.',
    demandMultiplier: 1.45,
  },
];

export const SEASON_INFO: Record<
  SeasonId,
  { name: string; icon: string; desc: string; terrainMod: Record<string, number>; demandMod: number }
> = {
  dry: {
    name: 'Dry Season',
    icon: '☀️',
    desc: 'Clear skies and firm roads. Plains and coastal lanes flow at full speed.',
    terrainMod: { plains: 1.15, mountain: 1.0, river: 1.0, coastal: 1.15 },
    demandMod: 0.95,
  },
  monsoon: {
    name: 'Monsoon Floods',
    icon: '🌧️',
    desc: 'Heavy rains swell rivers (-25% unbridged river flow) and muddy plains, while river deltas harvest extra grain.',
    terrainMod: { plains: 0.85, mountain: 0.85, river: 0.72, coastal: 0.9 },
    demandMod: 1.0,
  },
  winter: {
    name: 'Winter Freeze',
    icon: '❄️',
    desc: 'Snow clogs mountain passes (-45% mountain throughput) and provinces burn +20% extra grain to stay warm.',
    terrainMod: { plains: 0.9, mountain: 0.55, river: 0.85, coastal: 0.85 },
    demandMod: 1.2,
  },
};

export function createInitialRegions(): Region[] {
  return [
    {
      id: 'valeria',
      name: 'Valeria',
      title: 'Imperial Capital',
      terrain: 'river',
      x: 0.48,
      y: 0.46,
      grain: 95,
      maxGrain: 160,
      grainProd: 42,
      grainDemand: 32,
      goldIncome: 52,
      upkeep: 18,
      granaryLevel: 1,
      garrisonLevel: 1,
      stability: 88,
      description: 'Heart of the empire along the Grand River. Stores central grain reserves and coordinates convoys.',
    },
    {
      id: 'delta',
      name: 'Saffron Delta',
      title: 'Breadbasket Valley',
      terrain: 'river',
      x: 0.25,
      y: 0.62,
      grain: 110,
      maxGrain: 170,
      grainProd: 64,
      grainDemand: 24,
      goldIncome: 34,
      upkeep: 12,
      granaryLevel: 1,
      garrisonLevel: 1,
      stability: 85,
      description: 'Lush floodplains that grow the empire’s largest harvests—especially during Monsoon rains.',
    },
    {
      id: 'highpass',
      name: 'Ironcrest Pass',
      title: 'Mountain Fortress',
      terrain: 'mountain',
      x: 0.24,
      y: 0.25,
      grain: 42,
      maxGrain: 120,
      grainProd: 16,
      grainDemand: 34,
      goldIncome: 28,
      upkeep: 20,
      granaryLevel: 0,
      garrisonLevel: 1,
      stability: 72,
      description: 'Guards the steep western cliffs. Relies heavily on food convoys before Winter Freeze arrives.',
    },
    {
      id: 'steppe',
      name: 'Amber Steppe',
      title: 'Northern Frontier',
      terrain: 'plains',
      x: 0.54,
      y: 0.18,
      grain: 52,
      maxGrain: 125,
      grainProd: 28,
      grainDemand: 32,
      goldIncome: 30,
      upkeep: 16,
      granaryLevel: 0,
      garrisonLevel: 1,
      stability: 74,
      description: 'Wide open grasslands bordering the Steppe Clans. Needs paved roads and peace pacts.',
    },
    {
      id: 'citadel',
      name: 'Dawn Citadel',
      title: 'Eastern Bastion',
      terrain: 'mountain',
      x: 0.79,
      y: 0.35,
      grain: 48,
      maxGrain: 120,
      grainProd: 22,
      grainDemand: 36,
      goldIncome: 36,
      upkeep: 22,
      granaryLevel: 0,
      garrisonLevel: 1,
      stability: 73,
      description: 'Highland watchtower overlooking the eastern river gorge. High garrison upkeep and grain demand.',
    },
    {
      id: 'portus',
      name: 'Azure Port',
      title: 'Maritime Hub',
      terrain: 'coastal',
      x: 0.73,
      y: 0.65,
      grain: 68,
      maxGrain: 145,
      grainProd: 30,
      grainDemand: 28,
      goldIncome: 62,
      upkeep: 18,
      granaryLevel: 1,
      garrisonLevel: 1,
      stability: 84,
      description: 'Bustling harbor earning rich maritime tariffs and shipping grain along the southern coast.',
    },
  ];
}

export function createInitialRoutes(): SupplyRoute[] {
  return [
    {
      id: 'r_delta_valeria',
      from: 'delta',
      to: 'valeria',
      name: 'Grand River Bargeway',
      terrain: 'river',
      baseCapacity: 65,
      upgradeLevel: 0,
      effectiveCapacity: 65,
      currentLoad: 40,
      attritionRate: 0,
      status: 'ok',
    },
    {
      id: 'r_valeria_highpass',
      from: 'valeria',
      to: 'highpass',
      name: 'Ironcrest Mountain Switchback',
      terrain: 'mountain',
      baseCapacity: 42,
      upgradeLevel: 0,
      effectiveCapacity: 42,
      currentLoad: 36,
      attritionRate: 0.05,
      status: 'warn',
    },
    {
      id: 'r_delta_highpass',
      from: 'delta',
      to: 'highpass',
      name: 'Westridge Foothill Trail',
      terrain: 'mountain',
      baseCapacity: 38,
      upgradeLevel: 0,
      effectiveCapacity: 38,
      currentLoad: 28,
      attritionRate: 0,
      status: 'ok',
    },
    {
      id: 'r_valeria_steppe',
      from: 'valeria',
      to: 'steppe',
      name: 'Northern Imperial Causeway',
      terrain: 'plains',
      baseCapacity: 58,
      upgradeLevel: 0,
      effectiveCapacity: 58,
      currentLoad: 32,
      attritionRate: 0,
      status: 'ok',
    },
    {
      id: 'r_steppe_citadel',
      from: 'steppe',
      to: 'citadel',
      name: 'Highland Watch Road',
      terrain: 'mountain',
      baseCapacity: 40,
      upgradeLevel: 0,
      effectiveCapacity: 40,
      currentLoad: 34,
      attritionRate: 0.04,
      status: 'warn',
    },
    {
      id: 'r_valeria_citadel',
      from: 'valeria',
      to: 'citadel',
      name: 'Eastwater Crossing',
      terrain: 'river',
      baseCapacity: 54,
      upgradeLevel: 0,
      effectiveCapacity: 54,
      currentLoad: 36,
      attritionRate: 0,
      status: 'ok',
    },
    {
      id: 'r_valeria_portus',
      from: 'valeria',
      to: 'portus',
      name: 'Crown Trade Highway',
      terrain: 'plains',
      baseCapacity: 64,
      upgradeLevel: 0,
      effectiveCapacity: 64,
      currentLoad: 34,
      attritionRate: 0,
      status: 'ok',
    },
    {
      id: 'r_delta_portus',
      from: 'delta',
      to: 'portus',
      name: 'Southern Coastal Sea-Lane',
      terrain: 'coastal',
      baseCapacity: 68,
      upgradeLevel: 0,
      effectiveCapacity: 68,
      currentLoad: 30,
      attritionRate: 0,
      status: 'ok',
    },
  ];
}

export function createInitialFactions(): Faction[] {
  return [
    {
      id: 'steppe_clans',
      name: 'Northern Steppe Clans',
      borderRegionId: 'steppe',
      routeId: 'r_valeria_steppe',
      trust: 56,
      description: 'Swift horsemen patrolling the northern plains. Peaceful treaties protect caravans from raids.',
      activeTreaty: null,
    },
    {
      id: 'mountain_guilds',
      name: 'Western Mountain Guilds',
      borderRegionId: 'highpass',
      routeId: 'r_valeria_highpass',
      trust: 62,
      description: 'Master stone-masons who maintain alpine tunnels and trade iron for valley grain.',
      activeTreaty: { type: 'non_aggression', turnsRemaining: 2 },
    },
    {
      id: 'maritime_league',
      name: 'Southern Maritime League',
      borderRegionId: 'portus',
      routeId: 'r_delta_portus',
      trust: 68,
      description: 'Merchant captains who boost harbor tariffs and sail around inland floods.',
      activeTreaty: { type: 'trade_pact', turnsRemaining: 3 },
    },
    {
      id: 'river_duchy',
      name: 'Eastern River Duchy',
      borderRegionId: 'citadel',
      routeId: 'r_valeria_citadel',
      trust: 54,
      description: 'Fortified river lords guarding the eastern gorge. Value mutual defense and steady trade.',
      activeTreaty: null,
    },
  ];
}

export const TREATY_CONFIG: Record<
  TreatyType,
  {
    name: string;
    costGold: number;
    costGrain: number;
    duration: number;
    goldPerTurn: number;
    routeBonus: number;
    cohesionBonus: number;
    shortEffect: string;
    tradeoff: string;
  }
> = {
  trade_pact: {
    name: 'Trade Pact',
    costGold: 30,
    costGrain: 0,
    duration: 4,
    goldPerTurn: 18,
    routeBonus: 0.15,
    cohesionBonus: 1,
    shortEffect: '+18g/season, +15% route throughput',
    tradeoff: 'Costs 30g upfront to establish customs houses, then pays steady tariff income.',
  },
  non_aggression: {
    name: 'Non-Aggression',
    costGold: 20,
    costGrain: 0,
    duration: 4,
    goldPerTurn: 0,
    routeBonus: 0.1,
    cohesionBonus: 2,
    shortEffect: 'Prevents border raids, +2 Cohesion/season',
    tradeoff: 'Affordable peace guarantee that keeps supply convoys safe without heavy upkeep.',
  },
  mutual_defense: {
    name: 'Mutual Defense',
    costGold: 45,
    costGrain: 0,
    duration: 5,
    goldPerTurn: -6,
    routeBonus: 0.25,
    cohesionBonus: 4,
    shortEffect: '+25% route safety, +4 Cohesion/season',
    tradeoff: 'Strongest stability boost, but requires 6g/season in joint patrol upkeep.',
  },
  grain_aid: {
    name: 'Grain Aid Pact',
    costGold: 0,
    costGrain: 35,
    duration: 4,
    goldPerTurn: 10,
    routeBonus: 0.2,
    cohesionBonus: 3,
    shortEffect: 'Share 35 grain → +20% flow & +3 Cohesion',
    tradeoff: 'Uses surplus grain instead of gold to win lasting trust and open mountain/river lanes.',
  },
};

export const VOCABULARY: Record<string, VocabEntry> = {
  logistics: {
    term: 'Logistics',
    definition: 'The planning and movement of food, supplies, and people from where they are produced to where they are needed.',
    example: 'Real life: Delivering fresh groceries from farms to neighborhood stores every week.',
  },
  throughput: {
    term: 'Throughput',
    definition: 'The maximum amount of supplies that can safely travel along a road, river, or sea-lane in one season.',
    example: 'Real life: How many delivery trucks can cross a bridge in one hour without a traffic jam.',
  },
  attrition: {
    term: 'Attrition',
    definition: 'The gradual loss of supplies during a trip because of rough terrain, storms, or overloaded roads.',
    example: 'Real life: Spoiled produce when a shipment gets delayed by a blizzard.',
  },
  tariff: {
    term: 'Tariff',
    definition: 'A fee or tax collected on goods passing through a port or border trade route.',
    example: 'Real life: Port fees that help fund harbor maintenance and public services.',
  },
  cohesion: {
    term: 'Imperial Cohesion',
    definition: 'How united, well-fed, and stable the whole empire is. Keep Cohesion above 0% across all five eras to win!',
    example: 'Real life: Community trust when schools, roads, and emergency services all work reliably.',
  },
  bottleneck: {
    term: 'Bottleneck',
    definition: 'A narrow or damaged route where demand is higher than capacity, slowing everything down.',
    example: 'Real life: A four-lane highway narrowing to one lane during road construction.',
  },
  granary: {
    term: 'Granary',
    definition: 'A protected storehouse that keeps extra grain dry and safe for winter or drought seasons.',
    example: 'Real life: A pantry at home or a city’s emergency food bank.',
  },
  upkeep: {
    term: 'Upkeep',
    definition: 'The regular gold cost paid each season to maintain roads, garrisons, and public buildings.',
    example: 'Real life: Monthly utility bills and home repairs.',
  },
  monsoon: {
    term: 'Monsoon',
    definition: 'A predictable seasonal wind that brings heavy rains—great for river farming, but tough on unbridged roads.',
    example: 'Real life: Seasonal rainy periods that farmers rely on to fill reservoirs.',
  },
  treaty: {
    term: 'Treaty',
    definition: 'A formal written agreement between two powers to trade, keep peace, or help each other.',
    example: 'Real life: International trade and climate agreements signed between countries.',
  },
  infrastructure: {
    term: 'Infrastructure',
    definition: 'Physical structures like paved roads, stone bridges, ports, and granaries that help an empire run smoothly.',
    example: 'Real life: Bridges, water pipes, power grids, and railways.',
  },
  reserve: {
    term: 'Reserve',
    definition: 'Extra food or gold saved during good times so you are ready for sudden emergencies.',
    example: 'Real life: Saving part of an allowance or paycheck for a rainy day.',
  },
};

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    step: 1,
    title: 'Step 1 of 3 — Campaign Map & Supply Lines',
    body: 'Tap any province or dashed route on the map to inspect its Grain, Terrain, and Throughput. Green pips mean smooth delivery; amber or red means a bottleneck needs an upgrade!',
    targetPanel: 'map',
  },
  {
    step: 2,
    title: 'Step 2 of 3 — Granary & Treasury Ledger',
    body: 'Switch to the Granary & Treasury tab to compare every province’s food surplus and upkeep. Send grain from Saffron Delta to hungry mountain forts, or build Granaries.',
    targetPanel: 'ledger',
  },
  {
    step: 3,
    title: 'Step 3 of 3 — Treaties & Advancing Seasons',
    body: 'Visit the Diplomatic Table to seal treaties that protect your borders and boost income. When ready, press “Advance Season” to progress through all Five Eras!',
    targetPanel: 'diplomacy',
  },
];

export const CONCEPT_POPUPS: Record<string, ConceptPopupData> = {
  monsoon: {
    id: 'monsoon',
    ribbon: 'Seasonal Weather Alert',
    title: '🌧️ Monsoon Floods Have Arrived!',
    bodyHtml:
      'Heavy seasonal rains swell your rivers. Unbridged river crossings lose <strong>28% throughput</strong>, and muddy plains slow convoys—but <strong>Saffron Delta</strong> produces bonus harvest grain!',
    realWorldHtml:
      '<strong>Real-World Link:</strong> Just like ancient engineers built stone arch bridges to keep trade moving during floods, modern cities build elevated highways and flood barriers.',
  },
  winter: {
    id: 'winter',
    ribbon: 'Seasonal Weather Alert',
    title: '❄️ Winter Freeze Grips the Mountains!',
    bodyHtml:
      'Snowdrifts cut mountain pass capacity by <strong>45%</strong> while every province burns <strong>+20% extra grain</strong> for warmth. Send grain early or upgrade mountain roads to avoid shortages!',
    realWorldHtml:
      '<strong>Real-World Link:</strong> Heating bills and food logistics both spike in winter—stocking reserves ahead of time prevents costly emergency shortages.',
  },
  bottleneck: {
    id: 'bottleneck',
    ribbon: 'Logistics Advisory',
    title: '⚠️ Mountain Pass Bottleneck Detected',
    bodyHtml:
      'One of your supply routes is carrying more demand than its terrain can handle, causing <strong>attrition</strong> (lost supplies). Tap the red route on the Campaign Map to upgrade it, or sign a treaty to ease border strain.',
    realWorldHtml:
      '<strong>Real-World Link:</strong> Supply bottlenecks happen whenever one narrow link—like a crowded port or mountain tunnel—cannot keep up with demand.',
  },
  treaty_expired: {
    id: 'treaty_expired',
    ribbon: 'Diplomatic Dispatch',
    title: '📜 A Diplomatic Treaty Has Expired',
    bodyHtml:
      'One of your neighboring powers no longer has an active treaty. Without an agreement, border supply routes lose their safety bonus and trust slowly fades. Visit the <strong>Diplomatic Table</strong> to renew or choose a new pact.',
    realWorldHtml:
      '<strong>Real-World Link:</strong> Trade agreements and contracts have renewal dates so partners can renegotiate fair terms as conditions change.',
  },
};
