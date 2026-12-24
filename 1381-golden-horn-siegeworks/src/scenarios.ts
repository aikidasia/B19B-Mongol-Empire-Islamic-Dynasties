import type { GlossaryEntry, MentorSlide, ScenarioDef, ScenarioId } from './types';

export const GLOSSARY: Record<string, GlossaryEntry> = {
  tension: {
    title: 'Tension (Pulling Force)',
    definition:
      'Tension is the pulling force stretched through a rope, cable, or iron chain when it supports a load or resists an impact.',
    analogy:
      'Real-world example: Try pulling a heavy jump rope completely straight and flat—your arms have to pull way harder than when the rope is allowed to sag gently in the middle!',
  },
  sag_angle: {
    title: 'Chain Sag Angle (θ)',
    definition:
      'The angle between the horizontal shore line and the drooping iron chain at the anchor tower. Because Tension = Weight ÷ (2 × sin(θ)), a tiny angle causes enormous tension!',
    analogy:
      'Real-world example: Suspension bridges like the Golden Gate let their main cables curve gracefully downward so the steel towers do not snap.',
  },
  buoys: {
    title: 'Floating Log Buoys',
    definition:
      'Anchored wooden logs placed under the boom chain to lift part of its heavy iron weight using upward water buoyancy.',
    analogy:
      'Real-world example: Pool lane dividers use foam floats so the cable does not sink to the bottom of the swimming pool.',
  },
  link_thickness: {
    title: 'Iron Link Thickness',
    definition:
      'Thicker forged iron links can survive much higher pulling tension before snapping, though thicker iron also weighs more.',
    analogy:
      'Real-world example: A bicycle chain is thin and light, while a massive ship anchor chain has links as thick as a forearm!',
  },
  incline_angle: {
    title: 'Incline Angle (θ)',
    definition:
      'How steep a ramp or hillside is, measured in degrees. A steeper hill makes gravity pull harder down the slope: Gravity Pull = Weight × sin(θ).',
    analogy:
      'Real-world example: Pushing a bike up a gentle wheelchair ramp is much easier than pushing it straight up a steep staircase.',
  },
  friction: {
    title: 'Friction Coefficient (μ)',
    definition:
      'A number showing how grippy or slippery two surfaces are when sliding past each other. Dry wood on wood has high friction; greased wood has very low friction!',
    analogy:
      'Real-world example: Pulling a wooden sled over dry grass is exhausting, but pulling it over slick snow or ice takes a fraction of the effort.',
  },
  winch_teams: {
    title: 'Oxen & Winch Pulling Force',
    definition:
      'The combined pulling power of oxen teams and capstan winches hauling the galley cradle uphill. It must overcome both gravity and friction without snapping the ropes.',
    analogy:
      'Real-world example: Tow trucks use geared winches to pull heavy cars steadily up a flatbed ramp.',
  },
  pontoons: {
    title: 'Pontoon Barges (N)',
    definition:
      'Flat-bottomed floating boats lashed side-by-side to support a bridge deck. Adding more pontoons shares the total weight across more hulls and shortens the gaps between them.',
    analogy:
      'Real-world example: Standing on a single thin pool float sinks it, but laying a plank across six floats lets a whole group walk across safely!',
  },
  deck_thickness: {
    title: 'Timber Deck Thickness',
    definition:
      'How thick the oak roadway planks are between pontoons. Thicker beams resist bending under heavy cannons, though they add extra dead weight.',
    analogy:
      'Real-world example: A thick wooden bookshelf stays straight under heavy encyclopedias, while a thin board bows in the middle.',
  },
  buoyancy: {
    title: 'Buoyancy & Hull Width',
    definition:
      'Archimedes’ Principle: water pushes upward on a boat with a force equal to the weight of water the hull pushes aside. Wider pontoons displace more water and carry heavier loads!',
    analogy:
      'Real-world example: A wide flat barge floats high in the water even when loaded with gravel, whereas a narrow canoe tips and sinks quickly.',
  },
};

export const TUTORIAL_SLIDES: MentorSlide[] = [
  {
    role: 'Master Engineer Orhan · Welcome',
    title: 'Welcome to the 1453 Drafting Table!',
    body: 'You are our lead Maritime & Siege Systems Engineer at the Golden Horn. Your mission is to solve three real historical engineering challenges using geometry and physics.',
    tip: 'No guesswork needed! Every technical word with a blue ? badge can be tapped anytime for a plain-language explanation.',
  },
  {
    role: 'Master Engineer Orhan · Formula Builder',
    title: 'Step 1: Assemble the Physics Formula',
    body: 'In the right-hand Drafting Workbench, drag and drop (or simply tap!) the brass math blocks into the dashed blueprint slots to build the correct engineering equation.',
    tip: 'If a block goes in the wrong slot, tap the slot to clear it and try again—your mentor will guide you!',
  },
  {
    role: 'Master Engineer Orhan · Live Simulation',
    title: 'Step 2 & 3: Tune Sliders & Run Load Test',
    body: 'Slide the engineering levers to watch the harbor tension vectors shift live from Danger Red to Safe Emerald. Once your design is balanced, press "Run Load Test" to earn your glowing Blue Architectural Stamp!',
    tip: 'Watch the Structural Strain bar closely: keep strain under 88% so iron chains, winch ropes, and wooden barges hold firm!',
  },
];

export const SCENARIOS: ScenarioDef[] = [
  {
    id: 'chain',
    index: 0,
    shortTitle: '1. Boom Chain',
    title: 'Golden Horn Iron Boom Chain',
    kicker: 'CHALLENGE 1 OF 3 · HARBOR DEFENSE',
    equationLHS: 'Tension =',
    slots: [
      { id: 's1', expectedBlockId: 'load_w', suffix: ' ' },
      { id: 's2', expectedBlockId: 'op_div', suffix: ' ' },
      { id: 's3', expectedBlockId: 'two_sin', prefix: '( ', suffix: ' )' },
    ],
    blocks: [
      { id: 'load_w', label: 'Load (W)', termKey: 'tension' },
      { id: 'op_div', label: '÷' },
      { id: 'two_sin', label: '2 × sin(θ)', termKey: 'sag_angle' },
      { id: 'op_mul', label: '×' },
      { id: 'cos_t', label: 'cos(θ)' },
    ],
    sliders: [
      {
        id: 'sagAngle',
        label: 'Chain Sag Angle (θ)',
        termKey: 'sag_angle',
        unit: '°',
        min: 5,
        max: 40,
        step: 1,
        defaultValue: 8,
      },
      {
        id: 'buoys',
        label: 'Floating Log Buoys',
        termKey: 'buoys',
        unit: ' logs',
        min: 4,
        max: 16,
        step: 1,
        defaultValue: 6,
      },
      {
        id: 'linkThick',
        label: 'Iron Link Thickness',
        termKey: 'link_thickness',
        unit: ' cm',
        min: 4,
        max: 12,
        step: 1,
        defaultValue: 6,
      },
    ],
    introSlides: [
      {
        role: 'Master Engineer Orhan · Challenge 1',
        title: 'The Golden Horn Iron Boom Chain',
        body: 'In 1453, defenders stretched a massive wrought-iron chain across the harbor entrance to stop warships. If the chain is pulled too flat, the sideways pulling Tension shoots up and snaps the links!',
        tip: 'Formula clue: Tension = Total Load (W) ÷ (2 × sin(θ)). A gentle sag angle reduces tension—but do not sag past 32° or an enemy galley will ride right over the chain!',
      },
    ],
    successSummary:
      'Outstanding! Allowing a controlled catenary sag with buoyant support logs cut anchor tension dramatically while keeping the harbor mouth sealed.',
    evaluate: (v) => {
      const sagDeg = v.sagAngle ?? 8;
      const buoys = v.buoys ?? 6;
      const thick = v.linkThick ?? 6;

      const rad = (sagDeg * Math.PI) / 180;
      const ironWeight = 75 + thick * 7.5; // kN
      const currentImpact = 95; // kN wave + ship ram load
      const buoyLift = buoys * 5.2; // kN upward support
      const effectiveLoad = Math.max(45, ironWeight + currentImpact - buoyLift);

      const tension = effectiveLoad / (2 * Math.sin(rad));
      const chainLimit = 175 + (thick - 4) * 38; // kN max safe load
      const strainRatio = tension / chainLimit;

      const tooLoose = sagDeg > 32;
      const isSafe = strainRatio <= 0.88 && !tooLoose;

      let failureReason: string | null = null;
      if (strainRatio > 0.88) {
        failureReason =
          'Chain Tension is too high! Increase the Sag Angle (θ), add more Floating Log Buoys, or thicken the Iron Links.';
      } else if (tooLoose) {
        failureReason =
          'Sag Angle is above 32°—the chain dips too low and an enemy galley can skim over the boom!';
      }

      return {
        strainRatio,
        isSafe,
        failureReason,
        metrics: [
          {
            label: 'CHAIN TENSION',
            value: `${Math.round(tension)} kN`,
            status: strainRatio > 0.95 ? 'danger' : strainRatio > 0.8 ? 'warn' : 'safe',
          },
          {
            label: 'ANCHOR LIMIT',
            value: `${Math.round(chainLimit)} kN`,
            status: 'safe',
          },
          {
            label: 'EFFECTIVE LOAD',
            value: `${Math.round(effectiveLoad)} kN`,
            status: 'safe',
          },
          {
            label: 'BARRIER CLEARANCE',
            value: tooLoose ? 'TOO LOW!' : 'SEALED',
            status: tooLoose ? 'danger' : 'safe',
          },
        ],
        visuals: {
          sagDeg,
          buoys,
          thick,
          tension,
          chainLimit,
          tooLoose: tooLoose ? 1 : 0,
        },
      };
    },
  },

  {
    id: 'slipway',
    index: 1,
    shortTitle: '2. Galata Slipway',
    title: 'Galata Greased-Timber Slipway',
    kicker: 'CHALLENGE 2 OF 3 · OVERLAND PORTAGE',
    equationLHS: 'Winch Force =',
    slots: [
      { id: 's1', expectedBlockId: 'w_sin' },
      { id: 's2', expectedBlockId: 'op_plus' },
      { id: 's3', expectedBlockId: 'mu_w_cos' },
    ],
    blocks: [
      { id: 'w_sin', label: 'W × sin(θ)', termKey: 'incline_angle' },
      { id: 'op_plus', label: '+' },
      { id: 'mu_w_cos', label: 'μ × W × cos(θ)', termKey: 'friction' },
      { id: 'op_minus', label: '−' },
      { id: 'buoy_b', label: 'Buoyancy', termKey: 'buoyancy' },
    ],
    sliders: [
      {
        id: 'inclineDeg',
        label: 'Hill Incline Angle (θ)',
        termKey: 'incline_angle',
        unit: '°',
        min: 6,
        max: 26,
        step: 1,
        defaultValue: 20,
      },
      {
        id: 'frictionMu',
        label: 'Rail Grease Friction (μ)',
        termKey: 'friction',
        unit: '',
        min: 0.06,
        max: 0.44,
        step: 0.02,
        defaultValue: 0.36,
        format: (val) => val.toFixed(2),
      },
      {
        id: 'oxenTeams',
        label: 'Oxen & Winch Teams',
        termKey: 'winch_teams',
        unit: ' teams',
        min: 6,
        max: 24,
        step: 1,
        defaultValue: 10,
      },
    ],
    introSlides: [
      {
        role: 'Master Engineer Orhan · Challenge 2',
        title: 'Hauling Warships Over Galata Hill',
        body: 'To bypass the harbor chain, siege engineers laid wooden slipway rails over the Galata ridge and smeared them with animal tallow grease. Hauling a 520 kN galley uphill fights both gravity AND rail friction!',
        tip: 'Formula clue: Winch Force = Gravity Down-Slope (W × sin(θ)) + Rail Friction (μ × W × cos(θ)). Cut the hill slope and grease the timber rails so your oxen teams can pull without snapping the haul cables!',
      },
    ],
    successSummary:
      'Brilliant logistics! Greasing the oak rails slashed sliding friction, letting the oxen teams haul the galley smoothly over Galata ridge into the Golden Horn.',
    evaluate: (v) => {
      const deg = v.inclineDeg ?? 20;
      const mu = v.frictionMu ?? 0.36;
      const teams = v.oxenTeams ?? 10;

      const shipWeight = 520; // kN (~53 metric tons with timber cradle)
      const rad = (deg * Math.PI) / 180;
      const gravityPull = shipWeight * Math.sin(rad);
      const frictionPull = mu * shipWeight * Math.cos(rad);
      const requiredForce = gravityPull + frictionPull;

      const teamCapacity = teams * 16; // kN
      const ropeLimit = 285; // kN max safe rope tension

      const ropeStrain = requiredForce / ropeLimit;
      const pullDeficit = requiredForce > teamCapacity;
      const strainRatio = Math.max(ropeStrain, pullDeficit ? requiredForce / Math.max(1, teamCapacity) : ropeStrain);

      const isSafe = ropeStrain <= 0.88 && !pullDeficit;

      let failureReason: string | null = null;
      if (ropeStrain > 0.88) {
        failureReason =
          'Haul cable tension exceeds safe limit! Lower the Incline Angle (θ) or apply more tallow grease to reduce Friction (μ).';
      } else if (pullDeficit) {
        failureReason =
          'Not enough pulling power—the galley stalled on the slope! Add more Oxen & Winch Teams or reduce Friction (μ).';
      }

      return {
        strainRatio,
        isSafe,
        failureReason,
        metrics: [
          {
            label: 'REQUIRED FORCE',
            value: `${Math.round(requiredForce)} kN`,
            status: ropeStrain > 0.92 ? 'danger' : ropeStrain > 0.8 ? 'warn' : 'safe',
          },
          {
            label: 'TEAM PULL POWER',
            value: `${Math.round(teamCapacity)} kN`,
            status: pullDeficit ? 'danger' : 'safe',
          },
          {
            label: 'GRAVITY + FRICTION',
            value: `${Math.round(gravityPull)} + ${Math.round(frictionPull)}`,
            status: 'safe',
          },
          {
            label: 'CABLE LIMIT',
            value: `${ropeLimit} kN`,
            status: ropeStrain > 0.88 ? 'danger' : 'safe',
          },
        ],
        visuals: {
          deg,
          mu,
          teams,
          requiredForce,
          teamCapacity,
          ropeLimit,
        },
      };
    },
  },

  {
    id: 'pontoon',
    index: 2,
    shortTitle: '3. Pontoon Span',
    title: 'Bosphorus Pontoon-Bridge Span',
    kicker: 'CHALLENGE 3 OF 3 · FLOATING BRIDGE',
    equationLHS: 'Load / Pontoon =',
    slots: [
      { id: 's1', expectedBlockId: 'total_w' },
      { id: 's2', expectedBlockId: 'op_div' },
      { id: 's3', expectedBlockId: 'num_n' },
    ],
    blocks: [
      { id: 'total_w', label: 'Total Load (W)', termKey: 'buoyancy' },
      { id: 'op_div', label: '÷' },
      { id: 'num_n', label: 'Pontoons (N)', termKey: 'pontoons' },
      { id: 'op_plus', label: '+' },
      { id: 'sin_t', label: 'sin(θ)', termKey: 'incline_angle' },
    ],
    sliders: [
      {
        id: 'pontoons',
        label: 'Pontoon Barges (N)',
        termKey: 'pontoons',
        unit: ' boats',
        min: 4,
        max: 12,
        step: 1,
        defaultValue: 5,
      },
      {
        id: 'hullWidth',
        label: 'Pontoon Hull Width',
        termKey: 'buoyancy',
        unit: ' m',
        min: 2.0,
        max: 4.5,
        step: 0.25,
        defaultValue: 2.25,
        format: (val) => val.toFixed(2),
      },
      {
        id: 'deckThick',
        label: 'Oak Deck Thickness',
        termKey: 'deck_thickness',
        unit: ' cm',
        min: 10,
        max: 30,
        step: 2,
        defaultValue: 14,
      },
    ],
    introSlides: [
      {
        role: 'Master Engineer Orhan · Challenge 3',
        title: 'The Floating Pontoon Bridge',
        body: 'To roll heavy bronze siege cannons across the Golden Horn, we must lash buoyant wooden pontoon barges together beneath an oak roadway. Each barge must displace enough water to stay high above the waves!',
        tip: 'Formula clue: Load per Pontoon = Total Load (W) ÷ Pontoons (N). Add enough pontoons to shorten the gaps between decks, and widen the hulls for strong Archimedes buoyancy!',
      },
    ],
    successSummary:
      'Masterpiece of maritime engineering! Balanced buoyancy and sturdy timber spans carried the full siege convoy across the Golden Horn without a drop of flooding.',
    evaluate: (v) => {
      const n = v.pontoons ?? 5;
      const hullW = v.hullWidth ?? 2.25;
      const deckCm = v.deckThick ?? 14;

      const convoyLoad = 420; // kN cannon + soldiers
      const deckDeadWeight = deckCm * 6.5; // kN
      const totalLoad = convoyLoad + deckDeadWeight;
      const loadPerPontoon = totalLoad / n;

      // Buoyancy capacity scales with hull width
      const buoyancyCap = hullW * 34; // kN safe displacement per barge
      const buoyStrain = loadPerPontoon / buoyancyCap;

      // Span gap bending strain decreases with more pontoons and thicker deck
      const spanGapM = 60 / n;
      const beamStrength = deckCm * 1.15;
      const spanStrain = (spanGapM * 1.85) / beamStrength;

      const strainRatio = Math.max(buoyStrain, spanStrain);
      const isSafe = buoyStrain <= 0.86 && spanStrain <= 0.88;

      let failureReason: string | null = null;
      if (buoyStrain > 0.86) {
        failureReason =
          'Pontoons are sinking too deep! Add more Pontoon Barges (N) or widen the Hull Width for greater Buoyancy.';
      } else if (spanStrain > 0.88) {
        failureReason =
          'Roadway planks are flexing too far between barges! Add more Pontoons (N) or thicken the Oak Deck.';
      }

      return {
        strainRatio,
        isSafe,
        failureReason,
        metrics: [
          {
            label: 'LOAD / PONTOON',
            value: `${Math.round(loadPerPontoon)} kN`,
            status: buoyStrain > 0.9 ? 'danger' : buoyStrain > 0.78 ? 'warn' : 'safe',
          },
          {
            label: 'BUOYANCY LIMIT',
            value: `${Math.round(buoyancyCap)} kN`,
            status: 'safe',
          },
          {
            label: 'SPAN GAP',
            value: `${spanGapM.toFixed(1)} m`,
            status: spanStrain > 0.88 ? 'danger' : spanStrain > 0.75 ? 'warn' : 'safe',
          },
          {
            label: 'DECK FLEX',
            value: `${Math.round(spanStrain * 100)}%`,
            status: spanStrain > 0.88 ? 'danger' : spanStrain > 0.75 ? 'warn' : 'safe',
          },
        ],
        visuals: {
          n,
          hullW,
          deckCm,
          buoyStrain,
          spanStrain,
          loadPerPontoon,
          buoyancyCap,
        },
      };
    },
  },
];

export function getScenarioById(id: ScenarioId): ScenarioDef {
  return SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];
}
