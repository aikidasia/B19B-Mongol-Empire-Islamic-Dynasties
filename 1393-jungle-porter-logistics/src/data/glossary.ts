import type { GlossaryEntry } from '../types';

export const GLOSSARY: Record<string, GlossaryEntry> = {
  pack_animals: {
    key: 'pack_animals',
    term: 'Pack Animals',
    plainEnglish:
      'Large working animals like horses, donkeys, oxen, or mules that carry heavy cargo or pull wheeled carts.',
    mayaContext:
      'Ancient Mesoamerica had no domesticated horses, oxen, or donkeys. Every bag of maize, jade, or tools moving overland between Calakmul and Tikal had to be carried by human porters.',
    realWorldExample:
      'Think of carrying all your groceries home in a backpack for 20 miles instead of driving a pickup truck—you can carry far less and you get tired much faster.',
  },
  caloric_burn: {
    key: 'caloric_burn',
    term: 'Caloric Burn',
    plainEnglish:
      'The amount of food energy (measured in kilocalories, or kcal) a person uses up while walking and carrying weight.',
    mayaContext:
      'Walking 1 kilometer through dense Petén jungle or sticky swamps burns far more calories than walking on a flat limestone road. Porters had to eat part of the maize they carried just to keep moving!',
    realWorldExample:
      'Just like a delivery van burns more fuel driving uphill on mud than cruising on a paved highway, human porters burned more food energy in rough jungle.',
  },
  operational_reach: {
    key: 'operational_reach',
    term: 'Operational Reach',
    plainEnglish:
      'The maximum distance a supply team can travel before they use up 100% of their food just to make the round trip.',
    mayaContext:
      'On the map, the outer dashed terracotta ring shows Operational Reach. Beyond that ring, a Maya porter would eat their entire 35 kg maize pack just walking there and back—leaving zero supplies to deliver!',
    realWorldExample:
      'Airplanes have a maximum flight range based on how much fuel they can hold. Past that range, they must stop to refuel.',
  },
  sacbe: {
    key: 'sacbe',
    term: 'Sacbe (pl. Sacbeob)',
    pronunciation: 'SAHK-beh',
    plainEnglish:
      'A raised, paved white limestone road built by the Classic Maya through forests and swamps.',
    mayaContext:
      'Meaning "white road" in Yucatec Maya, a sacbe kept porters out of deep mud and tangled vines, cutting caloric burn nearly in half and stretching how far supplies could travel.',
    realWorldExample:
      'Paved interstate highways and rail lines serve the exact same purpose today: reducing friction so cargo moves faster using less energy.',
  },
  bajo: {
    key: 'bajo',
    term: 'Bajo',
    pronunciation: 'BAH-hoh',
    plainEnglish:
      'A low-lying seasonal wetland or scrub swamp that turns into thick, sticky mud during the rainy season.',
    mayaContext:
      'Roughly 40% of the Petén basin between Calakmul and Tikal consists of bajos. Trudging through them with a 35 kg pack was exhausting and burned over 2.5× the calories of a sacbe.',
    realWorldExample:
      'Trying to hike through ankle-deep mud with a heavy school backpack takes much more energy per step than walking on a sidewalk.',
  },
  staging_post: {
    key: 'staging_post',
    term: 'Ally-Staging Post',
    plainEnglish:
      'A friendly town along a long route where food is stored ahead of time so fresh relay teams can take over.',
    mayaContext:
      'Because Calakmul and Tikal were about 100 km apart, neither city could march straight to the other. Kings built alliances with mid-route towns like El Mirador, Naachtun, and Uaxactún to act as supply hubs.',
    realWorldExample:
      'Modern shipping companies use regional distribution warehouses so local trucks only drive short hops instead of one driver crossing the whole country nonstop.',
  },
  mecapal: {
    key: 'mecapal',
    term: 'Mecapal (Tumpline)',
    pronunciation: 'meh-kah-PAHL',
    plainEnglish:
      'A woven strap worn across the forehead that connects to a wooden frame on the porter’s back to balance heavy loads.',
    mayaContext:
      'Classic Maya porters (tamemes) used the mecapal to carry ~35 kg (77 lbs) of maize along narrow jungle trails where wheeled carts could never fit.',
    realWorldExample:
      'Modern hiking backpacks use hip belts and shoulder frames to spread weight safely across the spine—the mecapal was an ingenious ancient version of ergonomic load-bearing.',
  },
  net_payload: {
    key: 'net_payload',
    term: 'Net Payload',
    plainEnglish:
      'The leftover cargo that actually arrives at the destination after subtracting the food the porter ate on the round trip.',
    mayaContext:
      'If a porter starts with 35 kg of maize and eats 21 kg on the walk out and back, the Net Payload delivered is 14 kg.',
    realWorldExample:
      'Space rockets face the same rule: most of a rocket’s launch weight is fuel, leaving only a small percentage as actual satellite "net payload."',
  },
  bottleneck: {
    key: 'bottleneck',
    term: 'Relay Bottleneck',
    plainEnglish:
      'The hardest or busiest section of a supply chain that limits how much cargo the whole route can deliver.',
    mayaContext:
      'In a multi-hop Maya relay, the first leg leaving Calakmul often becomes a bottleneck because it has to carry food for the destination PLUS all the food eaten by later relay teams!',
    realWorldExample:
      'If a 4-lane highway narrows down to 1 lane at a bridge, that bridge is the bottleneck for the entire trip.',
  },
};

export function termLink(key: string, label?: string): string {
  const entry = GLOSSARY[key];
  const text = label ?? entry?.term ?? key;
  return `<button type="button" class="glossary-term" data-term="${key}">${text}</button>`;
}
