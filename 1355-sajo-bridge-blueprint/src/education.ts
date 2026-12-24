import { ConceptId, ConceptWizard, GlossaryEntry, TutorialStep } from './types';

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 0,
    title: 'Step 1 of 4: Read the Blueprint',
    body: 'Welcome, Chief Engineer! Your goal is to connect the West Bank (W) to the East Bank (E) across the Sajó River. Blue arrows show the water current flowing north to south.',
    hint: 'Select "Pontoon" below and tap 2 glowing river cells on row 4 to float your first supports.',
    targetTool: 'pontoon',
    highlightCells: [
      { c: 4, r: 4 },
      { c: 7, r: 4 },
    ],
  },
  {
    id: 1,
    title: 'Step 2 of 4: Place Pontoon Supports',
    body: 'Pontoons are floating wooden boats linked under a bridge. They hold up the heavy roadway so long spans do not sag or snap under supply wagons.',
    hint: 'Place at least 2 Pontoons in the river (try cells C4 and C7 on the highlighted center line).',
    targetTool: 'pontoon',
    highlightCells: [
      { c: 4, r: 4 },
      { c: 7, r: 4 },
    ],
  },
  {
    id: 2,
    title: 'Step 3 of 4: Lay Truss Spans Across',
    body: 'Now connect the West Abutment (W) to the East Abutment (E) using Truss Spans. Triangles inside each truss share weight evenly across your pontoons!',
    hint: 'Select "Truss Span" and tap or drag across row 4 from column 2 to column 9.',
    targetTool: 'truss',
    highlightCells: [
      { c: 2, r: 4 },
      { c: 3, r: 4 },
      { c: 4, r: 4 },
      { c: 5, r: 4 },
      { c: 6, r: 4 },
      { c: 7, r: 4 },
      { c: 8, r: 4 },
      { c: 9, r: 4 },
    ],
  },
  {
    id: 3,
    title: 'Step 4 of 4: Run a Stress Test!',
    body: 'Watch the color-coded stress zones: Green means safe, Amber means heavy strain, and Red means danger. Send simulated wagons across to test your design!',
    hint: 'Click "Run Stress Test" in the bottom-right corner to test your bridge.',
    highlightAction: 'test',
  },
];

export const CONCEPT_WIZARDS: Record<ConceptId, ConceptWizard> = {
  truss_pontoon: {
    id: 'truss_pontoon',
    badge: 'CONCEPT: LOAD & TRUSSES',
    title: 'Pontoons & Triangle Trusses',
    plainDefinition:
      'A pontoon is a floating support boat, and a truss is a wooden frame built from triangles. Because triangles cannot wobble out of shape, trusses spread heavy wagon weight safely across the water.',
    howToApply:
      'Space your Pontoons evenly every 2–3 cells. If a Truss Span stretches too far without a support underneath, it bends and turns yellow or red.',
    realWorldLink:
      'Modern emergency bridges, floating highway bridges (like Seattle’s SR 520), and roof rafters all rely on triangle trusses to stay strong while staying light.',
    keyFormula: 'Safety Factor = Bridge Load Capacity ÷ Wagon Weight (Aim for 1.25+)',
  },
  anchor_drift: {
    id: 'anchor_drift',
    badge: 'CONCEPT: CURRENT DRIFT & ANCHORS',
    title: 'Fighting River Current with Anchor Angles',
    plainDefinition:
      'Fast-moving water pushes sideways against floating pontoons—this sideways push is called Current Drift. Anchor Cables tied upstream pull back against the river like kite strings in the wind.',
    howToApply:
      'Select "Anchor Cable" and tap any Pontoon to tie an upstream cable. Adjust the Anchor Angle slider near 40°–50°: too shallow slips sideways, too steep loses upstream pull!',
    realWorldLink:
      'Suspension bridges, sailboats, and mountain tents all use diagonal guy-wires at carefully chosen angles to resist wind and water forces.',
    keyFormula: 'Upstream Resistance = Cable Tension × cos(Angle) × Stability Factor',
  },
  flood_surge: {
    id: 'flood_surge',
    badge: 'CONCEPT: SEASONAL FLOODING',
    title: 'Surviving a Spring Flood Surge',
    plainDefinition:
      'When mountain snow melts in spring, river speed jumps dramatically. Because water force grows with the square of speed (2× faster water = 4× stronger push!), bridges need extra safety margins.',
    howToApply:
      'Place Pontoons on rocky riverbed markers (diamond icons) where anchors grip best, add upstream Anchor Cables, and toggle "Flood Surge" to test peak water flow.',
    realWorldLink:
      'Civil engineers design real bridges for "100-year flood" levels so sudden storms do not wash away piers or decks.',
    keyFormula: 'Water Drag Force ∝ (River Speed)² — small speed jumps create big forces!',
  },
  prefab_ford: {
    id: 'prefab_ford',
    badge: 'CONCEPT: PREFAB SPANS & FLANK-FORDS',
    title: 'Narrow Gorges, Prefab Spans & Crossing Strategy',
    plainDefinition:
      'Prefabricated Spans are pre-built heavy timber modules that leap across rocky gorges with higher load strength. A Flank-Ford is a shallow gravel crossing where scouts wade across at an angle to split traffic.',
    howToApply:
      'Use Prefab Spans across deep gorge gaps between rocky piers, then compare Crossing Strategies (Direct Main Bridge, Upstream Angled Bridge, or Split Bridge + Flank-Ford) to see how geometry changes timing and safety.',
    realWorldLink:
      'Today’s bridge builders pre-assemble massive steel sections off-site (modular construction) to span canyons and busy highways quickly and safely.',
    keyFormula: 'Total Crossing Time depends on both Bridge Capacity and Flank-Ford Approach Angle.',
  },
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Pontoon Support',
    category: 'Structure',
    plainMeaning:
      'A buoyant wooden boat or float anchored in the river to hold up the bridge deck from below.',
    inGameTip:
      'Place pontoons every 2–3 tiles, or directly on Rocky Riverbed diamonds for extra grip.',
    realWorldExample:
      'Floating pontoon bridges are used across deep lakes where concrete pillars cannot reach the bottom.',
  },
  {
    term: 'Truss Span',
    category: 'Structure',
    plainMeaning:
      'A bridge roadway built with interlocking wooden triangles that share weight evenly.',
    inGameTip:
      'Connect from the West Bank (W) to East Bank (E). Long unsupported stretches turn amber or red.',
    realWorldExample:
      'Railroad bridges, cranes, and stadium roofs use triangle trusses to carry huge loads.',
  },
  {
    term: 'Prefabricated Span',
    category: 'Structure',
    plainMeaning:
      'A pre-built, reinforced truss section assembled on shore and hoisted into place over deep gorges.',
    inGameTip:
      'Costs more budget than a standard truss, but handles much heavier wagon loads and wider gaps.',
    realWorldExample:
      'Modern modular bridges (like Bailey bridges) can be assembled in hours after natural disasters.',
  },
  {
    term: 'Load Capacity (Tons)',
    category: 'Structure',
    plainMeaning:
      'The maximum weight a bridge can safely support at one time before beams bend or break.',
    inGameTip:
      'Must exceed the scenario’s Required Load with extra margin for a safe Safety Factor.',
    realWorldExample:
      'Highway signs showing "Weight Limit: 20 Tons" tell truck drivers the bridge’s safe load capacity.',
  },
  {
    term: 'Current Drift (%)',
    category: 'Hydrology',
    plainMeaning:
      'How far sideways the flowing river pushes your floating bridge downstream.',
    inGameTip:
      'Keep drift below the red limit by attaching upstream Anchor Cables and using rocky riverbed foundations.',
    realWorldExample:
      'Swimmers and boats crossing a river must aim slightly upstream so the current does not carry them off target.',
  },
  {
    term: 'Anchor Cable & Angle',
    category: 'Geometry',
    plainMeaning:
      'A strong rope or iron chain tied from a pontoon to an upstream riverbed anchor at a chosen angle.',
    inGameTip:
      'Angles around 40°–50° give the strongest balance of upstream pull and sideways stability.',
    realWorldExample:
      'Radio towers and tent stakes use angled lines to stay upright in strong gusts.',
  },
  {
    term: 'Approach Angle (°)',
    category: 'Geometry',
    plainMeaning:
      'The angle at which wagons enter the bridge or scouts wade across a shallow ford relative to the river current.',
    inGameTip:
      'A smooth approach angle reduces lateral shear on the bridge and helps convoys cross faster.',
    realWorldExample:
      'Highway on-ramps curve gently so vehicles can merge smoothly without sharp, stressful turns.',
  },
  {
    term: 'Safety Factor',
    category: 'Structure',
    plainMeaning:
      'How many times stronger your bridge is than the minimum needed. 1.00 is right on the edge; 1.25+ gives a safe cushion.',
    inGameTip:
      'Aim for Green (1.25 or higher) so unexpected bumps or flood surges will not cause failure.',
    realWorldExample:
      'Elevator cables are built with a Safety Factor of 8 or more so they stay safe even under sudden stops.',
  },
  {
    term: 'Flood Surge',
    category: 'Hydrology',
    plainMeaning:
      'A sudden wave of faster, deeper water caused by heavy rain or melting mountain snow.',
    inGameTip:
      'Test your Scenario 2 & 3 bridges with Flood Surge ON to verify your cables hold in peak currents.',
    realWorldExample:
      'Dams and river gauges warn towns downstream when spring snowmelt raises river velocity.',
  },
  {
    term: 'Flank-Ford Timing',
    category: 'Strategy',
    plainMeaning:
      'Using a shallow rocky shoal (ford) alongside the main bridge so lighter groups can cross simultaneously at an angle.',
    inGameTip:
      'In Scenario 3, compare Direct Bridge vs. Split Bridge + Flank-Ford to see how dividing traffic cuts crossing time and deck load.',
    realWorldExample:
      'City planners pair main bridges with ferries or bypass lanes to prevent traffic bottlenecks.',
  },
];
