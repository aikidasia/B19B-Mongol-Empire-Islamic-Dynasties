import { ConceptWizard, GlossaryTerm } from '../types';

export const GLOSSARY_TERMS: Record<string, GlossaryTerm> = {
  primary_source: {
    id: 'primary_source',
    term: 'Primary Source',
    shortDef: 'A firsthand document, ledger, letter, or physical object created during the historical event itself.',
    whyItMatters: 'Primary sources are our closest window into the past, but even eyewitnesses can make mistakes or exaggerate.',
    realLifeConnection: 'Like an original receipt, text message, or photo taken at an event—compared to a summary written years later.'
  },
  chronicler: {
    id: 'chronicler',
    term: 'Chronicler',
    shortDef: 'A medieval writer—often a monk or court scholar—who recorded yearly events, wars, and reigns.',
    whyItMatters: 'Many chroniclers never saw the battles they described; they relied on rumors or wrote to please the ruler who paid them.',
    realLifeConnection: 'Similar to a sports columnist or press writer who tells a dramatic story from one team’s point of view.'
  },
  patron: {
    id: 'patron',
    term: 'Patron',
    shortDef: 'A wealthy king, noble, or abbey that funded a writer’s food, parchment, and ink.',
    whyItMatters: 'Writers often inflated enemy numbers to make their patron’s victory look miraculous, or excused a defeat.',
    realLifeConnection: 'Just like asking "Who paid for this advertisement or sponsored video?" before trusting every claim.'
  },
  tollbook: {
    id: 'tollbook',
    term: 'Tollbook',
    shortDef: 'An administrative account book where bridge-keepers recorded every traveler, horse, and cart paying a fee.',
    whyItMatters: 'Tax and toll records were meant for boring daily accounting, not propaganda—so their numbers are usually far more accurate.',
    realLifeConnection: 'Like counting actual ticket scans at a stadium gate instead of guessing the crowd size from a hype poster.'
  },
  baggage_train: {
    id: 'baggage_train',
    term: 'Baggage Train',
    shortDef: 'The long line of wooden carts, pack mules, and wagons carrying food, arrows, and tents behind an army.',
    whyItMatters: 'An army cannot march far without food. Counting the carts tells historians the maximum number of mouths that could be fed.',
    realLifeConnection: 'Like checking how many delivery trucks arrive at a festival to estimate how many people are really attending.'
  },
  forage: {
    id: 'forage',
    term: 'Forage',
    shortDef: 'Grass, hay, oats, and grain gathered from local fields to feed warhorses and draft animals.',
    whyItMatters: 'A single horse eats about 20 lbs of grain and hay daily—ten times a soldier’s grain ration! Huge cavalry claims quickly fail forage math.',
    realLifeConnection: 'Planning fuel and charging stops on a road trip: big vehicles burn far more energy per mile.'
  },
  carrying_capacity: {
    id: 'carrying_capacity',
    term: 'Terrain Carrying Capacity',
    shortDef: 'The physical limit on how many people can fit, march, or fight in a specific landscape like a narrow bridge or canyon.',
    whyItMatters: 'Geography doesn’t lie. If a rocky gorge is only 12 yards wide, tens of thousands of soldiers cannot charge through it side-by-side.',
    realLifeConnection: 'Fire-code room capacity signs in a school gym or theater—only so many people can safely fit in one space.'
  },
  rhetorical_exaggeration: {
    id: 'rhetorical_exaggeration',
    term: 'Rhetorical Exaggeration',
    shortDef: 'Using huge, dramatic numbers (like "100,000") as a figure of speech meaning "a massive crowd" rather than a literal count.',
    whyItMatters: 'Medieval readers understood "ten times ten thousand" as poetic drama, not a census. Taking it literally distorts history.',
    realLifeConnection: 'Saying "a million people were at the mall today" when you really mean "the parking lot was packed."'
  },
  archaeological_survey: {
    id: 'archaeological_survey',
    term: 'Archaeological Survey',
    shortDef: 'Scientific study of physical remains in the soil—such as camp ditches, fire pits, arrowheads, and tent-post holes.',
    whyItMatters: 'Physical evidence in the ground provides an independent check that can confirm or overturn written chronicles.',
    realLifeConnection: 'Measuring footprints and campsite rings left behind in a park to see how large a group actually camped there.'
  },
  earthworks: {
    id: 'earthworks',
    term: 'Earthworks',
    shortDef: 'Defensive ditches, dirt ramparts, and trench lines dug by soldiers to protect a siege camp.',
    whyItMatters: 'Even centuries later, earthworks leave visible outlines from the air, letting historians measure exact camp acreage.',
    realLifeConnection: 'Measuring the square footage of a campground to calculate how many tents can physically pitch inside.'
  },
  cog_ship: {
    id: 'cog_ship',
    term: 'Coastal Cog',
    shortDef: 'A sturdy, round-bellied medieval cargo ship used to haul grain barrels, timber, and supplies by sea.',
    whyItMatters: 'Sea transport carried far more food than overland carts, allowing coastal siege armies to be larger than inland ones.',
    realLifeConnection: 'Cargo container ships today carry thousands of times more freight per trip than a single highway truck.'
  },
  muster_roll: {
    id: 'muster_roll',
    term: 'Muster Roll',
    shortDef: 'An official payroll list written by a royal paymaster recording every soldier’s name, weapon, and daily wage.',
    whyItMatters: 'Treasurers hated overpaying! Muster rolls are among the most trustworthy sources for medieval army sizes.',
    realLifeConnection: 'A company’s official payroll or a school’s daily attendance roster.'
  },
  men_at_arms: {
    id: 'men_at_arms',
    term: 'Men-at-Arms',
    shortDef: 'Heavily armored medieval cavalry soldiers—including knights and squires—who rode trained warhorses.',
    whyItMatters: 'Armor and warhorses were very expensive, so men-at-arms were always a small fraction of a medieval army.',
    realLifeConnection: 'Specialized rescue vehicles or aircraft—high impact, high cost, and always fewer in number than standard vehicles.'
  },
  infirmary_roll: {
    id: 'infirmary_roll',
    term: 'Infirmary Roll',
    shortDef: 'A ledger kept by abbey healers recording wounded soldiers, medicines used, and observations from town walls.',
    whyItMatters: 'Independent local witnesses often provide grounded details—like camp size or garrison count—that balance boastful chronicles.',
    realLifeConnection: 'Hospital intake logs after a storm giving a clearer picture than dramatic social media rumors.'
  }
};

export const CONCEPT_WIZARDS: Record<string, ConceptWizard> = {
  primary_sources: {
    id: 'primary_sources',
    title: 'Welcome to the Scriptorium: Primary Sources',
    badge: 'Historiography Basics',
    intro: 'As Lead Historian, you will examine medieval primary sources side by side. Chroniclers often exaggerated army sizes to flatter kings or make stories dramatic!',
    keyRule: 'Never trust a single dramatic chronicle on its own. Ask: Who wrote this? Why did they write it? And do boring everyday records (like tollbooks or supply receipts) agree?',
    example: 'A royal poet might boast of "60,000 warriors," while a bridge toll-keeper quietly counted 3,800 men paying silver pennies.',
    realWorldLink: 'Today, fact-checkers use this exact skill to compare bold headlines against original data and receipts.'
  },
  grain_ration_math: {
    id: 'grain_ration_math',
    title: 'New Tool: Grain-Ration Math',
    badge: 'Logistics Verification',
    intro: 'Every medieval soldier needed roughly 2 lbs of grain (bread/flour) per day just to march and fight. Horses needed about 20 lbs of oats and forage per day!',
    keyRule: 'Compare Required Food = (Soldiers × 2 lbs + Horses × 20 lbs) × Days against the actual pounds of food carried by the supply carts.',
    example: 'If 40 carts carry 40,000 lbs of grain for 5 days, that feeds ~4,000 soldiers—making a claim of 60,000 soldiers physically impossible!',
    realWorldLink: 'Event planners, disaster-relief teams, and astronauts use supply-chain math to plan food and water per person per day.'
  },
  terrain_capacity: {
    id: 'terrain_capacity',
    title: 'New Tool: Terrain Carrying Capacity',
    badge: 'Geography & Physics',
    intro: 'Armies cannot pass through solid rock! Narrow bridges, steep gorges, and mountain passes create physical bottlenecks.',
    keyRule: 'Check the width of the pass and how fast troops march (~3 mph, or ~2.5 yards per second). Multiply frontage by time to find the hard physical ceiling.',
    example: 'In a 12-yard-wide rocky gorge, only ~10–12 soldiers can walk abreast—limiting how many can pass through or deploy in one hour.',
    realWorldLink: 'Traffic engineers and stadium designers use flow-rate and carrying capacity to prevent bottlenecks.'
  },
  archaeological_survey: {
    id: 'archaeological_survey',
    title: 'New Tool: Archaeological Survey & Cross-Reference',
    badge: 'Physical Evidence',
    intro: 'When written chronicles clash, historians dig into the dirt! Excavated camp earthworks, tent posts, and fire pits reveal how many acres an army actually occupied.',
    keyRule: 'A crowded medieval siege camp held roughly 450–500 soldiers per acre. Pair camp acreage with your Cross-Reference Matrix to spot contradictions across 3 sources.',
    example: 'An 18-acre camp site physically holds around 8,500–9,000 troops—disproving a boast of 100,000 besiegers.',
    realWorldLink: 'Scientists and investigators cross-check witness interviews against physical measurements and satellite imagery.'
  },
  symbolic_numbers: {
    id: 'symbolic_numbers',
    title: 'Final Skill: Rhetorical & Symbolic Numbers',
    badge: 'Master Historiography',
    intro: 'Medieval writers did not always mean "100,000" literally. Phrases like "ten times ten thousand" were rhetorical—meaning "more people than I could count!"',
    keyRule: 'Combine ALL your tools—Muster Rolls (payrolls), Grain-Ration Math, Camp Acreage, and Battlefield Archaeology—to separate poetic drama from historical reality.',
    example: 'A victory ode might shout "100,000," while the King’s own payroll ledger lists exactly 7,300 paid troops.',
    realWorldLink: 'Recognizing hyperbole in speeches, ads, and viral posts helps you stay grounded in verifiable facts.'
  }
};
