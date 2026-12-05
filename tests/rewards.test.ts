import { describe, expect, it } from 'vitest';
import { newSave, normalize } from '../src/engine/storage';
import { emptyWordProgress } from '../src/engine/learning';
import { albumPages, markStickersSeen, newStickers, partForUnit, SHIP_PARTS, shipParts, shipReady, stickerCounts, stickerState } from '../src/engine/rewards';
import { gameWords, GAMES_MIN_WORDS } from '../src/screens/GamesScreen';
import { UNITS } from '../src/content/units';
import { getWord } from '../src/content/words';
import type { Level, SaveData, WordProgress } from '../src/engine/types';

const T0 = 1_700_000_000_000;

function withWord(d: SaveData, id: string, wp: Partial<WordProgress>): SaveData {
  return { ...d, learning: { ...d.learning, [id]: { ...emptyWordProgress(), introduced: true, ...wp } } };
}

describe('rewards — the spaceship', () => {
  it('a new player has no parts; every station adds exactly one', () => {
    let d = newSave(T0);
    expect(shipParts(d).size).toBe(0);
    for (const [i, u] of UNITS.entries()) {
      d = { ...d, game: { ...d.game, completedUnits: [...d.game.completedUnits, u.id] } };
      expect(shipParts(d).size).toBe(i + 1);
      expect(partForUnit(u.id)).toBeDefined();
    }
    expect(shipReady(d)).toBe(true);
  });
  it('every station has its own part', () => {
    expect(SHIP_PARTS.map((p) => p.unitId).sort()).toEqual(UNITS.map((u) => u.id).sort());
    expect(new Set(SHIP_PARTS.map((p) => p.part)).size).toBe(SHIP_PARTS.length);
  });
});

describe('rewards — the sticker album', () => {
  it('stickers follow what the child really did', () => {
    let d = newSave(T0);
    expect(stickerState(d, 'apple')).toBe('locked');
    d = withWord(d, 'apple', { hintedCorrect: 1 });
    expect(stickerState(d, 'apple')).toBe('almost');
    d = withWord(d, 'apple', { independentCorrect: 1 });
    expect(stickerState(d, 'apple')).toBe('earned');
    d = withWord(d, 'apple', { independentCorrect: 2, recallIndependent: 1, contextUse: 1, delayedReviews: [{ at: T0, result: 'independent' }] as WordProgress['delayedReviews'] });
    expect(stickerState(d, 'apple')).toBe('gold');
  });
  it('new stickers are announced once, then marked as seen', () => {
    let d = withWord(newSave(T0), 'apple', { independentCorrect: 1 });
    expect(newStickers(d)).toEqual(['apple']);
    d = markStickersSeen(d);
    expect(newStickers(d)).toEqual([]);
    d = withWord(d, 'dog', { independentCorrect: 1 });
    expect(newStickers(d)).toEqual(['dog']);
  });
  it('counts the earned stickers out of the words of the level', () => {
    const d = withWord(withWord(newSave(T0), 'apple', { independentCorrect: 1 }), 'dog', { hintedCorrect: 1 });
    const c = stickerCounts(d);
    expect(c.earned).toBe(1);
    expect(c.total).toBe(albumPages(d).flatMap((p) => p.words).length);
  });
  it('every sticker at every level has a picture', () => {
    for (const level of [1, 2, 3] as Level[]) {
      const d = newSave(T0);
      d.game.level = level;
      for (const w of albumPages(d).flatMap((p) => p.words)) expect(getWord(w).positiveExamples[0], w).toBeDefined();
    }
  });
});

describe('rewards — mini-games', () => {
  it('open only after the child met enough things', () => {
    let d = newSave(T0);
    expect(gameWords(d)).toEqual([]);
    for (const id of ['apple', 'dog', 'cat', 'ball']) d = withWord(d, id, {});
    expect(gameWords(d).length).toBe(GAMES_MIN_WORDS);
    // colour words have no single picture, so they are not game words
    d = withWord(d, 'red', {});
    expect(gameWords(d)).not.toContain('red');
  });
});

describe('rewards — saved data', () => {
  it('old saves get empty rewards; bad values are repaired', () => {
    const old = normalize({ version: 2, game: { introSeen: true, level: 1 } }, T0);
    expect(old.game.stickersSeen).toEqual([]);
    expect(old.game.minigames).toEqual({});
    const bad = normalize({ version: 2, game: { stickersSeen: ['apple', 5], minigames: { memory: 9, catch: 'x', other: 2 } } }, T0);
    expect(bad.game.stickersSeen).toEqual(['apple']);
    expect(bad.game.minigames).toEqual({ memory: 3 });
  });
});
