import { ConceptEntry, ConceptId, GlossaryEntry, NodeMetadata, TutorialStep } from '../types';

export const NODE_METADATA: Record<NodeMetadata['id'], NodeMetadata> = {
  dock: {
    id: 'dock',
    name: 'Grain Ferry Dock',
    shortName: 'Ferry Dock',
    nx: 0.555,
    ny: 0.545,
    spriteKey: 'node_dock',
    description:
      'Dispatches wooden grain ferries across the Yeomha Strait to bring rice from the mainland depot.'
  },
  saltpan: {
    id: 'saltpan',
    name: 'Coastal Salt Pans',
    shortName: 'Salt Pans',
    nx: 0.375,
    ny: 0.74,
    spriteKey: 'node_saltpan',
    description:
      'Evaporates seawater into valuable salt crystals, generating Silver revenue to fund the island court.'
  },
  workshop: {
    id: 'workshop',
    name: 'Scholarly Archive Workshop',
    shortName: 'Workshop',
    nx: 0.455,
    ny: 0.375,
    spriteKey: 'node_workshop',
    description:
      'Carves Tripitaka Koreana woodblocks and casts movable metal type. Halts if ink and paper supplies run dry.'
  },
  granary: {
    id: 'granary',
    name: 'Royal Granary',
    shortName: 'Granary',
    nx: 0.255,
    ny: 0.56,
    spriteKey: 'node_granary',
    description:
      'Stores Ganghwa Island food reserves. Distribute Emergency Relief here to calm public unrest.'
  },
  court: {
    id: 'court',
    name: 'Island Court Hall',
    shortName: 'Court Hall',
    nx: 0.355,
    ny: 0.255,
    spriteKey: 'node_court',
    description:
      'Seat of the relocated Goryeo administration. Send Mainland Court Appeals for emergency grain aid.'
  },
  mainland: {
    id: 'mainland',
    name: 'Mainland Grain Depot',
    shortName: 'Mainland Depot',
    nx: 0.82,
    ny: 0.535,
    spriteKey: 'mainland_port',
    description:
      'Peninsula supply port across the strait. Ferries load grain here despite mainland pressure and coastal weather.'
  }
};

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    index: 0,
    title: 'Welcome, Goryeo Coastal Administrator',
    body: 'In 1232, the Goryeo court relocated to Ganghwa Island to protect its people and cultural heritage. Your goal is to reach 100% Cultural Archive Preservation while keeping Food Reserves steady and Public Unrest below 100%.',
    hint: 'Click "Next" to begin your first task.',
    focusNode: 'court'
  },
  {
    index: 1,
    title: 'Step 1: Dispatch a Grain Ferry',
    body: 'Island Food Reserves drop steadily as people eat. Click the Grain Ferry Dock on the east coast and launch a ferry across the strait to bring back mainland rice.',
    hint: 'Click the glowing Ferry Dock, then dispatch a ferry!',
    focusNode: 'dock',
    requiresAction: 'dispatch_ferry'
  },
  {
    index: 2,
    title: 'Step 2: Harvest Salt-Pan Revenue',
    body: 'Ferries and scholars cost Silver. Ganghwa Island’s tidal Salt Pans evaporate seawater into salt to earn Silver. Click the Salt Pans on the south shore to collect ready salt revenue.',
    hint: 'Click the Salt Pans, then press "Harvest Salt".',
    focusNode: 'saltpan',
    requiresAction: 'harvest_salt'
  },
  {
    index: 3,
    title: 'Step 3: Supply the Scholarly Workshop',
    body: 'Your Workshop carves the Tripitaka Koreana woodblocks and advances Archive Preservation. It needs ink, paper, and wood to keep running. Click the Workshop and restock supplies to complete onboarding!',
    hint: 'Click the Workshop, then press "Restock Supplies".',
    focusNode: 'workshop',
    requiresAction: 'restock_workshop'
  }
];

export const CONCEPTS: Record<ConceptId, ConceptEntry> = {
  fog: {
    id: 'fog',
    badge: 'Weather Hazard · Coastal Fog',
    title: 'Coastal Fog Rolls Across the Strait',
    body: 'Thick sea fog reduces visibility along the Yeomha Strait. Grain ferries move 40% slower and face a small chance of losing their way and arriving late.',
    realWorld:
      'Real-World Logistics: Even today, harbor pilots and cargo ferries rely on schedules and weather forecasts to avoid bottlenecks when visibility drops.'
  },
  monsoon: {
    id: 'monsoon',
    badge: 'Weather Hazard · Sudden Monsoon',
    title: 'Sudden Monsoon Storm Approaches!',
    body: 'Heavy summer rain and crosswinds sweep the peninsula. Ferries caught in open water move much slower and risk capsizing (35% fail chance on the Southern Tide Lane, lower on the Northern Strait Lane).',
    realWorld:
      'Practical Skill — Risk Management: Stocking extra Food Reserves before storm season lets you pause risky voyages instead of losing ships and raising Public Unrest.'
  },
  ice: {
    id: 'ice',
    badge: 'Weather Hazard · Winter Ice Floes',
    title: 'Winter Ice Floes Drift Into the Channel',
    body: 'Freezing currents carry jagged ice floes into the strait. Ferries crawl at under half speed and risk hull damage. Use the shorter Northern Strait Lane or wait for clearer water.',
    realWorld:
      'Historical Fact: Ganghwa’s swift, narrow strait protected Goryeo from mainland armies, but winter tides and ice made supplying the island a constant engineering challenge.'
  },
  unrest: {
    id: 'unrest',
    badge: 'Civic Stability · Public Unrest',
    title: 'Public Unrest Is Rising',
    body: 'When Food Reserves fall below 30% or a grain ferry fails, citizens worry about shortages and Public Unrest climbs. Visit the Royal Granary for Emergency Relief or the Court Hall for a Mainland Court Appeal.',
    realWorld:
      'Civic Governance: Leaders balance long-term projects (like preserving archives) with immediate public needs (food security and crisis relief).'
  },
  supply_halt: {
    id: 'supply_halt',
    badge: 'Supply Chain · Workshop Halted',
    title: 'Scholarly Workshop Out of Supplies!',
    body: 'Archive preservation has paused because the workshop ran out of pine-soot ink, mulberry paper (hanji), and carved birch blocks. Open the Workshop and spend Silver to restock.',
    realWorld:
      'Supply Chain Thinking: Complex craft projects depend on steady inputs—if one material runs out, the entire production line stops.'
  },
  metal_type: {
    id: 'metal_type',
    badge: 'Innovation · Movable Metal Type',
    title: 'Movable Metal Type Cast on Ganghwa!',
    body: 'Your artisans have cast reusable bronze printing characters! Unlike single-use woodblocks, metal letters can be rearranged to print new books quickly—doubling Archive Preservation speed and cutting supply use.',
    realWorld:
      'Historical Milestone: Goryeo scholars printed books with movable metal type on Ganghwa Island in the 1230s—more than 200 years before Gutenberg’s press in Europe!'
  },
  spoilage_raid: {
    id: 'spoilage_raid',
    badge: 'Resource Pressure · Granary Loss',
    title: 'Grain Spoilage & Coastal Raid Pressure',
    body: 'Damp coastal air and mainland raiders have damaged part of your stored grain. You can reinforce the Royal Granary with stone drying floors and guards to cut future losses in half.',
    realWorld:
      'Real-World Preservation: Proper storage infrastructure (dry ventilation and security) prevents waste and stretches limited supplies.'
  }
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Ganghwa Island (1232–1270)',
    definition:
      'An island off Korea’s west coast where the Goryeo court relocated its capital for nearly 40 years, using the narrow Yeomha Strait as a natural defense.'
  },
  {
    term: 'Tripitaka Koreana',
    definition:
      'A monumental collection of over 81,000 hand-carved wooden printing blocks created during the Goryeo dynasty to preserve Buddhist scriptures and cultural knowledge.'
  },
  {
    term: 'Movable Metal Type',
    definition:
      'Individual bronze characters cast in molds so printers could arrange, ink, print, and reuse letters for different pages—pioneered in Goryeo Korea in the 13th century.'
  },
  {
    term: 'Grain Ferry (Sea-Lane Supply)',
    definition:
      'Wooden cargo boats transporting rice and barley across coastal straits from mainland farms to island granaries. Vulnerable to fog, monsoons, and winter ice.'
  },
  {
    term: 'Salt-Pan Revenue',
    definition:
      'Income earned by evaporating seawater in shallow coastal pools to harvest salt—an essential food preservative and tax resource in medieval Korea.'
  },
  {
    term: 'Public Unrest',
    definition:
      'A measure of community worry and instability. It rises during food shortages or failed shipments and falls when leaders deliver Emergency Relief or aid.'
  },
  {
    term: 'Emergency Relief Distribution',
    definition:
      'Opening royal granaries and treasury funds to distribute food directly to families during a shortage, quickly restoring public trust.'
  },
  {
    term: 'Mainland Court Appeal',
    definition:
      'An official diplomatic request sent across the strait asking loyal mainland provinces for an emergency grain convoy and public reassurance.'
  },
  {
    term: 'Hanji (Mulberry Paper) & Ink',
    definition:
      'Durable handmade paper from mulberry bark and pine-soot ink used by Goryeo workshops to print crisp, long-lasting archive pages.'
  }
];
