import { describe, expect, it } from 'vitest';
import { UNITS, MISSIONS_BY_ID, stepsFor } from '../src/content/units';
import { WORDS_BY_ID } from '../src/content/words';
import { inRange } from '../src/content/levels';
import { PHONICS, SOUNDS } from '../src/content/levelUps';
import { ending } from '../src/screens/steps/SoundSteps';
import type { Level, PhonicsRoundDef, SoundRoundDef } from '../src/engine/types';

const LEVELS: Level[] = [1, 2, 3];
const types = (l: Level) => UNITS.map((u) => stepsFor(u, l).map((s) => s.type));

/** The first sound of an English word, roughly (SH, CH, TH; C and K are one sound). */
function onset(en: string): string {
  const w = en.toLowerCase();
  for (const d of ['sh', 'ch', 'th']) if (w.startsWith(d)) return d;
  if (w[0] === 'c' || w[0] === 'k') return 'k';
  return w[0];
}
/** The rhyming end: from the last vowel to the end (X sounds like KS). */
function rime(en: string): string {
  const w = en.toLowerCase().replace(/x/g, 'ks').replace(/ck/g, 'k');
  const m = w.match(/[aeiou]+[^aeiou]*$/);
  return m ? m[0] : w;
}

describe('v2.3 — every station has an activity for each age', () => {
  it('sound games only at level 1, letters at levels 2–3, a story at level 3 — in all 10 stations', () => {
    for (const l of LEVELS) {
      const per = types(l);
      expect(per.every((t) => t.includes('sounds')), `sounds at level ${l}`).toBe(l === 1);
      expect(per.every((t) => t.includes('phonics')), `phonics at level ${l}`).toBe(l >= 2);
      expect(per.every((t) => t.includes('read')), `story at level ${l}`).toBe(l === 3);
      if (l < 3) expect(per.some((t) => t.includes('read'))).toBe(false);
      if (l > 1) expect(per.some((t) => t.includes('sounds'))).toBe(false);
    }
  });
  it('level 1 has no step that needs reading or writing English', () => {
    for (const t of types(1).flat()) expect(['spell', 'fill', 'build', 'read', 'phonics', 'mixup']).not.toContain(t);
  });
});

describe('v2.3 — sound games (level 1)', () => {
  const all: [string, SoundRoundDef][] = Object.entries(SOUNDS).flatMap(([u, rs]) => rs.map((r) => [u, r] as [string, SoundRoundDef]));
  it('every word has a picture to show', () => {
    for (const [u, r] of all) for (const id of [r.ref, r.answer, ...r.others]) expect(WORDS_BY_ID[id]?.positiveExamples[0], `${u}/${r.id}: ${id}`).toBeDefined();
  });
  it('exactly one picture matches the sound', () => {
    for (const [u, r] of all) {
      const en = (id: string) => WORDS_BY_ID[id].english;
      const match = r.kind === 'rhyme' ? (id: string) => rime(en(id)) === rime(en(r.ref)) : (id: string) => onset(en(id)) === onset(en(r.ref));
      expect(match(r.answer), `${u}/${r.id}: ${en(r.answer)} should ${r.kind === 'rhyme' ? 'rhyme with' : 'start like'} ${en(r.ref)}`).toBe(true);
      for (const o of r.others) expect(match(o), `${u}/${r.id}: ${en(o)} also matches ${en(r.ref)}`).toBe(false);
      expect(new Set([r.ref, r.answer, ...r.others]).size).toBe(4);
    }
  });
  it('the rhyme explanation shows the shared ending', () => {
    expect(ending('CAT')).toBe('-AT');
    expect(ending('FROG')).toBe('-OG');
  });
  it('four rounds per station, in every station', () => {
    for (const u of UNITS) expect(SOUNDS[u.id], u.id).toHaveLength(4);
  });
});

describe('v2.3 — letters and sounds (levels 2–3)', () => {
  const all: [string, PhonicsRoundDef][] = Object.entries(PHONICS).flatMap(([u, rs]) => rs.map((r) => [u, r] as [string, PhonicsRoundDef]));
  it('the right letters fill the gap; the others make a different word', () => {
    for (const [u, r] of all) {
      const [start, len] = r.gap;
      expect(r.word.slice(start, start + len), `${u}/${r.id}`).toBe(r.options[0]);
      expect(new Set(r.options).size).toBe(3);
      for (const o of r.options) expect(o.length, `${u}/${r.id}: ${o}`).toBe(len);
      expect(r.word).toBe(r.word.toUpperCase());
    }
  });
  it('every word has a meaning (a game word or a Hebrew translation)', () => {
    for (const [u, r] of all) {
      if (r.wordId) expect(WORDS_BY_ID[r.wordId]?.english, `${u}/${r.id}`).toBe(r.word);
      else expect(r.he, `${u}/${r.id}`).toBeTruthy();
    }
  });
  it('a word family shares the part that is practised', () => {
    for (const [u, r] of all)
      if (r.family) {
        const [start, len] = r.gap;
        const part = r.word.slice(start, start + len);
        const tail = r.word.slice(start + len);
        expect(r.family).toContain(r.word);
        // _AT: CAT, HAT, BAT share the ending; CH__: CHEESE, CHAIR share the letters; R_IN: RAIN, TRAIN share the vowel pair
        const sharesEnd = start === 0 && r.family.every((f) => f.endsWith(tail));
        const sharesLetters = r.family.every((f) => f.includes(part));
        expect(sharesEnd || sharesLetters, `${u}/${r.id}: ${r.family.join(',')}`).toBe(true);
      }
  });
  it('level 2 works on short words with one letter; level 3 on letter pairs and longer words', () => {
    for (const [u, r] of all) {
      if (inRange(r.minLevel, r.maxLevel, 2)) {
        expect(r.word.length, `${u}/${r.id}`).toBeLessThanOrEqual(5);
        expect(r.gap[1] === 1 || r.word === 'STAR', `${u}/${r.id}`).toBe(true);
      }
      if (inRange(r.minLevel, r.maxLevel, 3)) expect(r.gap[1] === 2 || r.word.length >= 4 || r.family?.length, `${u}/${r.id}`).toBeTruthy();
    }
    for (const u of UNITS) {
      const rs = PHONICS[u.id];
      expect(rs.filter((r) => inRange(r.minLevel, r.maxLevel, 2)).length, `${u.id} level 2`).toBeGreaterThanOrEqual(3);
      expect(rs.filter((r) => inRange(r.minLevel, r.maxLevel, 3)).length, `${u.id} level 3`).toBeGreaterThanOrEqual(4);
    }
  });
});

describe('v2.3 — missions fit the age', () => {
  it('at level 3 the newer stations ask in phrases, not single words', () => {
    for (const id of ['m-zoo', 'm-picnic', 'm-schoolbag', 'm-toyshop', 'm-robotfriend', 'm-room']) {
      const steps = MISSIONS_BY_ID[id].steps.filter((s) => inRange(s.minLevel, s.maxLevel, 3));
      expect(steps.every((s) => s.promptEn.includes(' ')), id).toBe(true);
    }
    const suit = MISSIONS_BY_ID['m-suitcase'].steps.filter((s) => inRange(s.minLevel, s.maxLevel, 3));
    // weather words stay single (SUN, RAIN, SNOW); clothes come in phrases
    expect(suit.filter((s) => !s.promptEn.includes(' ')).map((s) => s.promptEn).sort()).toEqual(['RAIN', 'SNOW', 'SUN']);
  });
  it('levels 1–2 keep the single words', () => {
    for (const id of ['m-zoo', 'm-picnic', 'm-suitcase', 'm-schoolbag', 'm-toyshop', 'm-robotfriend', 'm-room'])
      for (const l of [1, 2] as Level[]) {
        const steps = MISSIONS_BY_ID[id].steps.filter((s) => inRange(s.minLevel, s.maxLevel, l));
        expect(steps.every((s) => !s.promptEn.includes(' ')), `${id} level ${l}`).toBe(true);
      }
  });
  it('every level-3 mission still covers all the station words', () => {
    for (const id of ['m-zoo', 'm-picnic', 'm-suitcase', 'm-schoolbag', 'm-toyshop', 'm-robotfriend', 'm-room']) {
      const m = MISSIONS_BY_ID[id];
      const unit = UNITS.find((u) => u.id === m.unitId)!;
      const used = new Set(m.steps.filter((s) => inRange(s.minLevel, s.maxLevel, 3)).flatMap((s) => s.wordIds));
      for (const w of unit.wordIds) expect(used.has(w), `${id}: ${w}`).toBe(true);
    }
  });
});
