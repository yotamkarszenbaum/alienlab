// The galaxy map: every station is a planet, and Kosmo's ship waits at the
// planet the child plays next. Pure logic, no UI.
import { UNITS } from '../content/units';
import { unitStatus } from './gameProgress';
import type { GameProgress } from './types';

const ORDERED = [...UNITS].sort((a, b) => a.order - b.order);

/** The station the ship is parked at: the first open station not finished yet, else the last one. */
export function shipStation(game: GameProgress): string {
  const open = ORDERED.find((u) => {
    const st = unitStatus(game, u);
    return st === 'available' || st === 'in_progress';
  });
  return (open ?? ORDERED[ORDERED.length - 1]).id;
}

/**
 * Where the ship flies from when the map opens: the last place the child saw it.
 * Null = no flight (first visit, or it is already there).
 */
export function shipFlightFrom(game: GameProgress): string | null {
  const to = shipStation(game);
  return game.mapShipAt && game.mapShipAt !== to ? game.mapShipAt : null;
}

/** A planet path is "travelled" once the station it leaves from is finished. */
export function travelledLeg(game: GameProgress, fromUnitId: string): boolean {
  return game.completedUnits.includes(fromUnitId);
}

/** Whether entering a station should first show the arrival scene. */
export function needsArrival(game: GameProgress, unitId: string): boolean {
  if (game.arrivalsSeen.includes(unitId)) return false;
  if (game.completedUnits.includes(unitId)) return false;
  return (game.doneSteps[unitId] ?? []).length === 0;
}
