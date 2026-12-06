// The lab's station list drawn as a galaxy: every station is a planet on a
// winding route, and Kosmo's ship waits at the planet the child plays next.
// When a station is finished, the next time the map opens the ship flies on.
//
// Two layouts, picked by CSS: a snake across two rows on wide screens and a
// zig-zag down the page on phones. Planets are real buttons placed in % of the
// map, over an SVG of stars and the route.
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { ItemArt } from './ItemArt';
import { UNITS } from '../content/units';
import { hasNewSteps, stepIndexOf, unitStatus, visibleSteps } from '../engine/gameProgress';
import { shipFlightFrom, shipStation, travelledLeg } from '../engine/map';
import type { SaveData, UnitDef } from '../engine/types';
import { playSfx } from '../audio/sfx';

type Pt = [number, number];
const ORDERED = [...UNITS].sort((a, b) => a.order - b.order);
// A snake over three rows on wide screens (right to left, back, and again).
const WIDE_ALL: Pt[] = [
  [860, 130],
  [615, 105],
  [370, 145],
  [135, 285],
  [330, 430],
  [590, 445],
  [850, 400],
  [720, 640],
  [450, 690],
  [185, 640],
];
const WIDE_PTS: Pt[] = WIDE_ALL.slice(0, ORDERED.length);
const WIDE = { w: 1000, h: ORDERED.length > 7 ? 820 : 600 };
const NARROW_PTS: Pt[] = ORDERED.map((_, i) => [i % 2 === 0 ? 255 : 105, 100 + i * 130]);
const NARROW = { w: 360, h: 120 + ORDERED.length * 130 };

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(2)}%`;
const vars = (o: Record<string, string | number>) => o as CSSProperties;

export const FLIGHT_MS = 2200;

function mix(hex: string, to: string, amt: number): string {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = p(hex);
  const b = p(to);
  return `#${a.map((v, i) => Math.round(v + (b[i] - v) * amt).toString(16).padStart(2, '0')).join('')}`;
}

/** Where the ship parks next to a planet (so it never covers the planet's button). */
function shipSpot(i: number): { wide: Pt; narrow: Pt } {
  const [wx, wy] = WIDE_PTS[i];
  const [nx, ny] = NARROW_PTS[i];
  return { wide: [wx < 500 ? wx + 96 : wx - 96, wy - 58], narrow: [nx < 180 ? nx + 100 : nx - 100, ny + 22] };
}

function legPath([x1, y1]: Pt, [x2, y2]: Pt, bend: number): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const cx = mx - (dy / len) * len * bend;
  const cy = my + (dx / len) * len * bend;
  return `M${x1} ${y1} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2} ${y2}`;
}

function SpaceBackground({ size, pts, game }: { size: { w: number; h: number }; pts: Pt[]; game: SaveData['game'] }) {
  const stars = useMemo(
    () =>
      Array.from({ length: Math.round((size.w * size.h) / 9000) }, (_, i) => ({
        x: (i * 397 + 53) % size.w,
        y: (i * 251 + 17) % size.h,
        r: 0.8 + (i % 4) * 0.45,
        d: (i % 7) * 0.5,
      })),
    [size.w, size.h],
  );
  return (
    <svg className="galaxy-bg" viewBox={`0 0 ${size.w} ${size.h}`} preserveAspectRatio="none" aria-hidden>
      <defs>
        <radialGradient id={`neb-a-${size.w}`}>
          <stop offset="0" stopColor="#ff7bd5" stopOpacity=".35" />
          <stop offset="1" stopColor="#ff7bd5" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`neb-b-${size.w}`}>
          <stop offset="0" stopColor="#5ee6ff" stopOpacity=".28" />
          <stop offset="1" stopColor="#5ee6ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={size.w * 0.18} cy={size.h * 0.2} rx={size.w * 0.3} ry={size.h * 0.18} fill={`url(#neb-a-${size.w})`} />
      <ellipse cx={size.w * 0.8} cy={size.h * 0.78} rx={size.w * 0.35} ry={size.h * 0.2} fill={`url(#neb-b-${size.w})`} />
      {stars.map((s, i) => (
        <circle key={i} className="twinkle-dot" style={vars({ '--delay': `${s.d}s`, '--t': `${2.4 + (i % 3)}s` })} cx={s.x} cy={s.y} r={s.r} fill="#fff" />
      ))}
      {/* a far-away ringed planet and a shooting star, for depth */}
      <g opacity=".55" transform={`translate(${size.w * 0.5} ${size.h * 0.5})`}>
        <circle r="14" fill="#9d8cff" />
        <ellipse rx="26" ry="6" fill="none" stroke="#cfc6ff" strokeWidth="3" transform="rotate(-18)" />
      </g>
      <path className="shooting-star" d={`M${size.w * 0.1} ${size.h * 0.06} l60 22`} stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      {pts.slice(0, -1).map((p, i) => {
        const done = travelledLeg(game, ORDERED[i].id);
        return (
          <path
            key={i}
            d={legPath(p, pts[i + 1], i % 2 ? -0.18 : 0.18)}
            fill="none"
            stroke={done ? '#ffd23f' : '#b9b0d6'}
            strokeWidth={done ? 5 : 5}
            strokeLinecap="round"
            strokeDasharray={done ? undefined : '1 13'}
            opacity={done ? 0.95 : 0.7}
            data-leg={done ? 'done' : 'todo'}
          />
        );
      })}
    </svg>
  );
}

function PlanetArt({ unit, ring }: { unit: UnitDef; ring: boolean }) {
  const id = `planet-${unit.id}`;
  const light = mix(unit.accent, '#ffffff', 0.55);
  const dark = mix(unit.accent, '#1b1640', 0.35);
  const back = <path d="M14 70 A46 12 0 0 1 106 70" fill="none" stroke={light} strokeWidth="7" opacity=".9" transform="rotate(-14 60 70)" />;
  const front = <path d="M14 70 A46 12 0 0 0 106 70" fill="none" stroke={light} strokeWidth="7" transform="rotate(-14 60 70)" />;
  return (
    <svg viewBox="0 0 120 120" className="planet-svg" aria-hidden>
      <defs>
        <radialGradient id={id} cx="36%" cy="32%" r="72%">
          <stop offset="0" stopColor={light} />
          <stop offset=".55" stopColor={unit.accent} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      {ring && back}
      <circle cx="60" cy="70" r="40" fill={`url(#${id})`} stroke="#2b2350" strokeWidth="3" />
      <ellipse cx="74" cy="86" rx="9" ry="6" fill="#1b1640" opacity=".14" />
      <ellipse cx="44" cy="92" rx="6" ry="4" fill="#1b1640" opacity=".12" />
      <ellipse cx="84" cy="62" rx="5" ry="3.5" fill="#1b1640" opacity=".12" />
      <ellipse cx="46" cy="54" rx="13" ry="7" fill="#fff" opacity=".45" transform="rotate(-28 46 54)" />
      {ring && front}
    </svg>
  );
}

export function Rocket({ flying }: { flying: boolean }) {
  return (
    <svg viewBox="0 0 60 90" className="map-rocket" aria-hidden>
      <path className={`map-flame ${flying ? 'map-flame--big' : ''}`} d="M22 66 Q30 92 38 66 Z" fill="#ff8a3d" stroke="#2b2350" strokeWidth="2.5" />
      <path d="M30 4 C 46 18, 48 46, 44 66 L 16 66 C 12 46, 14 18, 30 4 Z" fill="#fff" stroke="#2b2350" strokeWidth="3" />
      <path d="M16 50 L4 66 L16 64 Z M44 50 L56 66 L44 64 Z" fill="#ff5d7a" stroke="#2b2350" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="30" cy="32" r="9" fill="#7cc2ff" stroke="#2b2350" strokeWidth="2.5" />
      <circle cx="30" cy="33" r="5" fill="#5be3a8" />
      <circle cx="28" cy="32" r="1.3" fill="#2b2350" />
      <circle cx="32.5" cy="32" r="1.3" fill="#2b2350" />
    </svg>
  );
}

export function GalaxyMap({
  data,
  firstVisit,
  onOpen,
  onLocked,
  onArrive,
  reduceMotion,
}: {
  data: SaveData;
  firstVisit: boolean;
  onOpen: (u: UnitDef) => void;
  onLocked: (u: UnitDef) => void;
  /** The ship reached a planet it was not at before (save its place). */
  onArrive: (unitId: string) => void;
  reduceMotion: boolean;
}) {
  const game = data.game;
  const target = shipStation(game);
  const from = useMemo(() => shipFlightFrom(game), []); // eslint-disable-line react-hooks/exhaustive-deps
  const [at, setAt] = useState(from ?? target);
  const [flying, setFlying] = useState(false);
  const [arrived, setArrived] = useState<string | null>(null);

  useEffect(() => {
    if (!from || reduceMotion) {
      setAt(target);
      if (game.mapShipAt !== target) onArrive(target);
      if (from) setArrived(target);
      return;
    }
    const t1 = window.setTimeout(() => {
      setFlying(true);
      setAt(target);
      playSfx('whoosh');
      onArrive(target);
    }, 700);
    const t2 = window.setTimeout(() => {
      setFlying(false);
      setArrived(target);
      playSfx('unlock');
    }, 700 + FLIGHT_MS);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const atIdx = Math.max(0, ORDERED.findIndex((u) => u.id === at));
  const fromIdx = from ? ORDERED.findIndex((u) => u.id === from) : atIdx;
  const spot = shipSpot(atIdx);
  // Rocket nose points where it travels (0° = up).
  const angle = (a: Pt, b: Pt) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 90;
  const rotW = flying ? angle(shipSpot(fromIdx).wide, spot.wide) : 0;
  const rotN = flying ? angle(shipSpot(fromIdx).narrow, spot.narrow) : 0;

  return (
    <div
      className="galaxy"
      data-testid="galaxy-map"
      data-ship-at={at}
      data-flying={flying ? 'true' : 'false'}
      style={vars({ '--ar-w': `${WIDE.w} / ${WIDE.h}`, '--ar-n': `${NARROW.w} / ${NARROW.h}` })}
    >
      <SpaceBackground size={WIDE} pts={WIDE_PTS} game={game} />
      <SpaceBackground size={NARROW} pts={NARROW_PTS} game={game} />
      {ORDERED.map((u, i) => {
        const st = unitStatus(game, u);
        const startHere = firstVisit && st === 'available' && u.order === 1;
        const fresh = hasNewSteps(game, u);
        const total = visibleSteps(game, u).length;
        const idx = stepIndexOf(game, u);
        const [wx, wy] = WIDE_PTS[i];
        const [nx, ny] = NARROW_PTS[i];
        const statusHe = st === 'locked' ? 'נעול' : st === 'completed' ? 'הושלם' : st === 'in_progress' ? 'בתהליך' : 'פתוח';
        return (
          <button
            key={u.id}
            type="button"
            className={`planet-btn planet--${st} ${arrived === u.id ? 'planet--arrived' : ''} ${startHere ? 'planet--start' : ''}`}
            style={vars({ '--xw': pct(wx, WIDE.w), '--yw': pct(wy, WIDE.h), '--xn': pct(nx, NARROW.w), '--yn': pct(ny, NARROW.h), '--accent': u.accent, animationDelay: `${i * 80}ms` })}
            data-testid={`station-${u.id}`}
            data-status={st}
            data-start-here={startHere ? 'true' : undefined}
            aria-label={`${u.order}. ${u.titleHe} — ${statusHe}`}
            onClick={() => (st === 'locked' ? onLocked(u) : onOpen(u))}
          >
            {startHere && (
              <span className="planet-pointer anim-point" data-testid="start-here">
                👇 מתחילים כאן
              </span>
            )}
            {arrived === u.id && !startHere && (
              <span className="planet-pointer planet-pointer--new anim-pop" data-testid="map-arrived">
                ✨ כוכב חדש!
              </span>
            )}
            <span className="planet-body">
              <span className="planet-items">
                {u.icon.slice(0, 3).map((it, k) => (
                  <ItemArt key={k} item={it} size="100%" decorative />
                ))}
              </span>
              <PlanetArt unit={u} ring={u.order % 3 === 2} />
              {st === 'locked' && (
                <span className="planet-badge" aria-hidden>
                  🔒
                </span>
              )}
              {st === 'completed' && (
                <span className="planet-badge planet-badge--done" aria-hidden>
                  ✓
                </span>
              )}
            </span>
            <span className="planet-name">
              <span className="planet-num">{u.order}</span>
              {u.titleHe}
            </span>
            <span className="planet-status">
              {st === 'locked' && 'עוד נעול'}
              {st === 'available' && '⭐ פתוח! בואו נתחיל'}
              {st === 'in_progress' && `שלב ${idx + 1} מתוך ${total}`}
              {st === 'completed' && !fresh && '✓ הושלם'}
              {st === 'completed' && fresh && <span data-testid={`new-words-${u.id}`}>✨ יש פעילויות חדשות</span>}
            </span>
          </button>
        );
      })}
      <div
        className={`map-ship ${flying ? 'map-ship--flying' : ''}`}
        data-testid="map-ship"
        data-at={at}
        style={vars({
          '--xw': pct(spot.wide[0], WIDE.w),
          '--yw': pct(spot.wide[1], WIDE.h),
          '--xn': pct(spot.narrow[0], NARROW.w),
          '--yn': pct(spot.narrow[1], NARROW.h),
          '--rotw': `${rotW}deg`,
          '--rotn': `${rotN}deg`,
          '--flight': `${FLIGHT_MS}ms`,
        })}
        aria-hidden
      >
        <Rocket flying={flying} />
      </div>
    </div>
  );
}
