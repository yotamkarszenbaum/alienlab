// ---------------------------------------------------------------------------
// Rewards (version 2.1): Kosmo's spaceship and the sticker album.
// Both are read from what the child really did — nothing to grind:
//   - a ship part for every finished station (+ lights from the workshop);
//   - a sticker for every word recognised alone on the first try, a gold one
//     when all five mastery milestones are lit.
// ---------------------------------------------------------------------------
import { UNITS, unitWordIds } from '../content/units';
import { levelOfGame } from './gameProgress';
import { masteryOf, MILESTONES } from './mastery';
import type { SaveData } from './types';

export type StickerState = 'locked' | 'almost' | 'earned' | 'gold';

export function stickerState(d: SaveData, wordId: string): StickerState {
  const m = masteryOf(d.learning[wordId]);
  if (MILESTONES.every((k) => m[k])) return 'gold';
  if (m.alone) return 'earned';
  if (m.meaning) return 'almost';
  return 'locked';
}

/** Album pages: one per station, with the words of the child's level. */
export function albumPages(d: SaveData): { unitId: string; titleHe: string; accent: string; words: string[] }[] {
  const level = levelOfGame(d.game);
  return UNITS.map((u) => ({ unitId: u.id, titleHe: u.titleHe, accent: u.accent, words: unitWordIds(u, level) }));
}

export function stickerCounts(d: SaveData): { earned: number; gold: number; total: number } {
  const words = albumPages(d).flatMap((p) => p.words);
  let earned = 0;
  let gold = 0;
  for (const w of words) {
    const s = stickerState(d, w);
    if (s === 'earned' || s === 'gold') earned++;
    if (s === 'gold') gold++;
  }
  return { earned, gold, total: words.length };
}

/** Stickers earned since the album was last opened. */
export function newStickers(d: SaveData): string[] {
  const seen = new Set(d.game.stickersSeen ?? []);
  return albumPages(d)
    .flatMap((p) => p.words)
    .filter((w) => !seen.has(w) && (stickerState(d, w) === 'earned' || stickerState(d, w) === 'gold'));
}

export function markStickersSeen(d: SaveData): SaveData {
  const all = albumPages(d)
    .flatMap((p) => p.words)
    .filter((w) => stickerState(d, w) === 'earned' || stickerState(d, w) === 'gold');
  return { ...d, game: { ...d.game, stickersSeen: [...new Set([...(d.game.stickersSeen ?? []), ...all])] } };
}

// ------------------------------ the spaceship -------------------------------

export type ShipPart = 'hull' | 'stripes' | 'cockpit' | 'fins' | 'engine' | 'antenna' | 'lights' | 'boosters' | 'dish' | 'flag';

/** Station order → the part it adds to Kosmo's ship. */
export const SHIP_PARTS: { part: ShipPart; unitId: string; labelHe: string }[] = [
  { part: 'hull', unitId: 'earth', labelHe: 'גוף החללית' },
  { part: 'stripes', unitId: 'colors', labelHe: 'פסים צבעוניים' },
  { part: 'cockpit', unitId: 'lab', labelHe: 'חלון לקוסמו' },
  { part: 'fins', unitId: 'animals', labelHe: 'כנפיים' },
  { part: 'engine', unitId: 'food', labelHe: 'מנוע' },
  { part: 'antenna', unitId: 'clothes', labelHe: 'אנטנה' },
  { part: 'lights', unitId: 'school', labelHe: 'אורות' },
  { part: 'boosters', unitId: 'toys', labelHe: 'מאיצים' },
  { part: 'dish', unitId: 'body', labelHe: 'צלחת קשר' },
  { part: 'flag', unitId: 'house', labelHe: 'דגל' },
];

export function shipParts(d: SaveData): Set<ShipPart> {
  return new Set(SHIP_PARTS.filter((p) => d.game.completedUnits.includes(p.unitId)).map((p) => p.part));
}

export function partForUnit(unitId: string): (typeof SHIP_PARTS)[number] | undefined {
  return SHIP_PARTS.find((p) => p.unitId === unitId);
}

export function shipReady(d: SaveData): boolean {
  return shipParts(d).size === SHIP_PARTS.length;
}
