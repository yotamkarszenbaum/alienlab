import { createContext, useContext } from 'react';

export type Screen =
  | { name: 'home' }
  | { name: 'intro' }
  | { name: 'level' }
  | { name: 'lab'; message?: string }
  | { name: 'unit'; unitId: string }
  | { name: 'review'; mode: 'due' | 'practice' | 'station'; unitId?: string }
  | { name: 'brain' }
  | { name: 'workshop' }
  | { name: 'mastery' }
  | { name: 'ship' }
  | { name: 'album' }
  | { name: 'games'; game?: 'memory' | 'catch' }
  | { name: 'parents' };

export interface Nav {
  screen: Screen;
  go: (s: Screen) => void;
}

export const NavCtx = createContext<Nav | null>(null);

export function useNav(): Nav {
  const n = useContext(NavCtx);
  if (!n) throw new Error('useNav outside provider');
  return n;
}

/** Where "back" goes from each screen — always a safe screen, never a half-finished step. */
export function parentOf(s: Screen): Screen | null {
  switch (s.name) {
    case 'home':
      return null;
    case 'intro':
    case 'level':
    case 'lab':
    case 'parents':
      return { name: 'home' };
    case 'games':
      return s.game ? { name: 'games' } : { name: 'lab' };
    default:
      return { name: 'lab' };
  }
}
