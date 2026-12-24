import { EduDialogContent, EduTopicId, SignalCode } from '../types';

export const SIGNAL_CODE_INFO: Record<
  SignalCode,
  { name: string; dayLabel: string; nightLabel: string; threatTitle: string }
> = {
  1: {
    name: 'Scout',
    dayLabel: '1 Smoke Plume',
    nightLabel: '1 Fire Beacon',
    threatTitle: 'Small Scout Party',
  },
  2: {
    name: 'Cavalry',
    dayLabel: '2 Smoke Plumes',
    nightLabel: '2 Fire Beacons',
    threatTitle: 'Fast Cavalry Raid',
  },
  3: {
    name: 'Siege',
    dayLabel: '3 Smoke Plumes',
    nightLabel: '3 Fire Beacons',
    threatTitle: 'Major Siege Force',
  },
};

export const TUTORIAL_STEPS: Array<{ stepLabel: string; desktop: string; touch: string }> = [
  {
    stepLabel: 'Tutorial · Step 1 of 3',
    desktop: 'An enemy Scout (Code 1) appeared at Juyong Pass! Confirm Signal Code 1 at the bottom, then drag from Juyong Pass to an adjacent Watchtower.',
    touch: 'An enemy Scout (Code 1) appeared at Juyong Pass! Tap Juyong Pass, then tap a nearby Watchtower to wire your first relay.',
  },
  {
    stepLabel: 'Tutorial · Step 2 of 3',
    desktop: 'Great link! Keep wiring watchtowers east all the way to the Beijing Garrison so the smoke signal can travel hop-by-hop.',
    touch: 'Great link! Tap each watchtower eastward to chain your signal all the way to the Beijing Garrison.',
  },
  {
    stepLabel: 'Tutorial · Step 3 of 3',
    desktop: 'Signal in transit! Disconnect idle towers (click a lit link or press Clear Relays) to conserve firewood for the next alarm.',
    touch: 'Signal in transit! Tap an existing link (or Clear Relays) when done so your towers save firewood.',
  },
];

export const EDU_DIALOGS: Record<EduTopicId, EduDialogContent> = {
  welcome_network: {
    id: 'welcome_network',
    kicker: 'Ming Frontier Field Guide · 1/5',
    title: 'Multi-Hop Beacon Relays',
    body: 'Along the Ming Great Wall, watchtowers (Fengsui) stood miles apart so guards could pass warnings hundreds of miles to Beijing in just a few hours. Each lit tower burns firewood—disconnect unused routes to save fuel!',
    vocabTerm: 'Multi-Hop Relay:',
    vocabDef: 'Passing a message step-by-step from one station to the next until it reaches a distant headquarters.',
    realWorld: 'Modern internet routers and cell towers pass data packets hop-by-hop across networks using the exact same principle!',
  },
  wind_drift: {
    id: 'wind_drift',
    kicker: 'Weather Briefing · 2/5',
    title: 'Wind Vane & Smoke Drift',
    body: 'A strong mountain gust is blowing! During daytime, heavy winds push smoke plumes sideways. Watch the Wind Vane Compass at the top right—links fighting directly into a strong headwind lose clarity (amber dashed line) and must be rerouted.',
    vocabTerm: 'Line of Sight & Drift:',
    vocabDef: 'A clear visual path between two towers; strong gusts bend smoke plumes off-course so distant towers cannot count the plumes.',
    realWorld: 'Weather balloons, airports, and wireless radio engineers still measure wind and atmospheric interference when planning signal paths.',
  },
  mountain_mist: {
    id: 'mountain_mist',
    kicker: 'Hazard Alert · 3/5',
    title: 'Sudden Mountain Mist',
    body: 'Thick valley mist has rolled across the ridges! Any watchtower or relay corridor covered by mist cannot see smoke or fire signals. Reroute your chain around the mist bank until the wind clears it.',
    vocabTerm: 'Redundant Routing:',
    vocabDef: 'Having backup paths ready so a message still arrives even when one corridor is blocked.',
    realWorld: 'Emergency communication networks and cloud data centers automatically reroute around storms or broken cables.',
  },
  harvest_caravan: {
    id: 'harvest_caravan',
    kicker: 'Logistics Update · 4/5',
    title: 'Harvest Tribute Caravan',
    body: 'A Ming supply caravan carrying dried firewood and rare frontier herbs is traveling along the pass road! Click or tap the moving caravan wagon to restock firewood at nearby watchtowers and boost Garrison morale before winter.',
    vocabTerm: 'Supply Logistics:',
    vocabDef: 'Planning and delivering essential resources (like fuel and food) to keep a network running reliably.',
    realWorld: 'Power grids, hospitals, and disaster relief teams depend on steady supply chains to keep backup generators fueled.',
  },
  night_fire: {
    id: 'night_fire',
    kicker: 'Night Watch Protocol · 5/5',
    title: 'Nighttime Fire-Signal Codes',
    body: 'Night has fallen across the frontier! Smoke cannot be seen in the dark, so Ming garrisons switch to bright Fire-Signal Codes (1, 2, or 3 flaming braziers). Firelight cuts straight through strong winds, though bright torches burn firewood slightly faster.',
    vocabTerm: 'Standardized Protocol:',
    vocabDef: 'An agreed-upon set of symbols (smoke by day, fire by night) so every receiver reads the exact same warning.',
    realWorld: 'Ships, aircraft, and digital networks switch between visual, radio, and optical protocols depending on the environment.',
  },
};
