import type { LessonId } from './types';

export interface TutorialStep {
  kicker: string;
  title: string;
  body: string;
  vocabTerm: string;
  vocabDef: string;
  tip: string;
}

export interface EducationalLesson {
  id: LessonId;
  kicker: string;
  title: string;
  body: string;
  vocabTerm: string;
  vocabDef: string;
  realWorld: string;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    kicker: 'STEP 1 OF 4 • YOUR ROYAL DUTY',
    title: 'Welcome, Irrawaddy Logistics Steward!',
    body: 'Central Myanmar’s Bagan heartland sits in a hot dry zone. Your job is to link Kyaukse’s lush irrigated rice bowls (on the right) to Bagan’s golden stupa construction site (top-left) using the winding Irrawaddy River.',
    vocabTerm: 'Logistics',
    vocabDef: 'Planning how food, water, tools, and building materials move from where they are made to where they are needed on time.',
    tip: 'Complete 3 Dedication Ceremonies before the monks arrive to win!',
  },
  {
    kicker: 'STEP 2 OF 4 • SEASONS & WATER GAUGES',
    title: 'Read the Riverbank Water Gauges',
    body: 'Watch the color-coded wooden posts along the Irrawaddy riverbanks! During the Wet Season (Green/HIGH), river barges glide fast and carry big loads. During the Dry Season Drought (Red/LOW), water drops, sandbars appear, and overland ox-wagons become essential.',
    vocabTerm: 'Irrigation & Weir',
    vocabDef: 'A weir is a low wooden-and-stone dam across a canal that guides river water into terraced rice paddies so crops grow even in dry months.',
    tip: 'Keep Kyaukse Weir integrity high so every dawn brings fresh Grain and Water Tokens.',
  },
  {
    kicker: 'STEP 3 OF 4 • CRAFTING & SHIPPING',
    title: 'Turn Grain & Fuel into Sandstone & Gold',
    body: 'First, use Grain and Kiln Fuel at the Brick Kiln to fire Polished Sandstone Blocks, and patronize the Artisan Guild to hammer Gold Leaf. Then dispatch a River Barge or Ox-Wagon to deliver those materials from your depot to the Bagan Stupa!',
    vocabTerm: 'Patronage',
    vocabDef: 'Supporting skilled craftspeople with food, shelter, and supplies so they can dedicate their time to intricate art and architecture.',
    tip: 'You can tap buildings on the map or use the clean Action Bar along the bottom.',
  },
  {
    kicker: 'STEP 4 OF 4 • DAYTIME HOURS & SANDBARS',
    title: 'Budget Your 12 Daytime Hours',
    body: 'Every day gives you 12 Daytime Hours. Actions cost hours, and sudden river sandbars can trap barges—tap a trapped barge to clear the silt with bamboo dredge poles (-3h). When hours run low, tap Next Dawn to harvest Kyaukse’s crops!',
    vocabTerm: 'Dredging',
    vocabDef: 'Scooping or pushing away shallow river mud and silt so cargo boats can pass safely without running aground.',
    tip: 'Ready to lead the valley? Click Start Managing to begin Day 1!',
  },
];

export const EDUCATIONAL_LESSONS: Record<LessonId, EducationalLesson> = {
  weir: {
    id: 'weir',
    kicker: 'IRRIGATION ENGINEERING',
    title: 'Maintaining the Kyaukse Weir',
    body: 'Floodwaters and river silt slowly wear down Kyaukse’s timber sluice gates. Repairing the weir restores steady canal flow, boosting both tomorrow’s rice harvest and your stored Water Tokens.',
    vocabTerm: 'Weir (Sluice Dam)',
    vocabDef: 'A low barrier built across a stream or canal that raises water height gently so gravity pulls water into side irrigation ditches.',
    realWorld: 'Real-World Connection: Modern farmers and water engineers inspect dams, canals, and reservoirs every season so one dry week doesn’t ruin an entire harvest.',
  },
  drought: {
    id: 'drought',
    kicker: 'SEASONAL CLIMATE SHIFT',
    title: 'Dry Season Drought Has Arrived!',
    body: 'The monsoon rains have stopped and the Irrawaddy water level has dropped to LOW (Red on the riverbank gauges). River barges now move slowly, carry less cargo, and frequently get stuck on shallow sandbars!',
    vocabTerm: 'Water Budget',
    vocabDef: 'Tracking how much water you collect versus how much you spend on crops, people, and livestock during dry months.',
    realWorld: 'Real-World Connection: When rivers drop during droughts—from the Irrawaddy to the Mississippi—cargo ships must lighten loads or shift freight to land trucks and trains.',
  },
  ox_wagon: {
    id: 'ox_wagon',
    kicker: 'OVERLAND TRADE-OFFS',
    title: 'Dry-Zone Ox-Wagons & Hydration',
    body: 'When the river is too shallow, wooden ox-carts follow the dusty western caravan road. They never hit sandbars, but hauling heavy sandstone in dry heat is slow unless you spend Water Tokens to keep your oxen hydrated and strong.',
    vocabTerm: 'Trade-off',
    vocabDef: 'Giving up one valuable resource (Water Tokens) to gain another advantage (faster overland delivery speed).',
    realWorld: 'Real-World Connection: Every supply chain balances cost, speed, and reliability—choosing between cheaper water shipping and faster, weather-proof land routes.',
  },
  sandbar: {
    id: 'sandbar',
    kicker: 'RIVER HAZARD ALERT',
    title: 'Barge Trapped on a River Sandbar!',
    body: 'Moving river water drops sand and silt into hidden shallow mounds. Your barge has run aground! Tap the flashing barge on the river (or the red Dredge button) to send crewmen with manual bamboo dredge poles.',
    vocabTerm: 'Sandbar & Dredging',
    vocabDef: 'A sandbar is a ridge of sand built up by river currents. Dredging clears that silt away, but manual bamboo dredging takes 3 precious daytime hours.',
    realWorld: 'Real-World Connection: Port authorities around the world continuously dredge shipping channels so vital food and supply ships don’t get stranded.',
  },
  kiln_patronage: {
    id: 'kiln_patronage',
    kicker: 'CRAFT & SUPPLY CHAIN',
    title: 'Kiln Fuel & Artisan Patronage',
    body: 'Monument building depends on agriculture! Kyaukse grain feeds brickmakers and gold-leaf artisans, while dry-zone firewood fuels the terracotta kilns that bake bricks and prepare sandstone.',
    vocabTerm: 'Kiln & Patronage',
    vocabDef: 'A kiln is a high-heat clay oven for firing bricks and stone. Patronage means funding and feeding skilled artisans so they can craft fine gold leaf.',
    realWorld: 'Real-World Connection: Large engineering projects rely on an invisible web of energy (fuel), food, raw materials, and skilled workers working in sync.',
  },
  ceremony: {
    id: 'ceremony',
    kicker: 'DEDICATION MILESTONE',
    title: 'Monks Arrive for the Dedication Ceremony!',
    body: 'Brass temple chimes echo across the valley! Delivering polished sandstone and gold leaf before the deadline lets Bagan’s builders complete this terrace on schedule and celebrate with the community.',
    vocabTerm: 'Supply-Chain Quota',
    vocabDef: 'A specific target amount of materials that must arrive at a destination before a fixed deadline.',
    realWorld: 'Real-World Connection: Hospitals, schools, and construction teams use milestone schedules to make sure critical supplies arrive before opening day.',
  },
};
