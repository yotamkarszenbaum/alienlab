// ---------------------------------------------------------------------------
// Niqqud (Hebrew vowel marks) for young readers.
// The game's text stays unpointed in the code (and for the voice); pointText()
// adds the marks at display time. Word forms come from src/content/niqqudMap.ts
// (Nakdimon + hand review); the few words whose vowels depend on their
// neighbours are decided here.
// Only marks are added: letters never change.
// ---------------------------------------------------------------------------
import { NIQQUD } from '../content/niqqudMap';

const POINTS = '֑-ׇֽֿׁׂׅׄ';
const HAS_POINT = new RegExp(`[${POINTS}]`);
const ALL_POINTS = new RegExp(`[${POINTS}]`, 'g');
const TOKEN = new RegExp(`[א-ת${POINTS}]+`, 'g');
const GUTTURAL = /^[אהחער]/;
const DAGESH = 'ּ';
const BEGADKEFAT = /^[בגדכפת]/;

export function stripNiqqud(text: string): string {
  return text.replace(ALL_POINTS, '');
}

/** The vowel form of one word, given the Hebrew words right before/after it (same phrase). */
export function pointWord(word: string, prev?: string, next?: string): string {
  if (HAS_POINT.test(word)) return word; // already pointed by hand (e.g. "אֶפֶּל")
  switch (word) {
    case 'מה':
    case 'ומה': {
      // מַה before an ordinary letter ("מַה זֶּה"), מָה before a guttural or at the end of a phrase.
      const open = !next || GUTTURAL.test(next);
      return word === 'מה' ? (open ? 'מָה' : 'מַה') : open ? 'וּמָה' : 'וּמַה';
    }
    case 'שם':
      if (next === 'אותו' || next === 'אותה' || next === 'אותם') return 'שָׂם'; // put
      if (next === 'של' || prev === 'מבקש') return 'שֵׁם'; // name
      return 'שָׁם'; // there
    case 'במקום':
      if (next === 'החסר' || next === 'הנכון' || prev === 'כבר') return 'בַּמָּקוֹם'; // in the place
      return 'בִּמְקוֹם'; // instead of
    case 'אחר':
      return next === 'כך' ? 'אַחַר' : 'אַחֵר';
    case 'חדר':
      return next === 'הבקרה' ? 'חֲדַר' : 'חֶדֶר';
    case 'לחדר':
      return next === 'הבקרה' ? 'לַחֲדַר' : 'לַחֶדֶר';
  }
  const known = NIQQUD[word];
  if (known) return known;
  // "ו" + a known word (lists built in code: "תפוח, כדור וחתול").
  if (word.length > 1 && word[0] === 'ו') {
    const rest = NIQQUD[word.slice(1)];
    if (rest) {
      const marks = /^.([^א-ת]*)/.exec(rest)?.[1] ?? '';
      const vav = /^[במפ]/.test(rest) || marks.includes('ְ') ? 'וּ' : 'וְ';
      // after a prefix, ב/כ/פ/ג/ד/ת lose their hard-sound dot
      const soft = BEGADKEFAT.test(rest) ? rest[0] + marks.replace(DAGESH, '') + rest.slice(1 + marks.length) : rest;
      return vav + soft;
    }
  }
  return word;
}

/** Add niqqud to every Hebrew word of a text; English, numbers and emoji are untouched. */
export function pointText(text: string): string {
  if (!/[א-ת]/.test(text)) return text;
  const tokens: { start: number; end: number; word: string }[] = [];
  for (const m of text.matchAll(TOKEN)) tokens.push({ start: m.index!, end: m.index! + m[0].length, word: m[0] });
  if (!tokens.length) return text;
  // neighbours count only when separated by plain spaces (not by punctuation)
  const near = (a: { end: number }, b: { start: number }) => /^ +$/.test(text.slice(a.end, b.start));
  let out = '';
  let last = 0;
  let strengthen = false; // after "מַה" the next letter doubles: "מַה זֶּה"
  tokens.forEach((t, i) => {
    const prev = i > 0 && near(tokens[i - 1], t) ? tokens[i - 1].word : undefined;
    const next = i < tokens.length - 1 && near(t, tokens[i + 1]) ? tokens[i + 1].word : undefined;
    let w = pointWord(t.word, prev, next);
    if (strengthen && !HAS_POINT.test(t.word) && !GUTTURAL.test(w) && !/^.[^א-ת]*ּ/.test(w)) {
      w = (w[0] + DAGESH + w.slice(1)).normalize('NFC');
    }
    strengthen = !HAS_POINT.test(t.word) && (w === 'מַה' || w === 'וּמַה') && !!next;
    out += text.slice(last, t.start) + w;
    last = t.end;
  });
  return out + text.slice(last);
}
