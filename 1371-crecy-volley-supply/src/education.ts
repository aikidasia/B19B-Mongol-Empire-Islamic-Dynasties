import type { EducationPopupId, MedalInfo } from './types';

export interface TutorialStepDef {
  step: number;
  title: string;
  bodyDesktop: string;
  bodyTouch: string;
  actionHint: string;
}

export const TUTORIAL_STEPS: TutorialStepDef[] = [
  {
    step: 0,
    title: 'Welcome to the Ridge at Crécy (1346)',
    bodyDesktop:
      'Your English longbowmen stand 42 meters above the valley floor behind sharpened wooden stakes. Firing downhill adds extra distance to every arrow—watch the dashed Elevation Bonus readout!',
    bodyTouch:
      'Your longbowmen hold a 42-meter ridge above the valley behind wooden stakes. Firing downhill naturally extends arrow range!',
    actionHint: 'Next: Aiming',
  },
  {
    step: 1,
    title: 'Elevation Angle & Draw-Weight',
    bodyDesktop:
      'Drag on the parchment map (or use the sliders / Arrow keys) to adjust Elevation Angle and Draw-Weight (pull force in pounds). The dotted arc predicts where your volley will land.',
    bodyTouch:
      'Drag anywhere on the battlefield map or use the bottom sliders to adjust Elevation Angle and Draw-Weight. Follow the dotted arc!',
    actionHint: 'Next: Supply Chain',
  },
  {
    step: 2,
    title: 'Sheaf-Arrow Resupply Wagons',
    bodyDesktop:
      'Each volley uses arrows from the archers’ hip quivers. Choose Slow, Steady, or Surge on the Wagon Supply control to carry sheaves (bundles of 24 arrows) from the wagon to the ridge line.',
    bodyTouch:
      'Volleys drain hip quivers. Tap Slow, Steady, or Surge under Wagon Supply to carry arrow sheaves (24 arrows each) up to the line.',
    actionHint: 'Next: Loose Volley',
  },
  {
    step: 3,
    title: 'Loose Your First Volley!',
    bodyDesktop:
      'Aim the dotted arc onto the advancing enemy skirmishers, then press LOOSE VOLLEY (or Spacebar). Keep a steady rhythm—called cadence—to earn Historical Honor Medals!',
    bodyTouch:
      'Line up the dotted arc with the advancing enemy wave, then tap LOOSE VOLLEY. Keep a steady cadence to earn Honor Medals!',
    actionHint: 'Start Defending',
  },
];

export interface EducationPopupDef {
  id: EducationPopupId;
  kicker: string;
  title: string;
  body: string;
  vocabTerm: string;
  vocabDef: string;
}

export const EDUCATION_POPUPS: Record<EducationPopupId, EducationPopupDef> = {
  wind_drift: {
    id: 'wind_drift',
    kicker: 'Physics in the Field • Wave 2',
    title: 'Wind Drift Across the Valley',
    body: 'A breeze has picked up across Crécy! Moving air pushes arrows sideways while they fly. Watch the faint gray no-wind arc compared to the solid crimson wind-adjusted arc, and adjust your angle or draw-weight to stay on target.',
    vocabTerm: 'Wind Drift',
    vocabDef:
      'The push of moving air on a flying object. A headwind (blowing left) shortens your range; a tailwind (blowing right) carries arrows farther.',
  },
  resupply_low: {
    id: 'resupply_low',
    kicker: 'Ordnance Logistics • Supply Alert',
    title: 'Quivers Running Low!',
    body: 'Fast volleys drain your archers’ hip quivers quickly. Switch Wagon Supply to "Surge" so runners bring fresh sheaves from the supply wagon—then lower it to "Steady" once quivers are stocked so your reserves last all five waves.',
    vocabTerm: 'Sheaf & Resupply Chain',
    vocabDef:
      'A sheaf is a tied bundle of 24 arrows. Just like modern warehouse-to-store logistics, matching delivery rate to usage prevents bottlenecks and shortages.',
  },
  rainstorm: {
    id: 'rainstorm',
    kicker: 'Historical Weather Event • Wave 4',
    title: 'Sudden Crécy Rainstorm!',
    body: 'On August 26, 1346, a sudden late-afternoon thunderstorm soaked the battlefield. Wet linen and hemp bowstrings stretch and lose tension—watch for the blue Soggy String badge, which reduces arrow speed and range.',
    vocabTerm: 'Moisture Penalty (Soggy String)',
    vocabDef:
      'Water makes natural-fiber bowstrings heavier and stretchier, lowering bowstring tension. Compensate with higher draw-weight or deploy a Shelter Tent!',
  },
  shelter_tent: {
    id: 'shelter_tent',
    kicker: 'Field Engineering Unlocked',
    title: 'Deploy Temporary Shelter Tents',
    body: 'Your ordnance crew has prepared canvas shelter tents! Tap "Shelter Tent" during rainstorms to shield the archers, protect their bowstrings from moisture, and restore bowstring tension 3× faster.',
    vocabTerm: 'Preventive Maintenance',
    vocabDef:
      'Protecting tools and equipment from weather—whether medieval bowstrings under canvas or modern gear in weatherproof cases—keeps performance reliable.',
  },
  honor_medal: {
    id: 'honor_medal',
    kicker: 'Historical Commendation Earned!',
    title: 'High Volley Cadence Recognized',
    body: 'Well done, Ordnance Analyst! Your archers maintained a disciplined, high-rate volley without running dry. Historical English longbowmen trained for years to sustain 10–12 aimed arrows per minute.',
    vocabTerm: 'Volley Cadence',
    vocabDef:
      'The steady speed at which a team fires together, measured in arrows per minute. Consistent cadence is more effective than frantic bursts followed by empty quivers.',
  },
};

export const HONOR_MEDALS: Record<string, MedalInfo> = {
  ridge_keeper: {
    id: 'ridge_keeper',
    title: 'Keeper of the Ridge',
    criteria: 'Repel all 5 waves with the wooden stakes still standing.',
  },
  steady_cadence: {
    id: 'steady_cadence',
    title: 'Iron Cadence Medal',
    criteria: 'Reach a sustained volley cadence of 28+ arrows/min.',
  },
  dry_strings: {
    id: 'dry_strings',
    title: 'Dry Strings Citation',
    criteria: 'Deploy a Shelter Tent during a rainstorm to restore tension.',
  },
  master_quartermaster: {
    id: 'master_quartermaster',
    title: 'Master Quartermaster',
    criteria: 'Finish the battle without ever letting quivers hit zero.',
  },
};

export const GLOSSARY_HTML = `
  <strong>Elevation:</strong> Height above the valley floor. Shooting downhill gives arrows more flight time and extra range.<br/><br/>
  <strong>Draw-Weight (lb):</strong> The force in pounds needed to pull back a longbow string. Higher draw-weight launches arrows faster and farther.<br/><br/>
  <strong>Sheaf:</strong> A historical bundle of 24 arrows transported in supply wagons.<br/><br/>
  <strong>Cadence:</strong> How many arrows your archers loose per minute.<br/><br/>
  <strong>Soggy String:</strong> Rain moisture lowers bowstring tension, shortening range until dried under a Shelter Tent.
`;
