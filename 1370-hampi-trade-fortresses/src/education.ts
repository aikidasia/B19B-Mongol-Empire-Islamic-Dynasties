import { ConceptId, ConceptWizardContent, GlossaryEntry, TutorialStep } from './types';

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'welcome',
    title: 'Welcome, Steward of Hampi!',
    description:
      'It is 1370 CE in the Vijayanagara Empire. Your goal is to grow Hampi to 100% Royal Charter Prosperity within 5 years by balancing river water, trade caravans, and citizen morale.',
    goalText: 'Tap "Next" to inspect the Tungabhadra River Aqueducts.',
    focusTarget: { x: 1030, y: 520 },
  },
  {
    id: 'aqueducts',
    title: 'Balance the Tungabhadra Aqueducts',
    description:
      'Blue aqueduct channels carry river water to your stepped crop terraces. Use the Sluice Flow buttons below: Balanced is steady, High fills stepwells fast (but builds silt), and Low prevents monsoon floods.',
    goalText: 'Try tapping any Sluice Flow button below, or press Next.',
    focusTarget: { x: 1030, y: 200 },
  },
  {
    id: 'stepwell',
    title: 'Invest in a Stone Stepwell (Pushkarani)',
    description:
      'Tap a glowing golden build marker on the map—like the Central Stepwell—to invest Gold. Stepwells store extra water so your crop terraces stay green even if an aqueduct gets blocked!',
    goalText: 'Tip: Tap any building or plot on the map to inspect & upgrade it.',
    focusTarget: { x: 1090, y: 420 },
  },
  {
    id: 'caravans',
    title: 'Guide Arabian Horse & Diamond Caravans',
    description:
      'Caravans carry Arabian horses and coastal goods from the Coastal Port (southwest) through the Diamond Guild to the Upland Fortress Granary (east). Watch the two Temple Roads and reroute if one is disrupted!',
    goalText: 'Tap "Dispatch" anytime to send an extra caravan for 20 Gold.',
    focusTarget: { x: 980, y: 740 },
  },
  {
    id: 'festivals',
    title: 'Keep Morale Bright with Festivals',
    description:
      'If water runs dry or floods strike, terraces can wither and citizen morale drops. Host a Harvest Jubilee or Temple Procession below to lift spirits and revive withered fields!',
    goalText: 'You are ready to lead Hampi! Tap "Start Playing" to begin.',
    focusTarget: { x: 1220, y: 620 },
  },
];

export const CONCEPT_WIZARDS: Record<ConceptId, ConceptWizardContent> = {
  silt: {
    id: 'silt',
    tag: 'Civil Engineering • Water Maintenance',
    title: 'Silt Buildup in an Aqueduct!',
    plainEnglish:
      '<strong>What is Silt?</strong> Silt is fine sand and mud carried by flowing river water. Over time, silt settles on the floor of stone aqueducts and clogs the channel—marked by <strong>pulsing blue ripples</strong>.',
    whatToDo:
      '<strong>What to Do:</strong> Tap the pulsing aqueduct (or its <em>Clear Silt</em> badge) to dredge the mud for 15 Gold. Clearing it early keeps water flowing to your crop terraces!',
    realWorld:
      '<strong>Real-World Connection:</strong> Modern cities still dredge canals, storm drains, and reservoirs every year so sediment does not block drinking water or cause neighborhood flooding.',
  },
  monsoon: {
    id: 'monsoon',
    tag: 'Weather & Risk • Flood Control',
    title: 'Monsoon Surge Arriving!',
    plainEnglish:
      '<strong>What is a Monsoon?</strong> A seasonal wind that brings heavy rains to South India. Monsoon rains refill rivers and stepwells, but too much water rushing into open channels causes <strong>Aqueduct Overflow</strong>.',
    whatToDo:
      '<strong>What to Do:</strong> Switch your Sluice Flow to <em>Low</em> during Monsoon Surges to prevent overflow damage and road washouts, then return to <em>Balanced</em> afterward.',
    realWorld:
      '<strong>Real-World Connection:</strong> Civil engineers operate dam spillways and floodgates the exact same way—adjusting flow rates ahead of heavy storms to protect farms and bridges downstream.',
  },
  reroute: {
    id: 'reroute',
    tag: 'Supply Chain • Logistics Routing',
    title: 'Temple Road Disrupted — Reroute Caravans!',
    plainEnglish:
      '<strong>What Happened?</strong> Heavy rain or rockslides from Hampi’s granite boulders have temporarily blocked one of the Temple Roads, stalling trade caravans.',
    whatToDo:
      '<strong>What to Do:</strong> Tap the alternate <em>North Road</em> or <em>South Road</em> button in the Trade Route bar (or tap the amber warning on the map) to reroute caravans safely!',
    realWorld:
      '<strong>Real-World Connection:</strong> Supply chains rely on <em>redundancy</em>—having backup highways, ports, and delivery routes so food and medicine still arrive when weather disrupts a main route.',
  },
  withered: {
    id: 'withered',
    tag: 'Agriculture • Irrigation Buffers',
    title: 'A Drying Basin Withered Your Crops!',
    plainEnglish:
      '<strong>What Happened?</strong> When an aqueduct stays blocked or starved of water, its basin dries out and the surrounding rice and millet terraces turn dry and brown, reducing Grain harvests.',
    whatToDo:
      '<strong>What to Do:</strong> Restore water flow (clear silt or raise sluice flow), build a nearby <em>Stepwell</em> as a water buffer, or host a <em>Harvest Jubilee</em> to revitalize withered terraces right away!',
    realWorld:
      '<strong>Real-World Connection:</strong> Farmers and water planners use reservoirs and rainwater tanks as emergency buffers so crops survive dry spells without causing food shortages.',
  },
  festival: {
    id: 'festival',
    tag: 'Civic Leadership • Community Morale',
    title: 'Hosting a Hampi Festival!',
    plainEnglish:
      '<strong>Why Festivals Matter:</strong> In 14th-century Vijayanagara, grand Harvest Jubilees and Temple Processions brought farmers, artisans, and merchants together to celebrate, trade, and rebuild community trust.',
    whatToDo:
      '<strong>Effect:</strong> Festivals restore Civic Morale, revitalize withered terraces, and boost guild activity. Budget your Grain and Gold so you can celebrate after tough monsoons!',
    realWorld:
      '<strong>Real-World Connection:</strong> Strong communities invest in public parks, cultural events, and civic pride—not just roads and factories—because morale helps people cooperate during challenges.',
  },
  stepwell: {
    id: 'stepwell',
    tag: 'Architecture • Sustainable Storage',
    title: 'Stepwell (Pushkarani) Built!',
    plainEnglish:
      '<strong>What is a Stepwell?</strong> A Pushkarani is a geometric stepped stone water tank carved into the Deccan granite. People walked down the stone stairs to reach cool, clean water year-round.',
    whatToDo:
      '<strong>Effect:</strong> Your new Stepwell automatically stores extra water and shields its connected crop terrace from drying out whenever you lower the sluice gate or clear silt.',
    realWorld:
      '<strong>Real-World Connection:</strong> Today’s water towers and underground cisterns work on the same principle as ancient stepwells—storing water when it is plentiful so it is ready during droughts.',
  },
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Aqueduct',
    definition: 'A stone channel engineered to carry water from a river (like the Tungabhadra) across valleys to farms and city basins.',
    realWorld: 'Real-world link: Modern municipal water mains and California/Roman aqueduct systems.',
  },
  {
    term: 'Sluice Gate',
    definition: 'A sliding water gate at the river intake that controls how fast water enters the aqueduct network (Low, Balanced, or High).',
    realWorld: 'Real-world link: Hydroelectric dam spillways and flood-control lock gates.',
  },
  {
    term: 'Silt',
    definition: 'Fine mud, clay, and sand carried by river water that settles in channels and can clog flow if not cleared.',
    realWorld: 'Real-world link: Dredging harbors and cleaning city stormwater culverts.',
  },
  {
    term: 'Stepwell (Pushkarani)',
    definition: 'A symmetrical, stepped stone water reservoir that stores monsoon rainwater and keeps nearby terraces hydrated during dry spells.',
    realWorld: 'Real-world link: Rainwater harvesting cisterns and urban water-storage towers.',
  },
  {
    term: 'Fortress Granary',
    definition: 'A fortified upland stone storehouse that safeguards grain harvests and supplies for the capital and its cavalry horses.',
    realWorld: 'Real-world link: National grain reserves and emergency food supply warehouses.',
  },
  {
    term: 'Diamond-Market Guild & Artisan Quarter',
    definition: 'Organized workshops of skilled stonecutters, weavers, and gem merchants who turn raw imports into high-value trade goods.',
    realWorld: 'Real-world link: Value-added manufacturing and local small-business districts.',
  },
  {
    term: 'Supply Chain & Temple Roads',
    definition: 'The paved trade corridors linking coastal ports (importing Arabian horses & spices) to inland markets and fortresses.',
    realWorld: 'Real-world link: Freight logistics networks that reroute trucks and ships around storms.',
  },
  {
    term: 'Monsoon',
    definition: 'A predictable seasonal shift in wind that brings heavy rain across South India—vital for farming, but risky for floods.',
    realWorld: 'Real-world link: Seasonal climate forecasting and flood-risk planning.',
  },
];
