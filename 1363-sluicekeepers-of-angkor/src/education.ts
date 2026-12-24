import { PopupEventId, SeasonInfo, SluiceId } from './types';

export interface GlossaryEntry {
  term: string;
  plainDefinition: string;
  realWorldNote: string;
}

export const GLOSSARY_TERMS: GlossaryEntry[] = [
  {
    term: 'Baray (Reservoir)',
    plainDefinition:
      'A massive man-made rectangular lake enclosed by earthen walls, built by Khmer engineers to store monsoon rainwater for the dry months.',
    realWorldNote:
      'Angkor’s West Baray is 8 km long and still holds water nearly 1,000 years later!',
  },
  {
    term: 'Sluice (Water Gate)',
    plainDefinition:
      'A sliding masonry-and-timber gate placed across a canal. Opening it lets water flow; closing it holds water back.',
    realWorldNote:
      'Modern hydroelectric dams and city flood-control canals still use sluice gates to control flow.',
  },
  {
    term: 'Spillway',
    plainDefinition:
      'An emergency overflow channel that safely carries extra floodwater away so reservoirs do not burst their banks.',
    realWorldNote:
      'Every large dam has a spillway to protect nearby towns during extreme storms.',
  },
  {
    term: 'Levee',
    plainDefinition:
      'A raised stone or earthen embankment built along a reservoir or canal to keep water inside its basin.',
    realWorldNote:
      'If water tops a levee for too long, erosion can cause a breach—a sudden wall failure.',
  },
  {
    term: 'Monsoon & Dry Season',
    plainDefinition:
      'Southeast Asia’s yearly climate cycle: months of heavy summer rains followed by months of sunny, dry weather.',
    realWorldNote:
      'Storing wet-season runoff lets farmers grow 3 rice harvests a year instead of just 1.',
  },
  {
    term: 'Water Budget (Inflow vs. Outflow)',
    plainDefinition:
      'Comparing how much water enters a system (inflow) against how much leaves (outflow + evaporation).',
    realWorldNote:
      'Civil engineers track water budgets daily to prevent both floods and droughts.',
  },
];

export interface TutorialStepDef {
  step: number;
  title: string;
  text: string;
  highlightSluice?: SluiceId;
  waitForSluiceOpen?: SluiceId;
  nextLabel: string;
}

export const TUTORIAL_STEPS: TutorialStepDef[] = [
  {
    step: 0,
    title: 'Welcome, Royal Hydraulic Engineer!',
    text: 'River water flows in from the northern mountains. Your mission is to store monsoon rain in the West & East Barays (reservoirs) and deliver 3 rice harvests this year.',
    nextLabel: 'Show Me Sluices',
  },
  {
    step: 1,
    title: 'Open Intake Sluice S1',
    text: 'Tap or click Sluice S1 (highlighted in gold) to raise the timber gate and let mountain water fill the West Baray.',
    highlightSluice: 'S1',
    waitForSluiceOpen: 'S1',
    nextLabel: 'Waiting for S1...',
  },
  {
    step: 2,
    title: 'Irrigate the West Rice Paddies',
    text: 'Great! Water is filling the West Baray. Now tap Sluice S4 to send stored water down into the emerald rice paddies.',
    highlightSluice: 'S4',
    waitForSluiceOpen: 'S4',
    nextLabel: 'Waiting for S4...',
  },
  {
    step: 3,
    title: 'Watch the Spillway & Seasons',
    text: 'If a Baray passes 85%, water splashes over the levee—open Emergency Spillway S3 to vent floodwater! During Dry Season, close S3 and ration your stored water.',
    highlightSluice: 'S3',
    nextLabel: 'Begin the Year!',
  },
];

export interface EducationalPopupDef {
  id: PopupEventId;
  kicker: string;
  title: string;
  body: string;
  realWorld: string;
}

export const EDUCATIONAL_POPUPS: Record<PopupEventId, EducationalPopupDef> = {
  cloudburst: {
    id: 'cloudburst',
    kicker: 'Monsoon Weather Alert',
    title: 'Torrential Monsoon Cloudburst!',
    body: 'Heavy mountain rain is surging down the northern river! Your Barays will fill rapidly. If either reservoir climbs past 85%, open Emergency Spillway S3 (or close intake gates S1/S2) before water tops the stone levees.',
    realWorld:
      'Real-World Engineering: Hydrologists open dam spillways before a storm peaks to create extra flood-storage space.',
  },
  levee_warning: {
    id: 'levee_warning',
    kicker: 'Hydraulic Safety Warning',
    title: 'Levee Overtopping Risk!',
    body: 'Hear the rising splashes? A Baray is nearly full and water is lapping over its stone levee walls. Open Emergency Spillway S3, close its intake sluice, or route water to paddies right away!',
    realWorld:
      'Real-World Engineering: When water spills over an earthen levee, it erodes the outside slope and can trigger a sudden breach.',
  },
  breach_recovery: {
    id: 'breach_recovery',
    kicker: 'Levee Breach Incident',
    title: 'A Stone Levee Breached!',
    body: 'Too much water pressure broke through the embankment, draining stored water and reducing levee integrity. Masons have patched the wall—keep Baray levels below 90% during heavy rain!',
    realWorld:
      'Real-World Engineering: Angkor’s engineers built stepped laterite overflow weirs to relieve pressure safely during extreme monsoons.',
  },
  dry_season: {
    id: 'dry_season',
    kicker: 'Seasonal Shift',
    title: 'Dry Season Rationing Begins',
    body: 'The monsoon rains have stopped and river inflow has dropped sharply. Close Emergency Spillway S3 immediately so no water is wasted, and open S4, S5, and S6 only as needed to keep rice paddies moist!',
    realWorld:
      'Real-World Engineering: Water rationing stretches stored reservoir reserves across dry months so crops survive until the next rainy season.',
  },
  harvest_1: {
    id: 'harvest_1',
    kicker: 'Agricultural Milestone',
    title: 'First Rice Harvest Complete!',
    body: 'Golden grain fills the royal granaries! By keeping paddy moisture in the healthy emerald zone, your farmers have finished Harvest 1 of 3. Keep balancing water to earn all three annual harvests!',
    realWorld:
      'Real-World History: Angkor’s gravity-fed baray canals supported multiple rice harvests each year, feeding one of the largest pre-industrial cities on Earth.',
  },
  water_festival: {
    id: 'water_festival',
    kicker: 'Bon Om Touk • Royal Celebration',
    title: 'The Water Festival Regatta!',
    body: 'Three bountiful harvests achieved and the Barays gleam with stored water! Royal dragon-boats now race across your reservoirs to celebrate a year of wise hydraulic stewardship.',
    realWorld:
      'Real-World Tradition: Cambodia’s annual Bon Om Touk (Water Festival) celebrates the monsoon’s gift of fertile fields and abundant river waters.',
  },
};

export function getSeasonForDay(day: number, festivalActive: boolean): SeasonInfo {
  if (festivalActive) {
    return {
      id: 'water_festival',
      name: 'Water Festival',
      forecast: 'Royal Regatta!',
      inflowBase: 22,
      evapMultiplier: 0.7,
      rainIntensity: 0,
    };
  }
  if (day < 22) {
    return {
      id: 'early_monsoon',
      name: 'Early Monsoon',
      forecast: 'Next: Heavy Rain',
      inflowBase: 34,
      evapMultiplier: 0.75,
      rainIntensity: 0.25,
    };
  }
  if (day < 34) {
    return {
      id: 'peak_monsoon',
      name: 'Peak Monsoon',
      forecast: 'Alert: Cloudburst!',
      inflowBase: 46,
      evapMultiplier: 0.6,
      rainIntensity: 0.55,
    };
  }
  if (day < 48) {
    return {
      id: 'cloudburst',
      name: 'Monsoon Cloudburst',
      forecast: 'Next: Dry Season',
      inflowBase: 66,
      evapMultiplier: 0.45,
      rainIntensity: 1.0,
    };
  }
  if (day < 74) {
    return {
      id: 'early_dry',
      name: 'Early Dry Season',
      forecast: 'Next: Deep Drought',
      inflowBase: 11,
      evapMultiplier: 1.25,
      rainIntensity: 0,
    };
  }
  return {
    id: 'deep_dry',
    name: 'Deep Dry Season',
    forecast: 'Goal: Day 100 Festival',
    inflowBase: 5,
    evapMultiplier: 1.6,
    rainIntensity: 0,
  };
}
