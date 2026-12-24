import {
  BeaconLineDef,
  EduPopup,
  GranaryDef,
  GraphNodeDef,
  MonthConfig,
} from '../types';

export const BEACON_LINES: BeaconLineDef[] = [
  {
    id: 'crimson',
    name: 'Line 1 • Crimson',
    region: 'Hamgyeong (Northeast)',
    colorHex: '#c83e37',
    colorNum: 0xc83e37,
    originNodeId: 'o_crimson',
  },
  {
    id: 'azure',
    name: 'Line 2 • Azure',
    region: 'Gyeongsang (Southeast)',
    colorHex: '#28629e',
    colorNum: 0x28629e,
    originNodeId: 'o_azure',
  },
  {
    id: 'gold',
    name: 'Line 3 • Gold',
    region: 'Pyeongan Inland (North)',
    colorHex: '#c98a18',
    colorNum: 0xc98a18,
    originNodeId: 'o_gold',
  },
  {
    id: 'jade',
    name: 'Line 4 • Jade',
    region: 'Yellow Sea Coast (Northwest)',
    colorHex: '#248264',
    colorNum: 0x248264,
    originNodeId: 'o_jade',
  },
  {
    id: 'violet',
    name: 'Line 5 • Violet',
    region: 'Jeolla (Southwest)',
    colorHex: '#793f99',
    colorNum: 0x793f99,
    originNodeId: 'o_violet',
  },
];

export const BEACON_LINE_MAP: Record<string, BeaconLineDef> = Object.fromEntries(
  BEACON_LINES.map((l) => [l.id, l])
);

/**
 * 16-node Korean Peninsula Bongsu Graph positioned accurately over assets/backgrounds/korea_map.png.
 * Every relay node has 3 or 4 neighbors with elbow (2-port) or T-junction (3-port) rotations,
 * guaranteeing alternate bypass routes around Fog and Bandit Raids.
 */
export const GRAPH_NODES: GraphNodeDef[] = [
  // Capital
  {
    id: 'namsan',
    name: 'Namsan (Hanyang)',
    kind: 'capital',
    u: 0.475,
    v: 0.535,
    neighbors: ['r_ne2', 'r_n2', 'r_nw2', 'r_se2', 'r_sw2'],
    provinceId: 'g_hanyang',
  },

  // 5 Border/Coastal Origin Stations
  {
    id: 'o_crimson',
    name: 'Gyeongheung Frontier',
    kind: 'origin',
    lineId: 'crimson',
    u: 0.618,
    v: 0.110,
    neighbors: ['r_ne1'],
    provinceId: 'g_hamgyeong',
  },
  {
    id: 'o_gold',
    name: 'Ganggye Border',
    kind: 'origin',
    lineId: 'gold',
    u: 0.488,
    v: 0.165,
    neighbors: ['r_n1'],
    provinceId: 'g_pyeongan',
  },
  {
    id: 'o_jade',
    name: 'Uiju Coast',
    kind: 'origin',
    lineId: 'jade',
    u: 0.376,
    v: 0.285,
    neighbors: ['r_nw1'],
    provinceId: 'g_pyeongan',
  },
  {
    id: 'o_azure',
    name: 'Dongnae Port',
    kind: 'origin',
    lineId: 'azure',
    u: 0.595,
    v: 0.798,
    neighbors: ['r_se1'],
    provinceId: 'g_gyeongsang',
  },
  {
    id: 'o_violet',
    name: 'Suncheon Coast',
    kind: 'origin',
    lineId: 'violet',
    u: 0.458,
    v: 0.862,
    neighbors: ['r_sw1'],
    provinceId: 'g_jeolla',
  },

  // 10 Mountain Relay Nodes
  {
    id: 'r_ne1',
    name: 'Hamheung Ridge',
    kind: 'relay',
    u: 0.556,
    v: 0.258,
    neighbors: ['o_crimson', 'r_ne2', 'r_n1'],
    // 2-arm relay: [0,1]=south to r_ne2, [0,2]=west to r_n1, [1,2]=bridge
    rotations: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
    defaultRotation: 0,
    provinceId: 'g_hamgyeong',
  },
  {
    id: 'r_ne2',
    name: 'Cheorwon Pass',
    kind: 'relay',
    u: 0.542,
    v: 0.432,
    neighbors: ['r_ne1', 'r_n2', 'r_se1', 'namsan'],
    // 3-arm T-junction: connects 3 of 4 neighbors
    rotations: [
      [0, 2, 3], // r_ne1 + r_se1 -> namsan (default primary)
      [0, 1, 3], // r_ne1 + r_n2 -> namsan
      [1, 2, 3], // r_n2 + r_se1 -> namsan
      [0, 1, 2], // bypasses namsan (disconnected!)
    ],
    defaultRotation: 0,
    provinceId: 'g_hanyang',
  },
  {
    id: 'r_n1',
    name: 'Myohyang Peak',
    kind: 'relay',
    u: 0.478,
    v: 0.302,
    neighbors: ['o_gold', 'r_ne1', 'r_nw1', 'r_n2'],
    rotations: [
      [0, 1, 3], // o_gold + r_ne1 -> r_n2
      [0, 2, 3], // o_gold + r_nw1 -> r_n2
      [1, 2, 3], // r_ne1 + r_nw1 -> r_n2
      [0, 1, 2], // north ring only (off south!)
    ],
    defaultRotation: 0,
    provinceId: 'g_pyeongan',
  },
  {
    id: 'r_n2',
    name: 'Gaeseong Gate',
    kind: 'relay',
    u: 0.460,
    v: 0.415,
    neighbors: ['r_n1', 'r_ne2', 'r_nw1', 'namsan'],
    rotations: [
      [0, 2, 3], // r_n1 + r_nw1 -> namsan
      [0, 1, 3], // r_n1 + r_ne2 -> namsan
      [1, 2, 3], // r_ne2 + r_nw1 -> namsan
      [0, 1, 2], // off namsan
    ],
    defaultRotation: 0,
    provinceId: 'g_hanyang',
  },
  {
    id: 'r_nw1',
    name: 'Pyeongyang Bluff',
    kind: 'relay',
    u: 0.404,
    v: 0.392,
    neighbors: ['o_jade', 'r_n1', 'r_n2', 'r_nw2'],
    rotations: [
      [0, 2, 3], // o_jade + r_n2 -> r_nw2
      [0, 1, 3], // o_jade + r_n1 -> r_nw2
      [0, 1, 2], // o_jade -> r_n2 (bypass r_nw2)
      [1, 2, 3], // off o_jade
    ],
    defaultRotation: 0,
    provinceId: 'g_pyeongan',
  },
  {
    id: 'r_nw2',
    name: 'Haeju Point',
    kind: 'relay',
    u: 0.398,
    v: 0.528,
    neighbors: ['r_nw1', 'r_sw2', 'namsan'],
    rotations: [
      [0, 2], // r_nw1 -> namsan
      [1, 2], // r_sw2 -> namsan
      [0, 1], // off namsan
    ],
    defaultRotation: 0,
    provinceId: 'g_pyeongan',
  },
  {
    id: 'r_se1',
    name: 'Andong Peak',
    kind: 'relay',
    u: 0.576,
    v: 0.652,
    neighbors: ['o_azure', 'r_se2', 'r_ne2'],
    rotations: [
      [0, 1], // o_azure -> r_se2
      [0, 2], // o_azure -> r_ne2 (fog bypass!)
      [1, 2], // off o_azure
    ],
    defaultRotation: 0,
    provinceId: 'g_gyeongsang',
  },
  {
    id: 'r_se2',
    name: 'Joryeong Pass',
    kind: 'relay',
    u: 0.522,
    v: 0.642,
    neighbors: ['r_se1', 'r_sw1', 'r_sw2', 'namsan'],
    rotations: [
      [0, 1, 3], // r_se1 + r_sw1 -> namsan
      [0, 2, 3], // r_se1 + r_sw2 -> namsan
      [1, 2, 3], // r_sw1 + r_sw2 -> namsan
      [0, 1, 2], // off namsan
    ],
    defaultRotation: 0,
    provinceId: 'g_gyeongsang',
  },
  {
    id: 'r_sw1',
    name: 'Jeonju Ridge',
    kind: 'relay',
    u: 0.464,
    v: 0.748,
    neighbors: ['o_violet', 'r_sw2', 'r_se2'],
    rotations: [
      [0, 1], // o_violet -> r_sw2
      [0, 2], // o_violet -> r_se2 (bypass r_sw2!)
      [1, 2], // off o_violet
    ],
    defaultRotation: 0,
    provinceId: 'g_jeolla',
  },
  {
    id: 'r_sw2',
    name: 'Gongju Hill',
    kind: 'relay',
    u: 0.428,
    v: 0.635,
    neighbors: ['r_sw1', 'r_nw2', 'r_se2', 'namsan'],
    rotations: [
      [0, 2, 3], // r_sw1 + r_se2 -> namsan
      [0, 1, 3], // r_sw1 + r_nw2 -> namsan
      [1, 2, 3], // r_nw2 + r_se2 -> namsan
      [0, 1, 2], // off namsan
    ],
    defaultRotation: 0,
    provinceId: 'g_jeolla',
  },
];

export const GRAPH_NODE_MAP: Record<string, GraphNodeDef> = Object.fromEntries(
  GRAPH_NODES.map((n) => [n.id, n])
);

export const GRANARIES: GranaryDef[] = [
  {
    id: 'g_hamgyeong',
    name: 'Hamgyeong Uichang',
    province: 'Hamgyeong (NE)',
    u: 0.632,
    v: 0.258,
    maxGrain: 120,
    startGrain: 38,
    baseDemand: 18,
    connectedGranaries: ['g_hanyang', 'g_pyeongan'],
    isCoastalPort: false,
  },
  {
    id: 'g_pyeongan',
    name: 'Pyeongan Uichang',
    province: 'Pyeongan (NW)',
    u: 0.335,
    v: 0.398,
    maxGrain: 120,
    startGrain: 58,
    baseDemand: 18,
    connectedGranaries: ['g_hanyang', 'g_hamgyeong'],
    isCoastalPort: false,
  },
  {
    id: 'g_hanyang',
    name: 'Hanyang Central',
    province: 'Gyeonggi (Capital)',
    u: 0.588,
    v: 0.530,
    maxGrain: 150,
    startGrain: 78,
    baseDemand: 20,
    connectedGranaries: ['g_hamgyeong', 'g_pyeongan', 'g_gyeongsang', 'g_jeolla'],
    isCoastalPort: false,
  },
  {
    id: 'g_gyeongsang',
    name: 'Gyeongsang Uichang',
    province: 'Gyeongsang (SE)',
    u: 0.642,
    v: 0.722,
    maxGrain: 140,
    startGrain: 86,
    baseDemand: 16,
    connectedGranaries: ['g_hanyang', 'g_jeolla'],
    isCoastalPort: true,
  },
  {
    id: 'g_jeolla',
    name: 'Jeolla Uichang',
    province: 'Jeolla (SW)',
    u: 0.388,
    v: 0.798,
    maxGrain: 140,
    startGrain: 90,
    baseDemand: 16,
    connectedGranaries: ['g_hanyang', 'g_gyeongsang'],
    isCoastalPort: true,
  },
];

export const GRANARY_MAP: Record<string, GranaryDef> = Object.fromEntries(
  GRANARIES.map((g) => [g.id, g])
);

export const MONTHS: MonthConfig[] = [
  {
    month: 1,
    seasonName: 'Late Winter',
    lunarLabel: 'Month 1 • First Watch',
    isHarvest: false,
    nightDurationSec: 120,
    fogNodes: [],
    raidNodes: [],
    // Gentle onboarding: 3 lines already close, 3 quick rotations complete all 5!
    scrambleRotations: {
      r_ne1: 2, // 1 click to align Crimson! (Tutorial target)
      r_se1: 2, // 1 click to align Azure
      r_sw1: 2, // 1 click to align Violet
    },
    introPopupId: 'intro_bongsu',
  },
  {
    month: 2,
    seasonName: 'Early Spring',
    lunarLabel: 'Month 2 • Lean Spring Begins',
    isHarvest: false,
    nightDurationSec: 105,
    fogNodes: [],
    raidNodes: [],
    scrambleRotations: {
      r_ne2: 3,
      r_n1: 3,
      r_nw1: 3,
      r_se2: 3,
      r_sw2: 3,
    },
    introPopupId: 'intro_rations',
  },
  {
    month: 3,
    seasonName: 'Mid Spring (Boritgogae)',
    lunarLabel: 'Month 3 • Mountain Fog',
    isHarvest: false,
    nightDurationSec: 110,
    fogNodes: ['r_ne2'], // Forces Crimson to reroute west via r_ne1 -> r_n1 -> r_n2 -> namsan!
    raidNodes: [],
    scrambleRotations: {
      r_ne1: 0, // needs 1 click to point west to r_n1
      r_n1: 1,  // needs click to include r_ne1 + o_gold -> r_n2
      r_n2: 3,
      r_se1: 2,
      r_sw1: 2,
    },
    introPopupId: 'intro_fog',
  },
  {
    month: 4,
    seasonName: 'Late Spring',
    lunarLabel: 'Month 4 • Coastal Trade',
    isHarvest: false,
    nightDurationSec: 105,
    fogNodes: ['r_se2'], // Forces Azure to reroute north via r_se1 -> r_ne2 -> namsan!
    raidNodes: [],
    scrambleRotations: {
      r_se1: 0, // needs 1 click to route north to r_ne2
      r_ne2: 1, // needs click to connect r_ne1 + r_se1 -> namsan
      r_nw2: 2,
      r_sw2: 3,
      r_n2: 3,
    },
    tradeOffer: {
      id: 'trade_m4',
      title: 'Dongnae Maritime Grain Convoy',
      fromProvinceName: 'Coastal Merchants',
      toGranaryId: 'g_hamgyeong',
      grainGain: 40,
      costLabel: '20 Grain from Jeolla',
      grainCostFromId: 'g_jeolla',
      grainCostAmount: 20,
    },
    introPopupId: 'intro_trade',
  },
  {
    month: 5,
    seasonName: 'Early Summer',
    lunarLabel: 'Month 5 • Bandit Raids',
    isHarvest: false,
    nightDurationSec: 115,
    fogNodes: [],
    raidNodes: ['r_sw2'], // Bandits attack Gongju Hill — player can dispatch guards OR reroute via r_sw1 -> r_se2 -> namsan!
    scrambleRotations: {
      r_sw1: 0,
      r_se2: 3,
      r_n1: 3,
      r_nw1: 3,
      r_ne1: 2,
    },
    tradeOffer: {
      id: 'trade_m5',
      title: 'Southern River Barge Relief',
      fromProvinceName: 'Gyeongsang Guild',
      toGranaryId: 'g_pyeongan',
      grainGain: 35,
      costLabel: '6 Stability (Royal Voucher)',
      stabilityCost: 6,
    },
    introPopupId: 'intro_raids',
  },
  {
    month: 6,
    seasonName: 'Summer Harvest',
    lunarLabel: 'Month 6 • Final Watch & Harvest',
    isHarvest: true,
    nightDurationSec: 120,
    fogNodes: ['r_nw2'], // Jade reroutes via r_nw1 -> r_n2 -> namsan
    raidNodes: ['r_ne2'], // Crimson reroutes via r_ne1 -> r_n1 -> r_n2 -> namsan (or player clears raid!)
    scrambleRotations: {
      r_nw1: 3,
      r_ne1: 0,
      r_n1: 3,
      r_n2: 3,
      r_se1: 2,
      r_sw1: 2,
    },
    harvestBonusPerGranary: 35,
    introPopupId: 'intro_harvest',
  },
];

export const EDU_POPUPS: Record<string, EduPopup> = {
  intro_bongsu: {
    id: 'intro_bongsu',
    tag: 'Royal Secretariat Briefing • Month 1',
    title: 'Bongsu — The Five-Line Beacon System',
    body: 'Welcome, Royal Secretariat Officer! Each night, five signal fire lines carry an all-clear message from Korea’s borders to Namsan in Hanyang (the capital). Tap or click any stone relay tower to rotate its signal arms until all 5 colored lines connect to Namsan.',
    vocab: 'Bongsu (봉수) = Signal Fire Towers. Hanyang (한양) = The Joseon capital city (modern-day Seoul), crowned by Mount Namsan.',
    realWorld: 'Just like modern fiber-optic networks and emergency alert towers, Bongsu relay chains could send a message across the entire peninsula in just a few hours.',
  },
  intro_rations: {
    id: 'intro_rations',
    tag: 'Resource Management • Month 2',
    title: 'Uichang Granaries & Daily Ration Caps',
    body: 'Winter rice stores are shrinking! Each month, every province consumes grain from its Uichang relief granary. Use the Ration Cap bar at the bottom to balance food supply and public morale: Strict saves grain (-30% use) but lowers Stability; Generous boosts Stability but uses more grain.',
    vocab: 'Uichang (의창) = State Relief Granaries that lent grain to families in spring and refilled at harvest. Boritgogae = "Barley Hump," the lean spring weeks before new crops ripen.',
    realWorld: 'Setting ration caps is just like household budgeting or city water conservation—adjusting daily usage early prevents an emergency shortage later.',
  },
  intro_fog: {
    id: 'intro_fog',
    tag: 'Weather Hazard • Month 3',
    title: 'Heavy Mountain Fog Blocks Signals!',
    body: 'Dense spring mist has blanketed Cheorwon Pass! Signals cannot pass through a fogged tower. Rotate neighboring mountain relays to reroute the Crimson beacon west through the northern ridge so it still reaches Namsan.',
    vocab: 'Alternate Relay Path = A backup route connecting two stations when the main mountain pass is blocked by weather.',
    realWorld: 'Internet routers and airline dispatchers do this every second: when a storm or outage blocks one hub, traffic automatically reroutes through backup nodes.',
  },
  intro_trade: {
    id: 'intro_trade',
    tag: 'Supply Chain Logistics • Month 4',
    title: 'Trade Negotiations & Emergency Rations',
    body: 'Coastal provinces like Jeolla and Gyeongsang hold larger rice surpluses than the northern mountains. Click the golden Trade Offer button at the bottom to ship grain north, or click any Uichang granary to transfer sacks and release Emergency Rations if a province runs dangerously low.',
    vocab: 'Pre-Positioning = Moving emergency supplies to vulnerable regions BEFORE a shortage hits, rather than waiting for a crisis.',
    realWorld: 'Modern disaster relief agencies (like FEMA and food banks) pre-position food and supplies ahead of seasonal storms and use regional trade hubs to balance surpluses.',
  },
  intro_raids: {
    id: 'intro_raids',
    tag: 'Infrastructure Security • Month 5',
    title: 'Bandit Raids Threaten Mountain Relays!',
    body: 'Bandits have raided Gongju Hill! A raided station blocks beacon signals and drains nearby granary stores at month’s end. You can either click the raided tower to Dispatch Guards (costs 10 grain from the local granary to restore it) OR reroute the Violet beacon east through Joryeong Pass.',
    vocab: 'Infrastructure Resilience = Choosing whether to repair a damaged link directly or route around it to keep critical services running.',
    realWorld: 'Power grid engineers and cybersecurity teams face this exact trade-off: isolate and route around a compromised station while dispatching repair crews.',
  },
  intro_harvest: {
    id: 'intro_harvest',
    tag: 'Final Watch • Month 6',
    title: 'Summer Harvest Approaches!',
    body: 'The early barley and rice harvest is ready! Survive this final watch by lighting all 5 beacon chains through both coastal fog and a mountain raid while keeping every province fed. Verify the night to celebrate a prosperous harvest!',
    vocab: 'Seasonal Cycle = Balancing lean months (high conservation) with harvest months (replenishing reserves for the year ahead).',
    realWorld: 'Agriculture, renewable energy grids, and public budgets all plan around seasonal cycles—saving during surplus seasons to stay resilient through lean ones.',
  },
};

export const GLOSSARY_ENTRIES: Array<{ term: string; def: string; link: string }> = [
  {
    term: 'Bongsu (Signal Fires)',
    def: 'Korea’s historic network of hilltop beacon towers that relayed smoke by day and fire by night across five main lines to Namsan.',
    link: 'Real-World Link: Early long-distance telecommunications & redundant network routing.',
  },
  {
    term: 'Hanyang & Mount Namsan',
    def: 'The capital city of Joseon (modern Seoul). Five stone braziers atop Namsan received nightly all-clear signals from all five frontiers.',
    link: 'Real-World Link: Central command centers that monitor nationwide infrastructure.',
  },
  {
    term: 'Uichang (Relief Granaries)',
    def: 'State-run grain storehouses built in each province to lend rice during lean spring months and protect communities from famine.',
    link: 'Real-World Link: Public food banks, emergency reserves, and disaster preparedness.',
  },
  {
    term: 'Boritgogae (Lean Spring)',
    def: 'Literally "Barley Hump"—the spring months when winter grain ran low before the summer barley crop could be harvested.',
    link: 'Real-World Link: Seasonal budgeting and planning savings ahead of lean periods.',
  },
  {
    term: 'Daily Consumption Cap',
    def: 'A realm-wide policy setting how much grain each province uses per month, trading off food longevity against public morale.',
    link: 'Real-World Link: Resource conservation and balancing short-term comfort with long-term security.',
  },
];
