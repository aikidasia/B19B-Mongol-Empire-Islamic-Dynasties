import { EduTip, EduTipId, GlossaryEntry, ShiftConfig, TutorialStep } from './types';

export const SHIFTS: ShiftConfig[] = [
  {
    id: 1,
    name: 'Shift 1: Modular Hull Line',
    subtitle: 'Standardized Keels · 3 Timed Canal Gates',
    quota: 4,
    baseSpeed: 96,
    spawnInterval: 5.4,
    allowRefitOrders: false,
    hasPreStageCart: false,
    hasQualityGate: false,
    summaryLesson:
      'Real-World Link: By moving ships past specialized stations instead of building one ship in one spot, the 1395 Venetian Arsenal could outfit a galley in a single day!'
  },
  {
    id: 2,
    name: 'Shift 2: Rush & Refit Orders',
    subtitle: 'Faster Current · Mixed Refit Hulls · Pre-Staged Carts',
    quota: 6,
    baseSpeed: 122,
    spawnInterval: 4.5,
    allowRefitOrders: true,
    hasPreStageCart: true,
    hasQualityGate: false,
    introTip: 'prestage_cart',
    summaryLesson:
      'Real-World Link: Pre-staging supply carts right beside the canal is an early form of Just-in-Time (JIT) logistics used in modern factories and warehouses.'
  },
  {
    id: 3,
    name: 'Shift 3: Full Fleet Mobilization',
    subtitle: 'High-Speed Line · Inspect & Approve Quality Gate',
    quota: 8,
    baseSpeed: 138,
    spawnInterval: 4.1,
    allowRefitOrders: true,
    hasPreStageCart: true,
    hasQualityGate: true,
    introTip: 'quality_gate',
    summaryLesson:
      'Real-World Link: Adding a final Quality Control Gate ensures every vessel meets safety standards before launch — just like quality assurance inspections in modern aerospace and car manufacturing!'
  }
];

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    eyebrow: 'Step 1 of 4 · Superintendent Briefing',
    title: "Welcome, Patron dell'Arsenale!",
    body:
      "You are the Superintendent of the 1395 Venetian Arsenal — Europe's very first standardized factory! Your mission is to assemble Venetian galleys in record time as their hulls float down the central canal.",
    callout:
      '<strong>Goal:</strong> Complete each shift’s vessel quota without letting incomplete hulls drift into the lagoon (you have 3 Arsenal Reputation Seals).'
  },
  {
    eyebrow: 'Step 2 of 4 · The Modular Canal Line',
    title: 'Three Specialized Assembly Gates',
    body:
      'Every bare oak keel floats from left to right through three numbered blueprint gates: <strong>1. Timber Ribs</strong>, <strong>2. Rigging &amp; Sail</strong>, and <strong>3. Oars &amp; Rations</strong>.',
    callout:
      '<strong>Standardization:</strong> Because every Venetian galley uses identical part measurements, any standardized rib, sail, or oar fits cleanly on the first try!'
  },
  {
    eyebrow: 'Step 3 of 4 · Timing Your Dispatch',
    title: 'Match the Hull to Its Gate',
    body:
      'Wait until a galley floats inside a station’s glowing blueprint gate, then dispatch the matching part! Hitting the golden center sweet spot earns a <strong>Perfect Fit (+150)</strong> bonus and builds your streak.',
    callout:
      '<strong>Controls:</strong> Press <strong>1 / 2 / 3</strong> (or <strong>A / S / D</strong>), press <strong>Space</strong> for the active gate, or click any gate or bottom button.',
    calloutTouch:
      '<strong>Touch Controls:</strong> Tap directly on a glowing canal gate or tap the numbered station buttons at the bottom of the screen.'
  },
  {
    eyebrow: 'Step 4 of 4 · Read the Work Orders',
    title: 'Watch the Icons & Use the Glossary',
    body:
      'Small blueprint icons above each hull show which parts it still needs. In later shifts, some Refit hulls arrive already planked — skip Station 1 for them! You can open the <strong>Shipyard Glossary</strong> anytime.',
    callout:
      '<strong>Tip:</strong> Want a bigger challenge? Toggle <strong>1.5× Flow</strong> in the top bar to speed up the canal current for a faster record time!'
  }
];

export const EDU_TIPS: Record<EduTipId, EduTip> = {
  standardization: {
    id: 'standardization',
    eyebrow: 'Shipyard Discovery · Station 1',
    title: 'Standardization & Hull Ribs',
    body:
      'In 1395, Venetian shipwrights used wooden templates called <strong>molds</strong> so every oak hull rib had the exact same curve. Workers could stack spare ribs ready for any ship.',
    realWorld:
      '<strong>Real-World Connection:</strong> Standardized interchangeable parts are why a replacement bolt, bike tire, or phone charger fits without being custom-made!'
  },
  lateen_sail: {
    id: 'lateen_sail',
    eyebrow: 'Shipyard Discovery · Station 2',
    title: 'Lateen Sail & Hemp Rigging',
    body:
      'A <strong>lateen sail</strong> is a large triangular sail angled along a wooden yard. Unlike flat square sails, it lets a galley tack (zig-zag) even when the wind blows from the side.',
    realWorld:
      '<strong>Real-World Connection:</strong> Modern sailboats and even airplane wings use the same curved-airflow lift principle that made medieval lateen sails so agile!'
  },
  sea_biscuit: {
    id: 'sea_biscuit',
    eyebrow: 'Shipyard Discovery · Station 3',
    title: 'Oars & Sea Biscuit (Hardtack)',
    body:
      'Before launching, each galley loaded standardized oars and crates of <strong>sea biscuit</strong> (called <em>biscotto</em> in Venice) — twice-baked flour cakes so dry they stayed edible for months at sea.',
    realWorld:
      '<strong>Real-World Connection:</strong> Planning food, tools, and crew supplies right on the assembly line is called <em>provisioning logistics</em>, still vital for cargo ships and space missions.'
  },
  prestage_cart: {
    id: 'prestage_cart',
    eyebrow: 'Workflow Upgrade · Shift 2',
    title: 'Pre-Staged Supply Carts & Refit Hulls',
    body:
      'Shift 2 brings a faster current and <strong>Refit Hulls</strong> (marked with a green check on Station 1 — they only need Stations 2 &amp; 3!). You also unlock the <strong>Pre-Stage Cart</strong> (press <strong>Q</strong> or tap the green button) to pre-load the next busy station for an automatic Perfect Fit.',
    realWorld:
      '<strong>Real-World Connection:</strong> Pre-staging parts next to workers before the product arrives is the heart of modern <em>Just-in-Time (JIT)</em> manufacturing.'
  },
  quality_gate: {
    id: 'quality_gate',
    eyebrow: 'Workflow Upgrade · Shift 3',
    title: 'Inspect & Approve Quality Gate',
    body:
      'The Venetian Senate demands fleet-ready ships! Station 4 is now an <strong>Inspect &amp; Approve Quality Gate</strong>. When a completed galley reaches Gate 4, press <strong>4 / F / Space</strong> (or tap Gate 4) to stamp the Venetian Seal for a <strong>+200 Fleet Bonus</strong>!',
    realWorld:
      '<strong>Real-World Connection:</strong> Final inspection checkpoints — called <em>Quality Assurance (QA)</em> — catch mistakes before products ever leave a real factory.'
  }
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: "Patron dell'Arsenale (Arsenal Superintendent)",
    definition:
      'The chief manager elected by Venice to oversee the shipyard, organize work shifts, track timber supplies, and keep galley production running on schedule.',
    realWorld: 'Modern equivalent: Operations Manager or Plant Superintendent.'
  },
  {
    term: 'Standardization (Interchangeable Parts)',
    definition:
      'Building parts to the exact same size and shape using shared patterns so any part fits any vessel without extra carving.',
    realWorld: 'Modern equivalent: Standardized screws, LEGO bricks, and modular computer parts.'
  },
  {
    term: 'Assembly Line (Flow Production)',
    definition:
      'Moving a ship step-by-step past specialized work stations so each crew focuses on one fast, repeatable job.',
    realWorld: 'Modern equivalent: Automotive and electronics conveyor assembly lines.'
  },
  {
    term: 'Keel & Hull Ribs',
    definition:
      'The keel is the strong central backbone along the bottom of a ship; curved oak ribs attach to it like a skeleton to shape the hull.',
    realWorld: 'Modern equivalent: A vehicle chassis or aircraft fuselage frame.'
  },
  {
    term: 'Lateen Sail & Hemp Rigging',
    definition:
      'A triangular sail hung from a slanted spar and controlled by braided hemp ropes (rigging), letting galleys steer smoothly across shifting Mediterranean winds.',
    realWorld: 'Modern equivalent: Aerodynamic sails and cable rigging systems.'
  },
  {
    term: 'Sea Biscuit (Hardtack / Biscotto)',
    definition:
      'Simple flour-and-water bread baked twice until completely dry so it would not spoil during long voyages across the Adriatic Sea.',
    realWorld: 'Modern equivalent: Shelf-stable rations and emergency food kits.'
  },
  {
    term: 'Pre-Staged Supply Cart',
    definition:
      'Loading standardized parts onto wheeled dock carts ahead of time so crews can install them the instant a hull floats into position.',
    realWorld: 'Modern equivalent: Just-in-Time (JIT) kitting and staging in factories.'
  },
  {
    term: 'Quality Control Gate',
    definition:
      'A final inspection checkpoint where the Superintendent verifies that ribs, sails, oars, and rations are all properly installed before granting the launch seal.',
    realWorld: 'Modern equivalent: Quality Assurance (QA) inspection before shipping.'
  }
];
