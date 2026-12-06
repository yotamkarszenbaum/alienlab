import type { Level, MissionDef, SentenceDef, StepDef, UnitDef } from '../engine/types';
import { inLevel, inRange } from './levels';
import { item, items, placed } from './items';
import { WORDS_BY_ID } from './words';
import { MORE_MISSIONS, MORE_UNITS } from './stations2';
import { MORE_MISSIONS_3, MORE_UNITS_3 } from './stations3';
import { BUILDS, GRAMMAR_FILLS, PHONICS, PHRASE_MISSIONS, SOUNDS, STORIES } from './levelUps';
import { COLORS_OPENING, COLORS_REVIEW, EARTH_OPENING, EARTH_REVIEW, LAB_OPENING, LAB_REVIEW } from './mixups';

// ---------------------------------------------------------------------------
// Units, step sequences, sentences and missions. All data-driven: the step
// runner reads these arrays and never hard-codes words.
// ---------------------------------------------------------------------------

function wordSteps(wordId: string, minLevel?: Level): StepDef[] {
  return [
    { id: `${wordId}-discover`, type: 'discover', wordId, minLevel },
    { id: `${wordId}-practice`, type: 'practice', questions: [{ id: `${wordId}-q1`, mode: 'word_to_picture', wordId }], minLevel },
  ];
}

const BASE_UNITS: UnitDef[] = [
  {
    id: 'earth',
    order: 1,
    titleHe: 'דברים בכדור הארץ',
    subtitleHe: 'חפצים ובעלי חיים',
    icon: [item('apple', 'red'), item('ball', 'blue'), item('cat', 'orange')],
    accent: '#22b8a0',
    wordIds: ['apple', 'ball', 'cat', 'dog', 'car', 'hat', 'cup'],
    unlocksUnitId: 'colors',
    steps: [
      { id: 'earth-mixup', type: 'mixup', opening: true, minLevel: 2, rounds: EARTH_OPENING },
      ...wordSteps('apple'),
      ...wordSteps('ball'),
      ...wordSteps('cat'),
      ...wordSteps('dog'),
      ...wordSteps('car', 2),
      ...wordSteps('hat', 2),
      ...wordSteps('cup', 3),
      {
        id: 'earth-mix',
        type: 'practice',
        maxLevel: 1,
        titleHe: 'סבב תרגול קצר',
        questions: [
          { id: 'earth-mix-1', mode: 'picture_to_word', wordId: 'cat' },
          { id: 'earth-mix-2', mode: 'word_to_picture', wordId: 'ball' },
          { id: 'earth-mix-3', mode: 'picture_to_word', wordId: 'apple' },
          { id: 'earth-mix-4', mode: 'picture_to_word', wordId: 'car', minLevel: 2 },
          { id: 'earth-mix-5', mode: 'word_to_picture', wordId: 'hat', minLevel: 2 },
        ],
      },
      { id: 'earth-kosmo', type: 'mixup', minLevel: 2, rounds: EARTH_REVIEW },
      {
        id: 'earth-says',
        type: 'says',
        maxLevel: 1,
        scene: [item('apple', 'red'), item('ball', 'blue'), item('cat', 'orange'), item('dog', 'brown'), item('star', 'yellow')],
        rounds: [
          { id: 'r1', wordId: 'ball' },
          { id: 'r2', wordId: 'cat' },
          { id: 'r3', wordId: 'apple' },
          { id: 'r4', wordId: 'dog' },
        ],
      },
      {
        id: 'earth-fill',
        type: 'fill',
        minLevel: 2,
        sentences: [
          { id: 'f1', before: 'I SEE A', after: '.', answer: 'CAT', bank: ['CAT', 'DOG', 'HAT'], hebrew: 'אני רואה ___.', picture: item('cat', 'gray'), wordIds: ['cat'], tipHe: 'מה רואים בתמונה? בחרו את המילה באנגלית.' },
          { id: 'f2', before: 'I HAVE A', after: '.', answer: 'HAT', bank: ['HAT', 'BALL', 'CAR'], hebrew: 'יש לי ___.', picture: item('hat', 'blue'), wordIds: ['hat'], tipHe: 'מה יש לקוסמו? הסתכלו בתמונה.' },
          { id: 'f3', minLevel: 3, before: 'MY DOG HAS A', after: '.', answer: 'BALL', bank: ['BALL', 'CUP', 'APPLE'], hebrew: 'לכלב שלי יש ___.', picture: item('ball', 'red'), wordIds: ['ball'], tipHe: 'מה יש לכלב? הסתכלו בתמונה.' },
        ],
      },
      { id: 'earth-spell', type: 'spell', minLevel: 2, wordIds: ['cat', 'dog'], wordIdsL3: ['ball', 'cup', 'apple'] },
      { id: 'teach-dog', type: 'teach', conceptId: 'dog' },
      { id: 'play-supply', type: 'play', missionId: 'm-supply' },
      { id: 'earth-summary', type: 'summary' },
    ],
  },
  {
    id: 'colors',
    order: 2,
    titleHe: 'צבעים וגדלים',
    subtitleHe: 'אדום, כחול, צהוב וגדול',
    icon: [item('ball', 'red'), item('cup', 'blue'), item('star', 'yellow')],
    accent: '#7c5cff',
    wordIds: ['red', 'blue', 'yellow', 'big', 'green', 'small', 'two', 'three'],
    unlocksUnitId: 'lab',
    steps: [
      { id: 'colors-mixup', type: 'mixup', opening: true, minLevel: 2, rounds: COLORS_OPENING },
      ...wordSteps('red'),
      ...wordSteps('blue'),
      ...wordSteps('yellow'),
      ...wordSteps('big'),
      ...wordSteps('green', 2),
      ...wordSteps('small', 2),
      ...wordSteps('two', 3),
      ...wordSteps('three', 3),
      {
        id: 'colors-mix',
        type: 'practice',
        maxLevel: 1,
        titleHe: 'סבב תרגול קצר',
        questions: [
          { id: 'colors-mix-1', mode: 'word_to_picture', wordId: 'yellow' },
          { id: 'colors-mix-2', mode: 'picture_to_word', wordId: 'red' },
          { id: 'colors-mix-3', mode: 'picture_to_word', wordId: 'blue' },
          { id: 'colors-mix-4', mode: 'word_to_picture', wordId: 'green', minLevel: 2 },
          { id: 'colors-mix-5', mode: 'picture_to_word', wordId: 'small', minLevel: 2 },
          { id: 'colors-mix-6', mode: 'word_to_picture', wordId: 'three', minLevel: 3 },
        ],
      },
      { id: 'colors-kosmo', type: 'mixup', minLevel: 2, rounds: COLORS_REVIEW },
      {
        id: 'colors-says',
        type: 'says',
        maxLevel: 1,
        scene: [item('car', 'blue'), item('apple', 'red'), item('star', 'yellow'), item('dog', 'brown', 'big'), item('cup', 'green')],
        rounds: [
          { id: 'r1', wordId: 'red' },
          { id: 'r2', wordId: 'big' },
          { id: 'r3', wordId: 'yellow' },
          { id: 'r4', wordId: 'blue' },
        ],
      },
      {
        id: 'colors-fill',
        type: 'fill',
        minLevel: 2,
        sentences: [
          { id: 'f1', before: 'THE BALL IS', after: '.', answer: 'RED', bank: ['RED', 'BLUE', 'GREEN'], hebrew: 'הכדור ___.', picture: item('ball', 'red'), wordIds: ['red'], tipHe: 'באיזה צבע הכדור בתמונה?' },
          { id: 'f2', before: 'A', after: 'DOG', answer: 'BIG', bank: ['BIG', 'SMALL', 'YELLOW'], hebrew: 'כלב ___.', picture: item('dog', 'brown', 'big'), wordIds: ['big'], tipHe: 'הכלב גדול או קטן? באנגלית המילה הזאת באה לפני DOG.' },
          { id: 'f3', minLevel: 3, before: 'THERE', after: 'THREE CATS.', answer: 'ARE', bank: ['IS', 'ARE'], hebrew: '___ שלושה חתולים.', picture: items(3, 'cat', 'gray'), wordIds: [], tipHe: 'כשיש הרבה (יותר מאחד) אומרים THERE ARE. כשיש אחד אומרים THERE IS.' },
          { id: 'f4', minLevel: 3, before: 'THERE', after: 'A BIG DOG.', answer: 'IS', bank: ['IS', 'ARE'], hebrew: '___ כלב גדול.', picture: item('dog', 'brown', 'big'), wordIds: [], tipHe: 'כשיש דבר אחד (A) אומרים THERE IS. כשיש הרבה אומרים THERE ARE.' },
          { id: 'f5', minLevel: 3, before: 'I SEE', after: 'YELLOW STARS.', answer: 'THREE', bank: ['TWO', 'THREE'], hebrew: 'אני רואה ___ כוכבים צהובים.', picture: items(3, 'star', 'yellow'), wordIds: ['three'], tipHe: 'ספרו את הכוכבים בתמונה.' },
        ],
      },
      {
        id: 'colors-build',
        type: 'build',
        minLevel: 2,
        sentences: [
          { id: 'b1', tokens: ['RED', 'BALL'], extraTokens: ['BLUE'], hebrew: 'כדור אדום', wordIds: ['red', 'ball'], picture: item('ball', 'red'), tipHe: 'באנגלית הצבע בא לפני הדבר: קודם "אדום", ואחר כך "כדור".' },
          { id: 'b2', tokens: ['BIG', 'DOG'], extraTokens: ['CAT'], hebrew: 'כלב גדול', wordIds: ['big', 'dog'], picture: item('dog', 'brown', 'big'), tipHe: 'באנגלית הגודל בא לפני הדבר: קודם "גדול", ואחר כך "כלב".' },
          { id: 'b3', tokens: ['GREEN', 'CAR'], extraTokens: ['YELLOW'], hebrew: 'מכונית ירוקה', wordIds: ['green', 'car'], picture: item('car', 'green'), tipHe: 'באנגלית הצבע בא לפני הדבר: קודם "ירוקה", ואחר כך "מכונית".' },
          { id: 'b4', tokens: ['SMALL', 'YELLOW', 'CUP'], extraTokens: ['BIG'], hebrew: 'כוס צהובה קטנה', wordIds: ['small', 'yellow', 'cup'], picture: item('cup', 'yellow', 'small'), tipHe: 'באנגלית קודם הגודל, אחר כך הצבע, ובסוף הדבר: קטנה ← צהובה ← כוס.', minLevel: 3 },
          { id: 'b5', minLevel: 3, tokens: ['THREE', 'RED', 'BALLS'], extraTokens: ['TWO'], hebrew: 'שלושה כדורים אדומים', wordIds: ['three', 'red', 'ball'], picture: items(3, 'ball', 'red'), tipHe: 'קודם המספר, אחר כך הצבע, ובסוף הדבר. ברבים מוסיפים S בסוף: BALLS.' },
          { id: 'b6', minLevel: 3, tokens: ['TWO', 'BIG', 'DOGS'], extraTokens: ['THREE'], hebrew: 'שני כלבים גדולים', wordIds: ['two', 'big', 'dog'], picture: items(2, 'dog', 'brown', { size: 'big' }), tipHe: 'מספר ← גודל ← דבר. כשיש שניים: DOGS עם S.' },
        ],
      },
      { id: 'colors-spell', type: 'spell', minLevel: 2, wordIds: ['red', 'big'], wordIdsL3: ['green', 'small', 'three'] },
      { id: 'teach-red', type: 'teach', conceptId: 'red' },
      { id: 'teach-big', type: 'teach', conceptId: 'big' },
      { id: 'teach-green', type: 'teach', conceptId: 'green', minLevel: 2 },
      { id: 'play-colors', type: 'play', missionId: 'm-colors' },
      { id: 'colors-summary', type: 'summary' },
    ],
  },
  {
    id: 'lab',
    order: 3,
    titleHe: 'המעבדה נפתחת',
    subtitleHe: 'מפתח, דלת, לפתוח ולסגור',
    icon: [item('key', 'yellow'), item('door', 'purple', 'normal', 'closed')],
    accent: '#ff8a3d',
    wordIds: ['key', 'door', 'open', 'close', 'box', 'star', 'table', 'on', 'under', 'in'],
    unlocksUnitId: 'animals',
    steps: [
      { id: 'lab-mixup', type: 'mixup', opening: true, minLevel: 2, rounds: LAB_OPENING },
      ...wordSteps('key'),
      ...wordSteps('door'),
      ...wordSteps('open'),
      ...wordSteps('close'),
      ...wordSteps('box', 2),
      ...wordSteps('star', 2),
      ...wordSteps('table', 3),
      ...wordSteps('on', 3),
      ...wordSteps('under', 3),
      ...wordSteps('in', 3),
      {
        id: 'sentence-open-door',
        type: 'sentence',
        maxLevel: 1,
        sentenceId: 'open-the-door',
        questions: [
          { id: 'sentence-q1', mode: 'sentence_to_picture', sentenceId: 'close-the-door' },
          { id: 'sentence-q2', mode: 'sentence_to_picture', sentenceId: 'open-the-door' },
        ],
      },
      { id: 'lab-kosmo', type: 'mixup', minLevel: 2, rounds: LAB_REVIEW },
      {
        id: 'lab-says',
        type: 'says',
        maxLevel: 1,
        scene: [item('key', 'yellow'), item('door', 'brown', 'normal', 'closed'), item('box', 'red', 'normal', 'open'), item('cup', 'blue'), item('star', 'yellow')],
        rounds: [
          { id: 'r1', wordId: 'key' },
          { id: 'r2', wordId: 'open' },
          { id: 'r3', wordId: 'door' },
          { id: 'r4', wordId: 'close' },
        ],
      },
      {
        id: 'lab-fill',
        type: 'fill',
        minLevel: 2,
        sentences: [
          { id: 'f1', before: '', after: 'THE DOOR.', answer: 'OPEN', bank: ['OPEN', 'CLOSE', 'KEY'], hebrew: '___ את הדלת.', picture: item('door', 'brown', 'normal', 'open'), wordIds: ['open'], tipHe: 'בתמונה הדלת נפתחת. איזו פעולה זו?' },
          { id: 'f2', before: 'CLOSE THE', after: '.', answer: 'BOX', bank: ['BOX', 'DOOR', 'STAR'], hebrew: 'סגור את ה___.', picture: item('box', 'blue', 'normal', 'closed'), wordIds: ['box'], tipHe: 'מה סוגרים בתמונה?' },
          { id: 'f3', minLevel: 3, before: 'THE BALL IS', after: 'THE TABLE.', answer: 'UNDER', bank: ['IN', 'ON', 'UNDER'], hebrew: 'הכדור ___ השולחן.', picture: placed('ball', 'red', 'under'), wordIds: ['under'], tipHe: 'איפה הכדור — למעלה על השולחן, או למטה?' },
          { id: 'f4', minLevel: 3, before: 'THE KEY IS', after: 'THE BOX.', answer: 'IN', bank: ['IN', 'ON', 'UNDER'], hebrew: 'המפתח ___ הקופסה.', picture: placed('key', 'yellow', 'in'), wordIds: ['in'], tipHe: 'המפתח בפנים או בחוץ?' },
        ],
      },
      {
        id: 'lab-build',
        type: 'build',
        minLevel: 2,
        sentences: [
          { id: 'b1', tokens: ['OPEN', 'THE', 'DOOR'], extraTokens: ['CLOSE'], hebrew: 'פתח את הדלת', wordIds: ['open', 'door'], picture: item('door', 'brown', 'normal', 'open'), tipHe: 'קודם הפעולה (לפתוח), אחר כך THE, ובסוף הדבר (דלת).' },
          { id: 'b2', tokens: ['CLOSE', 'THE', 'BOX'], extraTokens: ['OPEN'], hebrew: 'סגור את הקופסה', wordIds: ['close', 'box'], picture: item('box', 'blue', 'normal', 'closed'), tipHe: 'קודם הפעולה (לסגור), אחר כך THE, ובסוף הדבר (קופסה).' },
          { id: 'b3', minLevel: 3, tokens: ['THE', 'CAT', 'IS', 'ON', 'THE', 'TABLE'], extraTokens: ['UNDER'], hebrew: 'החתול על השולחן', wordIds: ['cat', 'on', 'table'], picture: placed('cat', 'orange', 'on'), tipHe: 'מי? (THE CAT) ← IS ← איפה? (ON THE TABLE). באנגלית צריך IS באמצע.' },
          { id: 'b4', minLevel: 3, tokens: ['THERE', 'ARE', 'TWO', 'BALLS', 'IN', 'THE', 'BOX'], extraTokens: ['IS'], hebrew: 'יש שני כדורים בתוך הקופסה', wordIds: ['two', 'ball', 'in', 'box'], picture: items(2, 'ball', 'red', { rel: { pos: 'in', ref: 'box' } }), tipHe: 'THERE ARE (כי יש שניים) ← כמה ומה (TWO BALLS) ← איפה (IN THE BOX).' },
        ],
      },
      {
        id: 'lab-read',
        type: 'read',
        minLevel: 3,
        titleHe: 'הודעה ממפקד החללית',
        lines: ['HELLO KOSMO!', 'THERE IS A RED BALL UNDER THE TABLE.', 'THERE ARE TWO CATS ON THE TABLE.', 'THE KEY IS IN THE BOX.'],
        questions: [
          { id: 'q1', promptHe: 'איפה הכדור האדום?', line: 1, answer: placed('ball', 'red', 'under'), distractors: [placed('ball', 'red', 'on'), placed('ball', 'red', 'in')], wordIds: ['red', 'ball', 'under'] },
          {
            id: 'q2',
            promptHe: 'מה יש על השולחן?',
            line: 2,
            answer: items(2, 'cat', 'gray', { rel: { pos: 'on', ref: 'table' } }),
            distractors: [placed('cat', 'gray', 'on'), items(3, 'cat', 'gray', { rel: { pos: 'on', ref: 'table' } }), items(2, 'cat', 'gray', { rel: { pos: 'under', ref: 'table' } })],
            wordIds: ['two', 'cat', 'on'],
          },
          { id: 'q3', promptHe: 'איפה המפתח?', line: 3, answer: placed('key', 'yellow', 'in'), distractors: [placed('key', 'yellow', 'on'), placed('key', 'yellow', 'under')], wordIds: ['key', 'in'] },
        ],
      },
      { id: 'lab-spell', type: 'spell', minLevel: 2, wordIds: ['box', 'key'], wordIdsL3: ['door', 'open', 'table'] },
      { id: 'teach-open', type: 'teach', conceptId: 'open' },
      { id: 'teach-close', type: 'teach', conceptId: 'close', minLevel: 2, maxLevel: 2 },
      { id: 'teach-under', type: 'teach', conceptId: 'under', minLevel: 3 },
      { id: 'play-door', type: 'play', missionId: 'm-door' },
      { id: 'lab-summary', type: 'summary' },
    ],
  },
  ...MORE_UNITS,
  ...MORE_UNITS_3,
];

export const SENTENCES: SentenceDef[] = [
  {
    id: 'open-the-door',
    english: 'OPEN THE DOOR',
    hebrew: 'פתח את הדלת',
    wordIds: ['open', 'door'],
    parts: [
      { en: 'OPEN', he: 'לפתוח' },
      { en: 'THE', he: 'את ה...' },
      { en: 'DOOR', he: 'דלת' },
    ],
    before: item('door', 'brown', 'normal', 'closed'),
    answer: item('door', 'brown', 'normal', 'open'),
    distractors: [item('door', 'brown', 'normal', 'closed'), item('box', 'brown', 'normal', 'open')],
  },
  {
    id: 'close-the-door',
    english: 'CLOSE THE DOOR',
    hebrew: 'סגור את הדלת',
    wordIds: ['close', 'door'],
    parts: [
      { en: 'CLOSE', he: 'לסגור' },
      { en: 'THE', he: 'את ה...' },
      { en: 'DOOR', he: 'דלת' },
    ],
    before: item('door', 'blue', 'normal', 'open'),
    answer: item('door', 'blue', 'normal', 'closed'),
    distractors: [item('door', 'blue', 'normal', 'open'), item('box', 'blue', 'normal', 'closed')],
  },
];

const BASE_MISSIONS: MissionDef[] = [
  {
    id: 'm-supply',
    unitId: 'earth',
    titleHe: 'משלוח לחללית',
    introHe: 'החללית שלי צריכה כמה דברים מכדור הארץ. תעזרו לי לאסוף אותם?',
    scene: 'supply',
    requiredAbility: 'find-dogs',
    rewardHe: 'ארגז האספקה של החללית מלא!',
    rewardId: 'supply-crate',
    steps: [
      {
        id: 's1',
        promptEn: 'BALL',
        promptHe: 'כדור',
        wordIds: ['ball'],
        answer: item('ball', 'yellow'),
        distractors: [item('cat', 'gray'), item('apple', 'green'), item('dog', 'brown')],
        effect: { type: 'collect' },
        doneHe: 'BALL! כדור! אני שם אותו בארגז.',
      },
      {
        id: 's2',
        promptEn: 'APPLE',
        promptHe: 'תפוח',
        wordIds: ['apple'],
        answer: item('apple', 'green'),
        distractors: [item('ball', 'purple'), item('cat', 'black'), item('dog', 'white')],
        effect: { type: 'collect' },
        doneHe: 'APPLE! תפוח ירוק לארוחת הערב שלי.',
      },
      {
        id: 's3',
        promptEn: 'CAT',
        promptHe: 'חתול',
        wordIds: ['cat'],
        answer: item('cat', 'gray'),
        distractors: [item('dog', 'white'), item('ball', 'red'), item('apple', 'yellow')],
        effect: { type: 'collect' },
        doneHe: 'CAT! החתול רוצה לטוס איתי לחלל.',
      },
      {
        id: 's4',
        promptEn: 'DOG',
        promptHe: 'כלב',
        wordIds: ['dog'],
        answer: item('dog', 'black'),
        distractors: [item('cat', 'orange'), item('ball', 'blue'), item('apple', 'red')],
        effect: { type: 'collect' },
        doneHe: 'DOG! גם הכלב מצטרף. הב הב!',
      },
      {
        id: 's5',
        minLevel: 2,
        promptEn: 'CAR',
        promptHe: 'מכונית',
        wordIds: ['car'],
        answer: item('car', 'yellow'),
        distractors: [item('ball', 'yellow'), item('cat', 'orange'), item('cup', 'blue')],
        effect: { type: 'collect' },
        doneHe: 'CAR! מכונית קטנה לנסוע בה על הירח.',
      },
      {
        id: 's7',
        minLevel: 2,
        promptEn: 'HAT',
        promptHe: 'כובע',
        wordIds: ['hat'],
        answer: item('hat', 'green'),
        distractors: [item('cup', 'green'), item('ball', 'green'), item('apple', 'green')],
        effect: { type: 'collect' },
        doneHe: 'HAT! כובע נגד השמש של כדור הארץ.',
      },
      {
        id: 's6',
        minLevel: 3,
        promptEn: 'CUP',
        promptHe: 'כוס',
        wordIds: ['cup'],
        answer: item('cup', 'green'),
        distractors: [item('apple', 'green'), item('ball', 'green'), item('car', 'green')],
        effect: { type: 'collect' },
        doneHe: 'CUP! עכשיו יש לי ממה לשתות בחלל.',
      },
    ],
  },
  {
    id: 'm-colors',
    unitId: 'colors',
    titleHe: 'מכונת הצבעים',
    introHe: 'מכונת הצבעים שלי צריכה דברים מיוחדים. אני כבר יודע לחפש לפי צבע — תגידו לי מה לקחת!',
    scene: 'colors',
    requiredAbility: 'sort-colors',
    rewardHe: 'מכונת הצבעים עובדת!',
    rewardId: 'color-machine',
    steps: [
      {
        id: 'c1',
        promptEn: 'RED APPLE',
        promptHe: 'תפוח אדום',
        wordIds: ['red', 'apple'],
        answer: item('apple', 'red'),
        distractors: [item('apple', 'green'), item('ball', 'red'), item('apple', 'yellow')],
        effect: { type: 'collect' },
        doneHe: 'RED APPLE — תפוח אדום! נכנס למכונה.',
      },
      {
        id: 'c2',
        promptEn: 'BLUE BALL',
        promptHe: 'כדור כחול',
        wordIds: ['blue', 'ball'],
        answer: item('ball', 'blue'),
        distractors: [item('ball', 'red'), item('cup', 'blue'), item('ball', 'yellow')],
        effect: { type: 'collect' },
        doneHe: 'BLUE BALL — כדור כחול! המכונה מזמזמת.',
      },
      {
        id: 'c3',
        promptEn: 'BIG DOG',
        promptHe: 'כלב גדול',
        wordIds: ['big', 'dog'],
        answer: item('dog', 'brown', 'big'),
        distractors: [item('dog', 'brown', 'small'), item('cat', 'orange', 'big'), item('cat', 'gray', 'small')],
        effect: { type: 'collect' },
        doneHe: 'BIG DOG — כלב גדול! הוא בקושי נכנס.',
      },
      {
        id: 'c5',
        minLevel: 2,
        promptEn: 'GREEN CAR',
        promptHe: 'מכונית ירוקה',
        wordIds: ['green', 'car'],
        answer: item('car', 'green'),
        distractors: [item('car', 'red'), item('ball', 'green'), item('car', 'yellow')],
        effect: { type: 'collect' },
        doneHe: 'GREEN CAR — מכונית ירוקה! המכונה אוהבת ירוק.',
      },
      {
        id: 'c6',
        minLevel: 2,
        promptEn: 'SMALL DOG',
        promptHe: 'כלב קטן',
        wordIds: ['small', 'dog'],
        answer: item('dog', 'brown', 'small'),
        distractors: [item('dog', 'brown', 'big'), item('cat', 'gray', 'small'), item('dog', 'white', 'big')],
        effect: { type: 'collect' },
        doneHe: 'SMALL DOG — כלב קטן! הוא נכנס בקלות.',
      },
      {
        id: 'c4',
        promptEn: 'BIG YELLOW BALL',
        promptHe: 'כדור צהוב גדול',
        wordIds: ['big', 'yellow', 'ball'],
        answer: item('ball', 'yellow', 'big'),
        distractors: [item('ball', 'yellow', 'small'), item('ball', 'blue', 'big'), item('star', 'yellow', 'big')],
        effect: { type: 'collect' },
        doneHe: 'BIG YELLOW BALL! המכונה נדלקת!',
      },
      {
        id: 'c7',
        minLevel: 3,
        promptEn: 'THREE YELLOW BALLS',
        promptHe: 'שלושה כדורים צהובים',
        wordIds: ['three', 'yellow', 'ball'],
        answer: items(3, 'ball', 'yellow'),
        distractors: [items(2, 'ball', 'yellow'), items(3, 'ball', 'blue'), items(3, 'apple', 'yellow')],
        effect: { type: 'collect' },
        doneHe: 'THREE YELLOW BALLS — שלושה כדורים צהובים! המכונה זוהרת.',
      },
    ],
  },
  {
    id: 'm-door',
    unitId: 'lab',
    titleHe: 'הדלת הנעולה',
    introHe: 'הדלת לחדר הבקרה של המעבדה נעולה. אני יודע לפתוח דברים, אבל צריך שתגידו לי מה לעשות!',
    scene: 'door',
    requiredAbility: 'open-things',
    rewardHe: 'חדר הבקרה של המעבדה נפתח!',
    rewardId: 'control-room',
    steps: [
      {
        id: 'd1',
        promptEn: 'KEY',
        promptHe: 'מפתח',
        wordIds: ['key'],
        answer: item('key', 'yellow'),
        distractors: [item('star', 'yellow'), item('cup', 'red'), item('ball', 'blue')],
        effect: { type: 'collect' },
        doneHe: 'KEY — מפתח! עכשיו אפשר לפתוח את המנעול.',
      },
      {
        id: 'd2',
        promptEn: 'OPEN THE DOOR',
        promptHe: 'פתח את הדלת',
        wordIds: ['open', 'door'],
        answer: item('door', 'brown', 'normal', 'open'),
        distractors: [item('door', 'brown', 'normal', 'closed'), item('box', 'brown', 'normal', 'open')],
        effect: { type: 'state', target: 'door', state: 'open' },
        doneHe: 'OPEN THE DOOR — אני פותח את הדלת! קליק!',
      },
      {
        id: 'd3',
        promptEn: 'RED BALL',
        promptHe: 'כדור אדום',
        wordIds: ['red', 'ball'],
        answer: item('ball', 'red'),
        distractors: [item('ball', 'blue'), item('apple', 'red'), item('ball', 'yellow')],
        effect: { type: 'collect' },
        doneHe: 'RED BALL — מצאתי כדור אדום בחדר!',
      },
      {
        id: 'd4',
        promptEn: 'BIG CAT',
        promptHe: 'חתול גדול',
        wordIds: ['big', 'cat'],
        answer: item('cat', 'gray', 'big'),
        distractors: [item('cat', 'gray', 'small'), item('dog', 'brown', 'big'), item('cat', 'orange', 'small')],
        effect: { type: 'collect' },
        doneHe: 'BIG CAT — חתול גדול! הוא שומר על חדר הבקרה.',
      },
      {
        id: 'd6',
        minLevel: 2,
        promptEn: 'BLUE BOX',
        promptHe: 'קופסה כחולה',
        wordIds: ['blue', 'box'],
        answer: item('box', 'blue', 'normal', 'closed'),
        distractors: [item('box', 'red', 'normal', 'closed'), item('door', 'blue', 'normal', 'closed'), item('cup', 'blue')],
        effect: { type: 'collect' },
        doneHe: 'BLUE BOX — קופסה כחולה! יש בה כלים למעבדה.',
      },
      {
        id: 'd7',
        minLevel: 2,
        promptEn: 'YELLOW STAR',
        promptHe: 'כוכב צהוב',
        wordIds: ['yellow', 'star'],
        answer: item('star', 'yellow'),
        distractors: [item('star', 'purple'), item('ball', 'yellow'), item('key', 'yellow')],
        effect: { type: 'collect' },
        doneHe: 'YELLOW STAR — כוכב צהוב! הוא מאיר את חדר הבקרה.',
      },
      {
        id: 'd8',
        minLevel: 3,
        promptEn: 'A CAT ON THE TABLE',
        promptHe: 'חתול על השולחן',
        wordIds: ['cat', 'on'],
        answer: placed('cat', 'orange', 'on'),
        distractors: [placed('cat', 'orange', 'under'), placed('cat', 'orange', 'in'), placed('dog', 'brown', 'on')],
        effect: { type: 'collect' },
        doneHe: 'A CAT ON THE TABLE — חתול על השולחן! הוא שומר על הכפתורים.',
      },
      {
        id: 'd5',
        promptEn: 'CLOSE THE DOOR',
        promptHe: 'סגור את הדלת',
        wordIds: ['close', 'door'],
        answer: item('door', 'brown', 'normal', 'closed'),
        distractors: [item('door', 'brown', 'normal', 'open'), item('box', 'brown', 'normal', 'closed')],
        effect: { type: 'state', target: 'door', state: 'closed' },
        doneHe: 'CLOSE THE DOOR — סוגרים את הדלת מאחורינו. אנחנו בחדר הבקרה!',
      },
    ],
  },
  ...MORE_MISSIONS,
  ...MORE_MISSIONS_3,
];

// ---- version 2.3: activities fitted to each age group (see levelUps.ts) ----
function withLevelUps(u: UnitDef): UnitDef {
  const steps = [...u.steps];
  const at = (type: StepDef['type']) => steps.findIndex((s) => s.type === type);
  const insertAfter = (i: number, ...add: StepDef[]) => steps.splice(i + 1, 0, ...add);
  if (SOUNDS[u.id]) insertAfter(at('says'), { id: `${u.id}-sounds`, type: 'sounds', maxLevel: 1, rounds: SOUNDS[u.id] });
  const fillAt = at('fill');
  if (fillAt >= 0 && GRAMMAR_FILLS[u.id]) {
    const f = steps[fillAt] as StepDef & { type: 'fill' };
    steps[fillAt] = { ...f, sentences: [...f.sentences, ...GRAMMAR_FILLS[u.id]] };
  }
  if (BUILDS[u.id]) insertAfter(fillAt, BUILDS[u.id]);
  if (STORIES[u.id]) {
    const after = Math.max(at('build'), at('fill'));
    insertAfter(after, { id: `${u.id}-story`, type: 'read', minLevel: 3, ...STORIES[u.id] });
  }
  if (PHONICS[u.id]) steps.splice(at('spell'), 0, { id: `${u.id}-phonics`, type: 'phonics', minLevel: 2, rounds: PHONICS[u.id] });
  return { ...u, steps };
}

function withPhraseSteps(m: MissionDef): MissionDef {
  const p = PHRASE_MISSIONS[m.id];
  if (!p) return m;
  return { ...m, steps: [...m.steps.map((s) => (p.replaces.includes(s.id) ? { ...s, maxLevel: 2 as const } : s)), ...p.steps] };
}

export const UNITS: UnitDef[] = BASE_UNITS.map(withLevelUps);
export const MISSIONS: MissionDef[] = BASE_MISSIONS.map(withPhraseSteps);

export const UNITS_BY_ID: Record<string, UnitDef> = Object.fromEntries(UNITS.map((u) => [u.id, u]));
export const MISSIONS_BY_ID: Record<string, MissionDef> = Object.fromEntries(MISSIONS.map((m) => [m.id, m]));
export const SENTENCES_BY_ID: Record<string, SentenceDef> = Object.fromEntries(SENTENCES.map((s) => [s.id, s]));

export const FIRST_UNIT_ID = UNITS[0].id;

/** Steps of a unit that are part of the given level. */
export function stepsFor(unit: UnitDef, level: Level | null | undefined): StepDef[] {
  return unit.steps.filter((s) => inRange(s.minLevel, s.maxLevel, level));
}

export function unitWordIds(unit: UnitDef, level: Level | null | undefined): string[] {
  return unit.wordIds.filter((id) => inLevel(WORDS_BY_ID[id]?.minLevel, level));
}

export const REWARD_LABELS: Record<string, string> = Object.fromEntries(MISSIONS.map((m) => [m.rewardId, m.rewardHe]));
