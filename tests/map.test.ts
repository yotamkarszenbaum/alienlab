import { describe, expect, it } from 'vitest';
import { newSave, normalize } from '../src/engine/storage';
import { needsArrival, shipFlightFrom, shipStation, travelledLeg } from '../src/engine/map';
import { ARRIVALS } from '../src/components/ArrivalScene';
import { UNITS } from '../src/content/units';
import type { SaveData } from '../src/engine/types';

const T0 = 1_700_000_000_000;
const ORDER = [...UNITS].sort((a, b) => a.order - b.order).map((u) => u.id);

function finished(n: number, extra: Partial<SaveData['game']> = {}): SaveData {
  const d = newSave(T0);
  const done = ORDER.slice(0, n);
  return { ...d, game: { ...d.game, completedUnits: done, unlockedUnits: ORDER.slice(0, Math.min(n + 1, ORDER.length)), ...extra } };
}

describe('galaxy map — where the ship is', () => {
  it('starts at the first station and moves on as stations are finished', () => {
    expect(shipStation(newSave(T0).game)).toBe('earth');
    for (let n = 1; n < ORDER.length; n++) expect(shipStation(finished(n).game)).toBe(ORDER[n]);
    expect(shipStation(finished(ORDER.length).game)).toBe(ORDER[ORDER.length - 1]);
  });
  it('flies only when the child last saw it somewhere else', () => {
    expect(shipFlightFrom(newSave(T0).game)).toBeNull();
    expect(shipFlightFrom(finished(1, { mapShipAt: 'colors' }).game)).toBeNull();
    expect(shipFlightFrom(finished(1, { mapShipAt: 'earth' }).game)).toBe('earth');
  });
  it('marks the route as travelled from finished stations', () => {
    const g = finished(2).game;
    expect(travelledLeg(g, 'earth')).toBe(true);
    expect(travelledLeg(g, 'colors')).toBe(true);
    expect(travelledLeg(g, 'lab')).toBe(false);
  });
});

describe('arrival scenes', () => {
  it('every station has its own arrival line', () => {
    expect(Object.keys(ARRIVALS).sort()).toEqual([...ORDER].sort());
    expect(new Set(Object.values(ARRIVALS).map((a) => a.line)).size).toBe(ORDER.length);
  });
  it('show once, and never in a station the child already played', () => {
    const d = newSave(T0);
    expect(needsArrival(d.game, 'earth')).toBe(true);
    expect(needsArrival({ ...d.game, arrivalsSeen: ['earth'] }, 'earth')).toBe(false);
    expect(needsArrival({ ...d.game, doneSteps: { earth: ['earth-1'] } }, 'earth')).toBe(false);
    expect(needsArrival(finished(1).game, 'earth')).toBe(false);
  });
});

describe('galaxy map — saved data', () => {
  it('saves from before 2.2 count the stations already entered as visited', () => {
    const old = normalize({ version: 2, game: { introSeen: true, level: 1, completedUnits: ['earth'], unlockedUnits: ['earth', 'colors'], doneSteps: { earth: [], colors: [UNITS.find((u) => u.id === 'colors')!.steps[0].id] } } }, T0);
    expect(old.game.arrivalsSeen.sort()).toEqual(['colors', 'earth']);
    expect(old.game.mapShipAt).toBeUndefined();
  });
  it('keeps valid values and drops unknown stations', () => {
    const d = normalize({ version: 2, game: { arrivalsSeen: ['food', 'mars'], mapShipAt: 'mars' } }, T0);
    expect(d.game.arrivalsSeen).toEqual(['food']);
    expect(d.game.mapShipAt).toBeUndefined();
    expect(normalize({ version: 2, game: { mapShipAt: 'lab' } }, T0).game.mapShipAt).toBe('lab');
  });
});
