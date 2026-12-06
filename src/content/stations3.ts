import type { ItemSpec, Level, MissionDef, MissionStepDef, MixupRoundDef, UnitDef, WordDef } from '../engine/types';
import { catalog, item, items, placed } from './items';
import { AT2, L2, L3, noun, station } from './stations2';

// ---------------------------------------------------------------------------
// Stations added in version 2.4: toys, the body, the house. Same structure and
// rules as every other station (checked by tests/levels.test.ts): 4 words at
// level 1, +2 at level 2, +2 at level 3; a "teach Kosmo" concept and a mission
// at every level; Kosmo's mix-ups open the station at levels 2–3.
// ---------------------------------------------------------------------------

export const MORE_WORDS_3: WordDef[] = [
  // ------------------------------- toys --------------------------------
  noun({
    id: 'doll', en: 'DOLL', he: 'בובה', say: 'דוֹל', cat: 'toy', unit: 'toys', colors: ['red', 'purple', 'yellow', 'blue'], mix: 'drum', spell: 'DOL', mission: 'm-toyshop',
    neg: [item('robot', 'blue'), item('kite', 'red'), item('drum', 'red'), item('ball', 'purple')],
    line: 'מי לובשת שמלה ויש לה צמות? זאת בובה. באנגלית קוראים לה DOLL.',
  }),
  noun({
    id: 'kite', en: 'KITE', he: 'עפיפון', say: 'קַייט', cat: 'toy', unit: 'toys', colors: ['red', 'blue', 'yellow', 'green'], mix: 'bird', spell: 'KAIT', mission: 'm-toyshop',
    neg: [item('balloon', 'red'), item('bird', 'blue'), item('star', 'yellow'), item('hat', 'green')],
    line: 'מה עף ברוח בקצה של חוט? זה עפיפון. באנגלית קוראים לו KITE.',
    teach: {
      pool: [item('kite', 'red'), item('balloon', 'red'), item('kite', 'blue'), item('bird', 'blue'), item('kite', 'yellow'), item('star', 'yellow')],
      testPool: catalog({ kinds: ['kite', 'balloon', 'bird', 'star', 'ball'], sizes: ['normal', 'big', 'small'] }),
      ability: { id: 'find-kites', labelHe: 'מוצא עפיפונים', icon: 'kite' },
      meaningHe: 'עפיפון — כל עפיפון, בכל צבע',
      dimLabelHe: 'סוג של צעצוע',
    },
  }),
  noun({
    id: 'robot', en: 'ROBOT', he: 'רובוט', say: 'רוֹבּוֹט', cat: 'toy', unit: 'toys', colors: ['gray', 'blue', 'green'], mix: 'car', mission: 'm-toyshop',
    neg: [item('doll', 'blue'), item('car', 'blue'), item('drum', 'green'), item('box', 'green')],
    line: 'ביפ בופ! מי עשוי ממתכת ויש לו אנטנה? זה רובוט. באנגלית קוראים לו ROBOT.',
  }),
  noun({
    id: 'drum', en: 'DRUM', he: 'תוף', say: 'דְרַאם', cat: 'toy', unit: 'toys', colors: ['red', 'blue', 'green'], mix: 'doll', spell: 'DRAM', mission: 'm-toyshop',
    neg: [item('cup', 'red'), item('doll', 'red'), item('box', 'blue'), item('hat', 'blue')],
    line: 'בום בום! על מה מתופפים עם מקלות? זה תוף. באנגלית קוראים לו DRUM.',
  }),
  noun({
    id: 'bus', en: 'BUS', he: 'אוטובוס', say: 'בַּאס', cat: 'toy', unit: 'toys', min: 2, colors: ['yellow', 'red', 'blue'], mix: 'car', spell: 'BAS', mission: 'm-toyshop',
    neg: [item('car', 'yellow'), item('bike', 'red'), item('box', 'red')],
    line: 'מי לוקח את כל הילדים לבית הספר? זה אוטובוס. באנגלית קוראים לו BUS.',
    example: { en: 'I SEE A BIG YELLOW BUS.', he: 'אני רואה אוטובוס צהוב גדול.', picture: item('bus', 'yellow', 'big') },
  }),
  noun({
    id: 'bike', en: 'BIKE', he: 'אופניים', say: 'בַּייק', cat: 'toy', unit: 'toys', min: 2, colors: ['red', 'blue', 'green'], mix: 'bus', mission: 'm-toyshop',
    neg: [item('car', 'red'), item('bus', 'red'), item('ball', 'blue')],
    line: 'על מה רוכבים ומדוושים ברגליים? על אופניים. באנגלית קוראים להם BIKE.',
    example: { en: 'MY BIKE IS GREEN.', he: 'האופניים שלי ירוקים.', picture: item('bike', 'green') },
    explain: 'BIKE זה אופניים',
  }),
  noun({
    id: 'balloon', en: 'BALLOON', he: 'בלון', say: 'בַּלוּן', cat: 'toy', unit: 'toys', min: 3, colors: ['red', 'blue', 'yellow', 'green', 'purple'], mix: 'ball', mission: 'm-toyshop',
    neg: [item('ball', 'red'), item('kite', 'red'), item('apple', 'red')],
    line: 'פוף! מה מנפחים לכבוד יום הולדת? זה בלון. באנגלית קוראים לו BALLOON.',
    example: { en: 'I HAVE TWO RED BALLOONS.', he: 'יש לי שני בלונים אדומים.', picture: items(2, 'balloon', 'red') },
  }),
  noun({
    id: 'puzzle', en: 'PUZZLE', he: 'פאזל', say: 'פַּאזֶל', cat: 'toy', unit: 'toys', min: 3, colors: ['blue'], mix: 'box', mission: 'm-toyshop',
    neg: [item('box', 'blue'), item('book', 'blue'), item('robot', 'blue')],
    line: 'מה מרכיבים מהרבה חלקים קטנים? זה פאזל. באנגלית קוראים לו PUZZLE.',
    example: { en: 'THE PUZZLE IS ON THE TABLE.', he: 'הפאזל על השולחן.', picture: placed('puzzle', 'blue', 'on') },
  }),
  // ------------------------------- body --------------------------------
  noun({
    id: 'head', en: 'HEAD', he: 'ראש', say: 'הֶד', cat: 'body', unit: 'body', colors: ['orange'], mix: 'hand', spell: 'HED', mission: 'm-robotfriend',
    neg: [item('hand', 'orange'), item('nose', 'orange'), item('hat', 'red'), item('ball', 'orange')],
    line: 'במה חושבים, ועליו שמים כובע? זה ראש. באנגלית קוראים לו HEAD.',
  }),
  noun({
    id: 'hand', en: 'HAND', he: 'יד', say: 'הֶנְד', cat: 'body', unit: 'body', colors: ['orange'], mix: 'head', spell: 'HEND', mission: 'm-robotfriend',
    neg: [item('head', 'orange'), item('eye', 'orange'), item('leg', 'orange'), item('star', 'yellow')],
    line: 'במה מנופפים שלום ומחזיקים עיפרון? זאת יד. באנגלית קוראים לה HAND.',
    teach: {
      pool: [item('hand', 'orange'), item('head', 'orange'), item('hand', 'orange', 'big'), item('nose', 'orange'), item('hand', 'orange', 'small'), item('fish', 'orange')],
      testPool: catalog({ kinds: ['hand', 'head', 'nose', 'eye', 'fish', 'lion'], sizes: ['normal', 'big', 'small'] }),
      ability: { id: 'find-hands', labelHe: 'מוצא ידיים', icon: 'hand' },
      meaningHe: 'יד — כל יד, גדולה או קטנה',
      dimLabelHe: 'חלק בגוף',
    },
    explain: 'HAND זה יד',
  }),
  noun({
    id: 'eye', en: 'EYE', he: 'עין', say: 'אַיי', cat: 'body', unit: 'body', colors: ['orange'], mix: 'egg', mission: 'm-robotfriend',
    neg: [item('nose', 'orange'), item('ear', 'orange'), item('head', 'orange'), item('ball', 'blue')],
    line: 'במה רואים את כל הצבעים? זאת עין. באנגלית קוראים לה EYE.',
  }),
  noun({
    id: 'nose', en: 'NOSE', he: 'אף', say: 'נוֹז', cat: 'body', unit: 'body', colors: ['orange'], mix: 'eye', spell: 'NOZ', mission: 'm-robotfriend',
    neg: [item('eye', 'orange'), item('mouth', 'orange'), item('ear', 'orange'), item('hand', 'orange')],
    line: 'במה מריחים פרחים ועוגות? זה אף. באנגלית קוראים לו NOSE.',
  }),
  noun({
    id: 'ear', en: 'EAR', he: 'אוזן', say: 'אִיר', cat: 'body', unit: 'body', min: 2, colors: ['orange'], mix: 'eye', mission: 'm-robotfriend',
    neg: [item('eye', 'orange'), item('nose', 'orange'), item('hand', 'orange')],
    line: 'במה שומעים מוזיקה? זאת אוזן. באנגלית קוראים לה EAR.',
    example: { en: 'I HAVE A BIG EAR.', he: 'יש לי אוזן גדולה.', picture: item('ear', 'orange', 'big') },
  }),
  noun({
    id: 'leg', en: 'LEG', he: 'רגל', say: 'לֶג', cat: 'body', unit: 'body', min: 2, colors: ['orange'], mix: 'egg', spell: 'LEGG', mission: 'm-robotfriend',
    neg: [item('hand', 'orange'), item('head', 'orange'), item('nose', 'orange')],
    line: 'על מה עומדים והולכים? על רגליים. אחת מהן היא רגל, ובאנגלית קוראים לה LEG.',
    example: { en: 'THIS IS A SMALL LEG.', he: 'זאת רגל קטנה.', picture: item('leg', 'orange', 'small') },
  }),
  noun({
    id: 'mouth', en: 'MOUTH', he: 'פה', say: "מָאוּת'", cat: 'body', unit: 'body', min: 3, colors: ['orange'], mix: 'nose', mission: 'm-robotfriend',
    neg: [item('nose', 'orange'), item('eye', 'orange'), item('ear', 'orange')],
    line: 'במה אוכלים, מדברים ומחייכים? בפה. באנגלית קוראים לו MOUTH.',
    example: { en: 'THE MOUTH IS SMALL.', he: 'הפה קטן.', picture: item('mouth', 'orange', 'small') },
  }),
  noun({
    id: 'foot', en: 'FOOT', he: 'כף רגל', say: 'פוּט', cat: 'body', unit: 'body', min: 3, colors: ['orange'], mix: 'shoes', mission: 'm-robotfriend',
    neg: [item('shoes', 'brown'), item('hand', 'orange'), item('leg', 'orange')],
    line: 'מה נכנס לתוך הנעל? כף הרגל. באנגלית קוראים לה FOOT.',
    example: { en: 'I HAVE A BIG FOOT.', he: 'יש לי כף רגל גדולה.', picture: item('foot', 'orange', 'big') },
  }),
  // ------------------------------- house -------------------------------
  noun({
    id: 'bed', en: 'BED', he: 'מיטה', say: 'בֶּד', cat: 'home', unit: 'house', colors: ['blue', 'red', 'green'], mix: 'sofa', spell: 'BEDD', mission: 'm-room',
    neg: [item('sofa', 'blue'), item('table', 'brown'), item('box', 'blue'), item('chair', 'red')],
    line: 'איפה ישנים בלילה? במיטה! באנגלית קוראים לה BED.',
    teach: {
      pool: [item('bed', 'blue'), item('sofa', 'blue'), item('bed', 'red'), item('chair', 'red'), item('bed', 'green'), item('table', 'brown')],
      testPool: catalog({ kinds: ['bed', 'sofa', 'chair', 'table', 'rug'], sizes: ['normal', 'big', 'small'] }),
      ability: { id: 'find-beds', labelHe: 'מוצא מיטות', icon: 'bed' },
      meaningHe: 'מיטה — כל מיטה, בכל צבע',
      dimLabelHe: 'סוג של רהיט',
    },
  }),
  noun({
    id: 'lamp', en: 'LAMP', he: 'מנורה', say: 'לֶמְפּ', cat: 'home', unit: 'house', colors: ['yellow', 'blue', 'red'], mix: 'sun', spell: 'LEMP', mission: 'm-room',
    neg: [item('sun', 'yellow'), item('star', 'yellow'), item('cup', 'blue'), item('hat', 'red')],
    line: 'מה מדליקים כשחושך בחדר? מנורה. באנגלית קוראים לה LAMP.',
  }),
  noun({
    id: 'window', en: 'WINDOW', he: 'חלון', say: 'וִינְדוֹאוּ', cat: 'home', unit: 'house', colors: ['blue'], mix: 'door', mission: 'm-room',
    neg: [item('door', 'blue'), item('box', 'blue'), item('book', 'blue'), item('mirror', 'yellow')],
    line: 'דרך מה מסתכלים החוצה? דרך החלון. באנגלית קוראים לו WINDOW.',
  }),
  noun({
    id: 'sofa', en: 'SOFA', he: 'ספה', say: 'סוֹפָה', cat: 'home', unit: 'house', colors: ['red', 'blue', 'green', 'brown'], mix: 'bed', spell: 'SOFE', mission: 'm-room',
    neg: [item('bed', 'red'), item('chair', 'red'), item('table', 'brown'), item('box', 'green')],
    line: 'על מה יושבים כולם ביחד בסלון? על הספה. באנגלית קוראים לה SOFA.',
  }),
  noun({
    id: 'bath', en: 'BATH', he: 'אמבטיה', say: "בָּאת'", cat: 'home', unit: 'house', min: 2, colors: ['white'], mix: 'bed', spell: 'BAT', mission: 'm-room',
    neg: [item('bed', 'blue'), item('box', 'brown'), item('milk', 'white')],
    line: 'איפה מתרחצים עם המון קצף? באמבטיה. באנגלית קוראים לה BATH.',
    example: { en: 'THE BATH IS BIG.', he: 'האמבטיה גדולה.', picture: item('bath', 'white', 'big') },
  }),
  noun({
    id: 'rug', en: 'RUG', he: 'שטיח', say: 'רַאג', cat: 'home', unit: 'house', min: 2, colors: ['red', 'blue', 'purple', 'green'], mix: 'bag', spell: 'RAG', mission: 'm-room',
    neg: [item('bag', 'red'), item('book', 'red'), item('box', 'red')],
    line: 'מה מונח על הרצפה בסלון? שטיח. באנגלית קוראים לו RUG.',
    example: { en: 'MY RUG IS RED.', he: 'השטיח שלי אדום.', picture: item('rug', 'red') },
  }),
  noun({
    id: 'mirror', en: 'MIRROR', he: 'מראה', say: 'מִירוֹר', cat: 'home', unit: 'house', min: 3, colors: ['yellow'], mix: 'window', mission: 'm-room',
    neg: [item('window', 'blue'), item('clock', 'white'), item('door', 'brown')],
    line: 'במה רואים את עצמנו? במראה. באנגלית קוראים לה MIRROR.',
    example: { en: 'THE MIRROR IS BIG.', he: 'המראה גדולה.', picture: item('mirror', 'yellow', 'big') },
  }),
  noun({
    id: 'pillow', en: 'PILLOW', he: 'כרית', say: 'פִּילוֹאוּ', cat: 'home', unit: 'house', min: 3, colors: ['white', 'blue', 'yellow', 'red'], mix: 'bed', mission: 'm-room',
    neg: [item('bed', 'blue'), item('sofa', 'blue'), item('cake', 'white')],
    line: 'על מה מניחים את הראש כשישנים? על כרית. באנגלית קוראים לה PILLOW.',
    example: { en: 'I HAVE TWO BLUE PILLOWS.', he: 'יש לי שתי כריות כחולות.', picture: items(2, 'pillow', 'blue') },
  }),
];

// ---------------------------- Kosmo's mix-ups ------------------------------

const EN3: Record<string, string> = Object.fromEntries(MORE_WORDS_3.map((w) => [w.id, w.english]));
function r(id: string, picture: ItemSpec, sentence: string, focus: string, others: string[], hebrew: string, tipHe: string, lv: { minLevel?: Level; maxLevel?: Level } = {}): MixupRoundDef {
  const tokens = sentence.split(' ');
  const right = EN3[focus];
  return { id, ...lv, picture, tokens, focusAt: tokens.indexOf(right), focus, choices: [right, ...others], hebrew, tipHe, wordIds: [focus] };
}

const TOYS_OPENING: MixupRoundDef[] = [
  r('t2-1', item('doll', 'purple'), 'I SEE A DOLL', 'doll', ['KITE', 'ROBOT'], 'אני רואה בובה.', 'איזה צעצוע לובש שמלה?', L2),
  r('t2-2', item('kite', 'red'), 'MY KITE IS RED', 'kite', ['DOLL', 'DRUM'], 'העפיפון שלי אדום.', 'איזה צעצוע עף ברוח על חוט?', L2),
  r('t2-3', item('drum', 'blue'), 'I HAVE A DRUM', 'drum', ['KITE', 'ROBOT'], 'יש לי תוף.', 'על מה מתופפים עם מקלות?', L2),
  r('t2-4', item('doll', 'yellow'), 'THE DOLL IS YELLOW', 'doll', ['ROBOT', 'KITE'], 'הבובה צהובה.', 'איזה צעצוע לובש שמלה?', L2),
  r('t2-5', item('robot', 'gray'), 'I SEE A ROBOT', 'robot', ['DOLL', 'KITE'], 'אני רואה רובוט.', 'איזה צעצוע עשוי ממתכת ויש לו אנטנה?', L2),
  r('t3-1', item('doll', 'red', 'small'), 'I SEE A SMALL RED DOLL', 'doll', ['KITE', 'BUS'], 'אני רואה בובה אדומה קטנה.', 'איזה צעצוע לובש שמלה?', L3),
  r('t3-2', item('kite', 'blue', 'big'), 'THE KITE IS BIG AND BLUE', 'kite', ['ROBOT', 'BIKE'], 'העפיפון גדול וכחול.', 'איזה צעצוע עף ברוח על חוט?', L3),
  r('t3-3', item('bus', 'yellow', 'big'), 'I SEE A BIG YELLOW BUS', 'bus', ['DOLL', 'DRUM'], 'אני רואה אוטובוס צהוב גדול.', 'מה לוקח את כל הילדים לבית הספר?', L3),
  r('t3-4', item('robot', 'green'), 'MY ROBOT IS GREEN', 'robot', ['DRUM', 'BIKE'], 'הרובוט שלי ירוק.', 'איזה צעצוע עשוי ממתכת ויש לו אנטנה?', L3),
  r('t3-5', item('bike', 'blue', 'small'), 'I HAVE A SMALL BLUE BIKE', 'bike', ['KITE', 'DOLL'], 'יש לי אופניים כחולים קטנים.', 'על מה רוכבים ומדוושים?', L3),
  r('t3-6', item('drum', 'red', 'big'), 'THE DRUM IS VERY BIG', 'drum', ['ROBOT', 'BUS'], 'התוף גדול מאוד.', 'על מה מתופפים עם מקלות?', L3),
  r('t3-7', item('doll', 'blue'), 'THIS IS A BLUE DOLL', 'doll', ['KITE', 'ROBOT'], 'זאת בובה כחולה.', 'איזה צעצוע לובש שמלה?', L3),
];
const TOYS_REVIEW: MixupRoundDef[] = [
  r('tk-1', item('bus', 'yellow'), 'I SEE A BUS', 'bus', ['KITE', 'DOLL'], 'אני רואה אוטובוס.', 'מה לוקח את כל הילדים לבית הספר?', AT2),
  r('tk-2', item('bike', 'red'), 'MY BIKE IS RED', 'bike', ['DRUM', 'ROBOT'], 'האופניים שלי אדומים.', 'על מה רוכבים ומדוושים?', AT2),
  r('tk-3', item('kite', 'green'), 'THE KITE IS GREEN', 'kite', ['DOLL', 'DRUM'], 'העפיפון ירוק.', 'איזה צעצוע עף ברוח על חוט?', AT2),
  r('tk-4', item('balloon', 'red', 'big'), 'I HAVE A BIG RED BALLOON', 'balloon', ['KITE', 'DRUM'], 'יש לי בלון אדום גדול.', 'מה מנפחים לכבוד יום הולדת?', L3),
  r('tk-5', item('puzzle', 'blue', 'small'), 'THE PUZZLE IS SMALL', 'puzzle', ['ROBOT', 'DOLL'], 'הפאזל קטן.', 'מה מרכיבים מהרבה חלקים?', L3),
];

const BODY_OPENING: MixupRoundDef[] = [
  r('h2-1', item('head', 'orange'), 'I SEE A HEAD', 'head', ['EYE', 'NOSE'], 'אני רואה ראש.', 'על מה שמים כובע?', L2),
  r('h2-2', item('eye', 'orange'), 'THIS IS AN EYE', 'eye', ['NOSE', 'HEAD'], 'זאת עין.', 'במה רואים?', L2),
  r('h2-3', item('hand', 'orange', 'big'), 'MY HAND IS BIG', 'hand', ['EYE', 'NOSE'], 'היד שלי גדולה.', 'במה מנופפים שלום?', L2),
  r('h2-4', item('nose', 'orange'), 'I SEE A NOSE', 'nose', ['HEAD', 'HAND'], 'אני רואה אף.', 'במה מריחים?', L2),
  r('h2-5', item('head', 'orange', 'big'), 'THE HEAD IS BIG', 'head', ['EYE', 'NOSE'], 'הראש גדול.', 'על מה שמים כובע?', L2),
  r('h3-1', item('head', 'orange', 'big'), 'I SEE A BIG HEAD', 'head', ['EYE', 'EAR'], 'אני רואה ראש גדול.', 'על מה שמים כובע?', L3),
  r('h3-2', item('eye', 'orange', 'small'), 'THIS IS A SMALL EYE', 'eye', ['NOSE', 'LEG'], 'זאת עין קטנה.', 'במה רואים?', L3),
  r('h3-3', item('ear', 'orange', 'big'), 'MY EAR IS BIG', 'ear', ['NOSE', 'HAND'], 'האוזן שלי גדולה.', 'במה שומעים?', L3),
  r('h3-4', item('hand', 'orange', 'small'), 'I HAVE A SMALL HAND', 'hand', ['EYE', 'LEG'], 'יש לי יד קטנה.', 'במה מנופפים שלום?', L3),
  r('h3-5', item('leg', 'orange', 'big'), 'THE LEG IS VERY BIG', 'leg', ['HAND', 'NOSE'], 'הרגל גדולה מאוד.', 'על מה עומדים והולכים?', L3),
  r('h3-6', item('nose', 'orange', 'small'), 'I SEE A SMALL NOSE', 'nose', ['HEAD', 'EAR'], 'אני רואה אף קטן.', 'במה מריחים?', L3),
  r('h3-7', item('head', 'orange', 'small'), 'THE HEAD IS SMALL', 'head', ['NOSE', 'EAR'], 'הראש קטן.', 'על מה שמים כובע?', L3),
];
const BODY_REVIEW: MixupRoundDef[] = [
  r('bk-1', item('ear', 'orange'), 'I SEE AN EAR', 'ear', ['NOSE', 'HAND'], 'אני רואה אוזן.', 'במה שומעים?', AT2),
  r('bk-2', item('leg', 'orange', 'small'), 'MY LEG IS SMALL', 'leg', ['HAND', 'NOSE'], 'הרגל שלי קטנה.', 'על מה עומדים והולכים?', AT2),
  r('bk-3', item('eye', 'orange', 'big'), 'THIS IS A BIG EYE', 'eye', ['NOSE', 'HEAD'], 'זאת עין גדולה.', 'במה רואים?', AT2),
  r('bk-4', item('mouth', 'orange', 'small'), 'I SEE A SMALL MOUTH', 'mouth', ['EYE', 'HAND'], 'אני רואה פה קטן.', 'במה אוכלים ומדברים?', L3),
  r('bk-5', item('foot', 'orange', 'big'), 'MY FOOT IS BIG', 'foot', ['HAND', 'HEAD'], 'כף הרגל שלי גדולה.', 'מה נכנס לתוך הנעל?', L3),
];

const HOUSE_OPENING: MixupRoundDef[] = [
  r('o2-1', item('bed', 'blue'), 'I SEE A BLUE BED', 'bed', ['LAMP', 'WINDOW'], 'אני רואה מיטה כחולה.', 'איפה ישנים בלילה?', L2),
  r('o2-2', item('lamp', 'yellow'), 'MY LAMP IS YELLOW', 'lamp', ['BED', 'WINDOW'], 'המנורה שלי צהובה.', 'מה מדליקים כשחושך?', L2),
  r('o2-3', item('window', 'blue'), 'I SEE A WINDOW', 'window', ['LAMP', 'SOFA'], 'אני רואה חלון.', 'דרך מה מסתכלים החוצה?', L2),
  r('o2-4', item('sofa', 'red'), 'THE SOFA IS RED', 'sofa', ['LAMP', 'WINDOW'], 'הספה אדומה.', 'על מה יושבים ביחד בסלון?', L2),
  r('o2-5', item('bed', 'green'), 'THIS IS A GREEN BED', 'bed', ['LAMP', 'WINDOW'], 'זאת מיטה ירוקה.', 'איפה ישנים בלילה?', L2),
  r('o3-1', item('bed', 'blue', 'big'), 'I SEE A BIG BLUE BED', 'bed', ['LAMP', 'RUG'], 'אני רואה מיטה כחולה גדולה.', 'איפה ישנים בלילה?', L3),
  r('o3-2', item('lamp', 'red', 'small'), 'THE LAMP IS SMALL AND RED', 'lamp', ['BATH', 'WINDOW'], 'המנורה קטנה ואדומה.', 'מה מדליקים כשחושך?', L3),
  r('o3-3', item('bath', 'white', 'big'), 'THE BATH IS VERY BIG', 'bath', ['LAMP', 'SOFA'], 'האמבטיה גדולה מאוד.', 'איפה מתרחצים?', L3),
  r('o3-4', item('window', 'blue', 'big'), 'I SEE A BIG WINDOW', 'window', ['LAMP', 'RUG'], 'אני רואה חלון גדול.', 'דרך מה מסתכלים החוצה?', L3),
  r('o3-5', item('rug', 'green'), 'MY RUG IS GREEN', 'rug', ['BED', 'LAMP'], 'השטיח שלי ירוק.', 'מה מונח על הרצפה?', L3),
  r('o3-6', item('sofa', 'red', 'small'), 'THIS IS A SMALL SOFA', 'sofa', ['LAMP', 'BATH'], 'זאת ספה קטנה.', 'על מה יושבים ביחד בסלון?', L3),
  r('o3-7', item('bed', 'red'), 'THE BED IS RED', 'bed', ['WINDOW', 'BATH'], 'המיטה אדומה.', 'איפה ישנים בלילה?', L3),
];
const HOUSE_REVIEW: MixupRoundDef[] = [
  r('hk-1', item('bath', 'white'), 'I SEE A BATH', 'bath', ['LAMP', 'SOFA'], 'אני רואה אמבטיה.', 'איפה מתרחצים?', AT2),
  r('hk-2', item('rug', 'blue'), 'MY RUG IS BLUE', 'rug', ['BED', 'LAMP'], 'השטיח שלי כחול.', 'מה מונח על הרצפה?', AT2),
  r('hk-3', item('lamp', 'blue'), 'THE LAMP IS BLUE', 'lamp', ['BATH', 'RUG'], 'המנורה כחולה.', 'מה מדליקים כשחושך?', AT2),
  r('hk-4', item('mirror', 'yellow', 'big'), 'I SEE A BIG MIRROR', 'mirror', ['LAMP', 'RUG'], 'אני רואה מראה גדולה.', 'במה רואים את עצמנו?', L3),
  r('hk-5', item('pillow', 'yellow'), 'MY PILLOW IS YELLOW', 'pillow', ['LAMP', 'RUG'], 'הכרית שלי צהובה.', 'על מה מניחים את הראש כשישנים?', L3),
];

// ------------------------------- missions ---------------------------------

function step(id: string, wordId: string, answer: ItemSpec, distractors: ItemSpec[], doneHe: string, minLevel?: Level): MissionStepDef {
  const w = MORE_WORDS_3.find((x) => x.id === wordId)!;
  return { id, minLevel, promptEn: w.english, promptHe: w.hebrew, wordIds: [wordId], answer, distractors, effect: { type: 'collect' }, doneHe };
}

export const MORE_MISSIONS_3: MissionDef[] = [
  {
    id: 'm-toyshop',
    unitId: 'toys',
    titleHe: 'חנות הצעצועים',
    introHe: 'פתחתי חנות צעצועים בחללית! תעזרו לי לסדר את המדפים?',
    scene: 'toyshop',
    requiredAbility: 'find-kites',
    rewardHe: 'חנות הצעצועים מלאה ומוכנה!',
    rewardId: 'toy-shop',
    steps: [
      step('t1', 'doll', item('doll', 'red'), [item('robot', 'red'), item('drum', 'red'), item('kite', 'red')], 'DOLL! הבובה יושבת על המדף.'),
      step('t2', 'kite', item('kite', 'yellow'), [item('star', 'yellow'), item('doll', 'yellow'), item('bird', 'yellow')], 'KITE! העפיפון תלוי על הקיר.'),
      step('t3', 'robot', item('robot', 'blue'), [item('car', 'blue'), item('doll', 'blue'), item('drum', 'blue')], 'ROBOT! ביפ בופ, הרובוט עובד.'),
      step('t4', 'drum', item('drum', 'green'), [item('cup', 'green'), item('box', 'green'), item('robot', 'green')], 'DRUM! בום בום!'),
      step('t5', 'bus', item('bus', 'red'), [item('car', 'red'), item('bike', 'red'), item('box', 'red')], 'BUS! אוטובוס צעצוע לילדים.', 2),
      step('t6', 'bike', item('bike', 'blue'), [item('bus', 'blue'), item('car', 'blue'), item('ball', 'blue')], 'BIKE! אופניים קטנים בחנות.', 2),
      step('t7', 'balloon', item('balloon', 'purple'), [item('ball', 'purple'), item('kite', 'blue'), item('apple', 'red')], 'BALLOON! בלון לכבוד הפתיחה.', 3),
      step('t8', 'puzzle', item('puzzle', 'blue'), [item('box', 'blue'), item('book', 'blue'), item('robot', 'blue')], 'PUZZLE! פאזל למי שאוהב לחשוב.', 3),
    ],
  },
  {
    id: 'm-robotfriend',
    unitId: 'body',
    titleHe: 'בונים חבר רובוט',
    introHe: 'אני בונה חבר רובוט שייראה כמו בן אדם. תעזרו לי למצוא את החלקים?',
    scene: 'robotfriend',
    requiredAbility: 'find-hands',
    rewardHe: 'החבר החדש שלי מוכן! הוא אומר HELLO!',
    rewardId: 'robot-friend',
    steps: [
      step('h1', 'head', item('head', 'orange'), [item('hand', 'orange'), item('ball', 'orange'), item('nose', 'orange')], 'HEAD! קודם כול ראש.'),
      step('h2', 'hand', item('hand', 'orange'), [item('head', 'orange'), item('eye', 'orange'), item('star', 'yellow')], 'HAND! עכשיו הוא יכול לנופף שלום.'),
      step('h3', 'eye', item('eye', 'orange'), [item('nose', 'orange'), item('ball', 'blue'), item('head', 'orange')], 'EYE! עכשיו הוא רואה.'),
      step('h4', 'nose', item('nose', 'orange'), [item('eye', 'orange'), item('hand', 'orange'), item('head', 'orange')], 'NOSE! עכשיו הוא מריח עוגות.'),
      step('h5', 'ear', item('ear', 'orange'), [item('eye', 'orange'), item('nose', 'orange'), item('hand', 'orange')], 'EAR! עכשיו הוא שומע אותנו.', 2),
      step('h6', 'leg', item('leg', 'orange'), [item('hand', 'orange'), item('head', 'orange'), item('nose', 'orange')], 'LEG! עכשיו הוא יכול ללכת.', 2),
      step('h7', 'mouth', item('mouth', 'orange'), [item('nose', 'orange'), item('eye', 'orange'), item('ear', 'orange')], 'MOUTH! עכשיו הוא מחייך.', 3),
      step('h8', 'foot', item('foot', 'orange'), [item('shoes', 'brown'), item('hand', 'orange'), item('leg', 'orange')], 'FOOT! ועכשיו אפשר לנעול לו נעליים.', 3),
    ],
  },
  {
    id: 'm-room',
    unitId: 'house',
    titleHe: 'מסדרים את החדר',
    introHe: 'אני מסדר לעצמי חדר בחללית. תעזרו לי להביא את הדברים?',
    scene: 'room',
    requiredAbility: 'find-beds',
    rewardHe: 'יש לי חדר משלי בחללית!',
    rewardId: 'space-room',
    steps: [
      step('r1', 'bed', item('bed', 'red'), [item('sofa', 'red'), item('chair', 'red'), item('box', 'red')], 'BED! עכשיו יש איפה לישון.'),
      step('r2', 'lamp', item('lamp', 'yellow'), [item('sun', 'yellow'), item('star', 'yellow'), item('cup', 'yellow')], 'LAMP! עכשיו יש אור בחדר.'),
      step('r3', 'window', item('window', 'blue'), [item('door', 'blue'), item('box', 'blue'), item('book', 'blue')], 'WINDOW! רואים מכאן את הכוכבים.'),
      step('r4', 'sofa', item('sofa', 'green'), [item('bed', 'green'), item('chair', 'green'), item('box', 'green')], 'SOFA! ספה לחברים שבאים לבקר.'),
      step('r5', 'bath', item('bath', 'white'), [item('bed', 'blue'), item('box', 'brown'), item('cup', 'blue')], 'BATH! אמבטיה עם המון קצף.', 2),
      step('r6', 'rug', item('rug', 'purple'), [item('bag', 'purple'), item('book', 'red'), item('box', 'red')], 'RUG! שטיח רך על הרצפה.', 2),
      step('r7', 'mirror', item('mirror', 'yellow'), [item('window', 'blue'), item('clock', 'white'), item('door', 'brown')], 'MIRROR! אני רואה את עצמי. איזה חייזר יפה!', 3),
      step('r8', 'pillow', item('pillow', 'blue'), [item('bed', 'blue'), item('sofa', 'blue'), item('cake', 'white')], 'PILLOW! כרית רכה למיטה.', 3),
    ],
  },
];

// ------------------------------- stations ---------------------------------

export const MORE_UNITS_3: UnitDef[] = [
  station({
    id: 'toys',
    order: 8,
    titleHe: 'צעצועים',
    subtitleHe: 'חנות הצעצועים של קוסמו',
    icon: [item('kite', 'red'), item('robot', 'blue'), item('balloon', 'yellow')],
    accent: '#ec4899',
    words: ['doll', 'kite', 'robot', 'drum', 'bus', 'bike', 'balloon', 'puzzle'],
    opening: TOYS_OPENING,
    review: TOYS_REVIEW,
    says: [item('doll', 'red'), item('kite', 'blue'), item('robot', 'gray'), item('drum', 'green'), item('ball', 'yellow')],
    fill: {
      id: 'toys-fill',
      type: 'fill',
      minLevel: 2,
      sentences: [
        { id: 'f1', before: 'I HAVE A', after: '.', answer: 'DOLL', bank: ['DOLL', 'KITE', 'DRUM'], hebrew: 'יש לי ___.', picture: item('doll', 'red'), wordIds: ['doll'], tipHe: 'איזה צעצוע לובש שמלה?' },
        { id: 'f2', before: 'MY', after: 'IS BLUE.', answer: 'KITE', bank: ['KITE', 'ROBOT', 'BUS'], hebrew: 'ה___ שלי כחול.', picture: item('kite', 'blue'), wordIds: ['kite'], tipHe: 'מה עף ברוח על חוט?' },
        { id: 'f3', minLevel: 3, before: 'THE', after: 'IS RED.', answer: 'BALLOON', bank: ['BALLOON', 'PUZZLE', 'BIKE'], hebrew: 'ה___ אדום.', picture: item('balloon', 'red'), wordIds: ['balloon'], tipHe: 'מה מנפחים לכבוד יום הולדת?' },
      ],
    },
    spell: [['bus'], ['doll', 'kite', 'drum']],
    teach: 'kite',
    mission: 'm-toyshop',
    unlocks: 'body',
  }),
  station({
    id: 'body',
    order: 9,
    titleHe: 'הגוף',
    subtitleHe: 'קוסמו לומד איך בנויים בני אדם',
    icon: [item('hand', 'orange'), item('eye', 'orange'), item('nose', 'orange')],
    accent: '#06b6d4',
    words: ['head', 'hand', 'eye', 'nose', 'ear', 'leg', 'mouth', 'foot'],
    opening: BODY_OPENING,
    review: BODY_REVIEW,
    says: [item('head', 'orange'), item('hand', 'orange'), item('eye', 'orange'), item('nose', 'orange'), item('hat', 'blue')],
    fill: {
      id: 'body-fill',
      type: 'fill',
      minLevel: 2,
      sentences: [
        { id: 'f1', before: 'I SEE AN', after: '.', answer: 'EYE', bank: ['EYE', 'NOSE', 'HAND'], hebrew: 'אני רואה ___.', picture: item('eye', 'orange'), wordIds: ['eye'], tipHe: 'במה רואים?' },
        { id: 'f2', before: 'MY', after: 'IS BIG.', answer: 'HAND', bank: ['HAND', 'HEAD', 'NOSE'], hebrew: 'ה___ שלי גדולה.', picture: item('hand', 'orange', 'big'), wordIds: ['hand'], tipHe: 'במה מנופפים שלום?' },
        { id: 'f3', minLevel: 3, before: 'I HAVE A SMALL', after: '.', answer: 'MOUTH', bank: ['MOUTH', 'FOOT', 'EAR'], hebrew: 'יש לי ___ קטן.', picture: item('mouth', 'orange', 'small'), wordIds: ['mouth'], tipHe: 'במה אוכלים ומדברים?' },
      ],
    },
    spell: [['leg'], ['head', 'hand', 'nose']],
    teach: 'hand',
    mission: 'm-robotfriend',
    unlocks: 'house',
  }),
  station({
    id: 'house',
    order: 10,
    titleHe: 'הבית',
    subtitleHe: 'החדר של קוסמו בחללית',
    icon: [item('bed', 'blue'), item('lamp', 'yellow'), item('sofa', 'red')],
    accent: '#84cc16',
    words: ['bed', 'lamp', 'window', 'sofa', 'bath', 'rug', 'mirror', 'pillow'],
    opening: HOUSE_OPENING,
    review: HOUSE_REVIEW,
    says: [item('bed', 'blue'), item('lamp', 'yellow'), item('window', 'blue'), item('sofa', 'red'), item('chair', 'green')],
    fill: {
      id: 'house-fill',
      type: 'fill',
      minLevel: 2,
      sentences: [
        { id: 'f1', before: 'I SEE A RED', after: '.', answer: 'BED', bank: ['BED', 'SOFA', 'LAMP'], hebrew: 'אני רואה ___ אדומה.', picture: item('bed', 'red'), wordIds: ['bed'], tipHe: 'איפה ישנים בלילה?' },
        { id: 'f2', before: 'MY', after: 'IS YELLOW.', answer: 'LAMP', bank: ['LAMP', 'WINDOW', 'BED'], hebrew: 'ה___ שלי צהובה.', picture: item('lamp', 'yellow'), wordIds: ['lamp'], tipHe: 'מה מדליקים כשחושך?' },
        { id: 'f3', minLevel: 3, before: 'THE', after: 'IS BIG.', answer: 'MIRROR', bank: ['MIRROR', 'PILLOW', 'RUG'], hebrew: 'ה___ גדולה.', picture: item('mirror', 'yellow', 'big'), wordIds: ['mirror'], tipHe: 'במה רואים את עצמנו?' },
      ],
    },
    spell: [['bed', 'rug'], ['lamp', 'sofa', 'bath']],
    teach: 'bed',
    mission: 'm-room',
  }),
];
