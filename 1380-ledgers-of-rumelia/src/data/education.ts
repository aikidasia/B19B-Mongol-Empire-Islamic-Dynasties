import { ConceptId, LedgerTab } from '../types';

export interface TutorialStep {
  title: string;
  body: string;
  realWorld: string;
  targetTab?: LedgerTab;
}

export interface ConceptDialog {
  id: ConceptId;
  title: string;
  body: string;
  realWorldTitle: string;
  realWorldBody: string;
}

export interface GlossaryEntry {
  term: string;
  pronunciation: string;
  definition: string;
  realWorldParallel: string;
}

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    title: 'Welcome, Beylerbey (Provincial Governor)',
    body: 'It is Spring, 1380. You administer Bithynia and Rumelia. Your goal is to guide the province through 4 full years (16 seasons) without letting Peasant Morale or Frontier Security collapse below 15%.',
    realWorld: 'Civic Budgeting: Just like a modern governor or city manager, you must balance public revenue, infrastructure upkeep, food security, and public trust.',
    targetTab: 'taxes',
  },
  {
    title: '1. Village Tax Assessments (Timars)',
    body: 'Each village is a non-hereditary timar land grant. In the Taxes tab, set rates to Low, Balanced, or High. High taxes raise silver (akçe) quickly, but overtaxing hurts peasant morale and shrinks future harvests.',
    realWorld: 'Sustainable Taxation: Taxing too heavily can bring short-term cash while shrinking the local economy and future tax base.',
    targetTab: 'taxes',
  },
  {
    title: '2. Imperial Roads & Bridge Guilds',
    body: 'Open the Roads tab to dispatch Bridge-Building Guilds (2 crews per season). Intact bridges boost provincial tax collection and trade; washed-out bridges bottleneck your income!',
    realWorld: 'Infrastructure ROI: Maintaining roads and bridges costs money up front, but pays itself back through smoother trade and higher tax efficiency.',
    targetTab: 'roads',
  },
  {
    title: '3. Frontier Garrison Rotation',
    body: 'Sipahi cavalry guard the northern and western mountain forts. Duty drains their readiness each season. Use the Garrisons tab to rotate fresh riders from resting villages so Frontier Security stays strong.',
    realWorld: 'Workforce Rotation: Rotating tired crews prevents burnout and keeps essential services reliable during emergencies.',
    targetTab: 'garrisons',
  },
  {
    title: '4. Winter Blizzards & Granary Rations',
    body: 'Prepare for Winter! Blizzards freeze road repairs and double food demand. In the Granary tab, you can ration Peasants and Sipahi separately—disciplined Sipahi accept Lean rations out of loyalty, while peasants need steady food to plant in Spring.',
    realWorld: 'Emergency Resource Allocation: During shortages, planners prioritize essential producers and lean on disciplined public services.',
    targetTab: 'granary',
  },
];

export const CONCEPT_POPUPS: Record<ConceptId, ConceptDialog> = {
  timar_tax: {
    id: 'timar_tax',
    title: 'Timar Land Grants & Tax Assessments',
    body: 'Under the early Ottoman timar system, land belonged to the state rather than hereditary nobles. Administrators collected village taxes (in silver akçe) to fund provincial sipahi cavalry and public works. Pushing taxes to High yields extra silver now, but lowers peasant morale and reduces next season’s harvest.',
    realWorldTitle: 'Real-World Connection: Sustainable Taxation',
    realWorldBody: 'Public budgets work best when tax rates leave families and farmers enough surplus to reinvest in their next season’s work.',
  },
  roads_roi: {
    id: 'roads_roi',
    title: 'Imperial Roads & Bridge-Building Guilds',
    body: 'Bridge-building guilds (köprücü) kept rivers and mountain passes crossable for merchants and tax collectors. Every intact road boosts your provincial tax efficiency, while washed-out bridges bottleneck revenue from connected villages.',
    realWorldTitle: 'Real-World Connection: Infrastructure Return on Investment (ROI)',
    realWorldBody: 'Spending funds to repair roads and bridges is an investment: it costs money today so commerce and public revenue stay strong tomorrow.',
  },
  garrison_rotation: {
    id: 'garrison_rotation',
    title: 'Gazi Frontier Garrisons & Sipahi Rotation',
    body: 'Frontier posts along the Balkan and Rhodope passes defend the province. Soldiers stationed on the frontier lose readiness every season. Rotating them with rested sipahi cavalry from the villages restores readiness to 100% and secures the border.',
    realWorldTitle: 'Real-World Connection: Shift Scheduling & Burnout Prevention',
    realWorldBody: 'Emergency responders and teams perform best when leaders budget for regular shift rotations before exhaustion causes a crisis.',
  },
  winter_blizzard: {
    id: 'winter_blizzard',
    title: 'Winter Blizzard Strikes Rumelia!',
    body: 'Heavy snows and frozen rivers have stalled all bridge-building guild repairs for the winter, and food demand from the Imperial Granary has surged. Adjust Peasant and Sipahi rations in the Granary tab—disciplined sipahi soldiers accept Lean rations out of loyalty to the state, helping you keep peasants fed!',
    realWorldTitle: 'Real-World Connection: Emergency Rationing & Resilience',
    realWorldBody: 'When storms disrupt supply chains, reserve planning and fair rationing protect vulnerable communities until trade reopens.',
  },
  spring_recovery: {
    id: 'spring_recovery',
    title: 'Spring Thaw & Trade Route Recovery',
    body: 'Winter snowmelt has washed out weakened bridges and roads, bottlenecking provincial tax collection. Prioritize dispatching your Bridge-Building Guilds this Spring—restoring washed-out trade routes unlocks a Spring Recovery Trade Surge!',
    realWorldTitle: 'Real-World Connection: Post-Disaster Infrastructure Priority',
    realWorldBody: 'After severe weather, fixing key transport arteries first restores local markets and supplies far faster than waiting.',
  },
  granary_rationing: {
    id: 'granary_rationing',
    title: 'Imperial Granary & Separate Rationing',
    body: 'Summer and Autumn harvests fill your provincial granary, while every season consumes grain. Setting Peasants to Full rations boosts morale and planting, while Lean rations risk unrest. Disciplined Sipahi cavalry accept Lean rations with minimal penalty during lean winters.',
    realWorldTitle: 'Real-World Connection: Supply Buffer Management',
    realWorldBody: 'Saving surplus resources during abundant periods creates a safety buffer that carries a community through predictable seasonal lows.',
  },
};

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Beylerbey',
    pronunciation: 'BAY-ler-bay',
    definition: 'The Provincial Governor-General who oversaw regional administration, tax registers, roads, and provincial cavalry.',
    realWorldParallel: 'Real-World Link: Similar to a state governor or regional operations director managing a multi-department budget.',
  },
  {
    term: 'Timar',
    pronunciation: 'tee-MAR',
    definition: 'A non-hereditary state land grant whose local tax revenue funded a cavalryman (sipahi) and provincial upkeep instead of creating private feudal estates.',
    realWorldParallel: 'Real-World Link: Dedicated public revenue streams earmarked to fund specific civic services.',
  },
  {
    term: 'Sipahi',
    pronunciation: 'see-PAH-hee',
    definition: 'Disciplined provincial armored cavalry supported by timar revenues, expected to serve loyally on frontier patrols and endure lean winter rations when needed.',
    realWorldParallel: 'Real-World Link: Trained public-service corps funded by local taxes rather than private mercenaries.',
  },
  {
    term: 'Gazi Frontier',
    pronunciation: 'GAH-zee',
    definition: 'The active borderland marches of Rumelia where frontier forts guarded mountain passes, trade crossings, and farming valleys.',
    realWorldParallel: 'Real-World Link: Regional security and border infrastructure protecting trade corridors.',
  },
  {
    term: 'Akçe',
    pronunciation: 'ahk-CHEH',
    definition: 'The standard silver coin used in early Ottoman tax registers to pay bridge guilds, garrison stipends, and emergency grain purchases.',
    realWorldParallel: 'Real-World Link: Municipal currency and treasury cash flow.',
  },
  {
    term: 'Tax Assessment',
    pronunciation: 'taks uh-SESS-ment',
    definition: 'The official register setting how much each village contributes. Balanced taxes sustain both the treasury and peasant harvests.',
    realWorldParallel: 'Real-World Link: Fiscal policy balancing public revenue against household prosperity.',
  },
  {
    term: 'Bridge-Building Guild (Köprücü)',
    pronunciation: 'kuh-pru-JOO',
    definition: 'Specialized craftsmen and engineers tasked with maintaining stone arches, river crossings, and imperial highways.',
    realWorldParallel: 'Real-World Link: Public works and civil engineering departments maintaining transport ROI.',
  },
  {
    term: 'Imperial Granary',
    pronunciation: 'GRAN-uh-ree',
    definition: 'Central provincial grain storehouses filled during Summer and Autumn harvests to feed villages and garrisons through harsh winters.',
    realWorldParallel: 'Real-World Link: Strategic emergency reserves and seasonal inventory planning.',
  },
];
