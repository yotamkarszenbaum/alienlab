// Version 2.3: activities fitted to each age group, added to every station.
//
// Level 1 (ages 6–7): listening-only sound games, the stage before letters
//   (the Ministry of Education's "Enjoy English" for pre-school to 2nd grade is
//   oral; its "Building Blocks" literacy programme starts with rhymes and sounds).
// Level 2 (ages 8–9): letters and sounds — word families (_AT: CAT, HAT, BAT)
//   and short vowels (P_N), then sentence building in every station.
// Level 3 (ages 10–12): letter pairs (SH, CH, EE, AI, OO), a short story with
//   questions in every station, grammar items (CAN, HAS, ARE, LIKE) and
//   missions asked as phrases (TWO BLUE BIRDS), not single words.
// Version 2.4 adds the same activities for the toys, body and house stations.
import { item, items, placed } from './items';
import type { FillDef, MissionStepDef, PhonicsRoundDef, ReadQuestionDef, SoundRoundDef, StepDef } from '../engine/types';

// ------------------------------- level 1: sounds ------------------------------

const rh = (id: string, ref: string, answer: string, others: [string, string]): SoundRoundDef => ({ id, kind: 'rhyme', ref, answer, others });
const st = (id: string, ref: string, answer: string, others: [string, string]): SoundRoundDef => ({ id, kind: 'starts', ref, answer, others });

export const SOUNDS: Record<string, SoundRoundDef[]> = {
  earth: [rh('s1', 'cat', 'hat', ['dog', 'apple']), st('s2', 'ball', 'box', ['cat', 'apple']), st('s3', 'cat', 'cup', ['dog', 'ball']), rh('s4', 'car', 'star', ['apple', 'dog'])],
  colors: [rh('s1', 'dog', 'frog', ['cat', 'ball']), st('s2', 'cup', 'car', ['dog', 'apple']), st('s3', 'ball', 'bird', ['cat', 'dog']), rh('s4', 'box', 'socks', ['ball', 'apple'])],
  lab: [st('s1', 'key', 'cat', ['door', 'ball']), st('s2', 'door', 'dog', ['key', 'apple']), rh('s3', 'star', 'car', ['key', 'box']), st('s4', 'box', 'ball', ['key', 'door'])],
  animals: [rh('s1', 'frog', 'dog', ['fish', 'bird']), st('s2', 'fish', 'frog', ['bird', 'cow']), st('s3', 'bird', 'ball', ['fish', 'cow']), st('s4', 'cow', 'cat', ['fish', 'frog'])],
  food: [st('s1', 'banana', 'ball', ['milk', 'egg']), st('s2', 'milk', 'monkey', ['bread', 'egg']), st('s3', 'egg', 'elephant', ['banana', 'milk']), st('s4', 'bread', 'bird', ['milk', 'egg'])],
  clothes: [st('s1', 'shirt', 'shoes', ['sun', 'rain']), st('s2', 'sun', 'socks', ['shirt', 'rain']), rh('s3', 'socks', 'box', ['sun', 'shirt']), st('s4', 'rain', 'rabbit', ['sun', 'shoes'])],
  school: [st('s1', 'book', 'bag', ['pen', 'chair']), st('s2', 'pen', 'pizza', ['book', 'chair']), st('s3', 'chair', 'cheese', ['shoes', 'bag']), rh('s4', 'star', 'car', ['book', 'pen'])],
  toys: [st('s1', 'doll', 'dog', ['kite', 'robot']), st('s2', 'kite', 'cat', ['drum', 'ball']), st('s3', 'robot', 'rain', ['doll', 'bird']), st('s4', 'ball', 'balloon', ['kite', 'doll'])],
  body: [rh('s1', 'head', 'bread', ['hand', 'nose']), st('s2', 'hand', 'hat', ['eye', 'nose']), st('s3', 'milk', 'mouth', ['nose', 'hand']), st('s4', 'fish', 'foot', ['nose', 'head'])],
  house: [st('s1', 'bed', 'ball', ['lamp', 'sofa']), st('s2', 'lamp', 'lion', ['bed', 'window']), st('s3', 'sofa', 'sun', ['bed', 'lamp']), st('s4', 'window', 'water', ['sofa', 'lamp'])],
};

// --------------------------- levels 2–3: letters --------------------------------

type P = Omit<PhonicsRoundDef, 'id'>;
const l2 = (p: P): P => ({ ...p, minLevel: 2, maxLevel: 2 });
const l3 = (p: P): P => ({ ...p, minLevel: 3 });
const rounds = (ps: P[]): PhonicsRoundDef[] => ps.map((p, i) => ({ id: `p${i + 1}`, ...p }));

export const PHONICS: Record<string, PhonicsRoundDef[]> = {
  earth: rounds([
    l2({ word: 'CAT', gap: [0, 1], options: ['C', 'H', 'B'], wordId: 'cat', family: ['CAT', 'HAT', 'BAT'] }),
    l2({ word: 'DOG', gap: [0, 1], options: ['D', 'L', 'F'], wordId: 'dog', family: ['DOG', 'LOG', 'FOG'] }),
    l2({ word: 'HAT', gap: [1, 1], options: ['A', 'I', 'U'], wordId: 'hat' }),
    l2({ word: 'CAR', gap: [2, 1], options: ['R', 'T', 'N'], wordId: 'car' }),
    l3({ word: 'BALL', gap: [1, 1], options: ['A', 'E', 'I'], wordId: 'ball', family: ['BALL', 'TALL', 'WALL'] }),
    l3({ word: 'APPLE', gap: [3, 2], options: ['LE', 'EL', 'AL'], wordId: 'apple' }),
    l3({ word: 'CUP', gap: [0, 1], options: ['C', 'P', 'S'], wordId: 'cup', family: ['CUP', 'PUP'] }),
    l3({ word: 'CAR', gap: [1, 2], options: ['AR', 'OR', 'ER'], wordId: 'car', family: ['CAR', 'STAR', 'FAR'] }),
  ]),
  colors: rounds([
    l2({ word: 'RED', gap: [0, 1], options: ['R', 'B', 'T'], wordId: 'red', family: ['RED', 'BED', 'TED'] }),
    l2({ word: 'RED', gap: [1, 1], options: ['E', 'I', 'O'], wordId: 'red' }),
    l2({ word: 'BIG', gap: [0, 1], options: ['B', 'P', 'D'], wordId: 'big', family: ['BIG', 'PIG', 'DIG'] }),
    l2({ word: 'BIG', gap: [1, 1], options: ['I', 'A', 'U'], wordId: 'big' }),
    l3({ word: 'GREEN', gap: [2, 2], options: ['EE', 'AI', 'OO'], wordId: 'green', family: ['GREEN', 'SEEN', 'QUEEN'] }),
    l3({ word: 'THREE', gap: [0, 2], options: ['TH', 'SH', 'CH'], wordId: 'three' }),
    l3({ word: 'YELLOW', gap: [4, 2], options: ['OW', 'AW', 'EW'], wordId: 'yellow', family: ['YELLOW', 'SNOW', 'SLOW'] }),
    l3({ word: 'SMALL', gap: [2, 1], options: ['A', 'E', 'I'], wordId: 'small', family: ['SMALL', 'BALL', 'TALL'] }),
  ]),
  lab: rounds([
    l2({ word: 'BOX', gap: [0, 1], options: ['B', 'F', 'S'], wordId: 'box', family: ['BOX', 'FOX'] }),
    l2({ word: 'BOX', gap: [1, 1], options: ['O', 'I', 'A'], wordId: 'box' }),
    l2({ word: 'STAR', gap: [0, 2], options: ['ST', 'SP', 'SC'], wordId: 'star' }),
    l3({ word: 'TABLE', gap: [3, 2], options: ['LE', 'EL', 'AL'], wordId: 'table' }),
    l3({ word: 'KEY', gap: [1, 2], options: ['EY', 'AY', 'OY'], wordId: 'key' }),
    l3({ word: 'UNDER', gap: [3, 2], options: ['ER', 'OR', 'AR'], wordId: 'under' }),
    l3({ word: 'CLOSE', gap: [4, 1], options: ['E', 'A', 'Y'], wordId: 'close', family: ['CLOSE', 'NOSE', 'ROSE'] }),
  ]),
  animals: rounds([
    l2({ word: 'FROG', gap: [2, 1], options: ['O', 'I', 'A'], wordId: 'frog', family: ['FROG', 'DOG', 'LOG'] }),
    l2({ word: 'COW', gap: [0, 1], options: ['C', 'H', 'N'], wordId: 'cow', family: ['COW', 'HOW', 'NOW'] }),
    l2({ word: 'FISH', gap: [1, 1], options: ['I', 'A', 'U'], wordId: 'fish' }),
    l2({ word: 'CAT', gap: [1, 1], options: ['A', 'U', 'O'], wordId: 'cat' }),
    l3({ word: 'FISH', gap: [2, 2], options: ['SH', 'CH', 'TH'], wordId: 'fish', family: ['FISH', 'DISH', 'WISH'] }),
    l3({ word: 'BIRD', gap: [1, 2], options: ['IR', 'AR', 'OR'], wordId: 'bird' }),
    l3({ word: 'MONKEY', gap: [4, 2], options: ['EY', 'AY', 'OY'], wordId: 'monkey' }),
    l3({ word: 'RABBIT', gap: [2, 2], options: ['BB', 'PP', 'DD'], wordId: 'rabbit' }),
  ]),
  food: rounds([
    l2({ word: 'EGG', gap: [0, 1], options: ['E', 'A', 'U'], wordId: 'egg' }),
    l2({ word: 'MILK', gap: [1, 1], options: ['I', 'E', 'A'], wordId: 'milk' }),
    l2({ word: 'JAM', gap: [1, 1], options: ['A', 'I', 'U'], he: 'ריבה', family: ['JAM', 'HAM', 'RAM'] }),
    l2({ word: 'NUT', gap: [0, 1], options: ['N', 'C', 'H'], he: 'אגוז', family: ['NUT', 'CUT', 'HUT'] }),
    l3({ word: 'CAKE', gap: [3, 1], options: ['E', 'A', 'Y'], wordId: 'cake', family: ['CAKE', 'BAKE', 'LAKE'] }),
    l3({ word: 'CHEESE', gap: [0, 2], options: ['CH', 'SH', 'TH'], wordId: 'cheese', family: ['CHEESE', 'CHAIR', 'CHIN'] }),
    l3({ word: 'BREAD', gap: [2, 2], options: ['EA', 'EE', 'AI'], wordId: 'bread' }),
    l3({ word: 'WATER', gap: [3, 2], options: ['ER', 'AR', 'OR'], wordId: 'water' }),
  ]),
  clothes: rounds([
    l2({ word: 'SUN', gap: [0, 1], options: ['S', 'F', 'R'], wordId: 'sun', family: ['SUN', 'FUN', 'RUN'] }),
    l2({ word: 'SUN', gap: [1, 1], options: ['U', 'I', 'A'], wordId: 'sun' }),
    l2({ word: 'HAT', gap: [0, 1], options: ['H', 'C', 'M'], wordId: 'hat', family: ['HAT', 'CAT', 'MAT'] }),
    l2({ word: 'DRESS', gap: [2, 1], options: ['E', 'I', 'O'], wordId: 'dress' }),
    l3({ word: 'SHIRT', gap: [0, 2], options: ['SH', 'CH', 'TH'], wordId: 'shirt', family: ['SHIRT', 'SHOES', 'SHIP'] }),
    l3({ word: 'RAIN', gap: [1, 2], options: ['AI', 'EE', 'OO'], wordId: 'rain', family: ['RAIN', 'TRAIN', 'PAIN'] }),
    l3({ word: 'COAT', gap: [1, 2], options: ['OA', 'EE', 'AI'], wordId: 'coat', family: ['COAT', 'BOAT', 'GOAT'] }),
    l3({ word: 'SNOW', gap: [2, 2], options: ['OW', 'AW', 'EW'], wordId: 'snow', family: ['SNOW', 'SLOW', 'GROW'] }),
  ]),
  school: rounds([
    l2({ word: 'PEN', gap: [0, 1], options: ['P', 'T', 'H'], wordId: 'pen', family: ['PEN', 'TEN', 'HEN'] }),
    l2({ word: 'PEN', gap: [1, 1], options: ['E', 'I', 'A'], wordId: 'pen' }),
    l2({ word: 'BAG', gap: [0, 1], options: ['B', 'T', 'R'], wordId: 'bag', family: ['BAG', 'TAG', 'RAG'] }),
    l2({ word: 'BAG', gap: [1, 1], options: ['A', 'I', 'U'], wordId: 'bag' }),
    l3({ word: 'CHAIR', gap: [0, 2], options: ['CH', 'SH', 'TH'], wordId: 'chair' }),
    l3({ word: 'BOOK', gap: [1, 2], options: ['OO', 'EE', 'OA'], wordId: 'book', family: ['BOOK', 'LOOK', 'COOK'] }),
    l3({ word: 'CLOCK', gap: [0, 2], options: ['CL', 'BL', 'FL'], wordId: 'clock', family: ['CLOCK', 'BLOCK', 'FLOCK'] }),
    l3({ word: 'RULER', gap: [3, 2], options: ['ER', 'AR', 'OR'], wordId: 'ruler' }),
  ]),
  toys: rounds([
    l2({ word: 'BUS', gap: [1, 1], options: ['U', 'A', 'O'], wordId: 'bus' }),
    l2({ word: 'TOP', gap: [0, 1], options: ['T', 'H', 'M'], he: 'סביבון', family: ['TOP', 'HOP', 'MOP'] }),
    l2({ word: 'DOLL', gap: [0, 1], options: ['D', 'B', 'T'], wordId: 'doll' }),
    l2({ word: 'DRUM', gap: [2, 1], options: ['U', 'A', 'I'], wordId: 'drum' }),
    l3({ word: 'KITE', gap: [3, 1], options: ['E', 'A', 'Y'], wordId: 'kite', family: ['KITE', 'BIKE', 'LIKE'] }),
    l3({ word: 'BALLOON', gap: [4, 2], options: ['OO', 'EE', 'AI'], wordId: 'balloon', family: ['BALLOON', 'MOON', 'SPOON'] }),
    l3({ word: 'DRUM', gap: [0, 2], options: ['DR', 'TR', 'CR'], wordId: 'drum', family: ['DRUM', 'DRESS', 'DRINK'] }),
    l3({ word: 'PUZZLE', gap: [2, 2], options: ['ZZ', 'SS', 'TT'], wordId: 'puzzle' }),
  ]),
  body: rounds([
    l2({ word: 'HAND', gap: [1, 1], options: ['A', 'E', 'I'], wordId: 'hand' }),
    l2({ word: 'LEG', gap: [0, 1], options: ['L', 'P', 'B'], wordId: 'leg', family: ['LEG', 'PEG', 'BEG'] }),
    l2({ word: 'NOSE', gap: [0, 1], options: ['N', 'R', 'H'], wordId: 'nose', family: ['NOSE', 'ROSE', 'HOSE'] }),
    l2({ word: 'HEAD', gap: [0, 1], options: ['H', 'R', 'B'], wordId: 'head', family: ['HEAD', 'READ', 'BREAD'] }),
    l3({ word: 'MOUTH', gap: [3, 2], options: ['TH', 'SH', 'CH'], wordId: 'mouth' }),
    l3({ word: 'FOOT', gap: [1, 2], options: ['OO', 'EE', 'OA'], wordId: 'foot', family: ['FOOT', 'BOOK', 'LOOK'] }),
    l3({ word: 'EAR', gap: [0, 2], options: ['EA', 'EE', 'AI'], wordId: 'ear', family: ['EAR', 'HEAR', 'NEAR'] }),
    l3({ word: 'HEAD', gap: [1, 2], options: ['EA', 'EE', 'OO'], wordId: 'head', family: ['HEAD', 'BREAD'] }),
  ]),
  house: rounds([
    l2({ word: 'BED', gap: [0, 1], options: ['B', 'R', 'F'], wordId: 'bed', family: ['BED', 'RED', 'FED'] }),
    l2({ word: 'BED', gap: [1, 1], options: ['E', 'A', 'I'], wordId: 'bed' }),
    l2({ word: 'RUG', gap: [0, 1], options: ['R', 'B', 'M'], wordId: 'rug', family: ['RUG', 'BUG', 'MUG'] }),
    l2({ word: 'LAMP', gap: [1, 1], options: ['A', 'U', 'I'], wordId: 'lamp' }),
    l3({ word: 'BATH', gap: [2, 2], options: ['TH', 'SH', 'CH'], wordId: 'bath', family: ['BATH', 'MATH', 'PATH'] }),
    l3({ word: 'WINDOW', gap: [4, 2], options: ['OW', 'AW', 'EW'], wordId: 'window', family: ['WINDOW', 'SNOW', 'YELLOW'] }),
    l3({ word: 'PILLOW', gap: [2, 2], options: ['LL', 'TT', 'DD'], wordId: 'pillow' }),
    l3({ word: 'MIRROR', gap: [4, 2], options: ['OR', 'ER', 'AR'], wordId: 'mirror' }),
  ]),
};

// ------------------- level 2–3: sentence building in every station -------------------

export const BUILDS: Record<string, StepDef & { type: 'build' }> = {
  animals: {
    id: 'animals-build',
    type: 'build',
    minLevel: 2,
    sentences: [
      { id: 'b1', tokens: ['BLUE', 'BIRD'], extraTokens: ['RED'], hebrew: 'ציפור כחולה', wordIds: ['blue', 'bird'], picture: item('bird', 'blue'), tipHe: 'באנגלית הצבע בא לפני הדבר: קודם "כחולה", ואחר כך "ציפור".' },
      { id: 'b2', tokens: ['BIG', 'COW'], extraTokens: ['SMALL'], hebrew: 'פרה גדולה', wordIds: ['big', 'cow'], picture: item('cow', 'white', 'big'), tipHe: 'באנגלית הגודל בא לפני הדבר: קודם "גדולה", ואחר כך "פרה".' },
      { id: 'b3', minLevel: 3, tokens: ['TWO', 'GREEN', 'FROGS'], extraTokens: ['THREE'], hebrew: 'שתי צפרדעים ירוקות', wordIds: ['two', 'green', 'frog'], picture: items(2, 'frog', 'green'), tipHe: 'מספר ← צבע ← חיה. כשיש שתיים מוסיפים S: FROGS.' },
      { id: 'b4', minLevel: 3, tokens: ['THE', 'MONKEY', 'IS', 'ON', 'THE', 'TABLE'], extraTokens: ['UNDER'], hebrew: 'הקוף על השולחן', wordIds: ['monkey', 'on', 'table'], picture: placed('monkey', 'brown', 'on'), tipHe: 'מי? (THE MONKEY) ← IS ← איפה? (ON THE TABLE).' },
    ],
  },
  food: {
    id: 'food-build',
    type: 'build',
    minLevel: 2,
    sentences: [
      { id: 'b1', tokens: ['YELLOW', 'BANANA'], extraTokens: ['GREEN'], hebrew: 'בננה צהובה', wordIds: ['yellow', 'banana'], picture: item('banana', 'yellow'), tipHe: 'באנגלית הצבע בא לפני הדבר: קודם "צהובה", ואחר כך "בננה".' },
      { id: 'b2', tokens: ['BIG', 'CAKE'], extraTokens: ['SMALL'], hebrew: 'עוגה גדולה', wordIds: ['big', 'cake'], picture: item('cake', 'purple', 'big'), tipHe: 'באנגלית הגודל בא לפני הדבר: קודם "גדולה", ואחר כך "עוגה".' },
      { id: 'b3', minLevel: 3, tokens: ['THERE', 'ARE', 'THREE', 'EGGS', 'IN', 'THE', 'BOX'], extraTokens: ['IS'], hebrew: 'יש שלוש ביצים בקופסה', wordIds: ['three', 'egg', 'in', 'box'], picture: items(3, 'egg', 'white', { rel: { pos: 'in', ref: 'box' } }), tipHe: 'THERE ARE (כי יש שלוש) ← כמה ומה (THREE EGGS) ← איפה (IN THE BOX).' },
      { id: 'b4', minLevel: 3, tokens: ['THE', 'PIZZA', 'IS', 'ON', 'THE', 'TABLE'], extraTokens: ['UNDER'], hebrew: 'הפיצה על השולחן', wordIds: ['pizza', 'on', 'table'], picture: placed('pizza', 'orange', 'on'), tipHe: 'מה? (THE PIZZA) ← IS ← איפה? (ON THE TABLE).' },
    ],
  },
  clothes: {
    id: 'clothes-build',
    type: 'build',
    minLevel: 2,
    sentences: [
      { id: 'b1', tokens: ['RED', 'SHIRT'], extraTokens: ['BLUE'], hebrew: 'חולצה אדומה', wordIds: ['red', 'shirt'], picture: item('shirt', 'red'), tipHe: 'באנגלית הצבע בא לפני הדבר: קודם "אדומה", ואחר כך "חולצה".' },
      { id: 'b2', tokens: ['BIG', 'COAT'], extraTokens: ['SMALL'], hebrew: 'מעיל גדול', wordIds: ['big', 'coat'], picture: item('coat', 'blue', 'big'), tipHe: 'באנגלית הגודל בא לפני הדבר: קודם "גדול", ואחר כך "מעיל".' },
      { id: 'b3', minLevel: 3, tokens: ['A', 'BIG', 'YELLOW', 'DRESS'], extraTokens: ['SMALL'], hebrew: 'שמלה צהובה גדולה', wordIds: ['big', 'yellow', 'dress'], picture: item('dress', 'yellow', 'big'), tipHe: 'קודם הגודל, אחר כך הצבע, ובסוף הדבר: גדולה ← צהובה ← שמלה.' },
      { id: 'b4', minLevel: 3, tokens: ['THE', 'SHOES', 'ARE', 'UNDER', 'THE', 'TABLE'], extraTokens: ['IS'], hebrew: 'הנעליים מתחת לשולחן', wordIds: ['shoes', 'under', 'table'], picture: placed('shoes', 'brown', 'under'), tipHe: 'SHOES זה רבים (שתי נעליים), לכן ARE ולא IS.' },
    ],
  },
  school: {
    id: 'school-build',
    type: 'build',
    minLevel: 2,
    sentences: [
      { id: 'b1', tokens: ['GREEN', 'BOOK'], extraTokens: ['RED'], hebrew: 'ספר ירוק', wordIds: ['green', 'book'], picture: item('book', 'green'), tipHe: 'באנגלית הצבע בא לפני הדבר: קודם "ירוק", ואחר כך "ספר".' },
      { id: 'b2', tokens: ['SMALL', 'BAG'], extraTokens: ['BIG'], hebrew: 'תיק קטן', wordIds: ['small', 'bag'], picture: item('bag', 'purple', 'small'), tipHe: 'באנגלית הגודל בא לפני הדבר: קודם "קטן", ואחר כך "תיק".' },
      { id: 'b3', minLevel: 3, tokens: ['TWO', 'YELLOW', 'PENCILS'], extraTokens: ['THREE'], hebrew: 'שני עפרונות צהובים', wordIds: ['two', 'yellow', 'pencil'], picture: items(2, 'pencil', 'yellow'), tipHe: 'מספר ← צבע ← דבר. ברבים מוסיפים S: PENCILS.' },
      { id: 'b4', minLevel: 3, tokens: ['THE', 'PEN', 'IS', 'IN', 'THE', 'BOX'], extraTokens: ['ON'], hebrew: 'העט בתוך הקופסה', wordIds: ['pen', 'in', 'box'], picture: placed('pen', 'blue', 'in'), tipHe: 'מה? (THE PEN) ← IS ← איפה? (IN THE BOX).' },
    ],
  },
  toys: {
    id: 'toys-build',
    type: 'build',
    minLevel: 2,
    sentences: [
      { id: 'b1', tokens: ['RED', 'KITE'], extraTokens: ['BLUE'], hebrew: 'עפיפון אדום', wordIds: ['red', 'kite'], picture: item('kite', 'red'), tipHe: 'באנגלית הצבע בא לפני הדבר: קודם "אדום", ואחר כך "עפיפון".' },
      { id: 'b2', tokens: ['BIG', 'ROBOT'], extraTokens: ['SMALL'], hebrew: 'רובוט גדול', wordIds: ['big', 'robot'], picture: item('robot', 'gray', 'big'), tipHe: 'באנגלית הגודל בא לפני הדבר: קודם "גדול", ואחר כך "רובוט".' },
      { id: 'b3', minLevel: 3, tokens: ['THREE', 'YELLOW', 'BALLOONS'], extraTokens: ['TWO'], hebrew: 'שלושה בלונים צהובים', wordIds: ['three', 'yellow', 'balloon'], picture: items(3, 'balloon', 'yellow'), tipHe: 'מספר ← צבע ← דבר. ברבים מוסיפים S: BALLOONS.' },
      { id: 'b4', minLevel: 3, tokens: ['THE', 'DOLL', 'IS', 'IN', 'THE', 'BOX'], extraTokens: ['ON'], hebrew: 'הבובה בתוך הקופסה', wordIds: ['doll', 'in', 'box'], picture: placed('doll', 'red', 'in'), tipHe: 'מה? (THE DOLL) ← IS ← איפה? (IN THE BOX).' },
    ],
  },
  body: {
    id: 'body-build',
    type: 'build',
    minLevel: 2,
    sentences: [
      { id: 'b1', tokens: ['BIG', 'HEAD'], extraTokens: ['SMALL'], hebrew: 'ראש גדול', wordIds: ['big', 'head'], picture: item('head', 'orange', 'big'), tipHe: 'באנגלית הגודל בא לפני הדבר: קודם "גדול", ואחר כך "ראש".' },
      { id: 'b2', tokens: ['SMALL', 'NOSE'], extraTokens: ['BIG'], hebrew: 'אף קטן', wordIds: ['small', 'nose'], picture: item('nose', 'orange', 'small'), tipHe: 'באנגלית הגודל בא לפני הדבר: קודם "קטן", ואחר כך "אף".' },
      { id: 'b3', minLevel: 3, tokens: ['I', 'HAVE', 'TWO', 'HANDS'], extraTokens: ['HAS'], hebrew: 'יש לי שתי ידיים', wordIds: ['two', 'hand'], picture: items(2, 'hand', 'orange'), tipHe: 'אחרי I אומרים HAVE. ברבים מוסיפים S: HANDS.' },
      { id: 'b4', minLevel: 3, tokens: ['THE', 'MOUTH', 'IS', 'BIG'], extraTokens: ['ARE'], hebrew: 'הפה גדול', wordIds: ['mouth', 'big'], picture: item('mouth', 'orange', 'big'), tipHe: 'מה? (THE MOUTH) ← IS ← איך הוא? (BIG). פה אחד, לכן IS ולא ARE.' },
    ],
  },
  house: {
    id: 'house-build',
    type: 'build',
    minLevel: 2,
    sentences: [
      { id: 'b1', tokens: ['BLUE', 'BED'], extraTokens: ['RED'], hebrew: 'מיטה כחולה', wordIds: ['blue', 'bed'], picture: item('bed', 'blue'), tipHe: 'באנגלית הצבע בא לפני הדבר: קודם "כחולה", ואחר כך "מיטה".' },
      { id: 'b2', tokens: ['BIG', 'SOFA'], extraTokens: ['SMALL'], hebrew: 'ספה גדולה', wordIds: ['big', 'sofa'], picture: item('sofa', 'red', 'big'), tipHe: 'באנגלית הגודל בא לפני הדבר: קודם "גדולה", ואחר כך "ספה".' },
      { id: 'b3', minLevel: 3, tokens: ['TWO', 'RED', 'PILLOWS'], extraTokens: ['THREE'], hebrew: 'שתי כריות אדומות', wordIds: ['two', 'red', 'pillow'], picture: items(2, 'pillow', 'red'), tipHe: 'מספר ← צבע ← דבר. ברבים מוסיפים S: PILLOWS.' },
      { id: 'b4', minLevel: 3, tokens: ['THE', 'LAMP', 'IS', 'ON', 'THE', 'TABLE'], extraTokens: ['UNDER'], hebrew: 'המנורה על השולחן', wordIds: ['lamp', 'on', 'table'], picture: placed('lamp', 'yellow', 'on'), tipHe: 'מה? (THE LAMP) ← IS ← איפה? (ON THE TABLE).' },
    ],
  },
};

// --------------------------- level 3: a story per station ---------------------------

type Story = { titleHe: string; lines: string[]; questions: ReadQuestionDef[] };
const q = (id: string, promptHe: string, line: number, answer: ReadQuestionDef['answer'], distractors: ReadQuestionDef['distractors'], wordIds: string[]): ReadQuestionDef => ({ id, promptHe, line, answer, distractors, wordIds });
const inBox = (n: 2 | 3, kind: Parameters<typeof items>[1], color: Parameters<typeof items>[2]) => items(n, kind, color, { rel: { pos: 'in', ref: 'box' } });
const onTable = (n: 2 | 3, kind: Parameters<typeof items>[1], color: Parameters<typeof items>[2]) => items(n, kind, color, { rel: { pos: 'on', ref: 'table' } });

export const STORIES: Record<string, Story> = {
  earth: {
    titleHe: 'סיפור: החברים של קוסמו',
    lines: ['HELLO! MY NAME IS KOSMO.', 'I HAVE A DOG. MY DOG HAS A BALL.', 'I HAVE A CAT. MY CAT HAS A HAT!', 'I DRINK FROM A CUP.'],
    questions: [
      q('q1', 'מה יש לכלב של קוסמו?', 1, item('ball', 'red'), [item('hat', 'red'), item('apple', 'red')], ['ball']),
      q('q2', 'מה יש לחתול?', 2, item('hat', 'blue'), [item('ball', 'blue'), item('cup', 'blue')], ['hat']),
      q('q3', 'ממה קוסמו שותה?', 3, item('cup', 'green'), [item('hat', 'green'), item('car', 'green')], ['cup']),
    ],
  },
  colors: {
    titleHe: 'סיפור: הצבעים של קוסמו',
    lines: ['KOSMO HAS THREE BALLS.', 'ONE BALL IS RED. TWO BALLS ARE BLUE.', 'HIS CAR IS BIG AND GREEN.', 'HIS CUP IS SMALL AND YELLOW.'],
    questions: [
      q('q1', 'כמה כדורים כחולים יש לקוסמו?', 1, items(2, 'ball', 'blue'), [items(3, 'ball', 'blue'), items(2, 'ball', 'red'), item('ball', 'blue')], ['two', 'blue', 'ball']),
      q('q2', 'איך נראית המכונית של קוסמו?', 2, item('car', 'green', 'big'), [item('car', 'green', 'small'), item('car', 'red', 'big'), item('cup', 'green', 'big')], ['big', 'green', 'car']),
      q('q3', 'איך נראית הכוס של קוסמו?', 3, item('cup', 'yellow', 'small'), [item('cup', 'yellow', 'big'), item('cup', 'blue', 'small'), item('ball', 'yellow', 'small')], ['small', 'yellow', 'cup']),
    ],
  },
  animals: {
    titleHe: 'סיפור: בוקר בגן החיות',
    lines: ['IT IS MORNING AT THE ZOO.', 'THE MONKEY IS ON THE TABLE.', 'THERE ARE TWO FISH IN THE BOX.', 'THE BIG ELEPHANT CAN SEE A SMALL RABBIT.', 'AND THE BIRD? THE BIRD CAN FLY!'],
    questions: [
      q('q1', 'איפה הקוף?', 1, placed('monkey', 'brown', 'on'), [placed('monkey', 'brown', 'under'), placed('dog', 'brown', 'on')], ['monkey', 'on']),
      q('q2', 'מה יש בקופסה?', 2, inBox(2, 'fish', 'orange'), [inBox(3, 'fish', 'orange'), inBox(2, 'bird', 'blue'), onTable(2, 'fish', 'orange')], ['two', 'fish', 'in']),
      q('q3', 'את מי הפיל רואה?', 3, item('rabbit', 'white', 'small'), [item('rabbit', 'white', 'big'), item('cat', 'white', 'small'), item('elephant', 'gray', 'small')], ['small', 'rabbit']),
    ],
  },
  food: {
    titleHe: 'סיפור: פיקניק על הירח',
    lines: ['KOSMO IS HUNGRY.', 'HE HAS BREAD AND CHEESE.', 'THERE ARE THREE EGGS IN THE BOX.', 'THE CAKE IS ON THE TABLE.', 'KOSMO DRINKS WATER.'],
    questions: [
      q('q1', 'כמה ביצים יש בקופסה?', 2, inBox(3, 'egg', 'white'), [inBox(2, 'egg', 'white'), onTable(3, 'egg', 'white')], ['three', 'egg', 'in']),
      q('q2', 'איפה העוגה?', 3, placed('cake', 'purple', 'on'), [placed('cake', 'purple', 'under'), placed('pizza', 'orange', 'on')], ['cake', 'on']),
      q('q3', 'מה קוסמו שותה?', 4, item('water', 'blue'), [item('milk', 'white'), item('cheese', 'yellow')], ['water']),
    ],
  },
  clothes: {
    titleHe: 'סיפור: מה לובשים היום?',
    lines: ['TODAY THERE IS RAIN AND SNOW.', 'KOSMO HAS A BIG RED COAT.', 'HIS SHOES ARE UNDER THE TABLE.', 'HIS SOCKS ARE IN THE BOX.'],
    questions: [
      q('q1', 'איזה מעיל יש לקוסמו?', 1, item('coat', 'red', 'big'), [item('coat', 'red', 'small'), item('coat', 'blue', 'big'), item('dress', 'red', 'big')], ['big', 'red', 'coat']),
      q('q2', 'איפה הנעליים?', 2, placed('shoes', 'brown', 'under'), [placed('shoes', 'brown', 'on'), placed('socks', 'blue', 'under')], ['shoes', 'under']),
      q('q3', 'איפה הגרביים?', 3, placed('socks', 'blue', 'in'), [placed('socks', 'blue', 'on'), placed('shoes', 'brown', 'in')], ['socks', 'in']),
    ],
  },
  school: {
    titleHe: 'סיפור: יום ראשון בבית הספר',
    lines: ['KOSMO IS AT SCHOOL TODAY.', 'HE HAS A BIG BLUE BAG.', 'THERE ARE THREE PENCILS IN THE BOX.', 'THE RULER IS UNDER THE TABLE.'],
    questions: [
      q('q1', 'איזה תיק יש לקוסמו?', 1, item('bag', 'blue', 'big'), [item('bag', 'blue', 'small'), item('bag', 'red', 'big'), item('book', 'blue', 'big')], ['big', 'blue', 'bag']),
      q('q2', 'כמה עפרונות יש בקופסה?', 2, inBox(3, 'pencil', 'yellow'), [inBox(2, 'pencil', 'yellow'), inBox(3, 'pen', 'blue'), onTable(3, 'pencil', 'yellow')], ['three', 'pencil', 'in']),
      q('q3', 'איפה הסרגל?', 3, placed('ruler', 'yellow', 'under'), [placed('ruler', 'yellow', 'on'), placed('pencil', 'yellow', 'under')], ['ruler', 'under']),
    ],
  },
  toys: {
    titleHe: 'סיפור: יום ההולדת של קוסמו',
    lines: ['HAPPY BIRTHDAY, KOSMO!', 'KOSMO HAS THREE RED BALLOONS.', 'HIS NEW ROBOT IS ON THE TABLE.', 'THE DOLL IS IN THE BOX.', 'AND THE KITE? THE KITE CAN FLY!'],
    questions: [
      q('q1', 'כמה בלונים יש לקוסמו?', 1, items(3, 'balloon', 'red'), [items(2, 'balloon', 'red'), items(3, 'balloon', 'blue'), items(3, 'ball', 'red')], ['three', 'red', 'balloon']),
      q('q2', 'איפה הרובוט?', 2, placed('robot', 'gray', 'on'), [placed('robot', 'gray', 'under'), placed('doll', 'red', 'on')], ['robot', 'on']),
      q('q3', 'מה יש בקופסה?', 3, placed('doll', 'red', 'in'), [placed('doll', 'red', 'on'), placed('drum', 'red', 'in')], ['doll', 'in']),
    ],
  },
  body: {
    titleHe: 'סיפור: החבר הרובוט',
    lines: ['KOSMO HAS A NEW ROBOT FRIEND.', 'THE ROBOT HAS A BIG HEAD.', 'IT HAS TWO EYES AND A SMALL NOSE.', 'IT HAS TWO HANDS. IT CAN SAY HELLO!'],
    questions: [
      q('q1', 'איזה ראש יש לרובוט?', 1, item('head', 'orange', 'big'), [item('head', 'orange', 'small'), item('hand', 'orange', 'big')], ['big', 'head']),
      q('q2', 'איזה אף יש לרובוט?', 2, item('nose', 'orange', 'small'), [item('nose', 'orange', 'big'), item('eye', 'orange', 'small')], ['small', 'nose']),
      q('q3', 'כמה ידיים יש לרובוט?', 3, items(2, 'hand', 'orange'), [item('hand', 'orange'), items(2, 'eye', 'orange'), items(2, 'leg', 'orange')], ['two', 'hand']),
    ],
  },
  house: {
    titleHe: 'סיפור: החדר של קוסמו',
    lines: ['KOSMO HAS A ROOM IN THE SPACESHIP.', 'HIS BED IS BIG AND BLUE.', 'THE LAMP IS ON THE TABLE.', 'HE HAS TWO RED PILLOWS.', 'GOOD NIGHT, KOSMO!'],
    questions: [
      q('q1', 'איזו מיטה יש לקוסמו?', 1, item('bed', 'blue', 'big'), [item('bed', 'blue', 'small'), item('bed', 'red', 'big'), item('sofa', 'blue', 'big')], ['big', 'blue', 'bed']),
      q('q2', 'איפה המנורה?', 2, placed('lamp', 'yellow', 'on'), [placed('lamp', 'yellow', 'under'), placed('book', 'yellow', 'on')], ['lamp', 'on']),
      q('q3', 'כמה כריות יש לקוסמו?', 3, items(2, 'pillow', 'red'), [items(3, 'pillow', 'red'), items(2, 'pillow', 'blue'), item('pillow', 'red')], ['two', 'red', 'pillow']),
    ],
  },
};

// ----------------------- level 3: grammar items in the fill step -----------------------

export const GRAMMAR_FILLS: Record<string, FillDef[]> = {
  animals: [{ id: 'g1', minLevel: 3, before: 'A BIRD', after: 'FLY.', answer: 'CAN', bank: ['CAN', 'IS', 'HAS'], hebrew: 'ציפור ___ לעוף.', picture: item('bird', 'blue'), wordIds: [], tipHe: 'CAN = יכול. ציפור יכולה לעוף: A BIRD CAN FLY.' }],
  food: [{ id: 'g1', minLevel: 3, before: 'KOSMO', after: 'A BIG CAKE.', answer: 'HAS', bank: ['HAS', 'HAVE', 'IS'], hebrew: 'לקוסמו ___ עוגה גדולה.', picture: item('cake', 'purple', 'big'), wordIds: [], tipHe: 'אחרי שם של מישהו (KOSMO, HE, SHE) אומרים HAS. אחרי I אומרים HAVE.' }],
  clothes: [{ id: 'g1', minLevel: 3, before: 'MY SHOES', after: 'BLUE.', answer: 'ARE', bank: ['ARE', 'IS', 'AM'], hebrew: 'הנעליים שלי כחולות.', picture: item('shoes', 'blue'), wordIds: [], tipHe: 'SHOES זה רבים (שתי נעליים), לכן ARE.' }],
  school: [{ id: 'g1', minLevel: 3, before: 'I', after: 'MY BOOK.', answer: 'LIKE', bank: ['LIKE', 'LIKES', 'IS'], hebrew: 'אני ___ את הספר שלי.', picture: item('book', 'red'), wordIds: [], tipHe: 'אחרי I אומרים LIKE. רק אחרי HE או SHE מוסיפים S: LIKES.' }],
  toys: [{ id: 'g1', minLevel: 3, before: 'THERE', after: 'TWO DRUMS.', answer: 'ARE', bank: ['ARE', 'IS', 'AM'], hebrew: 'יש שני תופים.', picture: items(2, 'drum', 'red'), wordIds: [], tipHe: 'כשיש יותר מאחד אומרים THERE ARE. כשיש רק אחד: THERE IS.' }],
  body: [{ id: 'g1', minLevel: 3, before: 'I', after: 'TWO EYES.', answer: 'HAVE', bank: ['HAVE', 'HAS', 'IS'], hebrew: 'יש לי שתי עיניים.', picture: items(2, 'eye', 'orange'), wordIds: [], tipHe: 'אחרי I אומרים HAVE. אחרי HE או SHE אומרים HAS.' }],
  house: [{ id: 'g1', minLevel: 3, before: 'THE SOFA', after: 'GREEN.', answer: 'IS', bank: ['IS', 'ARE', 'AM'], hebrew: 'הספה ירוקה.', picture: item('sofa', 'green'), wordIds: [], tipHe: 'ספה אחת, לכן IS. כשיש כמה (THE SOFAS) אומרים ARE.' }],
};

// --------------------------- level 3: missions in phrases ---------------------------

type MS = MissionStepDef;
const ph = (id: string, promptEn: string, promptHe: string, wordIds: string[], answer: MS['answer'], distractors: MS['distractors'], doneHe: string): MS => ({
  id,
  minLevel: 3,
  promptEn,
  promptHe,
  wordIds,
  answer,
  distractors,
  effect: { type: 'collect' },
  doneHe,
});

/** Level-3 mission steps; the single-word steps they replace get `maxLevel: 2`. */
export const PHRASE_MISSIONS: Record<string, { replaces: string[]; steps: MS[] }> = {
  'm-zoo': {
    replaces: ['z1', 'z2', 'z3', 'z4', 'z5', 'z6', 'z7', 'z8'],
    steps: [
      ph('y1', 'TWO BLUE BIRDS', 'שתי ציפורים כחולות', ['two', 'blue', 'bird'], items(2, 'bird', 'blue'), [items(2, 'bird', 'red'), item('bird', 'blue'), items(2, 'fish', 'blue')], 'TWO BLUE BIRDS! הן עפו יחד לכלוב.'),
      ph('y2', 'A BIG COW', 'פרה גדולה', ['big', 'cow'], item('cow', 'white', 'big'), [item('cow', 'white', 'small'), item('dog', 'white', 'big'), item('elephant', 'gray', 'big')], 'A BIG COW! מווו, איזו פרה גדולה.'),
      ph('y3', 'THREE YELLOW FISH', 'שלושה דגים צהובים', ['three', 'yellow', 'fish'], items(3, 'fish', 'yellow'), [items(2, 'fish', 'yellow'), items(3, 'fish', 'orange'), items(3, 'bird', 'yellow')], 'THREE YELLOW FISH! ברבים זה עדיין FISH, בלי S.'),
      ph('y4', 'A SMALL GREEN FROG', 'צפרדע ירוקה קטנה', ['small', 'green', 'frog'], item('frog', 'green', 'small'), [item('frog', 'green', 'big'), item('apple', 'green', 'small'), item('fish', 'yellow', 'small')], 'A SMALL GREEN FROG! קפצה לבריכה.'),
      ph('y5', 'A LION UNDER THE TABLE', 'אריה מתחת לשולחן', ['lion', 'under'], placed('lion', 'orange', 'under'), [placed('lion', 'orange', 'on'), placed('cat', 'orange', 'under'), placed('monkey', 'brown', 'under')], 'A LION UNDER THE TABLE! גררר, מצאנו אותו.'),
      ph('y6', 'A MONKEY ON THE TABLE', 'קוף על השולחן', ['monkey', 'on'], placed('monkey', 'brown', 'on'), [placed('monkey', 'brown', 'under'), placed('dog', 'brown', 'on'), placed('lion', 'orange', 'on')], 'A MONKEY ON THE TABLE! הוא מחכה לבננה.'),
      ph('y7', 'A BIG ELEPHANT', 'פיל גדול', ['big', 'elephant'], item('elephant', 'gray', 'big'), [item('elephant', 'gray', 'small'), item('cow', 'white', 'big'), item('rabbit', 'gray', 'big')], 'A BIG ELEPHANT! בקושי נכנס לחללית.'),
      ph('y8', 'TWO RABBITS', 'שני ארנבים', ['two', 'rabbit'], items(2, 'rabbit', 'white'), [item('rabbit', 'white'), items(3, 'rabbit', 'white'), items(2, 'cat', 'white')], 'TWO RABBITS! קפצו פנימה ביחד.'),
    ],
  },
  'm-picnic': {
    replaces: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'],
    steps: [
      ph('y1', 'THREE EGGS', 'שלוש ביצים', ['three', 'egg'], items(3, 'egg', 'white'), [items(2, 'egg', 'white'), item('egg', 'white'), items(3, 'ball', 'yellow')], 'THREE EGGS! בזהירות לסל.'),
      ph('y2', 'A BIG YELLOW BANANA', 'בננה צהובה גדולה', ['big', 'yellow', 'banana'], item('banana', 'yellow', 'big'), [item('banana', 'yellow', 'small'), item('banana', 'green', 'big'), item('apple', 'yellow', 'big')], 'A BIG YELLOW BANANA! לקינוח.'),
      ph('y3', 'BREAD ON THE TABLE', 'לחם על השולחן', ['bread', 'on'], placed('bread', 'brown', 'on'), [placed('bread', 'brown', 'under'), placed('cake', 'brown', 'on'), placed('pizza', 'orange', 'on')], 'BREAD ON THE TABLE! מכינים כריכים.'),
      ph('y4', 'A SMALL PIZZA', 'פיצה קטנה', ['small', 'pizza'], item('pizza', 'orange', 'small'), [item('pizza', 'orange', 'big'), item('cake', 'brown', 'small'), item('cheese', 'yellow', 'small')], 'A SMALL PIZZA! בדיוק לקוסמו.'),
      ph('y5', 'TWO CAKES', 'שתי עוגות', ['two', 'cake'], items(2, 'cake', 'purple'), [item('cake', 'purple'), items(3, 'cake', 'purple'), items(2, 'pizza', 'orange')], 'TWO CAKES! אחת לי ואחת לכם.'),
      ph('y6', 'CHEESE UNDER THE TABLE', 'גבינה מתחת לשולחן', ['cheese', 'under'], placed('cheese', 'yellow', 'under'), [placed('cheese', 'yellow', 'on'), placed('banana', 'yellow', 'under'), placed('bread', 'brown', 'under')], 'CHEESE UNDER THE TABLE! מצאנו את הגבינה שנפלה.'),
      ph('y7', 'MILK ON THE TABLE', 'חלב על השולחן', ['milk', 'on'], placed('milk', 'white', 'on'), [placed('milk', 'white', 'under'), placed('water', 'blue', 'on'), placed('egg', 'white', 'on')], 'MILK ON THE TABLE! כוס חלב לכל אחד.'),
      ph('y8', 'WATER UNDER THE TABLE', 'מים מתחת לשולחן', ['water', 'under'], placed('water', 'blue', 'under'), [placed('water', 'blue', 'on'), placed('milk', 'white', 'under'), placed('cheese', 'yellow', 'under')], 'WATER UNDER THE TABLE! מזל שמצאנו, צמאים בחלל.'),
    ],
  },
  'm-suitcase': {
    replaces: ['c1', 'c2', 'c5', 'c6', 'c8'],
    steps: [
      ph('y1', 'A SMALL RED SHIRT', 'חולצה אדומה קטנה', ['small', 'red', 'shirt'], item('shirt', 'red', 'small'), [item('shirt', 'red', 'big'), item('shirt', 'blue', 'small'), item('dress', 'red', 'small')], 'A SMALL RED SHIRT! למזוודה.'),
      ph('y2', 'BLUE SHOES', 'נעליים כחולות', ['blue', 'shoes'], item('shoes', 'blue'), [item('shoes', 'red'), item('socks', 'blue'), item('shirt', 'blue')], 'BLUE SHOES! נעליים להליכה.'),
      ph('y5', 'A BIG YELLOW DRESS', 'שמלה צהובה גדולה', ['big', 'yellow', 'dress'], item('dress', 'yellow', 'big'), [item('dress', 'yellow', 'small'), item('dress', 'blue', 'big'), item('shirt', 'yellow', 'big')], 'A BIG YELLOW DRESS! שמלה למסיבה.'),
      ph('y6', 'A BIG GREEN COAT', 'מעיל ירוק גדול', ['big', 'green', 'coat'], item('coat', 'green', 'big'), [item('coat', 'green', 'small'), item('coat', 'red', 'big'), item('shirt', 'green', 'big')], 'A BIG GREEN COAT! לערב קר.'),
      ph('y8', 'SOCKS IN THE BOX', 'גרביים בתוך הקופסה', ['socks', 'in'], placed('socks', 'red', 'in'), [placed('socks', 'red', 'on'), placed('shoes', 'red', 'in'), placed('shirt', 'red', 'in')], 'SOCKS IN THE BOX! גרביים חמים לרגליים.'),
    ],
  },
  'm-schoolbag': {
    replaces: ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8'],
    steps: [
      ph('y1', 'TWO GREEN BOOKS', 'שני ספרים ירוקים', ['two', 'green', 'book'], items(2, 'book', 'green'), [items(3, 'book', 'green'), items(2, 'book', 'red'), items(2, 'bag', 'green')], 'TWO GREEN BOOKS! לתיק.'),
      ph('y2', 'A RED PEN IN THE BOX', 'עט אדום בתוך הקופסה', ['red', 'pen', 'in'], placed('pen', 'red', 'in'), [placed('pen', 'red', 'on'), placed('pen', 'blue', 'in'), placed('pencil', 'red', 'in')], 'A RED PEN IN THE BOX! עט לכתוב במחברת.'),
      ph('y3', 'A BIG BLUE BAG', 'תיק כחול גדול', ['big', 'blue', 'bag'], item('bag', 'blue', 'big'), [item('bag', 'blue', 'small'), item('bag', 'red', 'big'), item('book', 'blue', 'big')], 'A BIG BLUE BAG! עכשיו ממלאים אותו.'),
      ph('y4', 'TWO CHAIRS', 'שני כיסאות', ['two', 'chair'], items(2, 'chair', 'brown'), [item('chair', 'brown'), items(3, 'chair', 'brown'), items(2, 'box', 'brown')], 'TWO CHAIRS! אחד לי ואחד לכם.'),
      ph('y5', 'THREE YELLOW PENCILS', 'שלושה עפרונות צהובים', ['three', 'yellow', 'pencil'], items(3, 'pencil', 'yellow'), [items(2, 'pencil', 'yellow'), items(3, 'pencil', 'blue'), items(3, 'ruler', 'yellow')], 'THREE YELLOW PENCILS! לציור.'),
      ph('y6', 'A RULER ON THE TABLE', 'סרגל על השולחן', ['ruler', 'on'], placed('ruler', 'green', 'on'), [placed('ruler', 'green', 'under'), placed('pencil', 'yellow', 'on'), placed('pen', 'blue', 'on')], 'A RULER ON THE TABLE! לקווים ישרים.'),
      ph('y7', 'A SMALL CLOCK', 'שעון קטן', ['small', 'clock'], item('clock', 'white', 'small'), [item('clock', 'white', 'big'), item('ball', 'red', 'small'), item('eraser', 'white', 'small')], 'A SMALL CLOCK! עכשיו לא אאחר לשיעור.'),
      ph('y8', 'AN ERASER UNDER THE TABLE', 'מחק מתחת לשולחן', ['eraser', 'under'], placed('eraser', 'red', 'under'), [placed('eraser', 'red', 'on'), placed('box', 'red', 'under'), placed('pencil', 'red', 'under')], 'AN ERASER UNDER THE TABLE! מצאנו אותו.'),
    ],
  },
  'm-toyshop': {
    replaces: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8'],
    steps: [
      ph('y1', 'A RED DOLL', 'בובה אדומה', ['red', 'doll'], item('doll', 'red'), [item('doll', 'blue'), item('robot', 'red'), item('drum', 'red')], 'A RED DOLL! הבובה יושבת על המדף.'),
      ph('y2', 'TWO YELLOW KITES', 'שני עפיפונים צהובים', ['two', 'yellow', 'kite'], items(2, 'kite', 'yellow'), [items(3, 'kite', 'yellow'), items(2, 'kite', 'blue'), items(2, 'balloon', 'yellow')], 'TWO YELLOW KITES! תלינו אותם על הקיר.'),
      ph('y3', 'A BIG ROBOT', 'רובוט גדול', ['big', 'robot'], item('robot', 'gray', 'big'), [item('robot', 'gray', 'small'), item('doll', 'purple', 'big'), item('drum', 'blue', 'big')], 'A BIG ROBOT! ביפ בופ, הוא שומר על החנות.'),
      ph('y4', 'A SMALL GREEN DRUM', 'תוף ירוק קטן', ['small', 'green', 'drum'], item('drum', 'green', 'small'), [item('drum', 'green', 'big'), item('drum', 'red', 'small'), item('cup', 'green', 'small')], 'A SMALL GREEN DRUM! בום בום!'),
      ph('y5', 'A YELLOW BUS', 'אוטובוס צהוב', ['yellow', 'bus'], item('bus', 'yellow'), [item('bus', 'red'), item('car', 'yellow'), item('bike', 'blue')], 'A YELLOW BUS! כמו האוטובוס של בית הספר.'),
      ph('y6', 'TWO BIKES', 'שני אופניים', ['two', 'bike'], items(2, 'bike', 'red'), [item('bike', 'red'), items(3, 'bike', 'red'), items(2, 'bus', 'red')], 'TWO BIKES! אחד לי ואחד לכם.'),
      ph('y7', 'THREE BALLOONS', 'שלושה בלונים', ['three', 'balloon'], items(3, 'balloon', 'blue'), [items(2, 'balloon', 'blue'), items(3, 'ball', 'blue'), items(3, 'kite', 'blue')], 'THREE BALLOONS! לכבוד הפתיחה של החנות.'),
      ph('y8', 'A PUZZLE ON THE TABLE', 'פאזל על השולחן', ['puzzle', 'on'], placed('puzzle', 'blue', 'on'), [placed('puzzle', 'blue', 'under'), placed('box', 'blue', 'on'), placed('book', 'blue', 'on')], 'A PUZZLE ON THE TABLE! מי רוצה לפתור?'),
    ],
  },
  'm-robotfriend': {
    replaces: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7', 'h8'],
    steps: [
      ph('y1', 'A BIG HEAD', 'ראש גדול', ['big', 'head'], item('head', 'orange', 'big'), [item('head', 'orange', 'small'), item('hand', 'orange', 'big'), item('ball', 'orange', 'big')], 'A BIG HEAD! קודם כול ראש.'),
      ph('y2', 'TWO HANDS', 'שתי ידיים', ['two', 'hand'], items(2, 'hand', 'orange'), [item('hand', 'orange'), items(3, 'hand', 'orange'), items(2, 'foot', 'orange')], 'TWO HANDS! עכשיו הוא יכול לנופף שלום.'),
      ph('y3', 'TWO EYES', 'שתי עיניים', ['two', 'eye'], items(2, 'eye', 'orange'), [item('eye', 'orange'), items(2, 'ear', 'orange'), items(3, 'eye', 'orange')], 'TWO EYES! עכשיו הוא רואה.'),
      ph('y4', 'A SMALL NOSE', 'אף קטן', ['small', 'nose'], item('nose', 'orange', 'small'), [item('nose', 'orange', 'big'), item('mouth', 'orange', 'small'), item('eye', 'orange', 'small')], 'A SMALL NOSE! עכשיו הוא מריח עוגות.'),
      ph('y5', 'TWO EARS', 'שתי אוזניים', ['two', 'ear'], items(2, 'ear', 'orange'), [item('ear', 'orange'), items(2, 'eye', 'orange'), items(3, 'ear', 'orange')], 'TWO EARS! עכשיו הוא שומע אותנו.'),
      ph('y6', 'TWO LEGS', 'שתי רגליים', ['two', 'leg'], items(2, 'leg', 'orange'), [item('leg', 'orange'), items(2, 'hand', 'orange'), items(3, 'leg', 'orange')], 'TWO LEGS! עכשיו הוא יכול ללכת.'),
      ph('y7', 'A BIG MOUTH', 'פה גדול', ['big', 'mouth'], item('mouth', 'orange', 'big'), [item('mouth', 'orange', 'small'), item('nose', 'orange', 'big'), item('head', 'orange', 'big')], 'A BIG MOUTH! איזה חיוך גדול.'),
      ph('y8', 'TWO FEET', 'שתי כפות רגליים', ['two', 'foot'], items(2, 'foot', 'orange'), [item('foot', 'orange'), items(2, 'shoes', 'brown'), items(2, 'leg', 'orange')], 'TWO FEET! אחת זה FOOT, ושתיים זה FEET.'),
    ],
  },
  'm-room': {
    replaces: ['r1', 'r2', 'r3', 'r4', 'r5', 'r6', 'r7', 'r8'],
    steps: [
      ph('y1', 'A BIG RED BED', 'מיטה אדומה גדולה', ['big', 'red', 'bed'], item('bed', 'red', 'big'), [item('bed', 'red', 'small'), item('bed', 'blue', 'big'), item('sofa', 'red', 'big')], 'A BIG RED BED! עכשיו יש איפה לישון.'),
      ph('y2', 'A LAMP ON THE TABLE', 'מנורה על השולחן', ['lamp', 'on'], placed('lamp', 'yellow', 'on'), [placed('lamp', 'yellow', 'under'), placed('clock', 'white', 'on'), placed('cup', 'yellow', 'on')], 'A LAMP ON THE TABLE! עכשיו יש אור בחדר.'),
      ph('y3', 'TWO WINDOWS', 'שני חלונות', ['two', 'window'], items(2, 'window', 'blue'), [item('window', 'blue'), items(3, 'window', 'blue'), items(2, 'door', 'blue')], 'TWO WINDOWS! רואים מכאן את הכוכבים.'),
      ph('y4', 'A GREEN SOFA', 'ספה ירוקה', ['green', 'sofa'], item('sofa', 'green'), [item('sofa', 'red'), item('bed', 'green'), item('chair', 'green')], 'A GREEN SOFA! ספה לחברים שבאים לבקר.'),
      ph('y5', 'A BIG BATH', 'אמבטיה גדולה', ['big', 'bath'], item('bath', 'white', 'big'), [item('bath', 'white', 'small'), item('bed', 'blue', 'big'), item('box', 'brown', 'big')], 'A BIG BATH! אמבטיה עם המון קצף.'),
      ph('y6', 'A RUG UNDER THE TABLE', 'שטיח מתחת לשולחן', ['rug', 'under'], placed('rug', 'purple', 'under'), [placed('rug', 'purple', 'on'), placed('bag', 'purple', 'under'), placed('book', 'red', 'under')], 'A RUG UNDER THE TABLE! שטיח רך על הרצפה.'),
      ph('y7', 'A SMALL MIRROR', 'מראה קטנה', ['small', 'mirror'], item('mirror', 'yellow', 'small'), [item('mirror', 'yellow', 'big'), item('window', 'blue', 'small'), item('clock', 'white', 'small')], 'A SMALL MIRROR! אני רואה את עצמי. איזה חייזר יפה!'),
      ph('y8', 'THREE BLUE PILLOWS', 'שלוש כריות כחולות', ['three', 'blue', 'pillow'], items(3, 'pillow', 'blue'), [items(2, 'pillow', 'blue'), items(3, 'pillow', 'red'), items(3, 'bed', 'blue')], 'THREE BLUE PILLOWS! כרית לכל צד של המיטה.'),
    ],
  },
};
