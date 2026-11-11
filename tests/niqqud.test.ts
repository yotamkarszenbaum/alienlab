import { describe, expect, it } from 'vitest';
import { NIQQUD } from '../src/content/niqqudMap';
import { pointText, pointWord, stripNiqqud } from '../src/engine/niqqud';

const sources = import.meta.glob(['../src/**/*.{ts,tsx}', '!../src/content/niqqudMap.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const strings = Object.values(sources)
  .flatMap((f) => f.match(/(['`"])(?:(?!\1)[^\\\n]|\\.)*\1/g) ?? [])
  .filter((s) => /[א-ת]/.test(s));
const POINT = /[֑-ׇֽֿׁׂׅׄ]/;
const n = (s: string) => s.normalize('NFC');
const P = (s: string) => n(pointText(s));

describe('niqqud', () => {
  it('only adds marks: the letters of every game string stay the same', () => {
    expect(strings.length).toBeGreaterThan(500);
    for (const s of strings) expect(stripNiqqud(pointText(s)), s).toBe(stripNiqqud(s));
  });

  it('every Hebrew word in the game has a niqqud form (run scripts/niqqud/build.py after adding text)', () => {
    const missing = new Set<string>();
    for (const s of strings)
      for (const w of s.match(/[א-ת֑-ׇ]+/g) ?? []) {
        if (POINT.test(w)) continue;
        if (!POINT.test(pointWord(w)) && !(w in NIQQUD)) missing.add(w);
      }
    expect([...missing]).toEqual([]);
  });

  it('every map entry keeps its letters', () => {
    for (const [w, p] of Object.entries(NIQQUD)) expect(stripNiqqud(p), w).toBe(w);
  });

  it('decides the words whose vowels depend on their neighbours', () => {
    expect(P('מה זה?')).toBe(n('מַה זֶּה?'));
    expect(P('מה שלימדתם')).toMatch(/^מַה שֶּׁ/);
    expect(P('מה?')).toBe(n('מָה?'));
    expect(P('מה אני רואה')).toMatch(/^מָה /);
    expect(P('אני שם אותו בארגז')).toContain(n('שָׂם'));
    expect(P('המשחק לא מבקש שם')).toContain(n('שֵׁם'));
    expect(P('זה שם של חיה')).toContain(n('שֵׁם'));
    expect(P('מה צריך להיות במקום החסר?')).toContain(n('בַּמָּקוֹם'));
    expect(P('כבר במקום.')).toContain(n('בַּמָּקוֹם'));
    expect(P('במקום')).toBe(n('בִּמְקוֹם'));
    expect(P('אחר כך הצבע')).toMatch(/^אַחַר /);
    expect(P('משהו אחר.')).toContain(n('אַחֵר'));
    expect(P('הדלת לחדר הבקרה')).toContain(n('לַחֲדַר'));
  });

  it('points the name, imperatives and common words the way a children’s book does', () => {
    expect(P('קוסמו')).toBe(n('קוֹסְמוֹ'));
    expect(P('לחצו')).toBe(n('לַחֲצוּ'));
    expect(P('בחרו')).toBe(n('בַּחֲרוּ'));
    expect(P('נסו שוב')).toBe(n('נַסּוּ שׁוּב'));
    expect(P('בואו נתחיל')).toBe(n('בּוֹאוּ נַתְחִיל'));
  });

  it('leaves English, numbers, emoji and hand-pointed words alone', () => {
    expect(P('זה APPLE 🍎 2')).toBe(n('זֶה APPLE 🍎 2'));
    expect(P('אומרים: אֶפֶּל')).toBe(n(`${NIQQUD['אומרים']}: אֶפֶּל`));
    expect(P('HELLO')).toBe(n('HELLO'));
  });

  it('points "ו" + a known word that only exists in lists built by code', () => {
    // וּ before ב/מ/פ and before a shva; the hard-sound dot drops after the prefix
    if (!('וכלבים' in NIQQUD)) expect(n(pointWord('וכלבים'))).toBe(n('וּכְלָבִים'));
    if (!('ותפוח' in NIQQUD)) expect(n(pointWord('ותפוח'))).toBe(n('וְתַפּוּחַ'));
    if (!('ומפתח' in NIQQUD)) expect(n(pointWord('ומפתח'))).toBe(n('וּמַפְתֵּחַ'));
  });
});
