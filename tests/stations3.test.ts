import { describe, expect, it } from 'vitest';
import { UNITS, UNITS_BY_ID, MISSIONS_BY_ID } from '../src/content/units';
import { WORDS } from '../src/content/words';
import { KIND_COLORS } from '../src/content/items';
import { MORE_SHAPES } from '../src/components/ItemArtMore';
import { MORE_SHAPES_2 } from '../src/components/ItemArtMore2';
import { ARRIVALS } from '../src/components/ArrivalScene';
import { TUNES } from '../src/audio/sfx';
import { partForUnit, SHIP_PARTS } from '../src/engine/rewards';
import { BUILDS, GRAMMAR_FILLS, PHONICS, PHRASE_MISSIONS, SOUNDS, STORIES } from '../src/content/levelUps';

const NEW = ['toys', 'body', 'house'];

describe('v2.4 — three new stations', () => {
  it('the path continues school → toys → body → house', () => {
    expect(UNITS.map((u) => u.id).slice(-4)).toEqual(['school', ...NEW]);
    expect(UNITS_BY_ID.school.unlocksUnitId).toBe('toys');
    expect(UNITS_BY_ID.toys.unlocksUnitId).toBe('body');
    expect(UNITS_BY_ID.body.unlocksUnitId).toBe('house');
  });
  it('every new word has its own drawing and colours', () => {
    for (const u of NEW)
      for (const id of UNITS_BY_ID[u].wordIds) {
        const w = WORDS.find((x) => x.id === id)!;
        const kind = w.positiveExamples[0].kind;
        expect(MORE_SHAPES[kind] ?? MORE_SHAPES_2[kind], `${id} drawing`).toBeDefined();
        expect(KIND_COLORS[kind]?.length, `${id} colours`).toBeGreaterThan(0);
      }
  });
  it('every new station has an arrival scene, its own music, a ship part and a mission', () => {
    for (const u of NEW) {
      expect(ARRIVALS[u]?.line, u).toBeTruthy();
      expect(TUNES[u], u).toBeDefined();
      expect(partForUnit(u), u).toBeTruthy();
      expect(Object.values(MISSIONS_BY_ID).find((m) => m.unitId === u), u).toBeTruthy();
    }
    expect(SHIP_PARTS).toHaveLength(10);
  });
  it('every new station has the age activities of v2.3', () => {
    for (const u of NEW) {
      expect(SOUNDS[u], u).toHaveLength(4);
      expect(PHONICS[u].length, u).toBeGreaterThanOrEqual(7);
      expect(BUILDS[u], u).toBeDefined();
      expect(STORIES[u], u).toBeDefined();
      expect(GRAMMAR_FILLS[u], u).toBeDefined();
    }
    for (const m of ['m-toyshop', 'm-robotfriend', 'm-room']) expect(PHRASE_MISSIONS[m], m).toBeDefined();
  });
});
