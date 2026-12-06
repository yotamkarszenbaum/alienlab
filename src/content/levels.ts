import type { Level } from '../engine/types';

// Difficulty levels by age range. The game never asks for an exact age.
export interface LevelDef {
  level: Level;
  titleHe: string;
  agesHe: string;
  descriptionHe: string;
  stars: number;
}

export const LEVELS: LevelDef[] = [
  { level: 1, titleHe: 'צוערי חלל', agesHe: 'מומלץ לגילי 6–7', descriptionHe: '40 מילים בעשר תחנות: הקשבה, תמונות ומשחקי צלילים — בלי צורך לקרוא', stars: 1 },
  { level: 2, titleHe: 'חוקרי חלל', agesHe: 'מומלץ לגילי 8–9 (כיתות ג–ד)', descriptionHe: '60 מילים: אותיות וצלילים, משפחות מילים, איות מילים קצרות ובניית משפטים', stars: 2 },
  { level: 3, titleHe: 'מפקדי חלל', agesHe: 'מומלץ לגילי 10–12 (כיתות ה–ו)', descriptionHe: '81 מילים: סיפור קצר בכל תחנה, צירופי אותיות, IN/ON/UNDER, CAN ו-HAS ומשימות במשפטים', stars: 3 },
];

export const LEVELS_BY_ID: Record<Level, LevelDef> = { 1: LEVELS[0], 2: LEVELS[1], 3: LEVELS[2] };

export function inLevel(minLevel: Level | undefined, level: Level | null | undefined): boolean {
  return (minLevel ?? 1) <= (level ?? 1);
}

/** Is a step / question visible at this level (minLevel ≤ level ≤ maxLevel)? */
export function inRange(minLevel: Level | undefined, maxLevel: Level | undefined, level: Level | null | undefined): boolean {
  const l = level ?? 1;
  return (minLevel ?? 1) <= l && l <= (maxLevel ?? 3);
}
