import type { ConceptEntry, ConceptId, MapNode, RoadEdge, SeasonInfo } from '../types';

export const MAP_WIDTH = 2048;
export const MAP_HEIGHT = 1024;

/**
 * 14 hand-placed campaign nodes aligned to the natural topography of tapestry_map.png
 * (rivers, stone bridges, golden wheat valleys, woodlands, hills, and eastern port).
 * All place and commander names are original fictional 1370s-style French names.
 */
export const MAP_NODES: MapNode[] = [
  {
    id: 'bourg_ouest',
    name: "Bourg-d'Ouest",
    type: 'start',
    x: 210,
    y: 550,
    description: 'Western staging town where your baggage wagons and cavalry assemble for the autumn campaign.',
    iconScale: 0.48,
  },
  {
    id: 'bois_vert',
    name: 'Bois-Vert',
    type: 'forest',
    x: 430,
    y: 350,
    description: 'Sheltered oak woodland rich in dry firewood and tree-line cover against hilltop scouts.',
    harvestBonus: { fodder: 8, provisions: 6, firewood: 26 },
    iconScale: 0.48,
  },
  {
    id: 'val_dor',
    name: "Val-d'Or",
    type: 'valley',
    x: 515,
    y: 625,
    description: 'Unplundered riverside wheat valley. Diverting wagons here secures grain and sparks a Forage Sprint!',
    harvestBonus: { fodder: 36, provisions: 28, firewood: 12 },
    iconScale: 0.50,
  },
  {
    id: 'fort_gris',
    name: 'Fort-le-Gris',
    type: 'fortress',
    x: 650,
    y: 410,
    description: "Stronghold garrisoned by Constable Thibault de Valois. Surrounding farms are cleared—foraging here is denied.",
    denialRadius: 175,
    iconScale: 0.52,
  },
  {
    id: 'pont_sud',
    name: 'Pont-du-Sud',
    type: 'bridge',
    x: 810,
    y: 625,
    description: 'Lower stone arch bridge over the river, watched by a nearby ridge beacon.',
    iconScale: 0.44,
  },
  {
    id: 'bois_nord',
    name: 'Forêt-du-Nord',
    type: 'forest',
    x: 785,
    y: 220,
    description: 'High northern timberline bypassing Fort-le-Gris. Longer trek, but abundant firewood and shelter.',
    harvestBonus: { fodder: 10, provisions: 6, firewood: 28 },
    iconScale: 0.48,
  },
  {
    id: 'val_bles',
    name: 'Vaux-des-Blés',
    type: 'valley',
    x: 1060,
    y: 345,
    description: 'Broad golden harvest basin tucked above the central river bend. Rich horse fodder and bread grain.',
    harvestBonus: { fodder: 38, provisions: 30, firewood: 12 },
    iconScale: 0.50,
  },
  {
    id: 'tour_guet',
    name: 'Tour-du-Guet',
    type: 'beacon',
    x: 1095,
    y: 685,
    description: 'Hilltop stone watchtower overlooking the southern road. Smoke signals here warn of approaching patrols.',
    iconScale: 0.46,
  },
  {
    id: 'pont_nord',
    name: 'Pont-sur-Loir',
    type: 'bridge',
    x: 1225,
    y: 455,
    description: 'Central stone bridge crossing the swift slate-blue river toward the eastern marches.',
    iconScale: 0.44,
  },
  {
    id: 'val_haut',
    name: 'Mire-Vallée',
    type: 'valley',
    x: 1380,
    y: 205,
    description: 'Quiet upland valley untouched by scorched-earth raids. Ideal for a late-season Forage Sprint.',
    harvestBonus: { fodder: 36, provisions: 28, firewood: 14 },
    iconScale: 0.50,
  },
  {
    id: 'chateau_noir',
    name: 'Château-Noir',
    type: 'fortress',
    x: 1365,
    y: 595,
    description: "Constable Thibault's main central bastion. Patrol riders sortie frequently across its crimson denial zone.",
    denialRadius: 230,
    iconScale: 0.54,
  },
  {
    id: 'bois_est',
    name: "Bois-d'Est",
    type: 'forest',
    x: 1625,
    y: 350,
    description: 'Dense eastern pine-and-oak grove providing quiet dusk staging before the final push to the coast.',
    harvestBonus: { fodder: 10, provisions: 8, firewood: 26 },
    iconScale: 0.48,
  },
  {
    id: 'tour_fer',
    name: 'Tour-de-Fer',
    type: 'fortress',
    x: 1585,
    y: 660,
    description: 'Southern coastal guard fortress denying forage along the direct southern road to the harbor.',
    denialRadius: 200,
    iconScale: 0.50,
  },
  {
    id: 'port_mer',
    name: 'Port-de-la-Mer',
    type: 'port',
    x: 1840,
    y: 510,
    description: 'Fortified coastal extraction port! Reach the harbor with your march column intact to complete the campaign.',
    iconScale: 0.58,
  },
];

export const ROAD_EDGES: RoadEdge[] = [
  // From Bourg-d'Ouest
  { from: 'bourg_ouest', to: 'bois_vert', days: 2, condition: 'forest' },
  { from: 'bourg_ouest', to: 'val_dor', days: 2, condition: 'valley' },
  { from: 'bourg_ouest', to: 'fort_gris', days: 2, condition: 'cobble' },
  // Western sector
  { from: 'bois_vert', to: 'bois_nord', days: 2, condition: 'forest' },
  { from: 'bois_vert', to: 'fort_gris', days: 2, condition: 'cobble' },
  { from: 'val_dor', to: 'fort_gris', days: 2, condition: 'cobble' },
  { from: 'val_dor', to: 'pont_sud', days: 2, condition: 'bridge' },
  { from: 'fort_gris', to: 'pont_sud', days: 2, condition: 'bridge' },
  { from: 'fort_gris', to: 'val_bles', days: 2, condition: 'valley' },
  // Central sector
  { from: 'bois_nord', to: 'val_bles', days: 2, condition: 'valley' },
  { from: 'pont_sud', to: 'tour_guet', days: 2, condition: 'cobble' },
  { from: 'pont_sud', to: 'pont_nord', days: 2, condition: 'bridge' },
  { from: 'val_bles', to: 'pont_nord', days: 2, condition: 'bridge' },
  { from: 'val_bles', to: 'val_haut', days: 2, condition: 'valley' },
  // Eastern crossings
  { from: 'tour_guet', to: 'chateau_noir', days: 2, condition: 'cobble' },
  { from: 'pont_nord', to: 'chateau_noir', days: 2, condition: 'cobble' },
  { from: 'pont_nord', to: 'val_haut', days: 2, condition: 'valley' },
  { from: 'pont_nord', to: 'bois_est', days: 2, condition: 'forest' },
  { from: 'val_haut', to: 'bois_est', days: 2, condition: 'forest' },
  { from: 'chateau_noir', to: 'bois_est', days: 2, condition: 'forest' },
  { from: 'chateau_noir', to: 'tour_fer', days: 2, condition: 'cobble' },
  // Final approaches to Port-de-la-Mer
  { from: 'bois_est', to: 'port_mer', days: 2, condition: 'cobble' },
  { from: 'chateau_noir', to: 'port_mer', days: 3, condition: 'cobble' },
  { from: 'tour_fer', to: 'port_mer', days: 2, condition: 'cobble' },
];

export const SEASONS: SeasonInfo[] = [
  {
    name: 'Late Summer',
    weatherLabel: 'Dry Roads',
    fodderMultiplier: 1.0,
    firewoodDrain: 4,
    speedMultiplier: 1.0,
    tintHex: 0xfff8ea,
  },
  {
    name: 'Early Autumn',
    weatherLabel: 'Damp Ruts',
    fodderMultiplier: 1.15,
    firewoodDrain: 6,
    speedMultiplier: 0.92,
    tintHex: 0xf4e3c8,
  },
  {
    name: 'Late Autumn',
    weatherLabel: 'Muddy Tracks',
    fodderMultiplier: 1.28,
    firewoodDrain: 8,
    speedMultiplier: 0.84,
    tintHex: 0xdccbb2,
  },
  {
    name: 'Early Winter',
    weatherLabel: 'Frost & Mire',
    fodderMultiplier: 1.4,
    firewoodDrain: 11,
    speedMultiplier: 0.76,
    tintHex: 0xc5ccd6,
  },
];

export function getSeasonForDay(day: number): SeasonInfo {
  if (day <= 5) return SEASONS[0];
  if (day <= 10) return SEASONS[1];
  if (day <= 15) return SEASONS[2];
  return SEASONS[3];
}

export const CONCEPTS: Record<ConceptId, ConceptEntry> = {
  chevauchee: {
    id: 'chevauchee',
    title: 'What Is a Chevauchée?',
    term: 'Chevauchée (Long-Distance Raid)',
    plainDefinition:
      'A chevauchée (shev-oh-SHAY) was a fast, mounted military expedition across enemy countryside. Because medieval wagons could only carry a few days of grain, the column had to live off local farms as it marched.',
    historicalContext:
      'In the 1370s, raiding columns crossed hundreds of miles of French roads. Keeping horses fed and soldiers united—called Cohesion—was often harder than fighting a battle.',
    realWorldLink:
      'Modern long-haul logistics works the same way: a delivery fleet or expedition must budget fuel, food, and rest stops along its route, not just the straight-line distance.',
  },
  foraging_radius: {
    id: 'foraging_radius',
    title: 'Daily Horse-Fodder Radius',
    term: 'Foraging Radius',
    plainDefinition:
      'The golden-green circle around your wagon column shows how far outriders can ride in one day to gather hay, oats, and water for the horses. A cohesive, well-fed column has a wider foraging circle.',
    historicalContext:
      'Warhorses and draft oxen ate roughly 20 pounds of grain and grass every single day. If Fodder runs empty, wagons slow to a crawl and column Cohesion drops rapidly.',
    realWorldLink:
      'Think of this like an electric vehicle\'s charging range or a hiker\'s daily water reach: your operating radius shrinks whenever resources run low.',
  },
  fabian_defense: {
    id: 'fabian_defense',
    title: 'Fabian Defense & Denial Zones',
    term: 'Fabian Defense (Scorched-Earth Denial)',
    plainDefinition:
      'Instead of risking a huge open battle, Constable Thibault de Valois locks grain inside walled towns and clears nearby fields. Those red rings are Denial Zones: inside them, your foraging yields almost nothing and patrols harass your wagons.',
    historicalContext:
      'Named after an ancient Roman strategy of wearing down an invader through patience and supply denial, this approach turned distance and hunger into France\'s strongest weapons in the 1370s.',
    realWorldLink:
      'In project planning and risk management, avoiding high-friction bottlenecks—even if a detour looks longer on paper—often saves more time and resources than pushing straight through.',
  },
  valley_forage: {
    id: 'valley_forage',
    title: 'Valley Detour & Forage Sprint',
    term: 'Forage Sprint',
    plainDefinition:
      'When main roads are denied or fodder dips low, diverting into an unplundered golden valley lets your wagons load fresh hay and bread. Well-fed horses then surge ahead with a temporary Forage Sprint (+45% march speed for 2 legs)!',
    historicalContext:
      'Quartermasters constantly weighed whether a 1-day detour into a fertile river valley would pay for itself in faster marching over the next week.',
    realWorldLink:
      'This mirrors supply-chain hub stops: taking a short detour to a well-stocked warehouse or refueling depot can make the rest of your journey faster and safer.',
  },
  beacon_halt: {
    id: 'beacon_halt',
    title: 'Beacon Smoke & Defensive Halt',
    term: 'Defensive Halt (Tree-Line Concealment)',
    plainDefinition:
      'Hilltop watchtowers light signal braziers when enemy patrols ride out. Ordering a Defensive Halt pulls your wagons under nearby tree lines and lights small, sheltered campfires—keeping morale warm and steady while patrols pass by!',
    historicalContext:
      'Early warning from scouts and hilltop smoke gave disciplined columns precious minutes to conceal baggage trains instead of losing wagons in a chaotic ambush.',
    realWorldLink:
      'Early-warning alerts—like storm radar or traffic advisories—let teams pause safely and shelter equipment rather than taking avoidable damage.',
  },
  cold_provisions: {
    id: 'cold_provisions',
    title: 'Cold Provisions & Dusk March',
    term: 'Cold Camp & Dusk March',
    plainDefinition:
      'When Firewood runs low (or when smoke would give away your camp), soldiers eat cold rations silently with zero firewood spent, then pack wagons quietly to slip along the road at dusk with far lower ambush risk!',
    historicalContext:
      'Smoke rising above treetops could be seen miles away by fortress lookouts. Cold camps traded a little comfort (Cohesion) for total stealth and fuel conservation.',
    realWorldLink:
      'Resource conservation under constraints: when fuel or power is scarce, switching to a low-energy mode lets you reach your destination safely.',
  },
  seasonal_attrition: {
    id: 'seasonal_attrition',
    title: 'Seasonal Roads & Attrition',
    term: 'Attrition',
    plainDefinition:
      'Attrition is the gradual wearing down of a group through mud, cold weather, hunger, and exhaustion rather than direct combat. As Summer turns to Autumn and Winter, roads grow muddier and campfires burn more firewood.',
    historicalContext:
      'In 1370s campaigns, autumn rains turned dirt roads into axle-deep mud, forcing commanders to finish their march before winter frost set in.',
    realWorldLink:
      'Seasonal planning matters in real life too—from winter road maintenance and shipping schedules to packing for changing mountain weather.',
  },
};

export interface TutorialStep {
  step: number;
  title: string;
  body: string;
  nextLabel: string;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    step: 1,
    title: 'Your Mission: Reach Port-de-la-Mer',
    body: 'You are the Campaign Quartermaster in 1372 France. Guide your supply column from Bourg-d\'Ouest (left) to Port-de-la-Mer (far right) before Cohesion collapses or supplies run dry.',
    nextLabel: 'Next: Supply Bars',
  },
  {
    step: 2,
    title: 'Watch Your 4 Supply Bars',
    body: 'Track Fodder (feeds horses), Provisions (feeds troops), Firewood (warms camps), and Cohesion (morale & unity). Keep Fodder and Provisions above zero so your column stays fast and united.',
    nextLabel: 'Next: Rings & Zones',
  },
  {
    step: 3,
    title: 'Foraging Ring vs. Red Denial Zones',
    body: 'The golden circle around your wagons is your daily Horse-Fodder Radius. Red rings around Constable Thibault\'s fortresses are Fabian Denial Zones—crops are cleared there and patrols roam!',
    nextLabel: 'Next: Plan Your Route',
  },
  {
    step: 4,
    title: 'Tap a Highlighted Town or Valley!',
    body: 'Tap any glowing connected location—like golden Val-d\'Or or sheltered Bois-Vert—to compare travel days, supply cost, and risk. Ready to chart your first march?',
    nextLabel: 'Start Marching!',
  },
];
