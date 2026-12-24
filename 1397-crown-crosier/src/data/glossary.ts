import type { GlossaryEntry } from '../types';

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'investiture',
    term: 'Investiture',
    aliases: ['investiture', 'lay investiture'],
    plainDefinition:
      'The formal ceremony of giving a new bishop the symbols of office—a gold ring and a curved staff—and the right to govern church lands.',
    realWorldAnalogy:
      'Like swearing in a newly hired judge or school principal and handing them both their badge of authority and the keys to the building.',
    historicalNote:
      'In the 11th–12th centuries, Emperors and Popes clashed over who had the legal right to perform investiture.'
  },
  {
    id: 'simony',
    term: 'Simony',
    aliases: ['simony'],
    plainDefinition:
      'Buying or selling church offices, titles, or spiritual appointments in exchange for money or political favors.',
    realWorldAnalogy:
      'Like bribing an official to win a public job instead of earning it fairly through qualifications.',
    historicalNote:
      'Church reformers fought to ban simony so bishops would be chosen for their character and learning rather than wealth.'
  },
  {
    id: 'temporal_authority',
    term: 'Temporal Authority',
    aliases: ['temporal authority', 'temporal', 'regalia'],
    plainDefinition:
      'Earthly, political, and economic power—such as governing towns, collecting taxes, maintaining roads, and raising local defense.',
    realWorldAnalogy:
      'Like a city mayor or state governor managing public budgets, highways, and local laws.',
    historicalNote:
      'Medieval bishops often ruled large estates and towns, which is why Emperors insisted they owe loyalty for those earthly lands.'
  },
  {
    id: 'spiritual_authority',
    term: 'Spiritual Authority',
    aliases: ['spiritual authority', 'spiritual independence', 'ring and staff', 'ring & staff'],
    plainDefinition:
      'Religious leadership over faith, worship, sacraments, and moral guidance—symbolized by the bishop’s ring and crosier staff.',
    realWorldAnalogy:
      'Like a faith community choosing its own religious leaders independently from government politicians.',
    historicalNote:
      'Popes insisted that only the Church could grant spiritual authority, never a secular monarch.'
  },
  {
    id: 'concordat',
    term: 'Concordat',
    aliases: ['concordat', 'Concordat of Worms'],
    plainDefinition:
      'A formal, legally binding treaty signed between the Papacy (Church) and a secular ruler or state to settle shared rights and boundaries.',
    realWorldAnalogy:
      'Like a written joint agreement between two independent organizations spelling out exactly who handles which responsibilities.',
    historicalNote:
      'The 1122 Concordat of Worms ended decades of conflict by splitting spiritual investiture from earthly feudal duties.'
  },
  {
    id: 'commune',
    term: 'Commune',
    aliases: ['commune', 'communes', 'city-state charters', 'charter'],
    plainDefinition:
      'A self-governing medieval Italian city-state run by elected citizen councils (consuls) under a written charter of trade and legal rights.',
    realWorldAnalogy:
      'Like a town incorporating as an independent municipality with its own city council and local tax rules.',
    historicalNote:
      'Cities like Milan, Bologna, and Florence grew strong during the Investiture Controversy by bargaining for self-rule.'
  },
  {
    id: 'feudal_homage',
    term: 'Feudal Homage',
    aliases: ['feudal homage', 'homage', 'scepter'],
    plainDefinition:
      'A public oath of loyalty in which a landholder (vassal) pledges faithful civic service to a ruler in exchange for protection and land rights (regalia).',
    realWorldAnalogy:
      'Like signing a formal employment or civic oath promising to uphold the law and duties of a public post.',
    historicalNote:
      'At Worms, the Emperor replaced the ring and staff with a royal scepter to show bishops owed him civic—not spiritual—loyalty.'
  },
  {
    id: 'canonical_election',
    term: 'Canonical Election',
    aliases: ['canonical election', 'free election'],
    plainDefinition:
      'Choosing a new bishop through a vote by local clergy and cathedral leaders according to church law, free from royal intimidation.',
    realWorldAnalogy:
      'Like an independent board voting by secret ballot to elect its own director.',
    historicalNote:
      'Free canonical elections were a cornerstone of Papal reform and were protected in the 1122 Concordat.'
  },
  {
    id: 'crosier',
    term: 'Crosier',
    aliases: ['crosier', 'pastoral staff'],
    plainDefinition:
      'A tall curved staff shaped like a shepherd’s crook carried by a bishop to symbolize caring for and guiding their community.',
    realWorldAnalogy:
      'Like a judge’s gavel or a captain’s emblem—a visual symbol of a specific role and responsibility.',
    historicalNote:
      'In the Concordat of Worms, the Emperor agreed to stop handing out the crosier and ring, leaving them to the Church.'
  },
  {
    id: 'redline',
    term: 'Redlining (Amending)',
    aliases: ['redlining', 'redline', 'amendment'],
    plainDefinition:
      'Reviewing a draft treaty or contract and editing specific sub-clauses before signing so all sides can reach an acceptable compromise.',
    realWorldAnalogy:
      'Used every day by real lawyers, diplomats, and businesses when negotiating contracts—marking edits in red before final signature.',
    historicalNote:
      'Medieval legal scholars spent years drafting and revising wording before both Imperial and Papal scribes sealed the final parchment.'
  },
  {
    id: 'precedent',
    term: 'Legal Precedent',
    aliases: ['precedent', 'precedents'],
    plainDefinition:
      'An earlier ratified decision or clause that sets a standard and guides how future disputes are resolved.',
    realWorldAnalogy:
      'Like a house rule or court ruling that becomes the baseline example for every future situation.',
    historicalNote:
      'The compromises reached in 1122 became a lasting constitutional precedent for balancing church, state, and civic rights in Europe.'
  }
];

export function findGlossaryEntry(id: string): GlossaryEntry | undefined {
  return GLOSSARY_ENTRIES.find((g) => g.id === id);
}

/**
 * Wraps known historical/legal vocabulary terms in interactive buttons
 * so K-12 learners & parents can tap or click any term for a plain-language definition.
 */
export function annotateGlossaryHtml(plainText: string): string {
  const escaped = plainText
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const pairs: Array<{ phrase: string; id: string }> = [];
  for (const entry of GLOSSARY_ENTRIES) {
    const candidates = [entry.term, ...(entry.aliases ?? [])];
    for (const c of candidates) {
      pairs.push({ phrase: c, id: entry.id });
    }
  }
  // Match longest phrases first so "temporal authority" matches before "temporal"
  pairs.sort((a, b) => b.phrase.length - a.phrase.length);

  const usedIds = new Set<string>();
  let result = escaped;

  // Replace only the first occurrence of each term per text block to keep text clean & scannable
  const placeholders: Array<{ token: string; html: string }> = [];
  for (const { phrase, id } of pairs) {
    if (usedIds.has(id)) continue;
    const regex = new RegExp(`\\b(${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'i');
    if (regex.test(result)) {
      usedIds.add(id);
      const token = `__GLOSS_${placeholders.length}__`;
      result = result.replace(regex, (match) => {
        placeholders.push({
          token,
          html: `<button type="button" class="glossary-term" data-term="${id}" title="Tap for plain-language definition">${match}</button>`
        });
        return token;
      });
    }
  }

  for (const p of placeholders) {
    result = result.replace(p.token, p.html);
  }
  return result;
}
