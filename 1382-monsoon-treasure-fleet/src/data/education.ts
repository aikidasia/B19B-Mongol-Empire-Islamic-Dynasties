import { ConceptId, ConceptModalData, GlossaryEntry, ScholarData, TutorialStepData } from '../types';

export const SCHOLARS: ScholarData[] = [
  {
    id: 'navigator',
    name: 'Master Lin',
    title: 'Imperial Navigator & Cartographer',
    summary: 'Reads star charts and monsoon shifts to cut headwind penalties by 25% and evade hostile raiders.',
    realWorldLink: 'Historical Ming fleets carried astronomical compasses and star-altitude boards (qianxingban) to calculate latitude across open ocean.',
    perks: [
      '-25% extra days & water when sailing against headwinds',
      'Forecasts storms early & unlocks clean Tactical Evasion',
    ],
  },
  {
    id: 'botanist',
    name: 'Dr. Mei',
    title: 'Fleet Botanist & Physician',
    summary: 'Preserves drinking water and cures scurvy, cutting daily freshwater consumption by 20% and boosting spice harvests.',
    realWorldLink: 'Long ocean voyages required herbalists and physicians to keep thousands of sailors healthy and identify valuable medicinal spices.',
    perks: [
      '-20% daily freshwater consumption at sea',
      '+2 bonus Spices on every spice trade exchange',
    ],
  },
  {
    id: 'diplomat',
    name: 'Envoy Chen',
    title: 'Royal Diplomat & Translator',
    summary: 'Speaks Arabic, Persian, Malay, and Swahili—improving trade yields by 35% and halving Diplomatic Parley costs.',
    realWorldLink: 'Multilingual translators turned sea voyages into peaceful diplomatic missions, building trade alliances across 30+ kingdoms.',
    perks: [
      '+35% goods gained on Porcelain & Silk trades',
      'Halves Porcelain/Silk cost during Diplomatic Parley',
    ],
  },
];

export const CONCEPT_MODALS: Record<ConceptId, ConceptModalData> = {
  monsoon_calendar: {
    id: 'monsoon_calendar',
    kicker: 'Maritime Science • Monsoon Winds',
    title: 'Sailing With the Monsoon Calendar',
    body: 'Indian Ocean winds reverse direction twice a year. From November to March, the Northeast Monsoon blows southwest—pushing your fleet smoothly from China toward India and East Africa. From May to September, the Southwest Monsoon reverses to carry you home!',
    realWorldConnection: 'Real-world logistics still depend on seasonal timing: just like ancient fleets waited for monsoon windows, modern shipping plans around seasonal currents, ice-free passages, and weather windows to save fuel and stay safe.',
  },
  freshwater_tankers: {
    id: 'freshwater_tankers',
    kicker: 'Supply Chain Logistics • Freshwater Tankers',
    title: 'Syncing Freshwater Tanker Ships',
    body: 'A grand treasure fleet carried thousands of sailors who needed fresh drinking water every single day. Special water-tanker ships ("shuichuan") sailed alongside the fleet. Always check a port\'s water rating—Abundant, Moderate, or Scarce—before crossing dry coastlines like Arabia!',
    realWorldConnection: 'This is the core of supply-chain management: matching daily consumption ("burn rate") with storage capacity and scheduled resupply stops so a mission never runs dry.',
  },
  scholar_assignment: {
    id: 'scholar_assignment',
    kicker: 'Team Specialization • Fleet Scholars',
    title: 'Assigning Specialized Scholars',
    body: 'You can switch your active Lead Scholar at any time! Assign Master Lin (Navigator) for tough headwinds, Dr. Mei (Botanist) to stretch freshwater across long ocean crossings, or Envoy Chen (Diplomat) when arriving at rich trading hubs.',
    realWorldConnection: 'Complex projects succeed by matching specialists to the right phase of an operation—engineers for transit, medical officers for endurance, and negotiators for partnerships.',
  },
  weather_event: {
    id: 'weather_event',
    kicker: 'Risk Management • Weather Events',
    title: 'Squalls, Doldrums & Safe Harbor',
    body: 'When fierce winds or windless doldrums strike at sea, a Quartermaster must weigh two choices: spend Emergency Rations to keep the crew strong and push through, or alter course back to a safe harbor to protect the fleet\'s morale.',
    realWorldConnection: 'Real logistics planners carry "buffer stock" (like Emergency Rations) specifically to absorb unexpected disruptions without canceling the entire journey.',
  },
  diplomatic_parley: {
    id: 'diplomatic_parley',
    kicker: 'Diplomacy & Negotiation • Parley',
    title: 'Peaceful Parley Over Hostile Seas',
    body: 'Narrow shipping chokepoints like the Strait of Malacca and Arabian Sea attracted raiders. Instead of risking ships and crew, you can open a Diplomatic Parley—gifting Porcelain or Silk to secure safe passage and build regional goodwill.',
    realWorldConnection: 'Negotiation and fair exchange often cost far less than conflict. Historically, tribute gifts opened safe trade lanes across the entire Indian Ocean.',
  },
  monsoon_shift: {
    id: 'monsoon_shift',
    kicker: 'Seasonal Shift • Wind Reversal',
    title: 'The Monsoon Winds Have Shifted!',
    body: 'Check the compass arrow in the top bar! The seasonal Indian Ocean winds have changed direction. Routes that used to be fast tailwinds may now be slow headwinds—or it might be the ideal season to begin your return voyage to Nanjing!',
    realWorldConnection: 'Merchants in Calicut, Malacca, and Hormuz timed their entire business calendar around these exact wind reversals.',
  },
};

export const TUTORIAL_STEPS: TutorialStepData[] = [
  {
    step: 0,
    title: '1. Read the Monsoon Calendar',
    body: 'Welcome, Grand Fleet Quartermaster! Look at the top bar: it is November (Northeast Monsoon), so winds blow Southwest—perfect for sailing out from Nanjing toward Malacca, India, and East Africa.',
    actionHint: 'Click "Next" to check your Freshwater Tankers.',
  },
  {
    step: 1,
    title: '2. Check Freshwater & Goal',
    body: 'Your fleet uses Freshwater every day at sea. Your mission: collect at least 5 Diplomatic Tribute Seals, reach East Africa (Mogadishu or Malindi), and return safely to Nanjing!',
    actionHint: 'Now click Fuzhou or Quanzhou (pulsing south of Nanjing) on the chart.',
  },
  {
    step: 2,
    title: '3. Plot Your First Voyage',
    body: 'Look at the Port Panel on the right: it shows Travel Days, Wind Alignment (Tailwind!), and Freshwater Cost. Click "Set Sail" to launch your Treasure Fleet!',
    actionHint: 'Click "Set Sail" in the Port Panel.',
  },
  {
    step: 3,
    title: '4. Trade Porcelain & Refill Water',
    body: 'Well sailed! At every port, you can refill Freshwater, trade Porcelain or Silk for valuable Spices, and stamp Tribute Seals at major diplomatic hubs. Assign Scholars anytime from the top bar!',
    actionHint: 'Complete a trade or click "Finish Tutorial" to command freely.',
  },
];

export const GLOSSARY_TERMS: GlossaryEntry[] = [
  {
    term: 'Monsoon',
    plainDefinition: 'A seasonal ocean wind that blows steadily in one direction for months, then reverses in the opposite direction.',
    inGameUse: 'Sail Southwest during the Northeast Monsoon (Nov–Mar) and Northeast during the Southwest Monsoon (May–Sep) for fast, low-water voyages.',
  },
  {
    term: 'Freshwater Tanker (Shuichuan)',
    plainDefinition: 'A specialized supply ship whose hull carried sealed tanks of fresh drinking water for thousands of sailors.',
    inGameUse: 'Upgrading Tankers at major hubs increases your max Freshwater so you can cross the dry Arabian Sea safely.',
  },
  {
    term: 'Tribute & Red Seal (Chop)',
    plainDefinition: 'A formal diplomatic gift exchange between kingdoms, sealed with a carved vermilion red stamp to record friendship and safe trade.',
    inGameUse: 'Exchange Porcelain or Silk at key hubs to earn 5+ Tribute Seals and fulfill the Imperial Expedition.',
  },
  {
    term: 'Diplomatic Parley',
    plainDefinition: 'A peaceful discussion between rival ships or harbor leaders to negotiate safe passage instead of fighting.',
    inGameUse: 'Offer Porcelain or Silk during raider encounters to pass safely. Envoy Chen halves the cost!',
  },
  {
    term: 'Doldrums',
    plainDefinition: 'Calm ocean zones where the wind suddenly stops blowing, leaving sailing ships drifting in place.',
    inGameUse: 'Common during April and October wind transitions. Keep Emergency Rations ready!',
  },
  {
    term: 'Draft & Tonnage',
    plainDefinition: 'Draft is how deep a ship sits in the water; Tonnage measures how much cargo and water weight a fleet can carry.',
    inGameUse: 'Balanced cargo (Porcelain, Silk, Spices) and Tanker upgrades let your fleet haul rich tribute across 30+ ports.',
  },
  {
    term: 'Rhumb Lines & Compass Rose',
    plainDefinition: 'Crisscrossing direction lines on old nautical charts that helped navigators keep a steady compass heading across open water.',
    inGameUse: 'Look at the compass rose and animated wind streams on your silk scroll to judge tailwinds at a glance.',
  },
  {
    term: 'Quartermaster',
    plainDefinition: 'The chief logistics officer responsible for food, freshwater, cargo, and crew well-being across an entire fleet.',
    inGameUse: 'That\'s you! Balance timing, water reserves, scholars, and diplomacy to complete the multi-year voyage.',
  },
];
