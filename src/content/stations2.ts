import type { ColorName, ItemSpec, Kind, Level, MissionDef, MissionStepDef, MixupRoundDef, StepDef, TeachConfig, UnitDef, WordCategory, WordDef } from '../engine/types';
import { catalog, item } from './items';

// ---------------------------------------------------------------------------
// Stations added in version 2.0: animals, food & drink, clothes & weather,
// school. Same structure and rules as the first three stations (checked by
// tests/levels.test.ts): 4 words at level 1, +2 at level 2, +2 at level 3;
// a "teach Kosmo" concept and a mission at every level; Kosmo's mix-ups open
// the station at levels 2–3, spelling and fill-in sentences from level 2.
// ---------------------------------------------------------------------------

type NounSpec = {
  id: Kind;
  en: string;
  he: string;
  say: string;
  cat: WordCategory;
  unit: string;
  min?: Level;
  colors: ColorName[];
  neg: ItemSpec[];
  line: string;
  mix?: string;
  spell?: string;
  example?: { en: string; he: string; picture: ItemSpec };
  teach?: TeachConfig;
  mission: string;
  /** "קוראים לו / לה / להם / להן" */
  explain?: string;
};

export function noun(n: NounSpec): WordDef {
  // One-colour things vary by size; the small one is kept back for memory missions (a new picture).
  const pos = n.colors.length > 1 ? n.colors.map((c) => item(n.id, c)) : [item(n.id, n.colors[0]), item(n.id, n.colors[0], 'big')];
  return {
    id: n.id,
    english: n.en,
    hebrew: n.he,
    minLevel: n.min,
    sayItHe: n.say,
    category: n.cat,
    unitId: n.unit,
    target: { dim: 'kind', value: n.id },
    illustration: { type: 'single', item: item(n.id, n.colors[0]) },
    positiveExamples: pos,
    negativeExamples: n.neg,
    practiceTypes: n.teach ? ['word_to_picture', 'picture_to_word', 'teach_example', 'check_alien', 'repair_example', 'mission'] : ['word_to_picture', 'picture_to_word', 'mission'],
    missionIds: [n.mission],
    explainHe: n.explain ?? `${n.en} זה ${n.he}`,
    discoverLineHe: n.line,
    teach: n.teach,
    example: n.example,
    kosmoSpelling: n.spell,
    kosmoMixesUp: n.mix,
  };
}

// ------------------------------- words -------------------------------------

export const MORE_WORDS: WordDef[] = [
  // ---- Animals ----
  noun({
    id: 'fish', en: 'FISH', he: 'דג', say: 'פִישׁ', cat: 'animal', unit: 'animals', colors: ['orange', 'blue', 'yellow'], mix: 'frog', spell: 'FIS', mission: 'm-zoo',
    neg: [item('bird', 'blue'), item('frog', 'green'), item('cow', 'white'), item('cat', 'orange'), item('ball', 'yellow')],
    line: 'בלוב בלוב! מי שוחה שם במים? זה דג. באנגלית קוראים לו FISH.',
    teach: {
      pool: [item('fish', 'orange'), item('bird', 'blue'), item('fish', 'blue'), item('frog', 'green'), item('fish', 'yellow'), item('bird', 'yellow')],
      testPool: catalog({ kinds: ['fish', 'bird', 'frog', 'cow', 'cat'], sizes: ['normal', 'big', 'small'] }),
      ability: { id: 'find-fish', labelHe: 'מוצא דגים', icon: 'fish' },
      meaningHe: 'דג — כל דג, בכל צבע',
      dimLabelHe: 'סוג של חיה',
    },
  }),
  noun({
    id: 'bird', en: 'BIRD', he: 'ציפור', say: 'בֶּרְד', cat: 'animal', unit: 'animals', colors: ['blue', 'red', 'yellow'], mix: 'frog', mission: 'm-zoo',
    neg: [item('fish', 'blue'), item('frog', 'green'), item('cow', 'white'), item('dog', 'brown')],
    line: 'ציוץ ציוץ! מי עף שם בשמיים? זאת ציפור. באנגלית קוראים לה BIRD.',
  }),
  noun({
    id: 'cow', en: 'COW', he: 'פרה', say: 'קָאוּ', cat: 'animal', unit: 'animals', colors: ['white'], mix: 'dog', spell: 'KAU', mission: 'm-zoo',
    neg: [item('dog', 'white'), item('fish', 'orange'), item('bird', 'red'), item('frog', 'green')],
    line: 'מווו! מי אומרת מו ונותנת לנו חלב? זאת פרה. באנגלית קוראים לה COW.',
  }),
  noun({
    id: 'frog', en: 'FROG', he: 'צפרדע', say: 'פְרוֹג', cat: 'animal', unit: 'animals', colors: ['green'], mix: 'fish', spell: 'FROGG', mission: 'm-zoo',
    neg: [item('fish', 'yellow'), item('bird', 'blue'), item('cow', 'white'), item('apple', 'green')],
    line: 'קוואק! מי קופץ ליד הבריכה? זאת צפרדע. באנגלית קוראים לה FROG.',
  }),
  noun({
    id: 'lion', en: 'LION', he: 'אריה', say: 'לַיְאוֹן', cat: 'animal', unit: 'animals', min: 2, colors: ['orange'], mix: 'cat', spell: 'LAION', mission: 'm-zoo',
    neg: [item('cat', 'orange'), item('monkey', 'brown'), item('cow', 'white'), item('fish', 'orange')],
    line: 'גררר! מי זה עם הרעמה הגדולה? זה אריה. באנגלית קוראים לו LION.',
    example: { en: 'I SEE A BIG LION.', he: 'אני רואה אריה גדול.', picture: item('lion', 'orange', 'big') },
  }),
  noun({
    id: 'monkey', en: 'MONKEY', he: 'קוף', say: 'מַנְקִי', cat: 'animal', unit: 'animals', min: 2, colors: ['brown'], mix: 'dog', mission: 'm-zoo',
    neg: [item('dog', 'brown'), item('lion', 'orange'), item('bird', 'yellow'), item('frog', 'green')],
    line: 'מי מטפס על העץ ואוהב בננות? זה קוף. באנגלית קוראים לו MONKEY.',
    example: { en: 'MY MONKEY IS SMALL.', he: 'הקוף שלי קטן.', picture: item('monkey', 'brown', 'small') },
  }),
  noun({
    id: 'elephant', en: 'ELEPHANT', he: 'פיל', say: 'אֶלֶפַנְט', cat: 'animal', unit: 'animals', min: 3, colors: ['gray'], mix: 'cow', mission: 'm-zoo',
    neg: [item('cow', 'white'), item('lion', 'orange'), item('rabbit', 'gray'), item('monkey', 'brown')],
    line: 'איזה חדק ארוך! זה פיל, החיה הכי גדולה ביבשה. באנגלית קוראים לו ELEPHANT.',
    example: { en: 'THE ELEPHANT IS BIG.', he: 'הפיל גדול.', picture: item('elephant', 'gray', 'big') },
  }),
  noun({
    id: 'rabbit', en: 'RABBIT', he: 'ארנב', say: 'רֶבִּיט', cat: 'animal', unit: 'animals', min: 3, colors: ['white', 'gray', 'brown'], mix: 'cat', mission: 'm-zoo',
    neg: [item('cat', 'white'), item('elephant', 'gray'), item('monkey', 'brown'), item('frog', 'green')],
    line: 'מי אוהב גזר ויש לו אוזניים ארוכות? זה ארנב. באנגלית קוראים לו RABBIT.',
    example: { en: 'I HAVE A SMALL RABBIT.', he: 'יש לי ארנב קטן.', picture: item('rabbit', 'white', 'small') },
  }),

  // ---- Food & drink ----
  noun({
    id: 'bread', en: 'BREAD', he: 'לחם', say: 'בְּרֶד', cat: 'food', unit: 'food', colors: ['brown'], mix: 'milk', spell: 'BRED', mission: 'm-picnic',
    neg: [item('milk', 'white'), item('egg', 'white'), item('banana', 'yellow'), item('apple', 'red')],
    line: 'איזה ריח טוב יוצא מהתנור! זה לחם. באנגלית קוראים לו BREAD.',
  }),
  noun({
    id: 'milk', en: 'MILK', he: 'חלב', say: 'מִילְק', cat: 'food', unit: 'food', colors: ['white'], mix: 'bread', spell: 'MILC', mission: 'm-picnic',
    neg: [item('bread', 'brown'), item('egg', 'brown'), item('banana', 'green'), item('cup', 'blue')],
    line: 'כוס לבנה ומלאה, שותים אותה בבוקר — זה חלב. באנגלית קוראים לו MILK.',
  }),
  noun({
    id: 'egg', en: 'EGG', he: 'ביצה', say: 'אֶג', cat: 'food', unit: 'food', colors: ['white', 'brown'], mix: 'ball', spell: 'EG', mission: 'm-picnic',
    neg: [item('ball', 'yellow'), item('bread', 'brown'), item('milk', 'white'), item('banana', 'yellow')],
    line: 'מה התרנגולת הטילה? ביצה! באנגלית קוראים לה EGG.',
  }),
  noun({
    id: 'banana', en: 'BANANA', he: 'בננה', say: 'בָּנָנָה', cat: 'food', unit: 'food', colors: ['yellow', 'green'], mix: 'apple', mission: 'm-picnic',
    neg: [item('apple', 'yellow'), item('egg', 'white'), item('bread', 'brown'), item('milk', 'white'), item('apple', 'green')],
    line: 'ארוכה, מתוקה ומקלפים אותה — זאת בננה. באנגלית קוראים לה BANANA.',
    teach: {
      pool: [item('banana', 'yellow'), item('apple', 'yellow'), item('banana', 'green'), item('apple', 'green'), item('banana', 'yellow', 'small'), item('egg', 'white')],
      testPool: catalog({ kinds: ['banana', 'apple', 'egg', 'bread', 'milk'], sizes: ['normal', 'big', 'small'] }),
      ability: { id: 'find-bananas', labelHe: 'מוצא בננות', icon: 'banana' },
      meaningHe: 'בננה — כל בננה, צהובה או ירוקה',
      dimLabelHe: 'סוג של אוכל',
    },
  }),
  noun({
    id: 'pizza', en: 'PIZZA', he: 'פיצה', say: 'פִּיצָה', cat: 'food', unit: 'food', min: 2, colors: ['orange'], mix: 'cake', mission: 'm-picnic',
    neg: [item('cake', 'brown'), item('bread', 'brown'), item('egg', 'white'), item('banana', 'yellow')],
    line: 'משולש חם עם גבינה ורוטב — זאת פיצה! באנגלית קוראים לה PIZZA.',
    example: { en: 'I LIKE PIZZA.', he: 'אני אוהב פיצה.', picture: item('pizza', 'orange') },
  }),
  noun({
    id: 'cake', en: 'CAKE', he: 'עוגה', say: 'קֵייק', cat: 'food', unit: 'food', min: 2, colors: ['brown', 'white', 'purple'], mix: 'bread', spell: 'KEIK', mission: 'm-picnic',
    neg: [item('pizza', 'orange'), item('bread', 'brown'), item('egg', 'brown'), item('milk', 'white')],
    line: 'יום הולדת שמח! מה יש עם נר? עוגה! באנגלית קוראים לה CAKE.',
    example: { en: 'MY CAKE IS BIG.', he: 'העוגה שלי גדולה.', picture: item('cake', 'brown', 'big') },
  }),
  noun({
    id: 'cheese', en: 'CHEESE', he: 'גבינה', say: "צִ'יז", cat: 'food', unit: 'food', min: 3, colors: ['yellow'], mix: 'cake', mission: 'm-picnic',
    neg: [item('cake', 'white'), item('bread', 'brown'), item('banana', 'yellow'), item('water', 'blue')],
    line: 'צהובה ועם חורים, העכבר אוהב אותה — זאת גבינה. באנגלית קוראים לה CHEESE.',
    example: { en: 'THE CHEESE IS YELLOW.', he: 'הגבינה צהובה.', picture: item('cheese', 'yellow') },
  }),
  noun({
    id: 'water', en: 'WATER', he: 'מים', say: 'ווֹטֶר', cat: 'food', unit: 'food', min: 3, colors: ['blue'], mix: 'milk', mission: 'm-picnic',
    explain: 'WATER זה מים',
    neg: [item('milk', 'white'), item('cheese', 'yellow'), item('cup', 'red'), item('egg', 'white')],
    line: 'כשצמאים שותים מים! באנגלית קוראים להם WATER.',
    example: { en: 'I DRINK WATER.', he: 'אני שותה מים.', picture: item('water', 'blue') },
  }),

  // ---- Clothes & weather ----
  noun({
    id: 'shirt', en: 'SHIRT', he: 'חולצה', say: 'שֶׁרְט', cat: 'clothing', unit: 'clothes', colors: ['red', 'blue', 'yellow', 'green', 'purple'], mix: 'hat', spell: 'SHERT', mission: 'm-suitcase',
    neg: [item('hat', 'red'), item('shoes', 'blue'), item('sun', 'yellow'), item('rain', 'gray'), item('dress', 'purple')],
    line: 'את זה לובשים על הגוף, עם שרוולים — זאת חולצה. באנגלית קוראים לה SHIRT.',
    teach: {
      pool: [item('shirt', 'red'), item('dress', 'red'), item('shirt', 'blue'), item('coat', 'blue'), item('shirt', 'green'), item('hat', 'green')],
      testPool: catalog({ kinds: ['shirt', 'dress', 'coat', 'hat', 'shoes'], sizes: ['normal', 'big', 'small'] }),
      ability: { id: 'find-shirts', labelHe: 'מוצא חולצות', icon: 'shirt' },
      meaningHe: 'חולצה — כל חולצה, בכל צבע',
      dimLabelHe: 'סוג של בגד',
    },
  }),
  noun({
    id: 'shoes', en: 'SHOES', he: 'נעליים', say: 'שׁוּז', cat: 'clothing', unit: 'clothes', colors: ['brown', 'black', 'red', 'blue'], mix: 'shirt', spell: 'SHUZ', mission: 'm-suitcase',
    explain: 'SHOES זה נעליים',
    neg: [item('shirt', 'blue'), item('hat', 'red'), item('sun', 'yellow'), item('ball', 'red')],
    line: 'את אלה נועלים על הרגליים — אלה נעליים. באנגלית קוראים להן SHOES.',
  }),
  noun({
    id: 'sun', en: 'SUN', he: 'שמש', say: 'סַאן', cat: 'weather', unit: 'clothes', colors: ['yellow'], mix: 'star', spell: 'SAN', mission: 'm-suitcase',
    neg: [item('star', 'yellow'), item('rain', 'gray'), item('ball', 'yellow'), item('shirt', 'yellow')],
    line: 'איזה חם! מה זורח בשמיים? השמש! באנגלית קוראים לה SUN.',
  }),
  noun({
    id: 'rain', en: 'RAIN', he: 'גשם', say: 'רֵיין', cat: 'weather', unit: 'clothes', colors: ['gray'], mix: 'sun', spell: 'REIN', mission: 'm-suitcase',
    neg: [item('sun', 'yellow'), item('shoes', 'blue'), item('star', 'purple'), item('shirt', 'blue')],
    line: 'טיף, טיף, טיף! מה יורד מהענן? גשם! באנגלית קוראים לו RAIN.',
  }),
  noun({
    id: 'dress', en: 'DRESS', he: 'שמלה', say: 'דְּרֶס', cat: 'clothing', unit: 'clothes', min: 2, colors: ['red', 'blue', 'purple', 'yellow'], mix: 'shirt', mission: 'm-suitcase',
    neg: [item('shirt', 'red'), item('coat', 'blue'), item('hat', 'purple'), item('shoes', 'red')],
    line: 'איזו שמלה יפה, היא מסתובבת כשרוקדים! באנגלית קוראים לה DRESS.',
    example: { en: 'I HAVE A RED DRESS.', he: 'יש לי שמלה אדומה.', picture: item('dress', 'red') },
  }),
  noun({
    id: 'coat', en: 'COAT', he: 'מעיל', say: 'קוֹאוּט', cat: 'clothing', unit: 'clothes', min: 2, colors: ['blue', 'red', 'green', 'brown'], mix: 'hat', spell: 'KOUT', mission: 'm-suitcase',
    neg: [item('hat', 'blue'), item('shirt', 'green'), item('dress', 'red'), item('shoes', 'brown')],
    line: 'קר בחוץ? לובשים מעיל חם! באנגלית קוראים לו COAT.',
    example: { en: 'MY COAT IS BLUE.', he: 'המעיל שלי כחול.', picture: item('coat', 'blue') },
  }),
  noun({
    id: 'snow', en: 'SNOW', he: 'שלג', say: 'סְנוֹאוּ', cat: 'weather', unit: 'clothes', min: 3, colors: ['white'], mix: 'rain', mission: 'm-suitcase',
    neg: [item('rain', 'gray'), item('sun', 'yellow'), item('star', 'yellow'), item('socks', 'blue')],
    line: 'לבן וקר ויורד מהשמיים בחורף — זה שלג! באנגלית קוראים לו SNOW.',
    example: { en: 'I SEE WHITE SNOW.', he: 'אני רואה שלג לבן.', picture: item('snow', 'white') },
  }),
  noun({
    id: 'socks', en: 'SOCKS', he: 'גרביים', say: 'סוֹקְס', cat: 'clothing', unit: 'clothes', min: 3, colors: ['red', 'blue', 'yellow', 'green'], mix: 'shoes', mission: 'm-suitcase',
    explain: 'SOCKS זה גרביים',
    neg: [item('shoes', 'red'), item('shirt', 'yellow'), item('coat', 'green'), item('snow', 'white')],
    line: 'לפני הנעליים שמים על הרגליים גרביים. באנגלית קוראים להם SOCKS.',
    example: { en: 'MY SOCKS ARE GREEN.', he: 'הגרביים שלי ירוקים.', picture: item('socks', 'green') },
  }),

  // ---- School ----
  noun({
    id: 'book', en: 'BOOK', he: 'ספר', say: 'בּוּק', cat: 'school', unit: 'school', colors: ['red', 'blue', 'green', 'yellow'], mix: 'bag', spell: 'BUK', mission: 'm-schoolbag',
    neg: [item('bag', 'red'), item('box', 'blue'), item('pen', 'blue'), item('chair', 'green')],
    line: 'פותחים אותו וקוראים בו סיפור — זה ספר. באנגלית קוראים לו BOOK.',
  }),
  noun({
    id: 'pen', en: 'PEN', he: 'עט', say: 'פֶּן', cat: 'school', unit: 'school', colors: ['blue', 'red', 'black'], mix: 'key', spell: 'PENN', mission: 'm-schoolbag',
    neg: [item('key', 'gray'), item('pencil', 'yellow'), item('book', 'blue'), item('bag', 'red'), item('ruler', 'blue')],
    line: 'כותבים בו בדיו — זה עט. באנגלית קוראים לו PEN.',
    teach: {
      pool: [item('pen', 'blue'), item('pencil', 'yellow'), item('pen', 'red'), item('ruler', 'blue'), item('pen', 'black'), item('book', 'red')],
      testPool: catalog({ kinds: ['pen', 'pencil', 'ruler', 'book', 'key', 'bag'], sizes: ['normal', 'big', 'small'] }),
      ability: { id: 'find-pens', labelHe: 'מוצא עטים', icon: 'pen' },
      meaningHe: 'עט — כל עט, בכל צבע',
      dimLabelHe: 'סוג של כלי כתיבה',
    },
  }),
  noun({
    id: 'bag', en: 'BAG', he: 'תיק', say: 'בֶּג', cat: 'school', unit: 'school', colors: ['red', 'blue', 'green', 'purple'], mix: 'box', spell: 'BEG', mission: 'm-schoolbag',
    neg: [item('box', 'red'), item('book', 'green'), item('chair', 'blue'), item('hat', 'purple')],
    line: 'שמים בו את כל הספרים והולכים איתו לבית הספר — זה תיק. באנגלית קוראים לו BAG.',
  }),
  noun({
    id: 'chair', en: 'CHAIR', he: 'כיסא', say: "צֶ'ר", cat: 'school', unit: 'school', colors: ['brown', 'red', 'blue', 'green'], mix: 'car', spell: 'CHER', mission: 'm-schoolbag',
    neg: [item('car', 'red'), item('table', 'brown'), item('bag', 'blue'), item('book', 'green')],
    line: 'יושבים עליו בכיתה — זה כיסא. באנגלית קוראים לו CHAIR.',
  }),
  noun({
    id: 'pencil', en: 'PENCIL', he: 'עיפרון', say: 'פֶּנְסִיל', cat: 'school', unit: 'school', min: 2, colors: ['yellow', 'red', 'blue'], mix: 'pen', spell: 'PENSIL', mission: 'm-schoolbag',
    neg: [item('pen', 'blue'), item('ruler', 'yellow'), item('book', 'red'), item('key', 'yellow')],
    line: 'כותבים בו ואפשר גם למחוק — זה עיפרון. באנגלית קוראים לו PENCIL.',
    example: { en: 'I HAVE A YELLOW PENCIL.', he: 'יש לי עיפרון צהוב.', picture: item('pencil', 'yellow') },
  }),
  noun({
    id: 'ruler', en: 'RULER', he: 'סרגל', say: 'רוּלֶר', cat: 'school', unit: 'school', min: 2, colors: ['yellow', 'blue', 'green'], mix: 'pencil', mission: 'm-schoolbag',
    neg: [item('pencil', 'blue'), item('pen', 'red'), item('book', 'yellow'), item('bag', 'green')],
    line: 'מודדים בו ומותחים איתו קו ישר — זה סרגל. באנגלית קוראים לו RULER.',
    example: { en: 'MY RULER IS BLUE.', he: 'הסרגל שלי כחול.', picture: item('ruler', 'blue') },
  }),
  noun({
    id: 'clock', en: 'CLOCK', he: 'שעון', say: 'קְלוֹק', cat: 'school', unit: 'school', min: 3, colors: ['red', 'blue', 'white'], mix: 'ball', mission: 'm-schoolbag',
    neg: [item('ball', 'red'), item('eraser', 'blue'), item('book', 'blue'), item('bag', 'red')],
    line: 'טיק טק, טיק טק! מה השעה? זה שעון. באנגלית קוראים לו CLOCK.',
    example: { en: 'THE CLOCK IS BIG.', he: 'השעון גדול.', picture: item('clock', 'red', 'big') },
  }),
  noun({
    id: 'eraser', en: 'ERASER', he: 'מחק', say: 'אִירֵייזֶר', cat: 'school', unit: 'school', min: 3, colors: ['white', 'red', 'blue'], mix: 'box', mission: 'm-schoolbag',
    neg: [item('box', 'red'), item('clock', 'white'), item('pencil', 'red'), item('ruler', 'blue')],
    line: 'טעיתם בעיפרון? מוחקים עם מחק! באנגלית קוראים לו ERASER.',
    example: { en: 'I HAVE A SMALL ERASER.', he: 'יש לי מחק קטן.', picture: item('eraser', 'white', 'small') },
  }),
];

const EN: Record<string, string> = Object.fromEntries(
  [
    ...MORE_WORDS.map((w) => [w.id, w.english]),
    ...['apple', 'ball', 'cat', 'dog', 'car', 'hat', 'cup', 'key', 'box', 'star', 'table'].map((id) => [id, id.toUpperCase()]),
  ],
);

// ------------------------- Kosmo's mix-up rounds ----------------------------

/** One "Kosmo describes the picture" round. `others` = the wrong choices (never Kosmo's look-alike). */
export function round(id: string, picture: ItemSpec, sentence: string, focus: string, others: string[], hebrew: string, tipHe: string, lv: { minLevel?: Level; maxLevel?: Level } = {}): MixupRoundDef {
  const tokens = sentence.split(' ');
  const right = EN[focus];
  return { id, ...lv, picture, tokens, focusAt: tokens.indexOf(right), focus, choices: [right, ...others], hebrew, tipHe, wordIds: [focus] };
}
export const L2 = { maxLevel: 2 as Level };
export const L3 = { minLevel: 3 as Level };
export const AT2 = { minLevel: 2 as Level };

const ANIMALS_OPENING: MixupRoundDef[] = [
  round('a2-1', item('fish', 'orange'), 'I SEE A FISH', 'fish', ['BIRD', 'COW'], 'אני רואה דג.', 'איזו חיה שוחה במים?', L2),
  round('a2-2', item('frog', 'green'), 'I SEE A FROG', 'frog', ['BIRD', 'COW'], 'אני רואה צפרדע.', 'איזו חיה ירוקה קופצת ליד הבריכה?', L2),
  round('a2-3', item('bird', 'blue'), 'MY BIRD IS BLUE', 'bird', ['COW', 'FISH'], 'הציפור שלי כחולה.', 'איזו חיה עפה בשמיים?', L2),
  round('a2-4', item('fish', 'yellow'), 'THE FISH IS YELLOW', 'fish', ['COW', 'BIRD'], 'הדג צהוב.', 'איזו חיה שוחה במים?', L2),
  round('a2-5', item('cow', 'white'), 'I SEE A COW', 'cow', ['FISH', 'FROG'], 'אני רואה פרה.', 'איזו חיה אומרת "מו"?', L2),
  round('a3-1', item('fish', 'yellow', 'big'), 'I SEE A BIG YELLOW FISH', 'fish', ['BIRD', 'LION'], 'אני רואה דג צהוב גדול.', 'איזו חיה שוחה במים?', L3),
  round('a3-2', item('frog', 'green', 'small'), 'THE FROG IS SMALL AND GREEN', 'frog', ['BIRD', 'MONKEY'], 'הצפרדע קטנה וירוקה.', 'איזו חיה ירוקה קופצת ליד הבריכה?', L3),
  round('a3-3', item('bird', 'red'), 'I HAVE A RED BIRD', 'bird', ['COW', 'LION'], 'יש לי ציפור אדומה.', 'איזו חיה עפה בשמיים?', L3),
  round('a3-4', item('lion', 'orange', 'big'), 'THE LION IS VERY BIG', 'lion', ['MONKEY', 'COW'], 'האריה גדול מאוד.', 'איזו חיה עם רעמה גדולה?', L3),
  round('a3-5', item('monkey', 'brown', 'small'), 'I SEE A SMALL MONKEY', 'monkey', ['LION', 'BIRD'], 'אני רואה קוף קטן.', 'איזו חיה מטפסת על עצים?', L3),
  round('a3-6', item('fish', 'blue', 'big'), 'THIS IS A BIG BLUE FISH', 'fish', ['COW', 'LION'], 'זה דג כחול גדול.', 'איזו חיה שוחה במים?', L3),
  round('a3-7', item('cow', 'white', 'big'), 'THE COW IS BIG AND WHITE', 'cow', ['LION', 'MONKEY'], 'הפרה גדולה ולבנה.', 'איזו חיה אומרת "מו"?', L3),
];
const ANIMALS_REVIEW: MixupRoundDef[] = [
  round('ak-1', item('lion', 'orange'), 'I SEE A LION', 'lion', ['MONKEY', 'BIRD'], 'אני רואה אריה.', 'איזו חיה עם רעמה גדולה?', AT2),
  round('ak-2', item('monkey', 'brown', 'small'), 'MY MONKEY IS SMALL', 'monkey', ['FROG', 'COW'], 'הקוף שלי קטן.', 'איזו חיה מטפסת על עצים?', AT2),
  round('ak-3', item('bird', 'yellow'), 'THE BIRD IS YELLOW', 'bird', ['FISH', 'LION'], 'הציפור צהובה.', 'איזו חיה עפה בשמיים?', AT2),
  round('ak-4', item('elephant', 'gray', 'big'), 'I SEE A BIG GRAY ELEPHANT', 'elephant', ['RABBIT', 'LION'], 'אני רואה פיל אפור גדול.', 'איזו חיה עם חדק ארוך?', L3),
  round('ak-5', item('rabbit', 'white', 'small'), 'THE RABBIT IS SMALL AND WHITE', 'rabbit', ['MONKEY', 'ELEPHANT'], 'הארנב קטן ולבן.', 'איזו חיה עם אוזניים ארוכות?', L3),
];

const FOOD_OPENING: MixupRoundDef[] = [
  round('f2-1', item('milk', 'white'), 'I SEE MILK', 'milk', ['EGG', 'BANANA'], 'אני רואה חלב.', 'מה שותים מהכוס הלבנה?', L2),
  round('f2-2', item('bread', 'brown'), 'I HAVE BREAD', 'bread', ['EGG', 'BANANA'], 'יש לי לחם.', 'מה אופים בתנור?', L2),
  round('f2-3', item('egg', 'white'), 'I SEE AN EGG', 'egg', ['MILK', 'BREAD'], 'אני רואה ביצה.', 'מה התרנגולת מטילה?', L2),
  round('f2-4', item('milk', 'white'), 'THIS IS MILK', 'milk', ['EGG', 'BANANA'], 'זה חלב.', 'מה שותים מהכוס הלבנה?', L2),
  round('f2-5', item('banana', 'yellow'), 'MY BANANA IS YELLOW', 'banana', ['BREAD', 'EGG'], 'הבננה שלי צהובה.', 'איזה פרי ארוך מקלפים?', L2),
  round('f3-1', item('milk', 'white'), 'I SEE SOME WHITE MILK', 'milk', ['EGG', 'PIZZA'], 'אני רואה קצת חלב לבן.', 'מה שותים מהכוס הלבנה?', L3),
  round('f3-2', item('bread', 'brown', 'big'), 'I HAVE SOME BIG BREAD', 'bread', ['EGG', 'BANANA'], 'יש לי לחם גדול.', 'מה אופים בתנור?', L3),
  round('f3-3', item('egg', 'brown', 'small'), 'THE EGG IS BROWN AND SMALL', 'egg', ['CAKE', 'PIZZA'], 'הביצה חומה וקטנה.', 'מה התרנגולת מטילה?', L3),
  round('f3-4', item('pizza', 'orange', 'big'), 'I SEE A BIG HOT PIZZA', 'pizza', ['BREAD', 'MILK'], 'אני רואה פיצה חמה וגדולה.', 'מה המשולש החם עם הגבינה?', L3),
  round('f3-5', item('cake', 'purple'), 'MY CAKE IS PURPLE AND SWEET', 'cake', ['PIZZA', 'EGG'], 'העוגה שלי סגולה ומתוקה.', 'מה אוכלים ביום הולדת?', L3),
  round('f3-6', item('milk', 'white'), 'THIS IS SOME COLD MILK', 'milk', ['EGG', 'BANANA'], 'זה קצת חלב קר.', 'מה שותים מהכוס הלבנה?', L3),
  round('f3-7', item('banana', 'green'), 'I HAVE A GREEN BANANA', 'banana', ['BREAD', 'MILK'], 'יש לי בננה ירוקה.', 'איזה פרי ארוך מקלפים?', L3),
];
const FOOD_REVIEW: MixupRoundDef[] = [
  round('fk-1', item('pizza', 'orange'), 'I SEE A PIZZA', 'pizza', ['BREAD', 'EGG'], 'אני רואה פיצה.', 'מה המשולש החם עם הגבינה?', AT2),
  round('fk-2', item('cake', 'brown', 'big'), 'MY CAKE IS BIG', 'cake', ['PIZZA', 'MILK'], 'העוגה שלי גדולה.', 'מה אוכלים ביום הולדת?', AT2),
  round('fk-3', item('egg', 'white'), 'I HAVE AN EGG', 'egg', ['CAKE', 'PIZZA'], 'יש לי ביצה.', 'מה התרנגולת מטילה?', AT2),
  round('fk-4', item('cheese', 'yellow'), 'I SEE SOME YELLOW CHEESE', 'cheese', ['WATER', 'EGG'], 'אני רואה גבינה צהובה.', 'מה צהוב ועם חורים?', L3),
  round('fk-5', item('water', 'blue'), 'I DRINK A LOT OF WATER', 'water', ['CHEESE', 'BREAD'], 'אני שותה הרבה מים.', 'מה שותים כשצמאים?', L3),
];

const CLOTHES_OPENING: MixupRoundDef[] = [
  round('c2-1', item('shoes', 'red'), 'I SEE RED SHOES', 'shoes', ['SUN', 'RAIN'], 'אני רואה נעליים אדומות.', 'מה נועלים על הרגליים?', L2),
  round('c2-2', item('sun', 'yellow'), 'I SEE THE SUN', 'sun', ['RAIN', 'SHOES'], 'אני רואה את השמש.', 'מה זורח בשמיים ביום חם?', L2),
  round('c2-3', item('rain', 'gray'), 'I SEE RAIN', 'rain', ['SHOES', 'SHIRT'], 'אני רואה גשם.', 'מה יורד מהענן?', L2),
  round('c2-4', item('shoes', 'blue'), 'MY SHOES ARE BLUE', 'shoes', ['RAIN', 'SUN'], 'הנעליים שלי כחולות.', 'מה נועלים על הרגליים?', L2),
  round('c2-5', item('shirt', 'yellow'), 'MY SHIRT IS YELLOW', 'shirt', ['SHOES', 'SUN'], 'החולצה שלי צהובה.', 'מה לובשים על הגוף?', L2),
  round('c3-1', item('shoes', 'brown', 'big'), 'I HAVE BIG BROWN SHOES', 'shoes', ['SUN', 'RAIN'], 'יש לי נעליים חומות גדולות.', 'מה נועלים על הרגליים?', L3),
  round('c3-2', item('sun', 'yellow', 'big'), 'I SEE A BIG YELLOW SUN', 'sun', ['RAIN', 'COAT'], 'אני רואה שמש צהובה גדולה.', 'מה זורח בשמיים ביום חם?', L3),
  round('c3-3', item('rain', 'gray'), 'THERE IS A LOT OF RAIN', 'rain', ['SHOES', 'DRESS'], 'יש הרבה גשם.', 'מה יורד מהענן?', L3),
  round('c3-4', item('dress', 'purple'), 'I HAVE A PRETTY PURPLE DRESS', 'dress', ['COAT', 'SHOES'], 'יש לי שמלה סגולה יפה.', 'איזה בגד מסתובב כשרוקדים?', L3),
  round('c3-5', item('coat', 'green', 'big'), 'MY COAT IS BIG AND GREEN', 'coat', ['DRESS', 'SUN'], 'המעיל שלי גדול וירוק.', 'מה לובשים כשקר בחוץ?', L3),
  round('c3-6', item('shoes', 'red'), 'THESE ARE MY RED SHOES', 'shoes', ['RAIN', 'SUN'], 'אלה הנעליים האדומות שלי.', 'מה נועלים על הרגליים?', L3),
  round('c3-7', item('shirt', 'blue', 'small'), 'MY SHIRT IS BLUE AND SMALL', 'shirt', ['SHOES', 'COAT'], 'החולצה שלי כחולה וקטנה.', 'מה לובשים על הגוף?', L3),
];
const CLOTHES_REVIEW: MixupRoundDef[] = [
  round('ck-1', item('dress', 'red'), 'I SEE A RED DRESS', 'dress', ['COAT', 'SUN'], 'אני רואה שמלה אדומה.', 'איזה בגד מסתובב כשרוקדים?', AT2),
  round('ck-2', item('coat', 'blue'), 'MY COAT IS BLUE', 'coat', ['DRESS', 'RAIN'], 'המעיל שלי כחול.', 'מה לובשים כשקר בחוץ?', AT2),
  round('ck-3', item('rain', 'gray'), 'I SEE RAIN', 'rain', ['COAT', 'DRESS'], 'אני רואה גשם.', 'מה יורד מהענן?', AT2),
  round('ck-4', item('snow', 'white'), 'I SEE A LOT OF WHITE SNOW', 'snow', ['SOCKS', 'SUN'], 'אני רואה הרבה שלג לבן.', 'מה לבן וקר ויורד בחורף?', L3),
  round('ck-5', item('socks', 'yellow', 'small'), 'MY SOCKS ARE YELLOW AND SMALL', 'socks', ['SNOW', 'COAT'], 'הגרביים שלי צהובים וקטנים.', 'מה שמים על הרגליים לפני הנעליים?', L3),
];

const SCHOOL_OPENING: MixupRoundDef[] = [
  round('s2-1', item('book', 'red'), 'I SEE A RED BOOK', 'book', ['PEN', 'CHAIR'], 'אני רואה ספר אדום.', 'במה קוראים סיפור?', L2),
  round('s2-2', item('bag', 'blue'), 'I HAVE A BLUE BAG', 'bag', ['PEN', 'CHAIR'], 'יש לי תיק כחול.', 'במה שמים את הספרים?', L2),
  round('s2-3', item('chair', 'brown'), 'I SEE A CHAIR', 'chair', ['BOOK', 'PEN'], 'אני רואה כיסא.', 'על מה יושבים בכיתה?', L2),
  round('s2-4', item('book', 'blue'), 'MY BOOK IS BLUE', 'book', ['PEN', 'CHAIR'], 'הספר שלי כחול.', 'במה קוראים סיפור?', L2),
  round('s2-5', item('pen', 'blue'), 'I HAVE A PEN', 'pen', ['BOOK', 'BAG'], 'יש לי עט.', 'במה כותבים בדיו?', L2),
  round('s3-1', item('book', 'green', 'big'), 'I SEE A BIG GREEN BOOK', 'book', ['PEN', 'CHAIR'], 'אני רואה ספר ירוק גדול.', 'במה קוראים סיפור?', L3),
  round('s3-2', item('bag', 'purple', 'big'), 'MY BAG IS PURPLE AND BIG', 'bag', ['PENCIL', 'CHAIR'], 'התיק שלי סגול וגדול.', 'במה שמים את הספרים?', L3),
  round('s3-3', item('chair', 'red', 'small'), 'I HAVE A SMALL RED CHAIR', 'chair', ['BOOK', 'RULER'], 'יש לי כיסא אדום קטן.', 'על מה יושבים בכיתה?', L3),
  round('s3-4', item('pencil', 'yellow'), 'I HAVE A LONG YELLOW PENCIL', 'pencil', ['RULER', 'BOOK'], 'יש לי עיפרון צהוב וארוך.', 'במה כותבים ואפשר למחוק?', L3),
  round('s3-5', item('ruler', 'blue'), 'MY RULER IS BLUE AND LONG', 'ruler', ['BOOK', 'BAG'], 'הסרגל שלי כחול וארוך.', 'במה מותחים קו ישר?', L3),
  round('s3-6', item('book', 'red'), 'THIS IS MY RED BOOK', 'book', ['PEN', 'CHAIR'], 'זה הספר האדום שלי.', 'במה קוראים סיפור?', L3),
  round('s3-7', item('pen', 'black'), 'THIS PEN IS BLACK AND NEW', 'pen', ['RULER', 'CHAIR'], 'העט הזה שחור וחדש.', 'במה כותבים בדיו?', L3),
];
const SCHOOL_REVIEW: MixupRoundDef[] = [
  round('sk-1', item('pencil', 'red'), 'I SEE A RED PENCIL', 'pencil', ['RULER', 'BAG'], 'אני רואה עיפרון אדום.', 'במה כותבים ואפשר למחוק?', AT2),
  round('sk-2', item('ruler', 'green'), 'MY RULER IS GREEN', 'ruler', ['BOOK', 'CHAIR'], 'הסרגל שלי ירוק.', 'במה מותחים קו ישר?', AT2),
  round('sk-3', item('bag', 'red'), 'I HAVE A RED BAG', 'bag', ['PENCIL', 'RULER'], 'יש לי תיק אדום.', 'במה שמים את הספרים?', AT2),
  round('sk-4', item('clock', 'blue', 'big'), 'I SEE A BIG BLUE CLOCK', 'clock', ['ERASER', 'BAG'], 'אני רואה שעון כחול גדול.', 'מה אומר לנו מה השעה?', L3),
  round('sk-5', item('eraser', 'white', 'small'), 'MY ERASER IS SMALL AND WHITE', 'eraser', ['CLOCK', 'RULER'], 'המחק שלי קטן ולבן.', 'במה מוחקים טעות?', L3),
];

// ------------------------------- missions ----------------------------------

function step(id: string, wordId: string, answer: ItemSpec, distractors: ItemSpec[], doneHe: string, minLevel?: Level): MissionStepDef {
  const w = MORE_WORDS.find((x) => x.id === wordId)!;
  return { id, minLevel, promptEn: w.english, promptHe: w.hebrew, wordIds: [wordId], answer, distractors, effect: { type: 'collect' }, doneHe };
}

export const MORE_MISSIONS: MissionDef[] = [
  {
    id: 'm-zoo',
    unitId: 'animals',
    titleHe: 'גן החיות של החללית',
    introHe: 'אני בונה גן חיות קטן בחללית. תעזרו לי להביא את החיות?',
    scene: 'zoo',
    requiredAbility: 'find-fish',
    rewardHe: 'גן החיות של החללית מלא חיות!',
    rewardId: 'space-zoo',
    steps: [
      step('z1', 'fish', item('fish', 'blue'), [item('bird', 'blue'), item('frog', 'green'), item('cow', 'white')], 'FISH! הדג קפץ לאקווריום.'),
      step('z2', 'bird', item('bird', 'red'), [item('fish', 'orange'), item('cow', 'white'), item('frog', 'green')], 'BIRD! הציפור עפה לכלוב הגדול.'),
      step('z3', 'cow', item('cow', 'white'), [item('dog', 'brown'), item('fish', 'yellow'), item('bird', 'yellow')], 'COW! מווו — יש לנו פרה בחללית!'),
      step('z4', 'frog', item('frog', 'green'), [item('fish', 'orange'), item('bird', 'blue'), item('cat', 'gray')], 'FROG! הצפרדע קפצה לבריכה.'),
      step('z5', 'lion', item('lion', 'orange'), [item('cat', 'orange'), item('monkey', 'brown'), item('cow', 'white')], 'LION! גררר — האריה הגיע.', 2),
      step('z6', 'monkey', item('monkey', 'brown'), [item('lion', 'orange'), item('dog', 'brown'), item('bird', 'yellow')], 'MONKEY! הקוף מטפס על הקיר של החללית.', 2),
      step('z7', 'elephant', item('elephant', 'gray'), [item('cow', 'white'), item('lion', 'orange'), item('rabbit', 'gray')], 'ELEPHANT! איזה פיל גדול, הוא בקושי נכנס!', 3),
      step('z8', 'rabbit', item('rabbit', 'white'), [item('cat', 'white'), item('elephant', 'gray'), item('frog', 'green')], 'RABBIT! הארנב קפץ פנימה.', 3),
    ],
  },
  {
    id: 'm-picnic',
    unitId: 'food',
    titleHe: 'פיקניק על הירח',
    introHe: 'אני עורך פיקניק על הירח. תעזרו לי למלא את הסל?',
    scene: 'picnic',
    requiredAbility: 'find-bananas',
    rewardHe: 'סל הפיקניק מלא! בתיאבון!',
    rewardId: 'moon-picnic',
    steps: [
      step('p1', 'bread', item('bread', 'brown'), [item('egg', 'brown'), item('milk', 'white'), item('banana', 'yellow')], 'BREAD! לחם טרי לכריכים.'),
      step('p2', 'milk', item('milk', 'white'), [item('egg', 'white'), item('bread', 'brown'), item('cup', 'blue')], 'MILK! חלב לשתות בבוקר.'),
      step('p3', 'egg', item('egg', 'white'), [item('ball', 'yellow'), item('bread', 'brown'), item('banana', 'green')], 'EGG! ביצה, ובזהירות שלא תישבר.'),
      step('p4', 'banana', item('banana', 'yellow'), [item('apple', 'yellow'), item('egg', 'white'), item('milk', 'white')], 'BANANA! בננה צהובה וטעימה.'),
      step('p5', 'pizza', item('pizza', 'orange'), [item('cake', 'brown'), item('bread', 'brown'), item('egg', 'white')], 'PIZZA! פיצה חמה לכל החברים.', 2),
      step('p6', 'cake', item('cake', 'purple'), [item('pizza', 'orange'), item('bread', 'brown'), item('milk', 'white')], 'CAKE! עוגה לקינוח.', 2),
      step('p7', 'cheese', item('cheese', 'yellow'), [item('cake', 'white'), item('banana', 'yellow'), item('bread', 'brown')], 'CHEESE! גבינה לכריך.', 3),
      step('p8', 'water', item('water', 'blue'), [item('milk', 'white'), item('cup', 'red'), item('cheese', 'yellow')], 'WATER! מים, כי בחלל צמאים.', 3),
    ],
  },
  {
    id: 'm-suitcase',
    unitId: 'clothes',
    titleHe: 'אורזים מזוודה',
    introHe: 'אני טס לטיול בכדור הארץ! תעזרו לי לארוז את המזוודה ולבדוק את מזג האוויר?',
    scene: 'suitcase',
    requiredAbility: 'find-shirts',
    rewardHe: 'המזוודה ארוזה ואני מוכן לכל מזג אוויר!',
    rewardId: 'suitcase',
    steps: [
      step('c1', 'shirt', item('shirt', 'purple'), [item('dress', 'purple'), item('hat', 'purple'), item('shoes', 'blue')], 'SHIRT! חולצה סגולה למזוודה.'),
      step('c2', 'shoes', item('shoes', 'brown'), [item('shirt', 'blue'), item('hat', 'red'), item('ball', 'red')], 'SHOES! נעליים להליכה.'),
      step('c3', 'sun', item('sun', 'yellow'), [item('star', 'yellow'), item('rain', 'gray'), item('ball', 'yellow')], 'SUN! יהיה חם, אז אני אורז כובע.'),
      step('c4', 'rain', item('rain', 'gray'), [item('sun', 'yellow'), item('star', 'purple'), item('shirt', 'blue')], 'RAIN! יהיה גשם, אז אני אורז מטרייה.'),
      step('c5', 'dress', item('dress', 'yellow'), [item('shirt', 'yellow'), item('coat', 'red'), item('hat', 'yellow')], 'DRESS! שמלה למסיבה.', 2),
      step('c6', 'coat', item('coat', 'red'), [item('shirt', 'red'), item('dress', 'red'), item('hat', 'red')], 'COAT! מעיל לערב קר.', 2),
      step('c7', 'snow', item('snow', 'white'), [item('rain', 'gray'), item('star', 'yellow'), item('sun', 'yellow')], 'SNOW! יהיה שלג, אז אני אורז כפפות.', 3),
      step('c8', 'socks', item('socks', 'blue'), [item('shoes', 'blue'), item('shirt', 'blue'), item('coat', 'blue')], 'SOCKS! גרביים חמים לרגליים.', 3),
    ],
  },
  {
    id: 'm-schoolbag',
    unitId: 'school',
    titleHe: 'מכינים תיק לבית הספר',
    introHe: 'מחר אני הולך לבית ספר בכדור הארץ! תעזרו לי להכין את התיק?',
    scene: 'schoolbag',
    requiredAbility: 'find-pens',
    rewardHe: 'התיק מוכן! אני הכי מוכן לכיתה.',
    rewardId: 'schoolbag',
    steps: [
      step('b1', 'book', item('book', 'yellow'), [item('bag', 'red'), item('box', 'blue'), item('chair', 'green')], 'BOOK! ספר לקרוא בהפסקה.'),
      step('b2', 'pen', item('pen', 'red'), [item('key', 'gray'), item('book', 'red'), item('bag', 'blue')], 'PEN! עט לכתוב במחברת.'),
      step('b3', 'bag', item('bag', 'green'), [item('box', 'green'), item('book', 'green'), item('chair', 'green')], 'BAG! הנה התיק, עכשיו ממלאים אותו.'),
      step('b4', 'chair', item('chair', 'blue'), [item('car', 'blue'), item('bag', 'blue'), item('book', 'blue')], 'CHAIR! כיסא קטן לכיתה של החללית.'),
      step('b5', 'pencil', item('pencil', 'blue'), [item('pen', 'blue'), item('book', 'blue'), item('bag', 'red')], 'PENCIL! עיפרון לציור.', 2),
      step('b6', 'ruler', item('ruler', 'yellow'), [item('pencil', 'yellow'), item('book', 'yellow'), item('pen', 'black')], 'RULER! סרגל לקווים ישרים.', 2),
      step('b7', 'clock', item('clock', 'white'), [item('ball', 'red'), item('eraser', 'white'), item('book', 'blue')], 'CLOCK! עכשיו לא אאחר לשיעור.', 3),
      step('b8', 'eraser', item('eraser', 'red'), [item('box', 'red'), item('pencil', 'red'), item('clock', 'red')], 'ERASER! מחק לטעויות קטנות.', 3),
    ],
  },
];

// -------------------------------- units ------------------------------------

function wordSteps(wordId: string, minLevel?: Level): StepDef[] {
  return [
    { id: `${wordId}-discover`, type: 'discover', wordId, minLevel },
    { id: `${wordId}-practice`, type: 'practice', questions: [{ id: `${wordId}-q1`, mode: 'word_to_picture', wordId }], minLevel },
  ];
}

export type StationSpec = {
  id: string;
  order: number;
  titleHe: string;
  subtitleHe: string;
  icon: ItemSpec[];
  accent: string;
  words: [string, string, string, string, string, string, string, string];
  opening: MixupRoundDef[];
  review: MixupRoundDef[];
  says: ItemSpec[];
  fill: StepDef & { type: 'fill' };
  spell: [string[], string[]];
  teach: string;
  mission: string;
  unlocks?: string;
};

export function station(s: StationSpec): UnitDef {
  const [a, b, c, d, e, f, g, h] = s.words;
  return {
    id: s.id,
    order: s.order,
    titleHe: s.titleHe,
    subtitleHe: s.subtitleHe,
    icon: s.icon,
    accent: s.accent,
    wordIds: s.words,
    unlocksUnitId: s.unlocks,
    steps: [
      { id: `${s.id}-mixup`, type: 'mixup', opening: true, minLevel: 2, rounds: s.opening },
      ...wordSteps(a),
      ...wordSteps(b),
      ...wordSteps(c),
      ...wordSteps(d),
      ...wordSteps(e, 2),
      ...wordSteps(f, 2),
      ...wordSteps(g, 3),
      ...wordSteps(h, 3),
      {
        id: `${s.id}-mix`,
        type: 'practice',
        maxLevel: 1,
        titleHe: 'סבב תרגול קצר',
        questions: [
          { id: `${s.id}-mix-1`, mode: 'picture_to_word', wordId: a },
          { id: `${s.id}-mix-2`, mode: 'word_to_picture', wordId: b },
          { id: `${s.id}-mix-3`, mode: 'picture_to_word', wordId: c },
          { id: `${s.id}-mix-4`, mode: 'word_to_picture', wordId: d },
        ],
      },
      { id: `${s.id}-kosmo`, type: 'mixup', minLevel: 2, rounds: s.review },
      { id: `${s.id}-says`, type: 'says', maxLevel: 1, scene: s.says, rounds: [a, b, c, d].map((w, i) => ({ id: `r${i + 1}`, wordId: w })) },
      s.fill,
      { id: `${s.id}-spell`, type: 'spell', minLevel: 2, wordIds: s.spell[0], wordIdsL3: s.spell[1] },
      { id: `teach-${s.teach}`, type: 'teach', conceptId: s.teach },
      { id: `play-${s.mission}`, type: 'play', missionId: s.mission },
      { id: `${s.id}-summary`, type: 'summary' },
    ],
  };
}

export const MORE_UNITS: UnitDef[] = [
  station({
    id: 'animals',
    order: 4,
    titleHe: 'בעלי חיים',
    subtitleHe: 'גן החיות של כדור הארץ',
    icon: [item('fish', 'orange'), item('bird', 'blue'), item('frog', 'green')],
    accent: '#f59e0b',
    words: ['fish', 'bird', 'cow', 'frog', 'lion', 'monkey', 'elephant', 'rabbit'],
    opening: ANIMALS_OPENING,
    review: ANIMALS_REVIEW,
    says: [item('fish', 'orange'), item('bird', 'blue'), item('cow', 'white'), item('frog', 'green'), item('star', 'yellow')],
    fill: {
      id: 'animals-fill',
      type: 'fill',
      minLevel: 2,
      sentences: [
        { id: 'f1', before: 'I SEE A', after: '.', answer: 'FISH', bank: ['FISH', 'BIRD', 'COW'], hebrew: 'אני רואה ___.', picture: item('fish', 'blue'), wordIds: ['fish'], tipHe: 'איזו חיה רואים בתמונה?' },
        { id: 'f2', before: 'I HAVE A', after: '.', answer: 'BIRD', bank: ['BIRD', 'FROG', 'LION'], hebrew: 'יש לי ___.', picture: item('bird', 'yellow'), wordIds: ['bird'], tipHe: 'איזו חיה יש לקוסמו? הסתכלו בתמונה.' },
        { id: 'f3', minLevel: 3, before: 'I SEE A BIG', after: '.', answer: 'ELEPHANT', bank: ['ELEPHANT', 'RABBIT', 'MONKEY'], hebrew: 'אני רואה ___ גדול.', picture: item('elephant', 'gray', 'big'), wordIds: ['elephant'], tipHe: 'איזו חיה גדולה עם חדק?' },
      ],
    },
    spell: [['cow'], ['fish', 'frog', 'lion']],
    teach: 'fish',
    mission: 'm-zoo',
    unlocks: 'food',
  }),
  station({
    id: 'food',
    order: 5,
    titleHe: 'אוכל ושתייה',
    subtitleHe: 'פיקניק על הירח',
    icon: [item('banana', 'yellow'), item('egg', 'white'), item('cake', 'purple')],
    accent: '#ef4444',
    words: ['bread', 'milk', 'egg', 'banana', 'pizza', 'cake', 'cheese', 'water'],
    opening: FOOD_OPENING,
    review: FOOD_REVIEW,
    says: [item('banana', 'yellow'), item('egg', 'white'), item('bread', 'brown'), item('milk', 'white'), item('apple', 'red')],
    fill: {
      id: 'food-fill',
      type: 'fill',
      minLevel: 2,
      sentences: [
        { id: 'f1', before: 'MY', after: 'IS YELLOW.', answer: 'BANANA', bank: ['BANANA', 'MILK', 'BREAD'], hebrew: 'ה___ שלי צהובה.', picture: item('banana', 'yellow'), wordIds: ['banana'], tipHe: 'מה צהוב בתמונה?' },
        { id: 'f2', before: 'I DRINK', after: '.', answer: 'MILK', bank: ['MILK', 'EGG', 'BREAD'], hebrew: 'אני שותה ___.', picture: item('milk', 'white'), wordIds: ['milk'], tipHe: 'מה אפשר לשתות?' },
        { id: 'f3', minLevel: 3, before: 'I LIKE', after: '.', answer: 'CHEESE', bank: ['CHEESE', 'WATER', 'EGG'], hebrew: 'אני אוהב ___.', picture: item('cheese', 'yellow'), wordIds: ['cheese'], tipHe: 'מה רואים בתמונה? הוא צהוב ועם חורים.' },
      ],
    },
    spell: [['egg'], ['milk', 'bread', 'cake']],
    teach: 'banana',
    mission: 'm-picnic',
    unlocks: 'clothes',
  }),
  station({
    id: 'clothes',
    order: 6,
    titleHe: 'בגדים ומזג אוויר',
    subtitleHe: 'מתלבשים לפי מזג האוויר',
    icon: [item('shirt', 'blue'), item('sun', 'yellow'), item('rain', 'gray')],
    accent: '#3b82f6',
    words: ['shirt', 'shoes', 'sun', 'rain', 'dress', 'coat', 'snow', 'socks'],
    opening: CLOTHES_OPENING,
    review: CLOTHES_REVIEW,
    says: [item('shirt', 'red'), item('shoes', 'blue'), item('sun', 'yellow'), item('rain', 'gray'), item('hat', 'green')],
    fill: {
      id: 'clothes-fill',
      type: 'fill',
      minLevel: 2,
      sentences: [
        { id: 'f1', before: 'I HAVE A RED', after: '.', answer: 'SHIRT', bank: ['SHIRT', 'SUN', 'RAIN'], hebrew: 'יש לי ___ אדומה.', picture: item('shirt', 'red'), wordIds: ['shirt'], tipHe: 'איזה בגד אדום רואים?' },
        { id: 'f2', before: 'I SEE THE', after: '.', answer: 'SUN', bank: ['SUN', 'RAIN', 'SHOES'], hebrew: 'אני רואה את ה___.', picture: item('sun', 'yellow'), wordIds: ['sun'], tipHe: 'מה זורח בשמיים?' },
        { id: 'f3', minLevel: 3, before: 'MY', after: 'ARE BLUE.', answer: 'SOCKS', bank: ['SOCKS', 'COAT', 'DRESS'], hebrew: 'ה___ שלי כחולים.', picture: item('socks', 'blue'), wordIds: ['socks'], tipHe: 'מה כחול בתמונה? שמים אותם על הרגליים.' },
      ],
    },
    spell: [['sun'], ['rain', 'shoes', 'coat']],
    teach: 'shirt',
    mission: 'm-suitcase',
    unlocks: 'school',
  }),
  station({
    id: 'school',
    order: 7,
    titleHe: 'בית הספר',
    subtitleHe: 'קוסמו הולך לכיתה',
    icon: [item('book', 'red'), item('pen', 'blue'), item('bag', 'green')],
    accent: '#8b5cf6',
    words: ['book', 'pen', 'bag', 'chair', 'pencil', 'ruler', 'clock', 'eraser'],
    opening: SCHOOL_OPENING,
    review: SCHOOL_REVIEW,
    says: [item('book', 'blue'), item('pen', 'red'), item('bag', 'green'), item('chair', 'brown'), item('ball', 'yellow')],
    fill: {
      id: 'school-fill',
      type: 'fill',
      minLevel: 2,
      sentences: [
        { id: 'f1', before: 'I HAVE A', after: '.', answer: 'BOOK', bank: ['BOOK', 'CHAIR', 'PEN'], hebrew: 'יש לי ___.', picture: item('book', 'green'), wordIds: ['book'], tipHe: 'מה רואים בתמונה? קוראים בו סיפור.' },
        { id: 'f2', before: 'MY', after: 'IS RED.', answer: 'BAG', bank: ['BAG', 'PEN', 'BOOK'], hebrew: 'ה___ שלי אדום.', picture: item('bag', 'red'), wordIds: ['bag'], tipHe: 'מה אדום בתמונה? שמים בו ספרים.' },
        { id: 'f3', minLevel: 3, before: 'I SEE A BIG', after: '.', answer: 'CLOCK', bank: ['CLOCK', 'ERASER', 'RULER'], hebrew: 'אני רואה ___ גדול.', picture: item('clock', 'red', 'big'), wordIds: ['clock'], tipHe: 'מה אומר לנו מה השעה?' },
      ],
    },
    spell: [['pen', 'bag'], ['book', 'chair', 'pencil']],
    teach: 'pen',
    mission: 'm-schoolbag',
    unlocks: 'toys',
  }),
];
