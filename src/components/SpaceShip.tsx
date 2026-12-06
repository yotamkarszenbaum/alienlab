// Kosmo's spaceship: one part per finished station, drawn over a dashed
// outline of the parts still to come. Workshop parts add little star lights.
import { SHIP_PARTS, type ShipPart } from '../engine/rewards';

const OUT = '#2b2350';
const STAR_SPOTS: [number, number][] = [[44, 58], [256, 58], [28, 140], [272, 140], [44, 262], [256, 262], [92, 16], [208, 16]];
const GHOST = { fill: 'none', stroke: '#b9b0d6', strokeWidth: 3, strokeDasharray: '7 6' };

export function SpaceShip({ parts, lights = 0, flying = false, size = 'min(78vw, 340px)' }: { parts: Set<ShipPart>; lights?: number; flying?: boolean; size?: string | number }) {
  const has = (p: ShipPart) => parts.has(p);
  const HULL = 'M150 26 C 196 62, 210 140, 200 214 L 100 214 C 90 140, 104 62, 150 26 Z';
  return (
    <svg viewBox="0 0 300 300" width={size} height={size} className={`spaceship ${flying ? 'spaceship--flying' : ''}`} role="img" aria-label={`החללית של קוסמו: ${parts.size} מתוך ${SHIP_PARTS.length} חלקים`} data-parts={parts.size}>
      <defs>
        <clipPath id="ship-hull">
          <path d={HULL} />
        </clipPath>
        <radialGradient id="ship-glass" cx="35%" cy="30%" r="70%">
          <stop offset="0" stopColor="#e8fbff" />
          <stop offset="1" stopColor="#7cc2ff" />
        </radialGradient>
        <linearGradient id="ship-body" x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#eef2f8" />
          <stop offset="1" stopColor="#cfd7e3" />
        </linearGradient>
      </defs>
      <g className="ship-all">
        {/* side boosters (behind the hull and fins) */}
        {[44, 256].map((x) => {
          const body = `M${x - 12} 196 L${x - 12} 128 C ${x - 12} 102, ${x + 12} 102, ${x + 12} 128 L${x + 12} 196 Z`;
          const strut = x < 150 ? `M${x + 12} 150 L 104 150` : `M${x - 12} 150 L 196 150`;
          return has('boosters') ? (
            <g key={x} data-part="boosters">
              <path d={strut} stroke={OUT} strokeWidth="9" strokeLinecap="round" />
              <path d={strut} stroke="#d9d3f2" strokeWidth="4" strokeLinecap="round" />
              <path className="ship-flame" d={`M${x - 9} 198 Q ${x} 226 ${x + 9} 198 Z`} fill="#ffb547" stroke={OUT} strokeWidth="2.5" />
              <path d={body} fill="#ff7b9c" stroke={OUT} strokeWidth="4" strokeLinejoin="round" />
              <path d={`M${x - 12} 168 L${x + 12} 168`} stroke={OUT} strokeWidth="3" />
              <circle cx={x} cy="128" r="5" fill="#fff" stroke={OUT} strokeWidth="2" />
            </g>
          ) : (
            <g key={x} {...GHOST}>
              <path d={strut} />
              <path d={body} />
            </g>
          );
        })}
        {/* engine + flames */}
        {has('engine') ? (
          <g>
            <g className="ship-flame">
              <path d="M118 236 C 120 268, 150 292, 150 292 C 150 292, 180 268, 182 236 Z" fill="#ffb238" />
              <path d="M132 236 C 134 258, 150 276, 150 276 C 150 276, 166 258, 168 236 Z" fill="#ffe28a" />
            </g>
            <path d="M112 212 L 188 212 L 178 240 L 122 240 Z" fill="#7a86a8" stroke={OUT} strokeWidth="4" strokeLinejoin="round" />
          </g>
        ) : (
          <path d="M112 212 L 188 212 L 178 240 L 122 240 Z" {...GHOST} />
        )}
        {/* fins */}
        {has('fins') ? (
          <g fill="#ff7b9c" stroke={OUT} strokeWidth="4" strokeLinejoin="round">
            <path d="M104 150 C 70 170, 58 204, 62 232 L 104 210 Z" />
            <path d="M196 150 C 230 170, 242 204, 238 232 L 196 210 Z" />
          </g>
        ) : (
          <g {...GHOST}>
            <path d="M104 150 C 70 170, 58 204, 62 232 L 104 210 Z" />
            <path d="M196 150 C 230 170, 242 204, 238 232 L 196 210 Z" />
          </g>
        )}
        {/* hull */}
        {has('hull') ? <path d={HULL} fill="url(#ship-body)" stroke={OUT} strokeWidth="5" strokeLinejoin="round" /> : <path d={HULL} {...GHOST} />}
        {/* stripes */}
        {has('stripes') && (
          <g clipPath="url(#ship-hull)">
            {['#ef4444', '#fb923c', '#fbd02b', '#4cb944', '#3b82f6', '#a560f5'].map((c, i) => (
              <rect key={c} x="80" y={150 + i * 8} width="140" height="8" fill={c} />
            ))}
          </g>
        )}
        {!has('stripes') && has('hull') && <rect x="104" y="150" width="92" height="48" rx="6" {...GHOST} />}
        {has('hull') && <path d={HULL} fill="none" stroke={OUT} strokeWidth="5" strokeLinejoin="round" />}
        {/* cockpit with Kosmo */}
        {has('cockpit') ? (
          <g>
            <circle cx="150" cy="100" r="30" fill="url(#ship-glass)" stroke={OUT} strokeWidth="5" />
            <g className="ship-kosmo">
              <circle cx="150" cy="108" r="16" fill="#45d0a0" stroke={OUT} strokeWidth="3" />
              <circle cx="144" cy="105" r="4" fill="#fff" />
              <circle cx="156" cy="105" r="4" fill="#fff" />
              <circle cx="144" cy="106" r="2" fill={OUT} />
              <circle cx="156" cy="106" r="2" fill={OUT} />
              <path d="M144 114 Q 150 119 156 114" stroke={OUT} strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M144 93 L 140 84 M156 93 L 160 84" stroke={OUT} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="140" cy="83" r="3" fill="#ffd23f" />
              <circle cx="160" cy="83" r="3" fill="#ffd23f" />
            </g>
            <path d="M134 86 C 140 78, 150 76, 158 78" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".8" />
          </g>
        ) : (
          <circle cx="150" cy="100" r="30" {...GHOST} />
        )}
        {/* antenna */}
        {has('antenna') ? (
          <g>
            <path d="M150 28 L 150 4" stroke={OUT} strokeWidth="4" strokeLinecap="round" />
            <circle className="ship-blink" cx="150" cy="6" r="7" fill="#ff7b9c" stroke={OUT} strokeWidth="3" />
          </g>
        ) : (
          <g {...GHOST}>
            <path d="M150 26 L 150 6" />
            <circle cx="150" cy="6" r="6" />
          </g>
        )}
        {/* radar dish */}
        {has('dish') ? (
          <g data-part="dish">
            <path d="M190 104 L 222 88" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
            <path d="M206 70 C 222 58, 248 72, 246 98 C 236 108, 214 104, 206 70 Z" fill="#eef2f8" stroke={OUT} strokeWidth="4" strokeLinejoin="round" />
            <path d="M226 86 L 238 76" stroke={OUT} strokeWidth="3" strokeLinecap="round" />
            <circle className="ship-blink" cx="239" cy="75" r="4" fill="#5be3a8" stroke={OUT} strokeWidth="2" />
          </g>
        ) : (
          <path d="M206 70 C 222 58, 248 72, 246 98 C 236 108, 214 104, 206 70 Z" {...GHOST} />
        )}
        {/* flag */}
        {has('flag') ? (
          <g data-part="flag">
            <path d="M110 96 L 86 40" stroke={OUT} strokeWidth="4" strokeLinecap="round" />
            <path className="ship-flag" d="M86 40 L 60 46 L 66 60 L 92 54 Z" fill="#5be3a8" stroke={OUT} strokeWidth="3" strokeLinejoin="round" />
            <path d="M74 48 l1.5 3.5 l3.5 .5 l-2.6 2.4 l.7 3.6 l-3.1 -1.8 l-3.1 1.8 l.7 -3.6 l-2.6 -2.4 l3.5 -.5 z" fill="#ffd23f" />
          </g>
        ) : (
          <g {...GHOST}>
            <path d="M110 96 L 86 40" />
            <path d="M86 40 L 60 46 L 66 60 L 92 54 Z" />
          </g>
        )}
        {/* lights */}
        {has('lights')
          ? [
              [118, 140],
              [182, 140],
              [112, 196],
              [188, 196],
            ].map(([x, y], i) => <circle key={i} className="ship-blink" style={{ animationDelay: `${i * 0.3}s` }} cx={x} cy={y} r="6" fill="#ffd23f" stroke={OUT} strokeWidth="2.5" />)
          : [
              [118, 140],
              [182, 140],
            ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" {...GHOST} />)}
        {/* workshop stars: one sparkle around the ship for every part built in the workshop */}
        {STAR_SPOTS.slice(0, Math.min(lights, STAR_SPOTS.length)).map(([x, y], i) => (
          <path key={i} className="ship-star" style={{ animationDelay: `${i * 0.4}s` }} transform={`translate(${x} ${y})`} d="M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z" fill="#fbd02b" stroke={OUT} strokeWidth="2" data-testid="ship-star" />
        ))}
      </g>
    </svg>
  );
}
