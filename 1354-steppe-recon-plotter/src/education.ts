import type { ConceptEntry, GlossaryEntry, TutorialStep } from './types';

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: '1. Your Role: Steppe Cartography Analyst',
    body: 'It is 1223 on the Pontic Steppe. Fast steppe scouts are using a "screen-and-draw" feint to lure your Coalition apart. Your goal is to survive 10 days with Coalition Cohesion at 50% or higher — or gather 5 Verified Intel sightings while staying united.',
    tip: 'Notice the coordinate grid (A1–J8). Ridges (^) boost sight, Rivers (~) slow marches, and Timber Hollows (T) shelter troops from storms.',
    focusArea: 'map',
  },
  {
    title: '2. Plot Daily March Orders',
    body: 'Select one of your three Coalition detachments (Vanguard, Center HQ, or Rear) on the right panel. Then tap or click any highlighted green tile on the map to plot their daily march.',
    tip: 'Keep detachments within 2–3 tiles of Center HQ so they can support each other and avoid dangerous delays!',
    focusArea: 'units',
  },
  {
    title: '3. Visibility Cones & Fog of War',
    body: 'The teal shaded arcs show each unit’s Line of Sight. Scouts outside these cones are hidden. When you spot an enemy scout, their marker appears — and if they slip away, a dashed "?" marker shows their last known position and heading.',
    tip: 'Use "Rotate Cone" and tap any direction on the map to scan flanks without moving.',
    focusArea: 'actions',
  },
  {
    title: '4. Communication Lag & Couriers',
    body: 'Orders travel from Center HQ. If Vanguard or Rear moves more than 2.5 tiles away, orders suffer Communication Lag (1–2 days delay!). Use the "Courier" action to send a fast pigeon or rider for instant delivery — but watch out for interception in enemy scout zones!',
    tip: 'Just like real-world logistics and space probes, distance creates signal delay.',
    focusArea: 'actions',
  },
  {
    title: '5. Supplies, Shelter & Advancing the Day',
    body: 'Marching uses Supply rations, and Steppe Squalls drain strength if units are exposed. Use "Forage" to restock, "Shelter" to hide and ride out storms, or "Counter" to push back adjacent scouts. When ready, press "Advance Day"!',
    tip: 'You can open the K-12 Glossary anytime from the top bar to review key terms.',
    focusArea: 'advance',
  },
];

export const CONCEPTS: Record<string, ConceptEntry> = {
  comm_lag: {
    id: 'comm_lag',
    tag: 'Logistics & Signals Concept',
    title: 'Communication Lag Detected',
    body: 'One of your detachments has marched far from Center HQ. Because messages travel at horse or bird speed across the open steppe, new orders now take 1–2 extra days to arrive! You can pull units closer to restore instant command, or dispatch a Courier to cut the delay.',
    realWorld: 'Signal delay happens today too! NASA engineers wait 4 to 24 minutes for radio commands to reach Mars rovers, so they plan carefully ahead and keep systems coordinated.',
  },
  courier_intercept: {
    id: 'courier_intercept',
    tag: 'Intelligence & Security Concept',
    title: 'Courier Intercepted — Misdirection Triggered!',
    body: 'Your courier crossed an area watched by enemy scouts and was intercepted! Because the enemy now knows your plotted route, they have launched a Misdirection tactic — planting a false decoy trail to pull your Vanguard out of position.',
    realWorld: 'In modern cybersecurity, sending unencrypted messages across an untrusted network lets observers intercept or spoof your data. Analysts verify signals from multiple sources before acting.',
  },
  feint_draw: {
    id: 'feint_draw',
    tag: 'Strategy Concept',
    title: 'Screen-and-Draw Feint Observed',
    body: 'Notice how the enemy scout screen pulls back whenever your Vanguard advances? This is a classic "feint": a fake retreat meant to stretch your Coalition across rivers and ridges until your Vanguard is isolated from Center HQ and Rear.',
    realWorld: 'Data analysts and critical thinkers watch for "decoy patterns" too — looking at the whole system (your full map and cohesion) instead of reacting to a single distracting signal.',
  },
  ridge_los: {
    id: 'ridge_los',
    tag: 'Cartography Concept',
    title: 'High Ground Extends Line of Sight',
    body: 'Moving onto a High Ridge (^) elevates your scouts above the flat grassland, expanding their visibility cone by +1.5 tiles so you can spot enemy screens earlier and plan safer routes.',
    realWorld: 'Modern cartographers use elevation contour maps (topography) to place weather radar stations, wildfire lookout towers, and cell phone antennas where they have the clearest line of sight.',
  },
  foraging_supply: {
    id: 'foraging_supply',
    tag: 'Supply Chain Concept',
    title: 'Foraging & Supply Spacing',
    body: 'Detachments consume rations every day they march. If Supply drops below 25%, troops weaken rapidly. Pausing for a day to Forage — especially near Timber Hollows (T) or open steppe — replenishes rations and keeps your column resilient.',
    realWorld: 'Real-world emergency relief teams and shipping networks calculate "supply spacing" and buffer stock so food, water, and fuel never run out between distribution hubs.',
  },
  weather_shelter: {
    id: 'weather_shelter',
    tag: 'Meteorology & Safety Concept',
    title: 'Steppe Squall Incoming',
    body: 'A sudden Steppe Squall has reduced visibility cones across the grid and drains strength from exposed columns. Using the "Shelter" action (especially in Timber Hollows) protects your troops and hides them from enemy scouts.',
    realWorld: 'Aviation dispatchers and maritime navigators check weather forecasts before plotting routes, choosing sheltered harbors or alternate corridors when storms reduce visibility.',
  },
  tactical_counter: {
    id: 'tactical_counter',
    tag: 'Tactical Decision Concept',
    title: 'Tactical Counter-Attack',
    body: 'When an enemy scout unit gets within close range, a disciplined Counter-Attack drives their screen back and confirms their true strength — without breaking formation to chase them across the steppe!',
    realWorld: 'Effective decision-making weighs risk vs. reward: taking a measured, well-supported action beats chasing an uncertain target without backup.',
  },
};

export const GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Reconnaissance (Recon)',
    definition: 'Careful scouting and observation to gather information about terrain, weather, and where other groups are moving.',
    realWorld: 'Real-World Link: Environmental surveyors and satellite mappers gather recon data before building roads or planning rescue missions.',
  },
  {
    term: 'Vanguard',
    definition: 'The leading group marching at the front of a formation to scout the path and warn the main body of hazards.',
    realWorld: 'Real-World Link: Lead snowplows or expedition pathfinders test route safety ahead of a convoy.',
  },
  {
    term: 'Communication Lag',
    definition: 'The time delay between sending a message or order and having it arrive and be acted upon.',
    realWorld: 'Real-World Link: Space probe radio delays, internet latency (ping), and global supply-chain lead times.',
  },
  {
    term: 'Screen-and-Draw Feint',
    definition: 'A trick where fast scouts hide the main force ("screen") and pretend to retreat ("draw") to pull rivals into stretching too far apart.',
    realWorld: 'Real-World Link: Recognizing misleading trends or distractions in data analysis so you stay focused on the bigger picture.',
  },
  {
    term: 'Line of Sight (Visibility Cone)',
    definition: 'The unobstructed area a scout can actually see in the direction they are facing. High ridges extend it; storms shrink it.',
    realWorld: 'Real-World Link: Used in urban planning, radio tower placement, and wildlife observation.',
  },
  {
    term: 'Coalition Cohesion',
    definition: 'How well separated allied groups stay close enough to share supplies, clear messages, and mutual protection.',
    realWorld: 'Real-World Link: Team coordination in emergency response, where units must stay within radio and backup range.',
  },
  {
    term: 'Foraging',
    definition: 'Gathering local food, water, and pasture along a route to replenish supplies during a long journey.',
    realWorld: 'Real-World Link: Resupply checkpoints and local sourcing in expedition and disaster-relief logistics.',
  },
  {
    term: 'Topography & Contours',
    definition: 'The shape and elevation of the land. Contour rings on a map show hills and ridges without needing 3D graphics.',
    realWorld: 'Real-World Link: Hiking maps, flood-plain engineering, and Geographic Information Systems (GIS).',
  },
  {
    term: 'Courier Interception',
    definition: 'When a messenger (pigeon or rider) is caught crossing watched territory, causing orders to fail or leak information.',
    realWorld: 'Real-World Link: Network security and encryption protect messages from being read or altered in transit.',
  },
];
