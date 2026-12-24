import { CaseData } from '../types';

export const HISTORICAL_CASES: CaseData[] = [
  {
    id: 1,
    roman: 'Case I',
    title: 'Battle of Ashenford Bridge',
    year: 1342,
    subtitle: 'Royal Glory vs. The River Tollbook',
    briefing:
      'King Corvus of Highcrown won a sharp skirmish at Ashenford Bridge. His court chronicler claims a massive host of 60,000 crossed the river—but a local merchant’s tollbook tells a very different story. Use Grain-Ration Math to check what the supply carts could actually feed!',
    targetQuestion: 'Estimate the realistic size of King Corvus’s army at Ashenford Bridge:',
    mapImage: 'assets/sprites/map_case_1.png',
    unlockedTools: ['rations', 'verdict'],
    conceptIdsOnStart: ['primary_sources', 'grain_ration_math'],
    sources: [
      {
        id: 'aldwin',
        author: 'Master Aldwin of Highcrown',
        role: 'Royal Court Chronicler',
        origin: 'Written 2 years later for King Corvus',
        perspectiveNote: 'Funded by the King (patron bias — likely to glorify the victory).',
        excerpt:
          'As [[chronicler|court chronicler]] to our noble [[patron|royal patron]], I record that King Corvus marched sixty thousand gleaming soldiers across Ashenford Bridge in one glorious afternoon. Behind them rolled forty sturdy carts of the [[baggage_train|baggage train]], feeding the entire host for five days of battle!',
        claims: [
          {
            id: 'c1_aldwin_army',
            sourceId: 'aldwin',
            quote: '“King Corvus marched 60,000 soldiers across Ashenford Bridge.”',
            metricLabel: 'Claimed Army Size',
            claimedValue: '60,000 soldiers',
            correctSeal: 'exaggerated',
            hint: 'Test 60,000 soldiers in the Grain-Ration Calculator against 40,000 lbs of food!',
            explanation: '60,000 soldiers over 5 days would need 600,000 lbs of grain (600 carts)—fifteen times more food than existed!'
          },
          {
            id: 'c1_aldwin_carts',
            sourceId: 'aldwin',
            quote: '“Forty sturdy carts of the baggage train fed the host for five days.”',
            metricLabel: 'Supply Train',
            claimedValue: '40 carts / 5 days',
            correctSeal: 'credible',
            hint: 'Check if the independent Merchant Tollbook agrees on the 40 carts!',
            explanation: 'Both the court chronicler and the independent river tollbook agree on 40 carts for a 5-day campaign.'
          }
        ]
      },
      {
        id: 'tamsin',
        author: 'Merchant Tamsin’s Tollbook',
        role: 'River Guild Accountant',
        origin: 'Primary source ledger written on the day of crossing',
        perspectiveNote: 'Boring daily accounting record — low incentive to exaggerate.',
        excerpt:
          'From our [[primary_source|primary source]] [[tollbook|bridge tollbook]] on the 14th and 15th of May: Collected river-crossing tolls for 3,800 armed footmen and 400 riding horses, followed by 40 two-wheeled grain carts carrying 40,000 lbs of flour and oats. Local villagers also supplied modest [[forage|forage]] from river meadows.',
        claims: [
          {
            id: 'c1_tamsin_army',
            sourceId: 'tamsin',
            quote: '“Collected tolls for 3,800 armed footmen and 400 horses.”',
            metricLabel: 'Tolled Troops',
            claimedValue: '3,800 men + 400 horses',
            correctSeal: 'credible',
            hint: 'Plug 3,800 soldiers for 5 days into the Grain-Ration Calculator (horses grazed meadow forage).',
            explanation: '3,800 men × 2 lbs × 5 days = 38,000 lbs of grain—matching the 40,000 lbs on the 40 carts almost to the sack!'
          },
          {
            id: 'c1_tamsin_rumor',
            sourceId: 'tamsin',
            quote: '“A tavern traveler claimed 12,000 enemy horsemen waited beyond the hill.”',
            metricLabel: 'Unconfirmed Rumor',
            claimedValue: '12,000 enemy cavalry',
            correctSeal: 'disputed',
            hint: 'Did Tamsin count these enemy horsemen herself, or is it secondhand hearsay?',
            explanation: 'Secondhand tavern rumors without toll counts or forage evidence cannot be verified—mark as Disputed.'
          }
        ]
      }
    ],
    rationConfig: {
      availableSupplyLbs: 40000,
      supplySourceDesc: '40 two-wheeled supply carts (1,000 lbs of flour/grain each = 40,000 lbs total). Horses grazed local river-meadow forage.',
      campaignDays: 5,
      defaultHorses: 0,
      lbsPerSoldierDay: 2,
      lbsPerHorseDay: 20,
      presets: [
        { label: 'Test Aldwin (60,000)', soldiers: 60000, horses: 0, days: 5, supplyLbs: 40000, cartsNote: 'Needs 600 carts!' },
        { label: 'Test Tamsin (3,800)', soldiers: 3800, horses: 0, days: 5, supplyLbs: 40000, cartsNote: 'Fits 40 carts!' }
      ]
    },
    terrainConfig: {
      enabled: false,
      mapImage: 'assets/sprites/map_case_1.png',
      mapTitle: 'Ashenford Bridge Crossing',
      terrainType: 'gorge',
      terrainSummary: 'Single stone arch bridge over the Ashen River.'
    },
    crossRefRows: [],
    verdictConfig: {
      minEstimate: 1000,
      maxEstimate: 20000,
      step: 200,
      defaultSlider: 10000,
      trueEstimate: 3800,
      closeRange: [3400, 4400],
      acceptableRange: [2800, 5200],
      unitLabel: 'soldiers'
    },
    historianNoteTitle: 'Real-World Historian’s Note: Following the Grain',
    historianNoteBody:
      'Real medieval historians rarely trust dramatic battle chronicles alone. Instead, they check mundane government records—like English Exchequer pay rolls, bridge tolls, and bakery contracts. Because every soldier needed ~2 pounds of grain daily, supply math immediately exposes exaggerated "60,000-man" claims!',
    realWorldSkill: 'Always compare headline claims against practical limits and original receipts.'
  },
  {
    id: 2,
    roman: 'Case II',
    title: 'The Red Gorge Ambush',
    year: 1368,
    subtitle: 'Can 45,000 Raiders Fit in a 12-Yard Canyon?',
    briefing:
      'Highland clans ambushed a lowland supply column inside the steep rocky walls of Red Gorge. An abbey chronicler claims 45,000 raiders poured through the pass in a single hour. Unlock the Terrain Carrying Capacity tool to test whether the canyon could physically hold them!',
    targetQuestion: 'Estimate the realistic size of the highland ambush force in Red Gorge:',
    mapImage: 'assets/sprites/map_case_2.png',
    unlockedTools: ['rations', 'terrain', 'verdict'],
    conceptIdsOnStart: ['terrain_capacity'],
    sources: [
      {
        id: 'oswald',
        author: 'Brother Oswald of Greyfriar',
        role: 'Abbey Chronicler',
        origin: 'Written 40 miles away from survivor tales',
        perspectiveNote: 'Never visited the gorge; wrote a dramatic moral warning.',
        excerpt:
          'From the rocky heights poured forty-five thousand fierce highland raiders! In a single dreadful hour they charged shoulder-to-shoulder through the narrow Red Gorge, darkening the sky like locusts. The lowland scouts fled before this unstoppable tide.',
        claims: [
          {
            id: 'c2_oswald_charge',
            sourceId: 'oswald',
            quote: '“45,000 raiders charged through the 12-yard gorge in one hour.”',
            metricLabel: 'Canyon Bottleneck Claim',
            claimedValue: '45,000 in 1 hour',
            correctSeal: 'exaggerated',
            hint: 'Open the Terrain & Map tab to calculate the physical carrying capacity of a 12-yard-wide gorge!',
            explanation: 'A 12-yard rocky pass lets at most ~10–12 men abreast—physically impossible for 45,000 troops to charge through in an hour.'
          },
          {
            id: 'c2_oswald_ambush',
            sourceId: 'oswald',
            quote: '“Highland forces struck from the rocky ridges above the trail.”',
            metricLabel: 'Ambush Tactic',
            claimedValue: 'Ridge ambush',
            correctSeal: 'credible',
            hint: 'Does Captain Maren’s frontline scout report describe the same tactic?',
            explanation: 'Both sources confirm the ambush used the steep gorge ridges—chroniclers often get tactics right even when numbers are inflated.'
          }
        ]
      },
      {
        id: 'maren',
        author: 'Captain Maren’s Scout Report',
        role: 'Frontier Garrison Commander',
        origin: 'Primary source dispatch written the next morning',
        perspectiveNote: 'Military report sent to regional commanders needing accurate intel.',
        excerpt:
          'Our [[primary_source|scouts]] measured the gorge floor at barely 12 yards wide between sheer boulders, severely limiting [[carrying_capacity|terrain carrying capacity]]. We counted roughly 2,600 highland footmen along the ledges, supplied by 18 pack mules carrying 5,400 lbs of dried oatcakes for a 1-day raid.',
        claims: [
          {
            id: 'c2_maren_count',
            sourceId: 'maren',
            quote: '“Counted roughly 2,600 footmen supplied by 18 pack mules (5,400 lbs).”',
            metricLabel: 'Scout Count & Rations',
            claimedValue: '2,600 men / 5,400 lbs',
            correctSeal: 'credible',
            hint: 'Check both Grain-Ration Math (5,400 lbs for 1 day) AND Terrain Capacity (~2,500–3,000 combat deployment)!',
            explanation: '2,600 men × 2 lbs × 1 day = 5,200 lbs (matching the 18 mules) and fits comfortably inside the rocky gorge’s 2,800-man combat capacity.'
          },
          {
            id: 'c2_maren_reinforce',
            sourceId: 'maren',
            quote: '“Prisoners whispered another 8,000 clan warriors waited three valleys north.”',
            metricLabel: 'Prisoner Rumor',
            claimedValue: '8,000 unseen reserves',
            correctSeal: 'disputed',
            hint: 'Captured prisoners often bluff about extra reinforcements—was this ever observed?',
            explanation: 'Unverified prisoner claims with no scout sighting or supply trail should be marked Disputed.'
          }
        ]
      }
    ],
    rationConfig: {
      availableSupplyLbs: 5400,
      supplySourceDesc: '18 highland pack mules carrying 300 lbs of oatcakes & dried meat each (5,400 lbs total for a 1-day strike).',
      campaignDays: 1,
      defaultHorses: 0,
      lbsPerSoldierDay: 2,
      lbsPerHorseDay: 20,
      presets: [
        { label: 'Test Oswald (45,000)', soldiers: 45000, horses: 0, days: 1, supplyLbs: 5400, cartsNote: 'Needs 300 mules!' },
        { label: 'Test Maren (2,600)', soldiers: 2600, horses: 0, days: 1, supplyLbs: 5400, cartsNote: 'Fits 18 mules!' }
      ]
    },
    terrainConfig: {
      enabled: true,
      mapImage: 'assets/sprites/map_case_2.png',
      mapTitle: 'Red Gorge Bottleneck Survey',
      terrainType: 'gorge',
      passWidthYards: 12,
      marchHours: 1,
      maxDeploymentEstimate: 2800,
      archaeologyEnabled: false,
      terrainSummary:
        'Surveyors measured Red Gorge at 12 yards wide between jagged cliffs. Even walking single-file without fighting, rocky footing caps movement to ~6–10 abreast; combat ambush deployment along the ledges fits ~2,500–2,800 troops max.'
    },
    crossRefRows: [],
    verdictConfig: {
      minEstimate: 500,
      maxEstimate: 15000,
      step: 200,
      defaultSlider: 7500,
      trueEstimate: 2600,
      closeRange: [2200, 3100],
      acceptableRange: [1800, 3800],
      unitLabel: 'soldiers'
    },
    historianNoteTitle: 'Real-World Historian’s Note: Walking the Battlefield',
    historianNoteBody:
      'Military historians practice "terrain analysis"—visiting real passes, rivers, and roads to measure width and slope. Just like traffic on a two-lane highway, a narrow medieval mountain pass physically caps how many troops can march or fight there at once.',
    realWorldSkill: 'Test big claims against physical space and real-world constraints.'
  },
  {
    id: 3,
    roman: 'Case III',
    title: 'Siege of Saltmarsh Keep',
    year: 1384,
    subtitle: 'Three Conflicting Accounts & Excavated Earthworks',
    briefing:
      'A royal fleet besieged coastal Saltmarsh Keep for 30 days. Now you must cross-check THREE primary sources—a boasting herald, a town healer’s roll, and a harbormaster’s cargo manifest—using the new Archaeological Survey and Cross-Reference Matrix!',
    targetQuestion: 'Estimate the realistic size of the besieging army around Saltmarsh Keep:',
    mapImage: 'assets/sprites/map_case_3.png',
    unlockedTools: ['rations', 'terrain', 'matrix', 'verdict'],
    conceptIdsOnStart: ['archaeological_survey'],
    sources: [
      {
        id: 'vane',
        author: 'Herald Vane of the Sun Banner',
        role: 'Besieger’s Court Herald',
        origin: 'Royal proclamation read in capital squares',
        perspectiveNote: 'Propaganda meant to intimidate rival lords.',
        excerpt:
          'Hear ye! One hundred thousand valiant besiegers encircled Saltmarsh Keep for thirty days! So mighty was our supply fleet that no man went hungry, though the stubborn fortress held out behind its sea walls.',
        claims: [
          {
            id: 'c3_vane_army',
            sourceId: 'vane',
            quote: '“100,000 besiegers encircled Saltmarsh Keep for 30 days.”',
            metricLabel: 'Proclaimed Army',
            claimedValue: '100,000 besiegers',
            correctSeal: 'exaggerated',
            hint: 'Check BOTH the cargo ship grain supply (180,000 lbs/week) AND the 18-acre camp archaeology!',
            explanation: '100,000 men would need 1,400,000 lbs of grain per week and a 200-acre city—both supply ships and archaeology prove this false.'
          }
        ]
      },
      {
        id: 'beatrice',
        author: 'Sister Beatrice’s Infirmary Roll',
        role: 'Town Cloister Healer',
        origin: 'Primary source journal kept inside Saltmarsh town',
        perspectiveNote: 'Eyewitness observer counting defenders and watching enemy tents from the belltower.',
        excerpt:
          'From our [[infirmary_roll|infirmary roll]]: Our town garrison holds 600 able defenders. From the belltower we see the enemy’s tent rows and defensive [[earthworks|earthworks]] covering the 18 acres of dry heath behind the dunes—beyond that lies impassable salt bog.',
        claims: [
          {
            id: 'c3_beatrice_camp',
            sourceId: 'beatrice',
            quote: '“Enemy tent rows and earthworks covered 18 acres of dry heath.”',
            metricLabel: 'Camp Footprint',
            claimedValue: '18 acres',
            correctSeal: 'credible',
            hint: 'Check the Archaeological Survey in the Terrain & Archaeology tab!',
            explanation: 'Modern archaeological survey confirmed the exact 18-acre outline of tent ditches and fire pits on the dry heath.'
          },
          {
            id: 'c3_beatrice_garrison',
            sourceId: 'beatrice',
            quote: '“Our town garrison holds 600 able defenders.”',
            metricLabel: 'Defender Count',
            claimedValue: '600 defenders',
            correctSeal: 'credible',
            hint: 'Sister Beatrice treated and fed the garrison directly inside the walls.',
            explanation: 'A 600-man garrison matches the size of a medium coastal keep and comes from an eyewitness ledger.'
          }
        ]
      },
      {
        id: 'kael',
        author: 'Harbormaster Kael’s Cargo Manifest',
        role: 'Port Supply Clerk',
        origin: 'Official dockyard shipping tally',
        perspectiveNote: 'Taxed cargo weights — highly reliable logistical evidence.',
        excerpt:
          'Logged twelve [[cog_ship|coastal cogs]] unloading 180,000 lbs of salted biscuit, grain, and dried peas every seven days for the siege camp, plus fodder for 400 draft horses hauling cannon timber. A sailor swore the siege would last all winter.',
        claims: [
          {
            id: 'c3_kael_supply',
            sourceId: 'kael',
            quote: '“12 coastal cogs unloaded 180,000 lbs of grain every 7 days (+ 400 horses).”',
            metricLabel: 'Weekly Sea Supply',
            claimedValue: '180,000 lbs / 7 days',
            correctSeal: 'credible',
            hint: 'Enter 180,000 lbs for 7 days with 400 horses in the Grain-Ration Calculator!',
            explanation: '400 horses eat 56,000 lbs/week, leaving 124,000 lbs/week for soldiers (~8,850 soldiers at 14 lbs/week)—matching the 18-acre camp!'
          },
          {
            id: 'c3_kael_winter',
            sourceId: 'kael',
            quote: '“A sailor swore the siege would last all winter.”',
            metricLabel: 'Sailor Prediction',
            claimedValue: 'All-winter siege',
            correctSeal: 'disputed',
            hint: 'Is a dockside sailor’s guess about the future verified evidence?',
            explanation: 'Speculation by a bystander isn’t verified fact—and the siege actually ended after 30 days.'
          }
        ]
      }
    ],
    rationConfig: {
      availableSupplyLbs: 180000,
      supplySourceDesc: '12 coastal cargo cogs delivering 180,000 lbs of grain, biscuit & horse oats per 7-day week (400 draft horses in camp).',
      campaignDays: 7,
      defaultHorses: 400,
      lbsPerSoldierDay: 2,
      lbsPerHorseDay: 20,
      presets: [
        { label: 'Test Vane (100,000)', soldiers: 100000, horses: 400, days: 7, supplyLbs: 180000, cartsNote: 'Needs 95+ cogs/week!' },
        { label: 'Test Logistics (8,800)', soldiers: 8800, horses: 400, days: 7, supplyLbs: 180000, cartsNote: 'Matches 12 cogs!' }
      ]
    },
    terrainConfig: {
      enabled: true,
      mapImage: 'assets/sprites/map_case_3.png',
      mapTitle: 'Saltmarsh Siege Camp Excavation',
      terrainType: 'siege_camp',
      archaeologyEnabled: true,
      campAcres: 18,
      soldiersPerAcreMin: 450,
      soldiersPerAcreMax: 520,
      archaeologyFindings: [
        'Aerial earthwork survey outlines a fortified camp of exactly 18.0 acres on dry heath.',
        'Excavation uncovered ~850 hearth fire-pits (about 10 soldiers shared each cooking fire).',
        'Surrounding salt marsh prevented tents from expanding beyond the 18-acre ridge.'
      ],
      terrainSummary:
        'Archaeological excavations confirm an 18-acre fortified siege camp bounded by salt bog. At 450–520 troops per acre (and ~850 cooking hearths × 10 men), the camp held ~8,100–9,300 soldiers.'
    },
    crossRefRows: [
      {
        topic: 'Besieger Army Size',
        sourceValues: {
          vane: '100,000',
          beatrice: '18-acre camp',
          kael: '180k lbs/wk'
        },
        physicalEvidence: '18 acres (~8.5k) & 12 cogs (~8.8k)',
        status: 'conflict'
      },
      {
        topic: 'Camp Location & Size',
        sourceValues: {
          vane: 'Encircled keep',
          beatrice: '18 acres dry heath',
          kael: 'Coastal supply'
        },
        physicalEvidence: 'Excavated 18-acre earthworks',
        status: 'corroborated'
      },
      {
        topic: 'Siege Duration',
        sourceValues: {
          vane: '30 days',
          beatrice: '1 month',
          kael: 'Sailor: all winter'
        },
        physicalEvidence: 'Single-season hearth layers',
        status: 'caution'
      }
    ],
    verdictConfig: {
      minEstimate: 2000,
      maxEstimate: 30000,
      step: 200,
      defaultSlider: 15000,
      trueEstimate: 8800,
      closeRange: [7800, 9600],
      acceptableRange: [6800, 10800],
      unitLabel: 'besiegers'
    },
    historianNoteTitle: 'Real-World Historian’s Note: Dirt Doesn’t Exaggerate',
    historianNoteBody:
      'When chroniclers disagree, archaeologists provide an independent witness. By measuring preserved ditch earthworks, counting cooking hearths, and cross-referencing port cargo manifests, historians can triangulate realistic army sizes within ~10%!',
    realWorldSkill: 'Triangulate multiple independent sources—especially physical or numerical evidence.'
  },
  {
    id: 4,
    roman: 'Case IV',
    title: 'Battle of Briarfield Plain',
    year: 1399,
    subtitle: 'Master Audit: Symbolic Numbers vs. The Royal Payroll',
    briefing:
      'The decisive clash of 1399! The winning chancellor’s victory ode boasts "ten times ten thousand," while the defeated scribe blames "40,000 enemy knights." Use EVERY tool—Muster Roll, Grain-Ration Math, Camp Archaeology, and the Cross-Reference Matrix—to determine the true size of the winning Crown army!',
    targetQuestion: 'Estimate the realistic size of the winning Crown army at Briarfield Plain:',
    mapImage: 'assets/sprites/map_case_4.png',
    unlockedTools: ['rations', 'terrain', 'matrix', 'verdict'],
    conceptIdsOnStart: ['symbolic_numbers'],
    sources: [
      {
        id: 'orin',
        author: 'Chancellor Orin’s Victory Ode',
        role: 'Winning Royal Poet',
        origin: 'Performed at the victory feast',
        perspectiveNote: 'Uses poetic rhetorical exaggeration ("ten times ten thousand").',
        excerpt:
          'Sing of Briarfield! Ten times ten thousand warriors clashed upon the plain—a [[rhetorical_exaggeration|rhetorical multitude]] of 100,000 souls! By dusk, fifty thousand foes lay fallen in the reeds, proving Heaven’s favor upon our Crown.',
        claims: [
          {
            id: 'c4_orin_multitude',
            sourceId: 'orin',
            quote: '“100,000 warriors clashed, leaving 50,000 fallen in the reeds.”',
            metricLabel: 'Poetic Army & Losses',
            claimedValue: '100,000 / 50,000 fallen',
            correctSeal: 'exaggerated',
            hint: 'Compare against the Royal Paymaster’s Muster Roll and archaeological casualty survey!',
            explanation: '"Ten times ten thousand" is classic medieval rhetorical exaggeration—not a literal headcount.'
          }
        ]
      },
      {
        id: 'jorik',
        author: 'Scribe Jorik of Westvale',
        role: 'Defeated Duchy Scribe',
        origin: 'Letter excusing Westvale’s defeat',
        perspectiveNote: 'Defeated side — strong incentive to inflate enemy knights to excuse losing.',
        excerpt:
          'No shame falls on Westvale! The Crown fielded 40,000 armored [[men_at_arms|men-at-arms]] on mighty warhorses, while our humble duchy mustered barely 5,000 brave souls to hold the marsh crossing.',
        claims: [
          {
            id: 'c4_jorik_knights',
            sourceId: 'jorik',
            quote: '“The Crown fielded 40,000 mounted men-at-arms.”',
            metricLabel: 'Enemy Cavalry Claim',
            claimedValue: '40,000 cavalry',
            correctSeal: 'exaggerated',
            hint: 'Test 40,000 horses in the Grain-Ration Calculator! (40,000 horses eat 800,000 lbs per DAY!)',
            explanation: '40,000 warhorses would eat 8,000,000 lbs of oats in 10 days—over 30× the entire army’s grain reserve!'
          },
          {
            id: 'c4_jorik_westvale',
            sourceId: 'jorik',
            quote: '“Westvale mustered barely 5,000 souls to hold the marsh.”',
            metricLabel: 'Defeated Army Claim',
            claimedValue: '5,000 soldiers',
            correctSeal: 'disputed',
            hint: 'Plausible size, but Jorik has no payroll attached and may be downplaying his own side’s numbers slightly.',
            explanation: 'While 5,000 is within medieval norms, without Westvale’s own muster roll or camp survey it remains unverified/Disputed.'
          }
        ]
      },
      {
        id: 'paymaster',
        author: 'Royal Paymaster’s Muster Roll',
        role: 'Crown Treasury Ledger',
        origin: 'Signed payroll parchment audited by royal clerks',
        perspectiveNote: 'Treasurers checked every head so no captain could steal extra wages.',
        excerpt:
          'Audited [[muster_roll|muster roll]] for Briarfield campaign (10 days): Paid silver wages to 6,200 footmen and 1,100 mounted [[men_at_arms|men-at-arms]] (total 7,300 troops). Issued 240,000 lbs of grain & oats from royal granaries. Crown camp pitched across 16 acres north of the marsh.',
        claims: [
          {
            id: 'c4_pay_roster',
            sourceId: 'paymaster',
            quote: '“Paid wages to 6,200 footmen and 1,100 mounted men-at-arms (7,300 total).”',
            metricLabel: 'Audited Payroll',
            claimedValue: '7,300 troops (1,100 horses)',
            correctSeal: 'credible',
            hint: 'Verify 7,300 soldiers + 1,100 horses for 10 days against 240,000 lbs (plus partial grazing) AND the 16-acre camp!',
            explanation: 'Payroll (7,300), grain supply (7,300 men = 146,000 lbs + horse oats), and 16-acre camp (~7,200–8,000) all independently match!'
          },
          {
            id: 'c4_pay_camp',
            sourceId: 'paymaster',
            quote: '“Crown camp pitched across 16 acres north of the marsh.”',
            metricLabel: 'Camp Acreage',
            claimedValue: '16 acres',
            correctSeal: 'credible',
            hint: 'Check the Archaeological Survey in the Terrain & Archaeology tab!',
            explanation: 'Archaeological metal-detector and soil surveys confirmed the 16-acre northern camp perimeter.'
          }
        ]
      }
    ],
    rationConfig: {
      availableSupplyLbs: 240000,
      supplySourceDesc: '240,000 lbs of royal granary flour & oats for 10 days (1,100 warhorses also got half their diet from autumn meadow grass, so ~9 lbs oats/day from carts).',
      campaignDays: 10,
      defaultHorses: 500,
      lbsPerSoldierDay: 2,
      lbsPerHorseDay: 20,
      presets: [
        { label: 'Test Jorik (40k horses!)', soldiers: 40000, horses: 40000, days: 10, supplyLbs: 240000, cartsNote: 'Impossible: 8.8M lbs!' },
        { label: 'Test Payroll (7,300)', soldiers: 7300, horses: 470, days: 10, supplyLbs: 240000, cartsNote: 'Matches 240k lbs!' }
      ]
    },
    terrainConfig: {
      enabled: true,
      mapImage: 'assets/sprites/map_case_4.png',
      mapTitle: 'Briarfield Plain Archaeological Survey',
      terrainType: 'valley_plain',
      archaeologyEnabled: true,
      campAcres: 16,
      soldiersPerAcreMin: 440,
      soldiersPerAcreMax: 500,
      archaeologyFindings: [
        'North Crown camp earthworks measure 16.0 acres (~7,000–8,000 soldiers).',
        'Metal-detector survey mapped arrow & horseshoe scatter across a 900-yard battlefront.',
        'Battlefield burial survey found ~1,050 casualties total—nowhere near Orin’s poetic "50,000 fallen."'
      ],
      terrainSummary:
        'The 16-acre Crown camp holds ~7,000–8,000 troops, and battlefield archaeology confirms ~1,050 total casualties—proving both Orin’s 100,000 and Jorik’s 40,000 knights are dramatic exaggerations.'
    },
    crossRefRows: [
      {
        topic: 'Crown Army Size',
        sourceValues: {
          orin: '100,000 (poetic)',
          jorik: '40,000 knights',
          paymaster: '7,300 paid'
        },
        physicalEvidence: '16-acre camp (~7.3k) & 240k lbs grain',
        status: 'conflict'
      },
      {
        topic: 'Mounted Cavalry',
        sourceValues: {
          orin: 'Uncounted',
          jorik: '40,000',
          paymaster: '1,100 men-at-arms'
        },
        physicalEvidence: 'Forage limit & horseshoe scatter',
        status: 'conflict'
      },
      {
        topic: 'Battle Casualties',
        sourceValues: {
          orin: '50,000 fallen',
          jorik: 'Heavy loss',
          paymaster: 'Not listed'
        },
        physicalEvidence: 'Archaeology: ~1,050 total',
        status: 'conflict'
      }
    ],
    verdictConfig: {
      minEstimate: 2000,
      maxEstimate: 25000,
      step: 100,
      defaultSlider: 12000,
      trueEstimate: 7300,
      closeRange: [6700, 7900],
      acceptableRange: [5800, 8800],
      unitLabel: 'Crown soldiers'
    },
    historianNoteTitle: 'Real-World Historian’s Note: Becoming a Critical Thinker',
    historianNoteBody:
      'Congratulations, Lead Historian! Real historians reconstructed famous medieval battles (like Agincourt and Bannockburn) by doing exactly what you just did: checking poetic chronicles against royal payrolls, grain logistics, terrain width, and soil archaeology.',
    realWorldSkill: 'Whether reading medieval history or modern news, cross-checking sources and checking the math reveals the truth!'
  }
];
