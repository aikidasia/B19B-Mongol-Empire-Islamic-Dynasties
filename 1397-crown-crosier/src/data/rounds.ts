import type { RoundConfig, TutorialStep } from '../types';

export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    step: 1,
    eyebrow: 'Interactive Guide · Step 1 of 4',
    title: 'Welcome, Imperial-Papal Legal Mediator',
    body: 'It is the year 1111. For decades, the Holy Roman Empire and the Papacy have argued over who appoints bishops—a clash called the Investiture Controversy. Meanwhile, rising Italian Communes want fair charters to govern their own cities.',
    tip: 'Your Mission: Guide all three sides across 5 historic rounds (1111 → 1122) to ratify a lasting Concordat of Worms.',
    ctaLabel: 'Next: Faction Meters →'
  },
  {
    step: 2,
    eyebrow: 'Interactive Guide · Step 2 of 4',
    title: 'Watch the Four Legitimacy Meters',
    body: 'At the top of the table sit three faction Trust & Legitimacy meters (0–100): Imperial Crown, Papal Crosier, and Italian Communes—plus overall Coalition Legitimacy.',
    tip: 'Rule to Remember: If ANY faction drops to 0, or if Coalition Legitimacy collapses below 25, talks break down and the treaty fails!',
    ctaLabel: 'Next: Clause Cards →'
  },
  {
    step: 3,
    eyebrow: 'Interactive Guide · Step 3 of 4',
    title: 'Read Clause Cards & Tap Underlined Terms',
    body: 'At the bottom of the table are Clause Cards. Each card shows a legal proposal and how it shifts each faction’s trust (+ or -). Tap any dotted underlined word (like Investiture or Simony) at any time for a plain-language definition!',
    tip: 'You can also open the full Glossary button in the top-right corner whenever you want.',
    ctaLabel: 'Next: Sealing a Treaty →'
  },
  {
    step: 4,
    eyebrow: 'Interactive Guide · Step 4 of 4',
    title: 'Draft, Preview, and Stamp the Wax Seals',
    body: 'Tap a Clause Card to lay it on the parchment Treaty Draft Scroll. You will immediately see live meter previews and whether all three factions will accept the clause. When ready, press "Stamp Wax Seals & Ratify"!',
    tip: 'In later rounds, you will unlock real-world legal tools: Shuttle Mediation and Contract Redlining. Let’s negotiate Round 1!',
    ctaLabel: 'Begin Round 1 (1111)'
  }
];

export const ROUNDS: RoundConfig[] = [
  {
    roundNumber: 1,
    year: 1111,
    title: 'The Oath of Sutri: Who Appoints a Bishop?',
    location: 'Council Hall near Rome',
    context:
      'Bishops lead local churches (spiritual authority) AND manage wealthy estates and towns (temporal authority). Both the Emperor and the Pope claim the right of investiture. Select an opening framework clause to set the tone for negotiations.',
    cards: [
      {
        id: 'r1_dual_witness',
        title: 'Dual-Witness Appointment',
        category: 'Balanced Framework',
        summary:
          'Local clergy nominate the bishop by canonical election while an Imperial envoy observes peacefully to confirm civic stability.',
        draftText:
          'Article I: Cathedral clergy shall conduct a canonical election free from simony, while an Imperial representative attends as a lawful witness to ensure peaceful governance.',
        baseDeltas: { empire: 6, papacy: 8, communes: 4 },
        precedentNote: 'Established peaceful joint oversight without royal intimidation.'
      },
      {
        id: 'r1_imperial_decree',
        title: 'Imperial Prerogative Decree',
        category: 'Pro-Empire',
        summary:
          'The Emperor appoints bishops directly to guarantee loyal feudal homage across German and Italian provinces.',
        draftText:
          'Article I: Because bishops administer Imperial regalia and estates, the Crown retains direct investiture over all vacant dioceses.',
        baseDeltas: { empire: 16, papacy: -18, communes: -6 },
        precedentNote: 'Favored Imperial control, straining Papal spiritual independence.'
      },
      {
        id: 'r1_papal_independence',
        title: 'Strict Papal Independence',
        category: 'Pro-Papacy',
        summary:
          'Bans all royal presence at church elections and strips bishops of Imperial estates to end simony immediately.',
        draftText:
          'Article I: Lay rulers are barred from investiture ceremonies; all dioceses return to pure spiritual authority under Papal supervision.',
        baseDeltas: { empire: -16, papacy: 16, communes: 2 },
        precedentNote: 'Protected church autonomy, though Imperial lords protested lost civic ties.'
      },
      {
        id: 'r1_civic_sanctuary',
        title: 'Civic Council Arbitration',
        category: 'Pro-Communes',
        summary:
          'Allows local town consuls to co-sign bishopric appointments so city trade and local courts stay undisturbed.',
        draftText:
          'Article I: When a bishopric sits within a chartered commune, elected citizens shall certify that the nominee respects municipal peace.',
        baseDeltas: { empire: -4, papacy: 2, communes: 15 },
        precedentNote: 'Elevated Italian city-state voices at the constitutional table.'
      }
    ]
  },
  {
    roundNumber: 2,
    year: 1114,
    title: 'The Lombard Charter Crisis',
    location: 'Pavia Treaty Chamber',
    context:
      'Prosperous northern Italian communes are refusing to pay overlapping taxes to both Imperial governors and local bishops. Without fair city-state charters, trade routes across the Alps could close.',
    unlocksMediate: true,
    introWizard: {
      eyebrow: 'New Diplomatic Tool · Round 2',
      title: 'Shuttle Diplomacy: "Mediate Compromise"',
      body: 'In real-world negotiations, a mediator holds private side-meetings ("shuttle diplomacy") to soften objections before a vote.',
      tip: 'How it works: Once per round, after selecting a Clause Card on the parchment scroll, click "Mediate Compromise (+6)" to soften the harshest negative penalty on that card by +6 trust!'
    },
    cards: [
      {
        id: 'r2_commune_charter',
        title: 'Commune Trade Charter',
        category: 'Civic Compromise',
        summary:
          'Grants Italian communes self-rule over markets and bridges in return for an annual peace tribute to the Crown.',
        draftText:
          'Article II: Chartered Italian communes shall elect their own consuls and collect fair market dues, remitting a fixed annual civic fee rather than arbitrary taxes.',
        baseDeltas: { empire: 2, papacy: 4, communes: 14 },
        precedentNote: 'Secured legal charters for Italian city-states while preserving Imperial dignity.'
      },
      {
        id: 'r2_imperial_tolls',
        title: 'Imperial Bridge & Toll Levy',
        category: 'Pro-Empire',
        summary:
          'Restores full Crown control over river tolls and road tariffs to fund Imperial peacekeeping garrisons.',
        draftText:
          'Article II: All highways, bridges, and river crossings remain Imperial regalia, taxed directly by Crown treasurers.',
        baseDeltas: { empire: 14, papacy: -4, communes: -18 },
        precedentNote: 'Boosted Imperial revenue at the expense of Lombard merchant trust.'
      },
      {
        id: 'r2_papal_truce',
        title: 'Papal Peace of Markets',
        category: 'Pro-Papacy',
        summary:
          'Places merchant fairs under church sanctuary law, forbidding armed seizure of goods during diocesan disputes.',
        draftText:
          'Article II: Under canonical truce, neither Imperial bailiffs nor local barons may seize commune trade caravans during unresolved investiture talks.',
        baseDeltas: { empire: -10, papacy: 12, communes: 10 },
        precedentNote: 'Used church law to protect civilian commerce during political disputes.'
      }
    ]
  },
  {
    roundNumber: 3,
    year: 1118,
    title: 'The Ring, Staff & Scepter Breakthrough',
    location: 'Strasbourg Legal Assembly',
    context:
      'Legal scholars propose a bold constitutional breakthrough: separate a bishop’s spiritual authority (ring and crosier) from their earthly temporal authority (lands and courts). Now you can redline specific sub-terms before sealing!',
    unlocksRedline: true,
    introWizard: {
      eyebrow: 'Real-World Legal Workflow · Round 3',
      title: 'Contract Redlining & Amendments Unlocked!',
      body: 'Real treaty lawyers rarely accept a draft as-is. They "redline" (edit) specific sub-clauses to balance competing demands before anyone signs.',
      tip: 'How it works: Pick a Clause Card below, then toggle one of the Redline Amendment options on the parchment scroll to fine-tune the faction balance before stamping the wax seals!'
    },
    cards: [
      {
        id: 'r3_ring_staff_split',
        title: 'Ring & Staff Split',
        category: 'Constitutional Core',
        summary:
          'The Pope grants spiritual authority with the ring and crosier; the Emperor grants earthly lands with a royal scepter.',
        draftText:
          'Article III: Investiture is hereby divided—spiritual office is bestowed solely by ring and crosier, while temporal regalia are conferred by the Imperial scepter.',
        baseDeltas: { empire: 6, papacy: 10, communes: 2 },
        precedentNote: 'Created the famous separation between spiritual symbols and secular power.',
        redlines: [
          {
            id: 'rl_standard_split',
            label: 'Standard Split (Balanced)',
            shortDesc: 'Keep balanced ring/staff vs. scepter wording.',
            deltas: { empire: 0, papacy: 0, communes: 0 }
          },
          {
            id: 'rl_scepter_first',
            label: 'Redline: Scepter Before Consecration',
            shortDesc: 'Bishops swear feudal homage in Germany first (+8 Empire, -6 Papacy).',
            deltas: { empire: 8, papacy: -6, communes: 0 }
          },
          {
            id: 'rl_civic_witness',
            label: 'Redline: Include Commune Witnesses',
            shortDesc: 'City consuls witness Italian regalia oaths (-3 Empire, +2 Papacy, +8 Communes).',
            deltas: { empire: -3, papacy: 2, communes: 8 }
          }
        ]
      },
      {
        id: 'r3_scepter_ceremony',
        title: 'Imperial Scepter Ceremony',
        category: 'Temporal Focus',
        summary:
          'Emphasizes a grand public ceremony where bishops receive civic lands by touching the Emperor’s scepter.',
        draftText:
          'Article III: Every bishop managing fortified towns shall receive temporal authority by touching the royal scepter in open court.',
        baseDeltas: { empire: 14, papacy: -8, communes: -2 },
        precedentNote: 'Formalized civic loyalty oaths through the secular scepter.',
        redlines: [
          {
            id: 'rl_strict_homage',
            label: 'Strict Feudal Homage',
            shortDesc: 'Full military & tax obligations to the Crown.',
            deltas: { empire: 0, papacy: 0, communes: 0 }
          },
          {
            id: 'rl_oath_limits',
            label: 'Redline: Exclude Spiritual Duties',
            shortDesc: 'Clarifies the scepter never grants church authority (-5 Empire, +10 Papacy).',
            deltas: { empire: -5, papacy: 10, communes: 2 }
          },
          {
            id: 'rl_exempt_towns',
            label: 'Redline: Exempt Free Communes',
            shortDesc: 'Protects chartered towns from new feudal levies (-4 Empire, +10 Communes).',
            deltas: { empire: -4, papacy: 0, communes: 10 }
          }
        ]
      },
      {
        id: 'r3_anti_simony',
        title: 'Anti-Simony Audit Charter',
        category: 'Reform Focus',
        summary:
          'Creates transparent public ledgers so neither nobles nor merchants can secretly buy bishoprics.',
        draftText:
          'Article III: Any payment offered for a spiritual office constitutes simony and voids the election immediately.',
        baseDeltas: { empire: -6, papacy: 14, communes: 6 },
        precedentNote: 'Outlawed bribery in public-religious appointments via open audits.',
        redlines: [
          {
            id: 'rl_church_audit',
            label: 'Papal-Led Audits',
            shortDesc: 'Church inspectors enforce anti-simony rules.',
            deltas: { empire: 0, papacy: 0, communes: 0 }
          },
          {
            id: 'rl_joint_tribunal',
            label: 'Redline: Joint Imperial-Papal Tribunal',
            shortDesc: 'Both sides share audit oversight (+10 Empire, -4 Papacy, +2 Communes).',
            deltas: { empire: 10, papacy: -4, communes: 2 }
          }
        ]
      }
    ]
  },
  {
    roundNumber: 4,
    year: 1120,
    title: 'Crisis: The Contested Bishopric of Milan',
    location: 'Worms Preparatory Synod',
    context:
      'A sudden deadlock erupts! Two rival candidates claim the wealthy archbishopric of Milan. Imperial envoys threaten to walk out, Papal legates demand immediate annulment, and Milanese citizens barricade the cathedral square.',
    unlocksRedline: true,
    unlocksMediate: true,
    crisis: {
      id: 'crisis_milan',
      title: 'Diplomatic Crisis: Contested Election in Milan!',
      description:
        'Tensions spike across Europe before talks can resume: Empire -6, Papacy -6, Communes -6. Use Redlining and Shuttle Mediation to restore Coalition Legitimacy!',
      immediateDeltas: { empire: -6, papacy: -6, communes: -6 },
      lessonTip:
        'In real diplomacy, unexpected local crises test whether treaty principles actually work under pressure.'
    },
    introWizard: {
      eyebrow: 'Crisis Management · Round 4',
      title: 'Sudden Crisis & Precedent Tracking',
      body: 'A sudden dispute in Milan just shook trust on all sides (-6 each). You can open the "Precedents" ledger in the top bar anytime to review the clauses you already ratified.',
      tip: 'Watch any faction meter below 30 (pulsing red)! Use both Redline Amendments and Mediate Compromise together to rescue a strained faction.'
    },
    cards: [
      {
        id: 'r4_regional_rule',
        title: 'Regional Timeline Compromise',
        category: 'Historic Precedent',
        summary:
          'In Germany, Imperial homage comes before consecration; in Italy, spiritual consecration comes first, with homage within six months.',
        draftText:
          'Article IV: Recognizing regional law, German bishops shall receive the scepter before consecration, whereas Italian bishops shall be consecrated freely first and receive regalia within six months.',
        baseDeltas: { empire: 8, papacy: 8, communes: 6 },
        precedentNote: 'Mirrored the real Concordat’s clever Germany-vs-Italy regional rule!',
        redlines: [
          {
            id: 'rl_six_months',
            label: '6-Month Italian Window (Balanced)',
            shortDesc: 'Standard regional compromise.',
            deltas: { empire: 0, papacy: 0, communes: 0 }
          },
          {
            id: 'rl_milan_charter',
            label: 'Redline: Guarantee Milan’s Municipal Courts',
            shortDesc: 'Reassures northern Italian cities (-4 Empire, +10 Communes).',
            deltas: { empire: -4, papacy: 0, communes: 10 }
          },
          {
            id: 'rl_imperial_appeal',
            label: 'Redline: Crown Tie-Breaker in Disputed Votes',
            shortDesc: 'Emperor advises when German clergy tie (+8 Empire, -5 Papacy).',
            deltas: { empire: 8, papacy: -5, communes: 0 }
          }
        ]
      },
      {
        id: 'r4_new_election',
        title: 'Supervised Re-Election in Milan',
        category: 'Civic & Papal',
        summary:
          'Nullifies both disputed claims and holds a fresh canonical election witnessed by Papal legates and city consuls.',
        draftText:
          'Article IV: Both contested appointments in Milan are annulled; local clergy shall hold a transparent canonical election protected by commune peacekeepers.',
        baseDeltas: { empire: -4, papacy: 12, communes: 10 },
        precedentNote: 'Upheld transparent elections over factional deadlock.',
        redlines: [
          {
            id: 'rl_open_ballot',
            label: 'Pure Clergy & Civic Vote',
            shortDesc: 'Strongest boost for Papacy and Communes.',
            deltas: { empire: 0, papacy: 0, communes: 0 }
          },
          {
            id: 'rl_imperial_safeconduct',
            label: 'Redline: Imperial Safe-Conduct Guarantee',
            shortDesc: 'Honors Imperial peacekeeping authority (+10 Empire, -3 Papacy, -2 Communes).',
            deltas: { empire: 10, papacy: -3, communes: -2 }
          }
        ]
      },
      {
        id: 'r4_coronation_pledge',
        title: 'Imperial Coronation & Peace Pledge',
        category: 'Crown & Papacy',
        summary:
          'Affirms the Pope’s sole right to crown the Emperor in Rome while the Emperor vows to defend church and city peace.',
        draftText:
          'Article IV: The Papacy guarantees traditional Imperial coronation rites in Rome in exchange for an Imperial oath defending church property and lawful trade.',
        baseDeltas: { empire: 12, papacy: 6, communes: -2 },
        precedentNote: 'Linked Imperial coronation legitimacy to peaceful legal conduct.',
        redlines: [
          {
            id: 'rl_rome_ceremony',
            label: 'Standard Coronation Pact',
            shortDesc: 'Focuses on Crown-Papacy reconciliation.',
            deltas: { empire: 0, papacy: 0, communes: 0 }
          },
          {
            id: 'rl_commune_guarantee',
            label: 'Redline: Add Non-Interference Clause for Cities',
            shortDesc: 'Protects commune charters during Imperial marches (-4 Empire, +10 Communes).',
            deltas: { empire: -4, papacy: 0, communes: 10 }
          }
        ]
      }
    ]
  },
  {
    roundNumber: 5,
    year: 1122,
    title: 'Final Ratification: The Concordat of Worms',
    location: 'Imperial Diet of Worms',
    context:
      'All eyes across Europe turn to the parchment table at Worms. Draft the final Constitutional Guarantee to bind all previous precedents together and seal the 1122 Concordat of Worms!',
    unlocksRedline: true,
    unlocksMediate: true,
    introWizard: {
      eyebrow: 'Final Round · Year 1122',
      title: 'Final Constitutional Ratification',
      body: 'This final clause completes the Concordat of Worms. Once all three wax seals are stamped, you will see your full Treaty Summary, Precedent Ledger, and a Historical Comparison with the real 1122 treaty.',
      tip: 'Tip: Check which faction currently has the lowest legitimacy and use Redlining + Mediation to bring all three sides into harmony!'
    },
    cards: [
      {
        id: 'r5_grand_concordat',
        title: 'The Grand Concordat of Worms',
        category: 'Historic Settlement',
        summary:
          'Permanently separates spiritual investiture (ring & crosier) from temporal regalia (scepter) while enshrining city-state charters.',
        draftText:
          'Final Article V: For the lasting peace of Christendom, the Crown surrenders investiture by ring and crosier, the Papacy respects lawful scepter homage for temporal regalia, and chartered communes retain their civic liberties.',
        baseDeltas: { empire: 10, papacy: 10, communes: 8 },
        precedentNote: 'Ratified a balanced tri-party constitutional settlement at Worms.',
        redlines: [
          {
            id: 'rl_balanced_worms',
            label: 'Balanced Tri-Seal Text',
            shortDesc: 'Even constitutional recognition for all three parties.',
            deltas: { empire: 0, papacy: 0, communes: 0 }
          },
          {
            id: 'rl_crown_dignity',
            label: 'Redline: Emphasize Imperial Coronation Honors',
            shortDesc: 'Strengthens Imperial trust (+7 Empire, -3 Papacy, -2 Communes).',
            deltas: { empire: 7, papacy: -3, communes: -2 }
          },
          {
            id: 'rl_papal_primacy',
            label: 'Redline: Emphasize Free Canonical Elections',
            shortDesc: 'Strengthens Papal trust (-3 Empire, +7 Papacy, -2 Communes).',
            deltas: { empire: -3, papacy: 7, communes: -2 }
          },
          {
            id: 'rl_civic_liberty',
            label: 'Redline: Entrench Commune Self-Governance',
            shortDesc: 'Strengthens Communes trust (-3 Empire, -2 Papacy, +9 Communes).',
            deltas: { empire: -3, papacy: -2, communes: 9 }
          }
        ]
      },
      {
        id: 'r5_imperial_peace',
        title: 'Imperial Peace & Regalia Act',
        category: 'Crown-Led Peace',
        summary:
          'Secures Imperial authority over German and Italian estates while granting amnesty to reform bishops.',
        draftText:
          'Final Article V: All seized church estates are restored under Imperial protection, and bishops swear civic loyalty by scepter.',
        baseDeltas: { empire: 15, papacy: 2, communes: -4 },
        precedentNote: 'Prioritized strong Imperial administration with limited civic guarantees.',
        redlines: [
          {
            id: 'rl_crown_base',
            label: 'Standard Imperial Text',
            shortDesc: 'Maximizes Crown legitimacy.',
            deltas: { empire: 0, papacy: 0, communes: 0 }
          },
          {
            id: 'rl_add_charter_rider',
            label: 'Redline: Attach Municipal Charter Rider',
            shortDesc: 'Protects Italian towns from sudden taxes (-5 Empire, +11 Communes).',
            deltas: { empire: -5, papacy: 2, communes: 11 }
          }
        ]
      },
      {
        id: 'r5_liberty_charter',
        title: 'Charter of Spiritual & Civic Liberty',
        category: 'Reform & Civic Pact',
        summary:
          'Centers the treaty on church independence from simony and guaranteed autonomy for Italian city-states.',
        draftText:
          'Final Article V: Free canonical elections and municipal charters are declared perpetual rights across Italy and the Empire.',
        baseDeltas: { empire: -4, papacy: 12, communes: 12 },
        precedentNote: 'Championed ecclesiastical and municipal liberty across the peninsula.',
        redlines: [
          {
            id: 'rl_liberty_base',
            label: 'Standard Liberty Text',
            shortDesc: 'Strongest boost for Papacy & Communes.',
            deltas: { empire: 0, papacy: 0, communes: 0 }
          },
          {
            id: 'rl_add_scepter_clause',
            label: 'Redline: Affirm Imperial Scepter Homage',
            shortDesc: 'Wins back Imperial support (+12 Empire, -4 Papacy, -3 Communes).',
            deltas: { empire: 12, papacy: -4, communes: -3 }
          }
        ]
      }
    ]
  }
];
