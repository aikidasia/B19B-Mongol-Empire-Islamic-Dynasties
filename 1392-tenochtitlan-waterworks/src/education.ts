import { ConceptId, ToolId, TutorialStepDef } from './types';

export interface ConceptEntry {
  id: ConceptId;
  title: string;
  category: string;
  plainLanguage: string;
  realWorldConnection: string;
  gameRule: string;
}

export const TOOL_COSTS: Record<ToolId, number> = {
  chinampa: 15,
  canal: 8,
  aqueduct: 18,
  dike: 16,
  causeway: 14,
  clear: 0,
};

export const TOOL_LABELS: Record<ToolId, string> = {
  chinampa: 'Chinampa Garden',
  canal: 'Canoe Canal',
  aqueduct: 'Freshwater Aqueduct',
  dike: 'Saltwater Dike',
  causeway: 'Removable Causeway',
  clear: 'Clear Tile',
};

export const CONCEPTS: Record<ConceptId, ConceptEntry> = {
  chinampa: {
    id: 'chinampa',
    title: 'Chinampa (Floating Garden)',
    category: 'Sustainable Agriculture',
    plainLanguage:
      'A chinampa is a man-made garden island built in shallow lake water. Builders weave sturdy reed fences, layer fertile lake mud inside, and plant slender Ahuejote willow trees along the edges so their roots lock the soil firmly in place.',
    realWorldConnection:
      'Modern engineers compare chinampas to hydroponics and agroforestry: plant roots drink water continuously from below while trees prevent erosion and shelter crops.',
    gameRule:
      'Build on shallow lake tiles. Base yield is 8 Food, plus +4 Food when beside a connected Canoe Canal and +2 for each extra adjacent canal. Watch out: eastern saltwater drops yield to 0!',
  },
  canal: {
    id: 'canal',
    title: 'Canoe Canal Network',
    category: 'Waterways & Logistics',
    plainLanguage:
      'Canals are clear turquoise water channels dug between garden islands. They circulate fresh water around crop roots and act like liquid streets for wooden dugout canoes.',
    realWorldConnection:
      'Today, irrigation canals feed farmland worldwide and urban waterway networks move heavy cargo using far less energy than trucks on highways.',
    gameRule:
      'Connect Canoe Canals from the Central Island Plaza to your Chinampas. Connected Chinampas get a big harvest bonus and launch trading canoes that deliver food to the city!',
  },
  aqueduct: {
    id: 'aqueduct',
    title: 'Highland Freshwater Aqueduct',
    category: 'Municipal Water Supply',
    plainLanguage:
      'Because Lake Texcoco was shallow and partly salty, planners built raised limestone water channels from clean mountain springs on the western shore straight into the island city.',
    realWorldConnection:
      'Modern cities still rely on gravity-fed aqueducts and water mains to bring clean drinking water from distant reservoirs and aquifers into homes.',
    gameRule:
      'Build a chain of Aqueduct tiles starting from the sparkling western Highland Springs (left edge) to the Central Island Plaza. Boosts Freshwater Supply past 75% and refreshes nearby tiles!',
  },
  dike: {
    id: 'dike',
    title: 'Great Saltwater Dike',
    category: 'Flood & Salinity Control',
    plainLanguage:
      'Lake Texcoco had freshwater springs in the west and salty brackish water in the east. Planners engineered a massive stone-and-earth barrier with wooden sluice gates across the lake to separate the two waters.',
    realWorldConnection:
      'This works just like modern levees, storm-surge barriers, and sea walls (such as the Netherlands Delta Works) that protect coastal cities from salty ocean tides and hurricane floods.',
    gameRule:
      'Place Saltwater Dikes along the golden eastern boundary line (column 10). Sealing this wall blocks saltwater from ruining your crops and shields the city during Rainy Season Flood Surges!',
  },
  causeway: {
    id: 'causeway',
    title: 'Removable Causeway & Drawbridge',
    category: 'Resilient Transportation',
    plainLanguage:
      'A causeway is a raised stone road across shallow water connecting an island to the mainland. Engineers built removable wooden timber bridges into the road so canoes could glide underneath and floodwaters could escape.',
    realWorldConnection:
      'Modern civil engineers build bascule drawbridges and elevated flood-resilient causeways so roads do not act like accidental dams during heavy storms.',
    gameRule:
      'Link the western Mainland Shore (left edge) to the Central Island Plaza. Grants +25 Jade per season from mainland trade, lets canoes pass through, and adds +15% Flood Guard drainage!',
  },
  flood_surge: {
    id: 'flood_surge',
    title: 'Rainy Season & Flood Surge',
    category: 'Hydrology & Basin Flooding',
    plainLanguage:
      'Lake Texcoco sits inside a closed mountain valley with no outlet to the ocean. During heavy summer rains, runoff pours down the mountains and pushes salty eastern waves toward the island.',
    realWorldConnection:
      'Hydrologists study closed-basin lakes and urban floodplains today to design stormwater channels, retention basins, and levees that absorb seasonal storm surges.',
    gameRule:
      'Every 3rd season brings a Rainy Season Flood Surge! Keep Flood Guard at 70%+ using Saltwater Dikes and Removable Causeways so the surge is safely deflected.',
  },
  salinization: {
    id: 'salinization',
    title: 'Soil Salinization',
    category: 'Soil Science',
    plainLanguage:
      'When salty brackish water soaks into garden soil, dissolved salt crystals pull moisture away from plant roots. Even with plenty of water around, crops cannot drink and wither away.',
    realWorldConnection:
      'Farmers in dry and coastal regions today use freshwater flushing, drainage canals, and salt barriers to prevent soil salinization from ruining farmland.',
    gameRule:
      'Any Chinampa touched by eastern brackish water shows a SALT warning and produces 0 Food. Seal the eastern boundary with Saltwater Dikes or buffer it with Aqueduct freshwater!',
  },
};

export const TUTORIAL_STEPS: TutorialStepDef[] = [
  {
    id: 0,
    title: 'Welcome, Chief Hydraulic Planner!',
    body: 'Tenochtitlan sits on an island in Lake Texcoco. Your mission: feed 220 citizens, pipe clean spring water from the west, and protect the city from eastern saltwater floods.',
    hint: 'Click Continue to begin building your first floating garden.',
    manualContinue: true,
  },
  {
    id: 1,
    title: 'Step 1: Plant a Chinampa Garden',
    body: 'Chinampas are fertile floating gardens anchored by willow trees. Select "Chinampa" below and tap a glowing shallow lake tile near the starter canal (next to the central plaza).',
    hint: 'Place 1 Chinampa on the shallow lake.',
    highlightTool: 'chinampa',
  },
  {
    id: 2,
    title: 'Step 2: Carve a Canoe Canal',
    body: 'Canals irrigate your crops and let dugout canoes carry maize to the city! Select "Canoe Canal" and tap a shallow tile touching both your Chinampa and the city or starter canal.',
    hint: 'Connect your Chinampa to the city with a Canoe Canal.',
    highlightTool: 'canal',
  },
  {
    id: 3,
    title: 'Step 3: Run Your First Season',
    body: 'Great work! Now press "Next Season" to harvest your Chinampas, earn Jade budget, and watch your population grow. Keep an eye on the eastern salty water before Season 3!',
    hint: 'Press the Next Season button on the bottom right.',
    highlightSeasonBtn: true,
  },
];
