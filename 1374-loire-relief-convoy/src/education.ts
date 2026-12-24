export interface EduPrompt {
  id: string;
  tag: string;
  title: string;
  body: string;
  realWorld: string;
  stepLabel?: string;
}

export const TUTORIAL_STEPS: EduPrompt[] = [
  {
    id: 'tut_1',
    tag: 'Interactive Tutorial',
    stepLabel: 'Step 1 of 3',
    title: 'Keep Orléans Fed!',
    body: 'It is April 1429. The city of Orléans on the right bank is surrounded, and its Granary food reserves slowly tick down. Deliver 6 supply barges upstream from the staging dock before the Granary hits 0%!',
    realWorld: 'Supply chain managers track "burn rate" (how fast food or supplies are used) so deliveries arrive before reserves run dry.',
  },
  {
    id: 'tut_2',
    tag: 'Interactive Tutorial',
    stepLabel: 'Step 2 of 3',
    title: 'Read the Wind-Vane Dial',
    body: 'The Loire River flows right-to-left, so sailing upstream to Orléans takes wind power! Watch the brass Wind-Vane at the bottom-left: launch barges when it turns green (Tailwind — East). Hold back during red Headwinds!',
    realWorld: 'Before steam engines, river captains planned departure "sail windows" around wind direction, river currents, and weather forecasts.',
  },
  {
    id: 'tut_3',
    tag: 'Interactive Tutorial',
    stepLabel: 'Step 3 of 3',
    title: 'Steer Channels & Send Escorts',
    body: 'Pick North, Center, or South before launching—and tap any sailing barge to shift channels around river snags! When a barge nears a fortified Bastille, tap the Bastille (or click Escort Ferry) to send an overland wagon to screen it.',
    realWorld: 'Logistics coordinators combine river transport with overland road escorts to protect cargo at narrow chokepoints.',
  },
];

export type ContextTopic =
  | 'bastille_threat'
  | 'fog_bank'
  | 'spring_flood'
  | 'contraband_overload'
  | 'upgrades_ready';

export const CONTEXT_PROMPTS: Record<ContextTopic, EduPrompt> = {
  bastille_threat: {
    id: 'bastille_threat',
    tag: 'New Concept: Escort Screening',
    title: 'Fortified Bastille Ahead!',
    body: 'Ring-fortified Bastilles along the riverbank fire arrows at passing barges inside their dashed red circles. Tap any Bastille or press "Escort Ferry" to send a covered overland escort wagon that draws their attention for 10 seconds!',
    realWorld: 'Coordinating land and water teams is called "intermodal logistics"—using roads and rivers together to overcome obstacles.',
  },
  fog_bank: {
    id: 'fog_bank',
    tag: 'New Hazard: Fog Bank',
    title: 'Sudden River Fog!',
    body: 'A thick Loire fog bank has rolled across the middle channels! Submerged snags and rival patrol boats are now hidden inside the mist. Remember which channels were clear, or buy the Lead-Line Sounder in Upgrades to see through fog.',
    realWorld: 'Low visibility is a major maritime risk. Historic pilots memorized safe channel markers and used weighted depth lines to avoid running aground.',
  },
  spring_flood: {
    id: 'spring_flood',
    tag: 'New Hazard: Spring Snowmelt',
    title: 'Spring Snowmelt Flood Surge!',
    body: 'Warm spring weather melted mountain snow upstream, causing a sudden flood surge! Moored supply crates are breaking loose and drifting downstream. Tap or click floating crates before they wash away to rescue bonus food and coin!',
    realWorld: 'Seasonal river floods change water speed and threaten docked cargo. Modern ports use flood barriers and heavy mooring chains to prevent losses.',
  },
  contraband_overload: {
    id: 'contraband_overload',
    tag: 'Risk vs. Reward: Overloading',
    title: 'Contraband Grain Overload Active',
    body: 'Packing extra grain onto a barge doubles your Coin reward (2× Coin!) and adds +10% extra food, but the heavier load makes the barge 30% slower—leaving it in archer range longer. Use it only during strong green Tailwinds!',
    realWorld: 'Every cargo ship has a "load line" (Plimsoll line). Overloading increases profit per trip but slows handling and raises safety risks.',
  },
  upgrades_ready: {
    id: 'upgrades_ready',
    tag: 'Fleet Progression',
    title: 'Logistics Workshop Ready!',
    body: 'You have earned enough Coin to upgrade your relief fleet! Open the Upgrades menu in the top-right to reinforce oak hulls against arrows, or unlock realistic navigation tools like the Lead-Line Sounder and Signal Flags.',
    realWorld: 'Reinvesting earnings into better equipment and navigation instruments makes a supply route safer and more reliable over time.',
  },
};

export interface GlossaryItem {
  term: string;
  definition: string;
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: 'Granary Reserves',
    definition: 'A city’s stored grain and food supply. In a siege, keeping the granary above 0% is essential for survival.',
  },
  {
    term: 'Tailwind vs. Headwind',
    definition: 'A tailwind blows in the direction you want to sail (East, upstream), boosting speed. A headwind blows against you (West), slowing barges down.',
  },
  {
    term: 'Ring-Fortified Bastille',
    definition: 'A timber-and-stone defensive fort built along a riverbank to block supply convoys with archer fire.',
  },
  {
    term: 'Overland Escort Ferry',
    definition: 'A land convoy traveling the riverbank road to screen or distract a bastille so water barges can slip past safely.',
  },
  {
    term: 'River Snag & Sandbar',
    definition: 'Submerged tree trunks or shallow sand ridges that damage wooden hulls if a barge does not steer into a clear channel.',
  },
  {
    term: 'Overload & Draft',
    definition: 'Piling extra cargo onto a vessel makes it sit deeper in the water (deeper draft), earning double coin at the cost of slower handling.',
  },
  {
    term: 'Lead-Line Sounder',
    definition: 'A weighted rope marked with knots that river pilots dropped overboard to measure water depth and detect hazards in thick fog.',
  },
];
