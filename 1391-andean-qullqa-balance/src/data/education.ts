import { ConceptPopup, GlossaryEntry, TutorialStep } from '../types';

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'step_scale',
    stepNumber: 1,
    totalSteps: 4,
    title: 'Welcome, Imperial Khipukamayuq!',
    body: 'You are the Inca State Accountant. Watch the central Balance Scale: it compares your provinces\' supplies against seasonal food & warmth needs. Keep every tier out of famine for 10 seasons!',
    focusTarget: 'scale',
  },
  {
    id: 'step_mita',
    stepNumber: 2,
    totalSteps: 4,
    title: 'Assign Mit\'a Rotational Labor',
    body: 'Use the + and − buttons on each altitude tier to assign Mit\'a workers. Lower Valley grows Maize, Highland Puna freeze-dries Chuño & weaves Wool, and Mid-Highland Suni runs the storehouse hub.',
    focusTarget: 'mita',
  },
  {
    id: 'step_depots',
    stepNumber: 3,
    totalSteps: 4,
    title: 'Redistribute Qullqa Depot Bins',
    body: 'No single altitude grows everything! Tap the ↑ and ↓ buttons inside each Qullqa depot bin to send Maize up the mountain and send Chuño & Llama Wool down to the valleys.',
    focusTarget: 'depots',
  },
  {
    id: 'step_advance',
    stepNumber: 4,
    totalSteps: 4,
    title: 'Balance & Advance the Season',
    body: 'Check that no tier shows a red shortage, then click "Advance Season" to harvest, feed your provinces, and tie a new knot on your Imperial Khipu!',
    focusTarget: 'advance',
  },
];

export const CONCEPT_POPUPS: Record<string, ConceptPopup> = {
  buffer_stock: {
    id: 'buffer_stock',
    kicker: 'New Logistics Tool Unlocked · Season 2',
    title: 'Qullqa Storehouses & Buffer Ratio',
    body: 'Each tier card now displays a Buffer Ratio (like 1.6×). A Buffer Ratio shows how many seasons of reserves a qullqa storehouse holds compared to what its people need.',
    realWorldNote: 'Real-World Connection: Modern hospitals, food banks, and supply chains use "buffer stock" (safety inventory) so a sudden shortage does not become an emergency. Aim for 1.5× or higher!',
  },
  spoilage_chuno: {
    id: 'spoilage_chuno',
    kicker: 'New Rule Active · Season 3',
    title: 'Spoilage vs. Freeze-Dried Chuño',
    body: 'Warm valley rains are here! Leftover Maize now loses 25% to spoilage at season\'s end (assigning Mit\'a workers to the Mid-Highland Suni Qullqa hub reduces spoilage). Freeze-dried Chuño potatoes never spoil!',
    realWorldNote: 'Real-World Connection: Inca farmers froze potatoes in the chilly Puna night air and dried them in the mountain sun to make chuño—an ancient form of food preservation that lasted for years.',
  },
  el_nino_forecast: {
    id: 'el_nino_forecast',
    kicker: 'New Forecasting Tool Unlocked · Season 4',
    title: 'Seasonal Risk Forecast & El Niño',
    body: 'Your sky-watchers have unlocked the Seasonal Risk Forecast bar at the top of the dashboard! Next season brings an El Niño Drought that will cut Lower Valley Maize harvests in half.',
    realWorldNote: 'Real-World Connection: El Niño is a real Pacific Ocean climate pattern that causes droughts and extreme weather in the Andes. Early-warning forecasts let planners stock durable chuño before disaster strikes.',
  },
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Khipukamayuq',
    pronunciation: 'kee-poo-kah-mah-yook',
    definition: 'An Imperial Inca accountant and record-keeper who tracked harvests, storehouses, and labor tribute using knotted cords.',
  },
  {
    term: 'Khipu',
    pronunciation: 'kee-poo',
    definition: 'A system of colored cotton or camelid-hair cords with tied knots used by the Inca to record numbers, inventories, and seasons.',
  },
  {
    term: 'Qullqa',
    pronunciation: 'kohl-kah',
    definition: 'Ventilated stone storehouses built along Andean hillsides to keep grain, freeze-dried potatoes, and textiles cool and dry for emergencies.',
  },
  {
    term: 'Mit\'a',
    pronunciation: 'mee-tah',
    definition: 'Rotational public labor tribute where communities took turns farming imperial terraces, tending storehouses, and maintaining mountain roads.',
  },
  {
    term: 'Chuño',
    pronunciation: 'choo-nyoh',
    definition: 'Freeze-dried potatoes made in the cold Highland Puna. Unlike fresh maize, chuño weighs very little and lasts for years without spoiling.',
  },
  {
    term: 'Vertical Archipelago',
    pronunciation: 'ecological tiers',
    definition: 'The Andean strategy of linking different mountain elevations—warm Quechua valleys, Suni midlands, and cold Puna highlands—so each zone shares what it grows best.',
  },
  {
    term: 'Buffer Ratio',
    pronunciation: 'supply-chain metric',
    definition: 'Reserves divided by seasonal need (e.g., 1.5× means 1.5 seasons of supplies on hand). Keeping a healthy buffer protects provinces from sudden shocks.',
  },
  {
    term: 'El Niño',
    pronunciation: 'el nee-nyoh',
    definition: 'A Pacific climate cycle that disrupts Andean weather, bringing severe droughts to maize valleys or sudden cold snaps to the highlands.',
  },
];
