import { ConceptCard, ConceptId, StormPhaseConfig, TutorialStep } from '../types';

export const WORLD_WIDTH = 1200;
export const WORLD_HEIGHT = 760;
export const TOTAL_STORM_DURATION = 120; // 3 phases x 40 seconds

export const STORM_PHASES: StormPhaseConfig[] = [
  {
    index: 0,
    name: 'Approaching Squall',
    startTime: 0,
    endTime: 40,
    centralPressureHpa: 992,
    maxWindKnots: 38,
    currentStrength: 0.15,
    cloudObscuration: 0.08,
    description: 'Outer rainbands reach Takashima anchorage. Barometric pressure begins to fall.'
  },
  {
    index: 1,
    name: 'Eyewall Surge',
    startTime: 40,
    endTime: 80,
    centralPressureHpa: 968,
    maxWindKnots: 68,
    currentStrength: 0.72,
    cloudObscuration: 0.35,
    description: 'Tight isobar rings bring fierce gusts and surging coastal currents around the shoals.'
  },
  {
    index: 2,
    name: 'Peak Typhoon',
    startTime: 80,
    endTime: 120,
    centralPressureHpa: 944,
    maxWindKnots: 98,
    currentStrength: 1.0,
    cloudObscuration: 0.78,
    description: 'The 1281 Kyushu typhoon strikes full force. Dense storm clouds obscure landmarks and scramble compass bearings.'
  }
];

export const CONCEPTS: Record<ConceptId, ConceptCard> = {
  isobars: {
    id: 'isobars',
    eyebrow: 'Meteorology Concept 1 • Air Pressure',
    title: 'Barometric Pressure & Isobars',
    body:
      'Isobars are the glowing rings on a weather map connecting places with the same air pressure, measured in hectopascals (hPa). When a typhoon approaches, pressure drops sharply at the center and the rings squeeze closer together — just like steep lines on a hiking map, tighter isobars mean much stronger winds!',
    tip:
      'Watch the Barometer readout at the top. Rapid pressure drops can throw the gauge off calibration — click "Calibrate Barometer" whenever it flashes to keep your forecast accurate.'
  },
  wind_shelter: {
    id: 'wind_shelter',
    eyebrow: 'Meteorology Concept 2 • Coastal Geography',
    title: 'Wind Vectors & Leeward Shelter',
    body:
      'The moving arrows on the map are wind vectors: they show both wind direction and speed. Takashima Island has tall rocky cliffs on its southwest side. The calm water tucked behind the island is called the "leeward side" — cliffs block the wind, creating a natural shelter cove.',
    tip:
      'Flat-bottomed river craft have tall sides that catch the wind like sails. Order them to "Seek Leeward Shelter" behind Takashima Island before gusts peak!'
  },
  draft_shoals: {
    id: 'draft_shoals',
    eyebrow: 'Naval Architecture • Hull Stability',
    title: 'Ship Draft vs. Coastal Shoals',
    body:
      'A ship\'s "draft" is how deep its hull sits underwater. In 1281, flat-bottomed river craft had a shallow draft (1.8m) so they could float in shallow coves, but lacked a deep keel and capsized easily in open typhoon waves. Deep-draft seagoing ships (5.2m) had heavy keels that stayed upright in fierce wind — but ran aground if they entered shallow coastal shoals!',
    tip:
      'Send flat-bottomed River Craft into the shallow Leeward Shelter cove, and order Deep-Draft Seagoing Ships to "Hold Deep Channel" (dark indigo water > 10m).'
  },
  ocean_currents: {
    id: 'ocean_currents',
    eyebrow: 'Phase 2 Hazard • Oceanography',
    title: 'Unpredictable Ocean Currents',
    body:
      'Storm winds push huge volumes of water against the Kyushu coastline, creating swirling coastal currents underneath the waves. Even if a ship points into the wind, hidden currents can push it sideways toward rocky shoals!',
    tip:
      'Toggle "Currents: ON" in the Meteorology Instruments panel to reveal glowing teal current streamlines and check each ship\'s combined drift arrow.'
  },
  magnetic_compass: {
    id: 'magnetic_compass',
    eyebrow: 'Phase 3 Hazard • Navigation',
    title: 'Storm Clouds & Compass Drift',
    body:
      'During the Peak Typhoon, thick rain clouds hide coastal landmarks so navigators must rely on magnetic compasses. Electrical squalls and iron-rich volcanic coasts can skew compass bearings, making your predicted drift arrows point in the wrong direction!',
    tip:
      'When "Align Compass" flashes amber, click it to recalibrate magnetic north and restore true drift vectors for the fleet.'
  }
};

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Read the Isobars & Wind',
    body:
      'Welcome, Maritime Historical Meteorologist! The glowing rings to the southwest are isobars around the approaching 1281 Kyushu typhoon. Tighter rings mean faster wind arrows sweeping across Takashima anchorage.',
    hint: 'Observe the cyan wind arrows bending around Takashima Island.',
    actionLabel: 'Next: Ship Hulls'
  },
  {
    title: 'Compare Two Hull Designs',
    body:
      'Your fleet has 6 wide Flat-Bottomed River Craft (amber badges, shallow 1.8m draft, unstable in heavy wind) and 4 sleek Deep-Draft Seagoing Ships (cyan badges, deep 5.2m keel, stable in wind but grounded by shallow shoals).',
    hint: 'Tap or click any ship on the chart to inspect its draft and depth.',
    actionLabel: 'Next: Shelter Strategy'
  },
  {
    title: 'Issue Storm Warnings',
    body:
      'Use the bottom Fleet Command panel to issue orders to one ship, all ships of the same hull type, or the whole fleet. Send River Craft to "Seek Leeward Shelter" behind Takashima Island, and keep Seagoing Ships in "Hold Deep Channel"!',
    hint: 'Try selecting "Same Hull Type" and issuing an order now, or continue.',
    actionLabel: 'Next: Instruments'
  },
  {
    title: 'Keep Instruments Calibrated',
    body:
      'As the storm intensifies across 3 phases, watch the Meteorology Instruments panel on the bottom right. Recalibrate the Barometer when pressure plunges, toggle Ocean Currents in Phase 2, and Align the Compass in Phase 3.',
    hint: 'Simulation time starts when you click Begin Watch!',
    actionLabel: 'Begin Watch'
  }
];
