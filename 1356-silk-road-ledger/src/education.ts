import type { ConceptModalData, GlossaryTerm } from './types';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'pax_mongolica',
    term: 'Pax Mongolica (Mongol Peace)',
    shortTag: 'History · 1200s–1300s',
    definition:
      'A century of relative peace and unified road policing across Eurasia that made long-distance Silk Road caravans faster, safer, and more profitable.',
    realWorldLink:
      'Today: International trade agreements, safe shipping lanes, and predictable customs rules help global commerce thrive.',
  },
  {
    id: 'ortoq',
    term: 'Ortoq Merchant Loan',
    shortTag: 'Credit & Investment',
    definition:
      'A Silk Road merchant partnership where the treasury lends silver upfront so traders can buy silk, spices, and porcelain—then repays the treasury with a share of profits when caravans arrive safely.',
    realWorldLink:
      'Today: Small business loans and trade credit let companies buy inventory now and pay back the bank after selling their goods.',
  },
  {
    id: 'chao',
    term: 'Chao (Paper Money)',
    shortTag: 'Currency',
    definition:
      'Official paper treasury notes printed so merchants did not have to haul heavy bags of silver across deserts. Chao kept its value only when people trusted it could be exchanged back for real silver.',
    realWorldLink:
      'Today: Paper bills and digital money work because citizens trust their central bank to keep currency supply stable.',
  },
  {
    id: 'inflation',
    term: 'Inflation',
    shortTag: 'Price Stability',
    definition:
      'When too much paper money (chao) circulates without enough silver backing it, each note loses buying power and everyday prices rise rapidly.',
    realWorldLink:
      'Today: Central banks watch inflation carefully so groceries, housing, and wages stay predictable for families.',
  },
  {
    id: 'customs_duty',
    term: 'Relay Tolls & Customs Duty',
    shortTag: 'Taxation',
    definition:
      'Taxes collected on goods passing through Silk Road relay stations (Yam) and city gates. Moderate tolls fund public roads, but overly high tolls discourage merchants from traveling.',
    realWorldLink:
      'Today: Import tariffs and highway tolls raise public revenue, but setting them too high can slow down trade and raise prices.',
  },
  {
    id: 'protection_fee',
    term: 'Caravan Protection Fee',
    shortTag: 'Public Safety & Risk',
    definition:
      'A small security fee collected to hire mounted relay guards and desert scouts. Well-funded escorts repel bandits and unlock Safe Arrival Bonuses.',
    realWorldLink:
      'Today: Shipping insurance, coast guards, and cybersecurity budgets cost money upfront but prevent much larger losses.',
  },
  {
    id: 'redemption',
    term: 'Chao Redemption Window',
    shortTag: 'Convertibility',
    definition:
      'Scheduled months (Months 4, 8, and 12) when merchants bring paper chao notes back to the treasury to swap them for silver ingots.',
    realWorldLink:
      'Today: Banks must keep enough cash reserves on hand so customers can always withdraw their deposits when needed.',
  },
  {
    id: 'solvency',
    term: 'Silver Solvency',
    shortTag: 'Financial Health',
    definition:
      'Having enough real silver reserves in the vault to pay ongoing expenses, honor paper-note redemptions, and handle unexpected shocks.',
    realWorldLink:
      'Today: Families build emergency savings funds and governments maintain fiscal reserves to stay solvent during surprises.',
  },
];

export const TUTORIAL_STEPS: ConceptModalData[] = [
  {
    tag: 'Step 1 of 4 · Your Role',
    title: 'Welcome, Treasury Superintendent (1356)',
    paragraphs: [
      'You oversee the Silk Road Treasury connecting Khanbaliq, Samarkand, Tabriz, and Caffa. Over 12 months, your goal is to grow Silk, Spice, and Porcelain trade while keeping currency stable.',
      'Watch the live map behind this ledger—caravans carry your goods across Eurasia every month!',
    ],
    callout:
      '<strong>Goal:</strong> Finish Month 12 with high Trade Volume, low Inflation, healthy Silver Reserves, and strong Merchant Reputation to ace your Annual Audit.',
    primaryLabel: 'Next: Policy Sliders',
    secondaryLabel: 'Skip Tutorial',
  },
  {
    tag: 'Step 2 of 4 · Policy Sliders',
    title: 'Balance Three Treasury Levers',
    paragraphs: [
      '<strong>Protection Fee (0–20%):</strong> Pays escort guards to repel bandits. Too low invites raids; too high slows down caravans.',
      '<strong>Relay Tolls (0–25%):</strong> Collects customs duties for the treasury. Moderate tolls build reserves; heavy tolls scare merchants away.',
      '<strong>Ortoq Loans (0–120 silver):</strong> Lends silver to merchants so they can haul more cargo—repaid with +18% profit when caravans arrive safely!',
    ],
    callout:
      '<strong>Pro Tip:</strong> Watch the Forecast box above the Stamp button—it previews your estimated trade volume and silver flow before you lock in the month.',
    primaryLabel: 'Next: Silver Scales',
    secondaryLabel: 'Skip Tutorial',
  },
  {
    tag: 'Step 3 of 4 · Currency Balance',
    title: 'Keep the Silver Scales Balanced',
    paragraphs: [
      'Merchants use paper <strong>chao</strong> notes because they are lighter than silver ingots. The <strong>Silver Scales</strong> panel shows whether your Silver Reserves back the chao in circulation.',
      'If your vault runs low on silver, the treasury prints extra chao—causing <strong>Inflation</strong> to climb and prices to rise.',
    ],
    callout:
      '<strong>Rule of Thumb:</strong> Keep Silver Backing at <strong>90% or higher</strong> to hold inflation calm and earn top Price Stability marks.',
    primaryLabel: 'Next: Events & Redemptions',
    secondaryLabel: 'Skip Tutorial',
  },
  {
    tag: 'Step 4 of 4 · Plan Ahead',
    title: 'Bandit Raids & Redemption Windows',
    paragraphs: [
      '<strong>Bandit Raids:</strong> Highway raiders periodically test your routes. Keep your Protection Fee around 7% or higher so guards repel them and earn Safe Arrival Bonuses.',
      '<strong>Chao Redemption Windows (Months 4, 8, and 12):</strong> Merchants exchange paper chao back for silver. Save silver ahead of those months so you never miss a payout!',
    ],
    callout:
      '<strong>Ready to Lead:</strong> Tap any <strong>?</strong> badge or click <strong>Glossary</strong> anytime for plain-language explanations.',
    primaryLabel: 'Open the 1356 Ledger',
  },
];

export const CONCEPT_POPUPS: Record<string, ConceptModalData> = {
  first_ortoq: {
    tag: 'New System · Ortoq Merchant Loans',
    title: 'How Ortoq Credit Multiplies Trade',
    paragraphs: [
      'You just issued an <strong>Ortoq Loan</strong>! Historically, Mongol-era treasuries partnered with merchant associations by advancing silver upfront.',
      'With extra capital, merchants buy larger loads of silk, spices, and porcelain. When caravans reach their destination safely, they repay your loan plus an <strong>18% return</strong>.',
    ],
    callout:
      '<strong>Watch the Risk:</strong> If bandits successfully raid an under-protected route, merchants lose cargo and can only repay part of their loan. Pair Ortoq loans with steady Protection Fees!',
    primaryLabel: 'Got It',
  },
  first_raid_repelled: {
    tag: 'Dynamic Event · Bandit Raid Repelled!',
    title: 'Escort Guards Protected the Caravan',
    paragraphs: [
      'Steppe raiders attempted to ambush a caravan along the corridor, but your <strong>Caravan Protection Fee</strong> funded well-equipped relay guards who drove them off!',
      'Merchants celebrate safe roads with a <strong>Safe Arrival Bonus</strong> in extra silver and higher Reputation.',
    ],
    callout:
      '<strong>Real-World Connection:</strong> Security and insurance cost a small fee every month, yet they protect far greater economic value when risks strike.',
    primaryLabel: 'Excellent',
  },
  first_raid_suffered: {
    tag: 'Dynamic Event · Bandit Raid!',
    isAlert: true,
    title: 'Underfunded Escorts Suffered Losses',
    paragraphs: [
      'Raiders struck an under-protected Silk Road segment! Because your Protection Fee was low, guards could not cover every pass.',
      'Merchants lost cargo, Ortoq loan repayments fell short, and Merchant Reputation dipped.',
    ],
    callout:
      '<strong>How to Respond:</strong> Raise your <strong>Protection Fee to at least 7–9%</strong> to keep escorts strong without choking off trade volume.',
    primaryLabel: 'Adjust Strategy',
  },
  first_redemption_honored: {
    tag: 'Monetary Event · Chao Redemption Window',
    title: 'Paper Notes Redeemed for Silver!',
    paragraphs: [
      'Every four months (Months 4, 8, and 12), merchants arrive at the Treasury to redeem paper <strong>chao</strong> notes for solid silver ingots.',
      'Because you maintained strong <strong>Silver Solvency</strong>, every note was honored on the spot! Confidence in paper money surged, cooling inflation and boosting Reputation.',
    ],
    callout:
      '<strong>Real-World Connection:</strong> Just like modern bank reserves, keeping enough liquid reserves on hand keeps financial systems calm and trustworthy.',
    primaryLabel: 'Continue',
  },
  first_redemption_missed: {
    tag: 'Monetary Alert · Solvency Crunch!',
    isAlert: true,
    title: 'Not Enough Silver for Chao Redemption',
    paragraphs: [
      'Merchants queued at the Treasury to convert their paper <strong>chao</strong> notes into silver, but the vault did not hold enough silver to cover every claim!',
      'When people doubt paper money can be redeemed, they demand higher prices—sparking an <strong>Inflation spike</strong> and a drop in Reputation.',
    ],
    callout:
      '<strong>How to Recover:</strong> Before the next Redemption Window (Month 8 or 12), ease back on large Ortoq loans and collect moderate Relay Tolls so Silver Reserves rebuild.',
    primaryLabel: 'Understood',
  },
  first_inflation_warning: {
    tag: 'Economic Warning · Rising Inflation',
    isAlert: true,
    title: 'Paper Money Is Outpacing Silver',
    paragraphs: [
      'Your <strong>Inflation Rate</strong> has climbed above 6.5%. That happens when the amount of paper <em>chao</em> in circulation grows faster than the silver backing it in your vault.',
      'High inflation erodes merchant trust and shrinks Silk Road trade volume.',
    ],
    callout:
      '<strong>Fix the Scales:</strong> Raise Relay Tolls slightly or trim Ortoq Loans for a month or two so Silver Reserves catch back up to Chao notes.',
    primaryLabel: 'Balance the Scales',
  },
};
