import type {
  MapNodeConfig,
  MapRouteConfig,
  UpgradeConfig,
  VocabTerm,
  WizardContent,
  WizardTopic,
  TutorialStep,
} from '../types';

export const MAP_WIDTH = 2048;
export const MAP_HEIGHT = 1024;

export const COSTS = {
  buildStation: 40,
  restockHorses: 15,
  repairStation: 20,
  reinforceStable: 75,
  repairRoute: 18,
} as const;

export const MAP_NODES: MapNodeConfig[] = [
  // 5 Major Imperial Hubs
  {
    id: 'khanbaliq',
    name: 'Khanbaliq',
    region: 'Eastern Capital',
    kind: 'hub',
    terrain: 'steppe',
    x: 1690,
    y: 625,
    description: 'Grand eastern capital where imperial decrees originate.',
  },
  {
    id: 'karakorum',
    name: 'Karakorum',
    region: 'Central Steppe',
    kind: 'hub',
    terrain: 'steppe',
    x: 1360,
    y: 495,
    description: 'Heart of the steppe relay network and imperial crossroads.',
  },
  {
    id: 'kashgar',
    name: 'Kashgar',
    region: 'Tarim Oasis',
    kind: 'hub',
    terrain: 'desert',
    x: 1035,
    y: 655,
    description: 'Vital Silk Road oasis hub linking desert and mountain trails.',
  },
  {
    id: 'samarkand',
    name: 'Samarkand',
    region: 'Transoxiana',
    kind: 'hub',
    terrain: 'river',
    x: 870,
    y: 650,
    description: 'Prosperous western trade center on the river crossroads.',
  },
  {
    id: 'sarai',
    name: 'Sarai',
    region: 'Volga River',
    kind: 'hub',
    terrain: 'river',
    x: 515,
    y: 515,
    description: 'Western imperial frontier hub on the lower Volga River.',
  },

  // 11 Build Sites (Remount Station Junctions)
  {
    id: 'orkhon',
    name: 'Orkhon Valley',
    region: 'Central Steppe',
    kind: 'site',
    terrain: 'steppe',
    x: 1520,
    y: 525,
    description: 'Lush grassland interval between Khanbaliq and Karakorum.',
  },
  {
    id: 'gobi_post',
    name: 'Gobi Border',
    region: 'Southern Steppe',
    kind: 'site',
    terrain: 'desert',
    x: 1525,
    y: 655,
    description: 'Arid southern shortcut guarding the edge of the Gobi.',
  },
  {
    id: 'dunhuang',
    name: 'Dunhuang Oasis',
    region: 'Hexi Corridor',
    kind: 'site',
    terrain: 'desert',
    x: 1365,
    y: 655,
    description: 'Freshwater oasis connecting the eastern and southern Silk Roads.',
  },
  {
    id: 'baikal',
    name: 'Baikal Overlook',
    region: 'Northern Mountains',
    kind: 'site',
    terrain: 'mountain',
    x: 1260,
    y: 385,
    description: 'High northern ridge with fast summer trails and winter snows.',
  },
  {
    id: 'altai_pass',
    name: 'Altai Pass',
    region: 'Northern Mountains',
    kind: 'site',
    terrain: 'mountain',
    x: 1155,
    y: 475,
    description: 'Direct mountain pass linking Karakorum to the western steppe.',
  },
  {
    id: 'turpan',
    name: 'Turpan Basin',
    region: 'Northern Oasis',
    kind: 'site',
    terrain: 'desert',
    x: 1200,
    y: 595,
    description: 'Warm sheltered basin that stays open when northern passes freeze.',
  },
  {
    id: 'taklamakan',
    name: 'Taklamakan Well',
    region: 'Southern Desert',
    kind: 'site',
    terrain: 'desert',
    x: 1205,
    y: 710,
    description: 'Deep-desert spring providing a reliable blizzard-free bypass.',
  },
  {
    id: 'irtysh',
    name: 'Irtysh Ridge',
    region: 'Northern Steppe',
    kind: 'site',
    terrain: 'mountain',
    x: 980,
    y: 445,
    description: 'Northern river-valley ridge prone to sudden winter storms.',
  },
  {
    id: 'sayan',
    name: 'Steppe Crossroads',
    region: 'Western Steppe',
    kind: 'site',
    terrain: 'steppe',
    x: 830,
    y: 495,
    description: 'Wide steppe junction bridging northern and southern routes.',
  },
  {
    id: 'caspian',
    name: 'Caspian Shore',
    region: 'River Crossing',
    kind: 'site',
    terrain: 'river',
    x: 685,
    y: 575,
    description: 'Coastal ferry crossing linking Samarkand to Sarai.',
  },
  {
    id: 'volga_ford',
    name: 'Volga Ford',
    region: 'Northern River',
    kind: 'site',
    terrain: 'river',
    x: 650,
    y: 445,
    description: 'Fast northern river ford into the Volga basin.',
  },
];

export const MAP_ROUTES: MapRouteConfig[] = [
  // East to Central
  { id: 'r_kh_or', from: 'khanbaliq', to: 'orkhon', terrain: 'steppe', distance: 150 },
  { id: 'r_or_ka', from: 'orkhon', to: 'karakorum', terrain: 'steppe', distance: 145 },
  { id: 'r_kh_go', from: 'khanbaliq', to: 'gobi_post', terrain: 'desert', distance: 155 },
  { id: 'r_go_du', from: 'gobi_post', to: 'dunhuang', terrain: 'desert', distance: 150 },
  { id: 'r_or_du', from: 'orkhon', to: 'dunhuang', terrain: 'steppe', distance: 165 },
  { id: 'r_ka_du', from: 'karakorum', to: 'dunhuang', terrain: 'steppe', distance: 150 },

  // Northern Mountain Corridor (prone to blizzards)
  { id: 'r_ka_ba', from: 'karakorum', to: 'baikal', terrain: 'mountain', distance: 135 },
  { id: 'r_ba_al', from: 'baikal', to: 'altai_pass', terrain: 'mountain', distance: 130 },
  { id: 'r_ka_al', from: 'karakorum', to: 'altai_pass', terrain: 'mountain', distance: 165 },
  { id: 'r_al_ir', from: 'altai_pass', to: 'irtysh', terrain: 'mountain', distance: 155 },
  { id: 'r_ir_sa', from: 'irtysh', to: 'sayan', terrain: 'steppe', distance: 145 },

  // Central & Southern Oasis Bypass
  { id: 'r_ka_tu', from: 'karakorum', to: 'turpan', terrain: 'steppe', distance: 165 },
  { id: 'r_du_tu', from: 'dunhuang', to: 'turpan', terrain: 'desert', distance: 155 },
  { id: 'r_du_ta', from: 'dunhuang', to: 'taklamakan', terrain: 'desert', distance: 155 },
  { id: 'r_tu_ks', from: 'turpan', to: 'kashgar', terrain: 'desert', distance: 155 },
  { id: 'r_ta_ks', from: 'taklamakan', to: 'kashgar', terrain: 'desert', distance: 155 },
  { id: 'r_al_tu', from: 'altai_pass', to: 'turpan', terrain: 'mountain', distance: 125 },
  { id: 'r_ir_ks', from: 'irtysh', to: 'kashgar', terrain: 'mountain', distance: 185 },

  // Western Crossroads & Rivers
  { id: 'r_ks_sm', from: 'kashgar', to: 'samarkand', terrain: 'river', distance: 150 },
  { id: 'r_sa_sm', from: 'sayan', to: 'samarkand', terrain: 'steppe', distance: 150 },
  { id: 'r_sm_ca', from: 'samarkand', to: 'caspian', terrain: 'river', distance: 170 },
  { id: 'r_sa_ca', from: 'sayan', to: 'caspian', terrain: 'steppe', distance: 150 },
  { id: 'r_sa_vo', from: 'sayan', to: 'volga_ford', terrain: 'river', distance: 165 },
  { id: 'r_vo_sr', from: 'volga_ford', to: 'sarai', terrain: 'river', distance: 145 },
  { id: 'r_ca_sr', from: 'caspian', to: 'sarai', terrain: 'river', distance: 160 },
];

export const DECREE_TEMPLATES = [
  {
    title: 'Grain Relief Order',
    flavor: 'Emergency harvest rations requested for steppe townships.',
  },
  {
    title: 'Border Intelligence Scroll',
    flavor: 'Scout report on mountain pass conditions and caravan safety.',
  },
  {
    title: 'Silk Road Tariff Charter',
    flavor: 'Updated trade weights and safe-passage seals for merchants.',
  },
  {
    title: 'Astronomical Calendar',
    flavor: 'Imperial observatory almanac for seasonal planting schedules.',
  },
  {
    title: 'Horse Census Ledger',
    flavor: 'Regional tally of remount herds and winter hay reserves.',
  },
  {
    title: 'Diplomatic Envoy Seal',
    flavor: 'Priority message establishing safe hospitality for visiting envoys.',
  },
];

export const UPGRADES: UpgradeConfig[] = [
  {
    id: 'swift_steeds',
    name: 'Swift Steppe Steeds',
    favorCost: 80,
    honorReq: 40,
    description: '+30% base courier speed across the entire Yam network.',
    realWorldNote: 'Like upgrading delivery fleets to faster vehicles to cut transit time.',
  },
  {
    id: 'fodder_caravans',
    name: 'Automated Fodder Caravans',
    favorCost: 100,
    honorReq: 75,
    description: 'All built stations automatically regenerate +1 horse & fodder every 18s.',
    realWorldNote: 'Mirroring scheduled supply-chain restocking so hubs never run dry.',
  },
  {
    id: 'winter_tack',
    name: 'Winter Tack & Snowshoes',
    favorCost: 90,
    honorReq: 100,
    description: 'Halves blizzard slowdown on mountain passes and reduces storm fatigue.',
    realWorldNote: 'All-weather gear keeps logistics moving safely during harsh seasons.',
  },
  {
    id: 'golden_paiza',
    name: 'Golden Paiza Express',
    favorCost: 140,
    honorReq: 140,
    description: '+25% Favor & Honor rewards per delivery and +20% courier stamina.',
    realWorldNote: 'Priority express tiers increase value and reliability for urgent dispatches.',
  },
];

export const VOCAB_TERMS: VocabTerm[] = [
  {
    id: 'yam',
    term: 'Örtöö / Yam',
    definition:
      'The historic Mongol relay postal network! "Örtöö" (Mongolian for checkpoint) or "Yam" connected Eurasia with evenly spaced stations so messages could travel over 200 miles a day.',
  },
  {
    id: 'paiza',
    term: 'Paiza',
    definition:
      'An official metal or wooden tablet worn by imperial couriers. Showing a paiza gave riders instant access to fresh horses, food, and shelter at every relay station.',
  },
  {
    id: 'station',
    term: 'Remount Station',
    definition:
      'A roadside hub stocked with rested horses and supplies. Instead of riding one tired horse for days, couriers swapped to a fresh horse in seconds — like a relay race!',
  },
  {
    id: 'fodder',
    term: 'Fodder',
    definition:
      'Hay, grain, and water stored to feed relay horses. If a station runs out of fodder, fresh horses are unavailable and couriers slow down.',
  },
  {
    id: 'logistics',
    term: 'Logistics',
    definition:
      'The smart planning of how people, supplies, and information move from place to place — balancing speed, cost, weather, and backup routes.',
  },
  {
    id: 'bottleneck',
    term: 'Bottleneck',
    definition:
      'A narrow or blocked part of a route (like a snowed-in mountain pass) that slows down the whole network until traffic is rerouted around it.',
  },
  {
    id: 'wear',
    term: 'Terrain Wear',
    definition:
      'Damage to trails and stables caused by heavy hoof traffic and weather. Regular repairs keep couriers moving at top speed.',
  },
  {
    id: 'favor',
    term: 'Imperial Favor',
    definition:
      'Resources and funding granted by the Imperial Court for fast, reliable deliveries. Spend Favor to build stations, restock fodder, and reinforce stables.',
  },
];

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    index: 0,
    tag: 'Step 1 / 4',
    title: 'Build a Remount Station',
    bodyHtml:
      'Welcome, Chief of the Imperial Relay! Tap the glowing <strong style="color:#ffe294">Orkhon Valley</strong> site on the map and click <strong>Build Remount Station</strong>. Evenly spaced <span class="vocab-term" data-term="station">remount stations</span> let couriers swap to fresh horses!',
    highlightNodeId: 'orkhon',
  },
  {
    index: 1,
    tag: 'Step 2 / 4',
    title: 'Dispatch a Paiza Courier',
    bodyHtml:
      'Great work! Now click <strong>Dispatch Courier</strong> on the active Imperial Decree card (bottom right). Your <span class="vocab-term" data-term="paiza">paiza-pass</span> rider will gallop from Khanbaliq through Orkhon Valley to Karakorum!',
    highlightNodeId: 'khanbaliq',
  },
  {
    index: 2,
    tag: 'Step 3 / 4',
    title: 'Stock Fresh Horses & Fodder',
    bodyHtml:
      'Every horse swap uses <span class="vocab-term" data-term="fodder">fodder</span> and fresh mounts. Tap <strong>Orkhon Valley</strong> again and click <strong>Restock Horses</strong> to practice keeping your supply chain full.',
    highlightNodeId: 'orkhon',
  },
  {
    index: 3,
    tag: 'Step 4 / 4',
    title: 'Handle a Winter Bottleneck',
    bodyHtml:
      'A winter blizzard just hit the northern <strong>Altai Pass</strong>! That creates a <span class="vocab-term" data-term="bottleneck">bottleneck</span>. Tap <strong>Turpan Basin</strong> (to the south) and build a bypass station so couriers can detour around the storm!',
    highlightNodeId: 'turpan',
    highlightRouteId: 'r_ka_al',
  },
];

export const WIZARD_TOPICS: Record<WizardTopic, WizardContent> = {
  blizzard: {
    topic: 'blizzard',
    kicker: 'Weather Hazard Discovered',
    title: 'Winter Bottlenecks & Rerouting',
    bodyHtml:
      'Harsh winter blizzards sweep across northern mountain passes, cutting courier speed to a crawl. You can tap any snowed-in route to <strong>Close Pass</strong> and force couriers onto a safer southern <span class="vocab-term" data-term="station">oasis bypass</span>, or build stations along alternative trails!',
    realWorld:
      'Airlines, shipping fleets, and delivery trucks use the exact same rerouting strategy during winter storms — building redundant paths prevents a single bottleneck from halting the entire network.',
  },
  wear: {
    topic: 'wear',
    kicker: 'Infrastructure Alert',
    title: 'Terrain Wear & Maintenance',
    bodyHtml:
      'Heavy courier traffic gradually causes <span class="vocab-term" data-term="wear">terrain wear</span> on stations and trails. When durability drops low, horse swaps slow down. Tap worn stations to <strong>Repair</strong> them, or upgrade to a <strong>Reinforced Stable</strong> to cut wear in half.',
    realWorld:
      'Preventive maintenance on highways, railways, and airport runways costs far less than letting busy infrastructure break down during peak demand.',
  },
  bandits: {
    topic: 'bandits',
    kicker: 'Security Alert',
    title: 'Bandit Raids & Reinforced Stables',
    bodyHtml:
      'Steppe bandits occasionally ambush unguarded stretches, delaying couriers and costing <span class="vocab-term" data-term="favor">Imperial Favor</span>. Upgrade an adjacent station into a <strong>Reinforced Stable</strong> — its watchtower guards automatically protect every connected route!',
    realWorld:
      'Real-world logistics networks combine physical security, escort patrols, and monitored checkpoints to keep valuable shipments safe across long distances.',
  },
  upgrades: {
    topic: 'upgrades',
    kicker: 'Network Evolution',
    title: 'Imperial Upgrades Unlocked',
    bodyHtml:
      'Your growing Honor has caught the attention of the Imperial Chancery! Open the <strong>★ Upgrades</strong> menu in the top bar to invest in faster steppe steeds, automated <span class="vocab-term" data-term="fodder">fodder</span> caravans, and winter riding gear.',
    realWorld:
      'As real supply networks mature, reinvesting earnings into automation, faster fleets, and all-weather equipment multiplies efficiency across every route.',
  },
};
