import {
  ArchivistTool,
  CharterClause,
  ConceptBrief,
  EnforcementOption,
  GlossaryEntry,
  GrievanceCase,
} from '../types';

export const CHARTER_CLAUSES: CharterClause[] = [
  {
    id: 'clause-12',
    numberLabel: 'Clause 12 & 14',
    shortTitle: 'Scutage & Common Counsel',
    summary:
      'No special war tax (scutage) or feudal aid may be levied unless approved by the Common Counsel of the realm.',
    keywords: ['scutage', 'tax', 'counsel', 'consent'],
    precedentBadge: 'Taxation With Representation',
  },
  {
    id: 'clause-47',
    numberLabel: 'Clause 47 & 48',
    shortTitle: 'Royal Forest Law Reform',
    summary:
      'Lands newly seized as royal hunting forests must be restored, and harsh forest-court abuses abolished by local juries.',
    keywords: ['forest', 'hunting', 'fines', 'woodland'],
    precedentBadge: 'Property & Fair Regulation',
  },
  {
    id: 'clause-39',
    numberLabel: 'Clause 39',
    shortTitle: 'Due Process & Law of the Land',
    summary:
      'No free person may be imprisoned, stripped of property, or outlawed except by lawful judgment of equals or the law of the land.',
    keywords: ['imprisoned', 'trial', 'judgment', 'property'],
    precedentBadge: 'Due Process & Jury Trials',
  },
  {
    id: 'clause-40',
    numberLabel: 'Clause 40',
    shortTitle: 'Justice Not Sold or Delayed',
    summary:
      'To no one will the Crown sell, deny, or delay right or justice in the royal courts.',
    keywords: ['bribe', 'sell', 'delay', 'court'],
    precedentBadge: 'Impartial Courts',
  },
  {
    id: 'clause-8',
    numberLabel: 'Clause 8',
    shortTitle: 'Protection of Widows',
    summary:
      'No widow shall be forced to marry against her will so long as she wishes to live without a husband.',
    keywords: ['widow', 'marry', 'dowry', 'consent'],
    precedentBadge: 'Personal Autonomy Rights',
  },
  {
    id: 'clause-61',
    numberLabel: 'Clause 61',
    shortTitle: 'Council of 25 Enforcement',
    summary:
      'Twenty-five elected barons oversee the Charter and may lawfully compel the Crown to fix any breach within 40 days.',
    keywords: ['council', 'enforce', 'breach', 'accountability'],
    precedentBadge: 'Checks & Balances',
  },
];

export const CONCEPT_BRIEFS: Record<string, ConceptBrief> = {
  scutage: {
    id: 'scutage',
    title: 'New Concept: Scutage & Common Counsel',
    term: 'Scutage ("Shield Money")',
    explanation:
      'In medieval England, barons owed knights to help defend the kingdom. Scutage was a fee paid instead of sending soldiers. By 1215, the Crown was demanding huge scutage taxes again and again without asking anyone.',
    analogy:
      'Real-World Link: Imagine a school club treasurer raising membership dues every week without letting members vote. Clauses 12 & 14 introduced the idea of getting consent before collecting extra taxes.',
  },
  'forest-law': {
    id: 'forest-law',
    title: 'New Concept: Royal Forest Law',
    term: 'Royal Forest Law',
    explanation:
      'Kings set aside vast tracts of woodland and farmland as "Royal Forests" reserved for royal deer hunting. Special forest officials charged crushing fines if villagers gathered firewood or let pigs graze there.',
    analogy:
      'Real-World Link: Clauses 47 & 48 limited arbitrary land seizures and required local committees to investigate unfair rules—an early step toward fair property rights.',
  },
  'due-process': {
    id: 'due-process',
    title: 'New Concept: Due Process (Clause 39)',
    term: 'Law of the Land / Due Process',
    explanation:
      'Before 1215, royal sheriffs could lock up a person or take their home simply because the King was angry with them. Clause 39 declared that even the ruler must follow fair legal steps and a judgment by equals.',
    analogy:
      'Real-World Link: Clause 39 is the direct ancestor of modern "due process" and trial by jury—meaning nobody can be punished without a fair, lawful hearing.',
  },
  'justice-sold': {
    id: 'justice-sold',
    title: 'New Concept: Equal Access to Courts',
    term: 'Selling or Delaying Justice',
    explanation:
      'Royal judges sometimes charged steep "gifts" just to hear a case quickly, or stalled trials for years until a family ran out of money. Clause 40 banned buying or stalling court verdicts.',
    analogy:
      'Real-World Link: Just like referees must follow the same rulebook for every team, Clause 40 established that courts cannot be bought by the wealthiest side.',
  },
  'widows-rights': {
    id: 'widows-rights',
    title: 'New Concept: Widows & Forced Marriage',
    term: 'Royal Marriage Wardship',
    explanation:
      'When a noblewoman was widowed, the Crown could pressure her to marry a royal favorite—or pay a huge fine to stay unmarried—so the Crown could control her family lands.',
    analogy:
      'Real-World Link: Clause 8 protected a widow’s right to keep her inheritance and choose whether to remarry, recognizing personal legal standing.',
  },
  'council-25': {
    id: 'council-25',
    title: 'New Concept: The Council of 25 (Clause 61)',
    term: 'Security Clause & Council of 25',
    explanation:
      'A promise on parchment means little if nobody can enforce it! Clause 61 created a committee of 25 elected barons to monitor the Charter and lawfully pressure the Crown if any clause was broken.',
    analogy:
      'Real-World Link: This was one of history’s boldest early experiments in "checks and balances"—putting the law above the ruler.',
  },
};

export const GRIEVANCE_CASES: GrievanceCase[] = [
  {
    id: 'case-1',
    caseNumber: 1,
    title: 'The Arbitrary War Tax of Kent',
    petitioner: 'Baron Hugh of Kent',
    shire: 'Kentish Estates',
    date: 'June 15, 1215',
    conceptId: 'scutage',
    correctClauseId: 'clause-12',
    segments: [
      'To the Keepers of the Charter: Royal tax collectors rode into our shire demanding a ',
      {
        id: 'c1-clue1',
        text: 'triple scutage payment for a foreign campaign',
        analysis: 'Clue: "Scutage" is a feudal war tax collected instead of military service.',
        keyword: 'scutage',
      },
      ' even though the army never crossed the sea. Worse still, this levy was ordered ',
      {
        id: 'c1-clue2',
        text: 'without calling any council of the realm for consent',
        analysis: 'Clue: Taxing without asking the realm’s council violates Common Counsel.',
        keyword: 'consent',
      },
      '. We ask that the Charter forbid such surprise levies.',
    ],
    successExplanation:
      'Verified! Clauses 12 & 14 forbid extraordinary scutage or feudal aids unless agreed upon by the Common Counsel of the realm.',
    modernConnection:
      'Modern Connection: This principle evolved into "no taxation without representation" and modern parliaments voting on public budgets.',
    unlocksToolId: 'cross-ref-ledger',
  },
  {
    id: 'case-2',
    caseNumber: 2,
    title: 'The Seized Woods of Sherwood',
    petitioner: 'Forester Alden of Nottingham',
    shire: 'Nottinghamshire',
    date: 'June 16, 1215',
    conceptId: 'forest-law',
    correctClauseId: 'clause-47',
    segments: [
      'Three villages near our river had their common pastures suddenly declared ',
      {
        id: 'c2-clue1',
        text: 'new Royal Forest hunting grounds',
        analysis: 'Clue: Expanding Royal Forests stripped villagers of land they used for food and fuel.',
        keyword: 'forest',
      },
      '. When two farmers gathered fallen branches in winter, royal wardens imposed ',
      {
        id: 'c2-clue2',
        text: 'crushing forest-court fines without a local inquiry',
        analysis: 'Clue: Abusive forest customs and fines must be investigated and abolished.',
        keyword: 'fines',
      },
      '. Restore our woodlands to common law!',
    ],
    successExplanation:
      'Verified! Clauses 47 & 48 immediately disafforested newly seized royal forests and ordered 12 local knights per county to abolish evil forest customs.',
    modernConnection:
      'Modern Connection: Governments today must follow public laws and fair hearings before taking private or community land.',
  },
  {
    id: 'case-3',
    caseNumber: 3,
    title: 'Imprisoned Without a Hearing',
    petitioner: 'Lady Margaret of Norfolk',
    shire: 'Norfolk',
    date: 'June 17, 1215',
    conceptId: 'due-process',
    correctClauseId: 'clause-39',
    segments: [
      'Last month, royal bailiffs arrived at dawn and ',
      {
        id: 'c3-clue1',
        text: 'locked my brother in the castle dungeon and seized his manor',
        analysis: 'Clue: Arresting someone and taking their property by pure royal order.',
        keyword: 'imprisoned',
      },
      '. No charges were read, and he received ',
      {
        id: 'c3-clue2',
        text: 'no lawful judgment by his equals or fair trial',
        analysis: 'Clue: Skipping a fair legal judgment directly breaks Due Process.',
        keyword: 'trial',
      },
      '. Must a free subject lose liberty on a whim?',
    ],
    successExplanation:
      'Verified! Clause 39 is the most famous sentence in Magna Carta: no free person may be imprisoned or stripped of property except by lawful judgment or the law of the land.',
    modernConnection:
      'Modern Connection: Clause 39 inspired habeas corpus, jury trials, and the Due Process Clauses in modern constitutions worldwide.',
    unlocksToolId: 'precedent-tracker',
  },
  {
    id: 'case-4',
    caseNumber: 4,
    title: 'The Delayed Writ of York',
    petitioner: 'Merchant Thomas of York',
    shire: 'Yorkshire',
    date: 'June 18, 1215',
    conceptId: 'justice-sold',
    correctClauseId: 'clause-40',
    segments: [
      'A wealthy rival seized my wool shipment at the harbor. When I petitioned the royal court, the clerk demanded ',
      {
        id: 'c4-clue1',
        text: 'a hefty gold bribe just to schedule a hearing',
        analysis: 'Clue: Charging bribes to access a courtroom means justice is being sold.',
        keyword: 'bribe',
      },
      '. Because I refused to pay, my case has been ',
      {
        id: 'c4-clue2',
        text: 'deliberately stalled and delayed for two winters',
        analysis: 'Clue: Intentionally delaying a court ruling denies equal justice.',
        keyword: 'delay',
      },
      '. Give merchants fair, timely courts!',
    ],
    successExplanation:
      'Verified! Clause 40 pledges: "To no one will we sell, to no one deny or delay right or justice."',
    modernConnection:
      'Modern Connection: Modern judicial ethics ban bribery and guarantee the right to a speedy, impartial trial regardless of wealth.',
  },
  {
    id: 'case-5',
    caseNumber: 5,
    title: 'The Widow of Essex’s Inheritance',
    petitioner: 'Lady Eleanor of Essex',
    shire: 'Essex',
    date: 'June 19, 1215',
    conceptId: 'widows-rights',
    correctClauseId: 'clause-8',
    segments: [
      'Since my husband passed, royal stewards have threatened to strip my estate unless I ',
      {
        id: 'c5-clue1',
        text: 'marry a royal officer chosen against my will',
        analysis: 'Clue: Forcing a widow into marriage to control her land was a widespread feudal abuse.',
        keyword: 'marry',
      },
      '. I am a ',
      {
        id: 'c5-clue2',
        text: 'widow who wishes to manage my own household in peace',
        analysis: 'Clue: Clause 8 specifically protects a widow’s right to remain unmarried.',
        keyword: 'widow',
      },
      '. Protect our right to choose our own future.',
    ],
    successExplanation:
      'Verified! Clause 8 guarantees that no widow shall be compelled to marry so long as she prefers to live without a husband.',
    modernConnection:
      'Modern Connection: Recognizing individual consent and inheritance rights laid early groundwork for equal legal personhood.',
    unlocksToolId: 'impact-meter',
  },
  {
    id: 'case-6',
    caseNumber: 6,
    title: 'The Royal Breach Enforcement Audit',
    petitioner: 'Assembly of Barons at Runnymede',
    shire: 'Runnymede Meadow',
    date: 'June 19, 1215',
    conceptId: 'council-25',
    correctClauseId: 'clause-61',
    segments: [
      'Archivist, one final constitutional question remains! What if the Crown signs this Charter today, yet ',
      {
        id: 'c6-clue1',
        text: 'breaks these promises as soon as the barons ride home',
        analysis: 'Clue: Without an enforcement mechanism, a charter is only ink on vellum.',
        keyword: 'breach',
      },
      '? We must verify the clause empowering an elected ',
      {
        id: 'c6-clue2',
        text: 'Council of 25 barons to hold the Crown accountable',
        analysis: 'Clue: Clause 61 establishes the Council of 25 enforcement procedure.',
        keyword: 'council',
      },
      ' under clear, lawful rules.',
    ],
    successExplanation:
      'Verified! Clause 61 created the Council of 25. Now complete the Enforcement Protocol Audit to confirm the exact lawful steps!',
    modernConnection:
      'Modern Connection: Clause 61 pioneered constitutional checks and balances—the idea that independent institutions can hold leaders to the law.',
    requiresEnforcementCheck: true,
  },
];

export const ENFORCEMENT_OPTIONS: EnforcementOption[] = [
  {
    id: 'enf-1',
    text: 'Four barons from the Council formally present the charter violation to the Crown and request redress.',
    isLawful: true,
    feedback: 'Correct! Step 1 requires 4 barons to formally notify the Crown of the breach.',
  },
  {
    id: 'enf-2',
    text: 'The Crown is given a 40-day grace period to correct the violation peacefully.',
    isLawful: true,
    feedback: 'Correct! Clause 61 grants 40 days for peaceful correction before enforcement begins.',
  },
  {
    id: 'enf-3',
    text: 'If uncorrected after 40 days, the Council of 25 may lawfully seize royal castles and lands—while strictly keeping the royal family safe.',
    isLawful: true,
    feedback: 'Correct! Enforcement targeted royal assets, never harming the King, Queen, or their children.',
  },
  {
    id: 'enf-bad',
    text: 'Any single baron may immediately arrest the royal family without notice or a waiting period.',
    isLawful: false,
    feedback: 'Not lawful under Clause 61! The Charter required notice by 4 barons, a 40-day grace period, and strict safety for the royal family.',
  },
];

export const ARCHIVIST_TOOLS: ArchivistTool[] = [
  {
    id: 'cross-ref-ledger',
    name: 'Cross-Reference Ledger',
    shortDesc: 'Highlights matching legal keywords between inspected clues and clauses.',
  },
  {
    id: 'precedent-tracker',
    name: 'Precedent Tracker',
    shortDesc: 'Tags each Magna Carta clause with its modern constitutional legacy.',
  },
  {
    id: 'impact-meter',
    name: 'Constitutional Impact Meter',
    shortDesc: 'Tracks how your verified clauses strengthen the Rule of Law.',
  },
];

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'scutage',
    term: 'Scutage',
    category: 'Taxation',
    definition:
      'Literally "shield money"—a tax medieval barons paid to the King instead of sending knights to fight in a war.',
    modernExample: 'Modern Link: Debates over fair taxation and needing public representatives to approve taxes.',
  },
  {
    id: 'common-counsel',
    term: 'Common Counsel',
    category: 'Governance',
    definition:
      'An assembly of barons, bishops, and advisers summoned to discuss and approve extraordinary taxes.',
    modernExample: 'Modern Link: Early ancestor of Parliament and Congress.',
  },
  {
    id: 'forest-law',
    term: 'Royal Forest Law',
    category: 'Property',
    definition:
      'Special strict rules protecting royal hunting lands, where ordinary villagers faced heavy fines for cutting wood or hunting.',
    modernExample: 'Modern Link: Fair property laws and limits on government land seizures.',
  },
  {
    id: 'due-process',
    term: 'Due Process (Clause 39)',
    category: 'Justice',
    definition:
      'The rule that no free person can be jailed or have property taken away without fair, lawful procedures and judgment.',
    modernExample: 'Modern Link: Guaranteed in modern courts through warrants, trials, and jury judgments.',
  },
  {
    id: 'justice-sold',
    term: 'Impartial Justice (Clause 40)',
    category: 'Justice',
    definition:
      'The pledge that courts will never sell verdicts for bribes, refuse valid cases, or stall trials unfairly.',
    modernExample: 'Modern Link: Equal access to courts and anti-corruption rules for judges.',
  },
  {
    id: 'widows-rights',
    term: 'Widows’ Consent (Clause 8)',
    category: 'Personal Rights',
    definition:
      'A protection ensuring widows could keep their inheritance and could not be forced into marriage by royal officials.',
    modernExample: 'Modern Link: Legal protection of personal autonomy and inheritance.',
  },
  {
    id: 'council-25',
    term: 'Council of 25 (Clause 61)',
    category: 'Accountability',
    definition:
      'A committee of 25 elected barons empowered to audit charter breaches and compel the Crown to obey the law.',
    modernExample: 'Modern Link: Constitutional checks and balances between branches of government.',
  },
  {
    id: 'rule-of-law',
    term: 'Rule of Law',
    category: 'Core Principle',
    definition:
      'The foundational idea that written laws apply equally to everyone—even the monarch or highest leaders.',
    modernExample: 'Modern Link: Constitutions and independent courts that bind every public official.',
  },
];
