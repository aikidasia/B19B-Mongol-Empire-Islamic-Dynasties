import { EduTopic, EduTopicId } from '../types';

export const EDU_TOPICS: Record<EduTopicId, EduTopic> = {
  trajectory: {
    id: 'trajectory',
    shortLabel: 'Trajectory',
    title: 'Parabolic Trajectory & Gravity',
    body: 'Every iron cannonball follows a curved path called a parabola. Raising the barrel trades forward speed for height, while gravity pulls the ball downward at a steady rate. Headwinds push back against the ball in midair!',
    realWorld:
      'A 45° launch angle gives the maximum horizontal range on flat ground in still air. Engineers, athletes, and rocket scientists use the exact same gravity-and-angle math to predict where thrown or launched objects will land.',
  },
  corning: {
    id: 'corning',
    shortLabel: 'Powder Corning',
    title: 'Gunpowder Corning (Powder Charge)',
    body: 'Early gunpowder was a dusty meal that clumped in damp weather and burned unevenly. "Corning" pressed damp powder into uniform little grains (corns) so air gaps let fire race through the charge reliably. Too little powder drops your ball short in the mud; over 90% adds barrel heat scatter.',
    realWorld:
      'Controlling particle size changes how fast a chemical reaction releases energy—a principle still used today in everything from car fuel injectors to dissolving medicine tablets.',
  },
  mud_logistics: {
    id: 'mud_logistics',
    shortLabel: 'Ox-Team & Mud',
    title: 'Wagon Weight, Friction & Siege Tempo',
    body: 'Heavy siege trains traveled on unpaved dirt roads that turned into thick mud after rain. Packing extra cannonballs and gabions increases total mass, sinking the wooden wheels deeper and tiring the ox team.',
    realWorld:
      'Modern supply chains face the same physics trade-off: heavier cargo increases rolling resistance and fuel use, so logistics planners calculate the exact payload needed to stay on schedule.',
  },
  gabions: {
    id: 'gabions',
    shortLabel: 'Gabions',
    title: 'Gabion Earthworks',
    body: 'A gabion is a large woven wicker basket carried empty by wagon and then packed tight with dirt and stones right on the battlefield. Unlike brittle stone, soft packed earth absorbs the shock of incoming cannonballs.',
    realWorld:
      'Civil engineers still use wire-mesh gabions filled with rocks today to reinforce highway embankments, prevent river flooding, and stabilize hillsides against landslides!',
  },
  reposition: {
    id: 'reposition',
    shortLabel: 'Reposition',
    title: 'Counter-Battery Repositioning',
    body: 'Once enemy gunners spot your muzzle smoke, they dial in your exact range. Shifting your wheeled bombard carriage forward or backward along the trench breaks their aim so their return shot lands harmlessly in empty mud.',
    realWorld:
      'Wheeled gun carriages transformed artillery from immobile siege monsters into agile field units—a major leap in mechanical leverage and mobility.',
  },
  smoke: {
    id: 'smoke',
    shortLabel: 'Smoke Screen',
    title: 'Smoke Screens & Concealment',
    body: 'Burning damp straw, lime, and pitch creates a thick wall of drifting smoke in front of your battery. Without a clear line of sight to observe where their shots land, enemy gunners cannot correct their aim.',
    realWorld:
      'Accurate aiming requires visual feedback (observing and correcting errors). Blocking observation breaks that feedback loop—the same reason fog makes navigation difficult without radar.',
  },
};

export const EDU_TOPIC_ORDER: EduTopicId[] = [
  'trajectory',
  'corning',
  'mud_logistics',
  'gabions',
  'reposition',
  'smoke',
];
