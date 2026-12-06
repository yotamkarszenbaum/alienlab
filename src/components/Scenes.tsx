// Illustrated backgrounds: a quiet scene behind each part of the game (space for
// the lab and menus, a park for "things on Earth", a paint studio for colours,
// the space lab for the door station...). Drawn in SVG, pastel and low-contrast
// so cards stay easy to read; gentle motion stops with "reduce motion".
import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { setMusicScene } from '../audio/sfx';

export type SceneId = 'space' | 'earth' | 'colors' | 'lab' | 'animals' | 'food' | 'clothes' | 'school' | 'toys' | 'body' | 'house';

const v = (o: Record<string, string | number>) => o as CSSProperties;

function Sky({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`absolute inset-0 ${className}`}>{children}</div>;
}

/** An element placed in % of the screen (keeps working on any phone shape). */
function At({ x, y, w, children, style }: { x: string; y: string; w: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div className="absolute" style={{ left: x, top: y, width: w, ...style }}>
      {children}
    </div>
  );
}

function Cloud({ w = 160, o = 0.9 }: { w?: number; o?: number }) {
  return (
    <svg viewBox="0 0 160 70" width={w} opacity={o}>
      <path d="M30 60 C 8 60, 6 34, 28 32 C 30 14, 58 8, 70 24 C 80 6, 118 8, 120 32 C 144 30, 154 58, 132 60 Z" fill="#fff" />
    </svg>
  );
}

function Twinkles({ n = 14, color = '#fff' }: { n?: number; color?: string }) {
  const spots = Array.from({ length: n }, (_, i) => ({ x: (i * 37 + 11) % 97, y: (i * 53 + 7) % 62, d: (i % 5) * 0.45, s: 4 + (i % 3) * 2 }));
  return (
    <>
      {spots.map((p, i) => (
        <At key={i} x={`${p.x}%`} y={`${p.y}%`} w={p.s * 3}>
          <svg viewBox="0 0 12 12" width={p.s * 3}>
            <path className="twinkle-dot" style={v({ '--delay': `${p.d}s`, '--t': `${2 + (i % 4) * 0.5}s` })} d="M6 0 L7.4 4.6 L12 6 L7.4 7.4 L6 12 L4.6 7.4 L0 6 L4.6 4.6 Z" fill={color} />
          </svg>
        </At>
      ))}
    </>
  );
}

function Ground({ children, viewBox = '0 0 1440 240' }: { children: ReactNode; viewBox?: string }) {
  return (
    <svg className="scene-ground" viewBox={viewBox} preserveAspectRatio="xMidYMax slice" aria-hidden>
      {children}
    </svg>
  );
}

function Tree({ x, s = 1, d = 0 }: { x: number; s?: number; d?: number }) {
  return (
    <g transform={`translate(${x} 200) scale(${s})`}>
      <g className="sway" style={v({ '--delay': `${d}s` })}>
        <rect x="-7" y="-60" width="14" height="62" rx="5" fill="#c49a6c" />
        <circle cx="0" cy="-80" r="38" fill="#9edc8f" />
        <circle cx="-24" cy="-62" r="24" fill="#8fd47e" />
        <circle cx="24" cy="-62" r="24" fill="#8fd47e" />
        <circle cx="-10" cy="-92" r="10" fill="#b8eaa9" />
      </g>
    </g>
  );
}

function Flower({ x, y, c }: { x: number; y: number; c: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0 L0 22" stroke="#6fbf63" strokeWidth="3" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 6} cy={Math.sin((a * Math.PI) / 180) * 6} r="5" fill={c} />
      ))}
      <circle r="3.5" fill="#ffd23f" />
    </g>
  );
}

function Space() {
  return (
    <>
      <Sky>
        <Twinkles n={18} />
        <At x="4%" y="10%" w={110} style={{ opacity: 0.85 }}>
          <svg viewBox="0 0 120 80" width={110} className="floaty" style={v({ '--t': '9s' })}>
            <ellipse cx="60" cy="42" rx="56" ry="12" fill="none" stroke="#c8b8ff" strokeWidth="6" />
            <circle cx="60" cy="40" r="26" fill="#d9ccff" />
            <circle cx="50" cy="32" r="6" fill="#ece5ff" />
            <path d="M6 46 Q60 66 114 46" fill="none" stroke="#c8b8ff" strokeWidth="6" />
          </svg>
        </At>
        <At x="84%" y="58%" w={64} style={{ opacity: 0.8 }}>
          <svg viewBox="0 0 60 60" width={64} className="floaty" style={v({ '--t': '7s', '--delay': '1s' })}>
            <circle cx="30" cy="30" r="24" fill="#ffe4b8" />
            <circle cx="22" cy="24" r="5" fill="#ffd38a" />
            <circle cx="36" cy="38" r="4" fill="#ffd38a" />
          </svg>
        </At>
        <div className="drift" style={v({ top: '22%', '--t': '55s' })}>
          <svg viewBox="0 0 80 40" width="70" opacity=".75">
            <path d="M10 20 Q 36 4 64 14 L 76 20 L 64 26 Q 36 36 10 20 Z" fill="#fff" stroke="#c8b8ff" strokeWidth="3" />
            <circle cx="50" cy="20" r="5" fill="#9cc5ff" />
            <path d="M10 20 L -4 12 M10 20 L -6 20 M10 20 L -4 28" stroke="#ffb86b" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </div>
      </Sky>
      <Ground>
        <path d="M0 200 Q 360 168 720 192 T 1440 186 L1440 240 L0 240 Z" fill="#e4dcff" />
        {[120, 420, 760, 1080, 1320].map((x, i) => (
          <ellipse key={x} cx={x} cy={214 - (i % 2) * 6} rx={34 - (i % 3) * 8} ry="7" fill="#d4c8fb" />
        ))}
      </Ground>
    </>
  );
}

function Earth() {
  return (
    <>
      <Sky>
        <At x="80%" y="5%" w={120}>
          <svg viewBox="0 0 120 120" width={120} opacity=".9">
            <g className="spin" style={v({ '--t': '50s' })}>
              {Array.from({ length: 12 }, (_, i) => (
                <rect key={i} x="57" y="4" width="6" height="18" rx="3" fill="#ffe28a" transform={`rotate(${i * 30} 60 60)`} />
              ))}
            </g>
            <circle cx="60" cy="60" r="30" fill="#ffe28a" />
            <circle cx="60" cy="60" r="22" fill="#fff0b8" />
          </svg>
        </At>
        <div className="drift" style={v({ top: '8%', '--t': '80s', '--delay': '-30s' })}>
          <Cloud w={170} />
        </div>
        <div className="drift" style={v({ top: '30%', '--t': '110s', '--delay': '-70s' })}>
          <Cloud w={120} o={0.75} />
        </div>
        <div className="drift" style={v({ top: '50%', '--t': '95s', '--delay': '-10s' })}>
          <Cloud w={90} o={0.6} />
        </div>
      </Sky>
      <Ground>
        <path d="M0 150 Q 240 100 480 150 T 960 140 T 1440 130 L1440 240 L0 240 Z" fill="#c9efc0" />
        <path d="M0 190 Q 300 160 620 186 T 1440 176 L1440 240 L0 240 Z" fill="#b2e6a6" />
        <Tree x={90} s={0.9} />
        <Tree x={560} s={0.7} d={1.2} />
        <Tree x={980} s={0.8} d={0.6} />
        <Tree x={1360} s={0.95} d={1.8} />
        {[200, 320, 470, 690, 830, 1150, 1250].map((x, i) => (
          <Flower key={x} x={x} y={200 + (i % 3) * 8} c={['#ff9fb8', '#ffd23f', '#b49bff', '#9cc5ff'][i % 4]} />
        ))}
      </Ground>
    </>
  );
}

function Colors() {
  const drops = ['#ff9b9b', '#9cc5ff', '#ffe28a', '#a9e8a2', '#dcc0ff', '#ffc48a'];
  return (
    <>
      <Sky>
        <At x="-4%" y="3%" w={300} style={{ opacity: 0.55 }}>
          <svg viewBox="0 0 300 160" width={300}>
            {['#ff9b9b', '#ffc48a', '#ffe28a', '#a9e8a2', '#9cc5ff', '#c8b0ff'].map((c, i) => (
              <path key={c} d={`M${20 + i * 12} 160 A ${130 - i * 12} ${130 - i * 12} 0 0 1 ${280 - i * 12} 160`} fill="none" stroke={c} strokeWidth="12" />
            ))}
          </svg>
        </At>
        {drops.map((c, i) => (
          <At key={c} x={`${[8, 88, 72, 18, 92, 50][i]}%`} y={`${[40, 12, 46, 70, 74, 6][i]}%`} w={34}>
            <svg viewBox="0 0 30 40" width={34} className="floaty" style={v({ '--t': `${5 + i}s`, '--delay': `${i * 0.7}s` })} opacity=".8">
              <path d="M15 2 C 22 14, 28 20, 28 27 A 13 13 0 0 1 2 27 C 2 20, 8 14, 15 2 Z" fill={c} />
              <ellipse cx="10" cy="26" rx="3" ry="5" fill="#fff" opacity=".6" />
            </svg>
          </At>
        ))}
      </Sky>
      <Ground>
        <rect x="0" y="196" width="1440" height="44" fill="#f2e6d6" />
        {[60, 260, 520, 780, 1010, 1250].map((x, i) => (
          <path key={x} d={`M${x} 200 q 20 -30 50 -10 q 30 -20 40 10 q 30 10 0 24 q -40 14 -70 0 q -40 -8 -20 -24 Z`} fill={drops[i % drops.length]} opacity=".85" />
        ))}
        {/* brushes in a jar */}
        <g transform="translate(1140 120)">
          <rect x="0" y="40" width="60" height="70" rx="10" fill="#cfe9ff" stroke="#9cc5ff" strokeWidth="3" />
          {[10, 26, 42].map((bx, i) => (
            <g key={bx} className="sway" style={v({ '--delay': `${i * 0.6}s`, '--t': '4s' })}>
              <rect x={bx} y="-10" width="7" height="60" rx="3" fill="#d6a46c" />
              <path d={`M${bx - 2} -10 q 5.5 -22 11 0 Z`} fill={['#ff9b9b', '#ffe28a', '#9cc5ff'][i]} />
            </g>
          ))}
        </g>
      </Ground>
    </>
  );
}

function Lab() {
  return (
    <>
      <Sky>
        <Twinkles n={8} color="#cfe3ff" />
        <At x="3%" y="6%" w={90} style={{ opacity: 0.6 }}>
          <svg viewBox="0 0 100 100" width={90}>
            <g className="spin" style={v({ '--t': '18s' })}>
              {Array.from({ length: 8 }, (_, i) => (
                <rect key={i} x="44" y="2" width="12" height="20" rx="3" fill="#b9c6dc" transform={`rotate(${i * 45} 50 50)`} />
              ))}
              <circle cx="50" cy="50" r="32" fill="#b9c6dc" />
              <circle cx="50" cy="50" r="12" fill="#eef2f8" />
            </g>
          </svg>
        </At>
        <At x="88%" y="20%" w={60} style={{ opacity: 0.55 }}>
          <svg viewBox="0 0 100 100" width={60}>
            <g className="spin" style={v({ '--t': '12s' })}>
              {Array.from({ length: 8 }, (_, i) => (
                <rect key={i} x="44" y="2" width="12" height="20" rx="3" fill="#c8b8ff" transform={`rotate(${i * 45 + 20} 50 50)`} />
              ))}
              <circle cx="50" cy="50" r="32" fill="#c8b8ff" />
              <circle cx="50" cy="50" r="12" fill="#f1ecff" />
            </g>
          </svg>
        </At>
      </Sky>
      <Ground>
        <rect x="0" y="180" width="1440" height="60" fill="#dfe6f2" />
        <rect x="0" y="176" width="1440" height="8" fill="#c9d3e4" />
        {[140, 520, 900, 1280].map((x, i) => (
          <g key={x} transform={`translate(${x} 96)`}>
            <path d="M18 0 h24 v30 l22 46 a8 8 0 0 1 -7 12 h-54 a8 8 0 0 1 -7 -12 l22 -46 Z" fill="#eef7ff" stroke="#b9c6dc" strokeWidth="4" />
            <path d="M4 66 l10 -22 h32 l10 22 a6 6 0 0 1 -5 10 h-42 a6 6 0 0 1 -5 -10 Z" fill={['#a9e8a2', '#dcc0ff', '#9cc5ff', '#ffc48a'][i]} />
            {[0, 1, 2].map((b) => (
              <circle key={b} className="bubble" cx={22 + b * 9} cy={52} r={3 + (b % 2)} fill="#fff" style={v({ '--delay': `${b * 0.9 + i * 0.4}s`, '--t': '2.8s' })} />
            ))}
          </g>
        ))}
        {[330, 720, 1100].map((x, i) => (
          <g key={x} transform={`translate(${x} 120)`}>
            <rect width="110" height="52" rx="8" fill="#eef2f8" stroke="#c9d3e4" strokeWidth="3" />
            {[0, 1, 2, 3].map((l) => (
              <circle key={l} className="twinkle-dot" cx={18 + l * 25} cy="26" r="6" fill={['#45d0a0', '#ffd23f', '#ff7b9c', '#7c5cff'][(l + i) % 4]} style={v({ '--delay': `${l * 0.4 + i}s`, '--t': '1.8s' })} />
            ))}
          </g>
        ))}
      </Ground>
    </>
  );
}

function Animals() {
  return (
    <>
      <Sky>
        <At x="82%" y="6%" w={100}>
          <svg viewBox="0 0 120 120" width={100} opacity=".85">
            <circle cx="60" cy="60" r="32" fill="#ffe28a" />
          </svg>
        </At>
        <div className="drift" style={v({ top: '12%', '--t': '90s', '--delay': '-40s' })}>
          <Cloud w={150} />
        </div>
        <div className="drift" style={v({ top: '36%', '--t': '120s', '--delay': '-90s' })}>
          <Cloud w={100} o={0.7} />
        </div>
        {/* birds */}
        <div className="drift" style={v({ top: '24%', '--t': '40s', '--delay': '-12s' })}>
          <svg viewBox="0 0 60 30" width="54" opacity=".6">
            <path d="M2 14 q 8 -10 16 0 q 8 -10 16 0" stroke="#7a86a8" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M30 24 q 6 -7 12 0 q 6 -7 12 0" stroke="#7a86a8" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      </Sky>
      <Ground>
        <path d="M0 160 Q 360 120 720 158 T 1440 150 L1440 240 L0 240 Z" fill="#d8efb4" />
        <path d="M0 196 Q 400 172 800 194 T 1440 188 L1440 240 L0 240 Z" fill="#c4e79c" />
        {/* fence */}
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={40 + i * 90} y="150" width="12" height="52" rx="4" fill="#e7c9a0" />
        ))}
        <rect x="30" y="160" width="1380" height="9" rx="4" fill="#e7c9a0" />
        <rect x="30" y="182" width="1380" height="9" rx="4" fill="#e7c9a0" />
        <Tree x={1300} s={1} d={0.4} />
        <Tree x={260} s={0.8} d={1.3} />
      </Ground>
    </>
  );
}

function Food() {
  return (
    <>
      <Sky>
        {/* kitchen tiles */}
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: 'linear-gradient(#fff 2px, transparent 2px), linear-gradient(90deg, #fff 2px, transparent 2px)', backgroundSize: '56px 56px' }} />
        <At x="78%" y="8%" w={120} style={{ opacity: 0.7 }}>
          <svg viewBox="0 0 120 60" width={120}>
            <rect x="0" y="40" width="120" height="10" rx="5" fill="#e7c9a0" />
            <circle cx="22" cy="28" r="12" fill="#ff9b9b" />
            <rect x="46" y="12" width="20" height="28" rx="6" fill="#cfe9ff" />
            <circle cx="92" cy="30" r="10" fill="#ffe28a" />
          </svg>
        </At>
        <At x="4%" y="14%" w={100} style={{ opacity: 0.6 }}>
          <svg viewBox="0 0 100 80" width={100} className="floaty" style={v({ '--t': '8s' })}>
            <path d="M30 70 q -10 -20 4 -34 M50 70 q -10 -20 4 -34 M70 70 q -10 -20 4 -34" stroke="#fff" strokeWidth="6" fill="none" strokeLinecap="round" />
          </svg>
        </At>
      </Sky>
      <Ground>
        <rect x="0" y="170" width="1440" height="70" fill="#f3e3cf" />
        <rect x="0" y="164" width="1440" height="12" rx="4" fill="#e7c9a0" />
        {[200, 640, 1080].map((x) => (
          <g key={x} transform={`translate(${x} 120)`}>
            <ellipse cx="60" cy="48" rx="64" ry="12" fill="#fff" stroke="#e4d4c0" strokeWidth="3" />
            <circle cx="40" cy="36" r="14" fill="#ffc48a" />
            <circle cx="66" cy="32" r="16" fill="#ff9b9b" />
            <circle cx="88" cy="38" r="11" fill="#a9e8a2" />
          </g>
        ))}
      </Ground>
    </>
  );
}

function Clothes() {
  const drops = Array.from({ length: 10 }, (_, i) => i);
  return (
    <>
      <Sky>
        <At x="70%" y="4%" w={180} style={{ opacity: 0.85 }}>
          <svg viewBox="0 0 180 150" width={180}>
            <path d="M40 60 C 18 60, 16 34, 38 32 C 40 14, 68 8, 80 24 C 90 6, 128 8, 130 32 C 154 30, 164 58, 142 60 Z" fill="#e2e8f3" />
            {drops.map((i) => (
              <path key={i} className="rain" d={`M${48 + i * 10} 66 l -3 10`} stroke="#9cc5ff" strokeWidth="3" strokeLinecap="round" style={v({ '--delay': `${(i % 5) * 0.28}s` })} />
            ))}
          </svg>
        </At>
        <At x="4%" y="8%" w={100}>
          <svg viewBox="0 0 120 120" width={100} opacity=".85">
            <g className="spin" style={v({ '--t': '50s' })}>
              {Array.from({ length: 10 }, (_, i) => (
                <rect key={i} x="57" y="6" width="6" height="16" rx="3" fill="#ffe28a" transform={`rotate(${i * 36} 60 60)`} />
              ))}
            </g>
            <circle cx="60" cy="60" r="28" fill="#ffe28a" />
          </svg>
        </At>
      </Sky>
      <Ground>
        <rect x="0" y="186" width="1440" height="54" fill="#e9e4f7" />
        {/* clothes line */}
        <path d="M0 70 Q 720 120 1440 70" stroke="#b9b0d6" strokeWidth="4" fill="none" />
        {[180, 420, 700, 980, 1240].map((x, i) => (
          <g key={x} className="sway" style={v({ '--delay': `${i * 0.5}s`, '--t': '3.6s' })} transform={`translate(${x} ${78 + Math.sin((x / 1440) * Math.PI) * 40})`}>
            {i % 2 ? (
              <path d="M-26 0 h52 l14 18 l-12 8 v40 h-56 v-40 l-12 -8 Z" fill={['#ffc48a', '#9cc5ff', '#ff9b9b'][i % 3]} />
            ) : (
              <path d="M-18 0 h36 v20 l8 50 h-22 l-4 -40 l-4 40 h-22 l8 -50 Z" fill={['#a9e8a2', '#dcc0ff', '#ffe28a'][i % 3]} />
            )}
          </g>
        ))}
      </Ground>
    </>
  );
}

function School() {
  return (
    <>
      <Sky>
        <At x="3%" y="6%" w={200} style={{ opacity: 0.5 }}>
          <svg viewBox="0 0 200 120" width={200}>
            <rect x="0" y="0" width="200" height="120" rx="10" fill="#5f8f7a" />
            <rect x="8" y="8" width="184" height="104" rx="6" fill="#6fa58b" />
            <text x="24" y="52" fontSize="30" fill="#fff" fontFamily="Fredoka, sans-serif">A B C</text>
            <text x="24" y="92" fontSize="26" fill="#fff" fontFamily="Fredoka, sans-serif">1 2 3</text>
          </svg>
        </At>
        <At x="86%" y="12%" w={60} style={{ opacity: 0.6 }}>
          <svg viewBox="0 0 60 60" width={60} className="floaty">
            <circle cx="30" cy="30" r="26" fill="#fff" stroke="#c9d3e4" strokeWidth="4" />
            <g className="spin" style={v({ '--t': '60s' })}>
              <path d="M30 30 L30 12" stroke="#7a86a8" strokeWidth="4" strokeLinecap="round" />
            </g>
            <path d="M30 30 L42 30" stroke="#7a86a8" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </At>
      </Sky>
      <Ground>
        <rect x="0" y="190" width="1440" height="50" fill="#f1e5d3" />
        {[160, 560, 960, 1340].map((x, i) => (
          <g key={x} transform={`translate(${x} 130)`}>
            <rect x="-60" y="0" width="120" height="14" rx="5" fill="#e7c9a0" />
            <rect x="-52" y="14" width="10" height="50" fill="#d4b48a" />
            <rect x="42" y="14" width="10" height="50" fill="#d4b48a" />
            <rect x="-30" y="-24" width="40" height="24" rx="3" fill={['#9cc5ff', '#ff9b9b', '#a9e8a2', '#ffe28a'][i]} />
            <rect x="18" y="-8" width="30" height="8" rx="3" fill="#ffc48a" />
          </g>
        ))}
      </Ground>
    </>
  );
}

// ---- version 2.4 ----

/** A toy shop: shelves of toys, bunting and balloons floating up. */
function Toys() {
  const flags = Array.from({ length: 16 }, (_, i) => i);
  const balloons = [
    { x: '6%', c: '#ff6b8a', d: 0 },
    { x: '22%', c: '#7cc2ff', d: 2.5 },
    { x: '78%', c: '#ffd23f', d: 1.2 },
    { x: '92%', c: '#9d8cff', d: 3.4 },
  ];
  return (
    <>
      <Sky>
        <svg className="absolute inset-x-0 top-0 w-full" viewBox="0 0 1440 90" preserveAspectRatio="none" height={70} style={{ opacity: 0.75 }}>
          <path d="M0 10 Q 720 70 1440 10" stroke="#c9a7ff" strokeWidth="3" fill="none" />
          {flags.map((i) => {
            const x = 45 + i * 90;
            const y = 10 + 60 * (1 - Math.pow((x - 720) / 720, 2)) * 0.95;
            return <path key={i} d={`M${x - 18} ${y - 4} L${x + 18} ${y - 4} L${x} ${y + 26} Z`} fill={['#ff6b8a', '#ffd23f', '#5be3a8', '#7cc2ff'][i % 4]} />;
          })}
        </svg>
        {balloons.map((b, i) => (
          <At key={i} x={b.x} y="18%" w={46} style={{ opacity: 0.55 }}>
            <svg viewBox="0 0 46 90" width={46} className="floaty" style={v({ '--t': `${5 + i}s`, '--delay': `${b.d}s` })}>
              <path d="M23 52 C 20 64, 28 72, 22 90" stroke="#8f86b8" strokeWidth="2" fill="none" />
              <path d="M23 54 C 4 52, 2 6, 23 4 C 44 6, 42 52, 23 54 Z" fill={b.c} />
              <ellipse cx="16" cy="18" rx="3" ry="6" fill="#fff" opacity=".7" />
            </svg>
          </At>
        ))}
      </Sky>
      <Ground>
        <rect x="0" y="196" width="1440" height="44" fill="#f6d9c2" />
        {[120, 520, 920, 1320].map((x, i) => (
          <g key={x} transform={`translate(${x} 96)`}>
            <rect x="-90" y="0" width="180" height="10" rx="4" fill="#d9a77c" />
            <rect x="-90" y="54" width="180" height="10" rx="4" fill="#d9a77c" />
            <rect x="-96" y="0" width="10" height="100" fill="#c48f62" />
            <rect x="86" y="0" width="10" height="100" fill="#c48f62" />
            <circle cx="-50" cy="-14" r="14" fill={['#ff6b8a', '#7cc2ff', '#ffd23f', '#5be3a8'][i]} />
            <rect x="-6" y="-30" width="30" height="30" rx="5" fill={['#9d8cff', '#ff9b6b', '#7cc2ff', '#ff6b8a'][i]} />
            <path d="M46 -30 L62 -14 L46 2 L30 -14 Z" fill={['#5be3a8', '#ffd23f', '#ff6b8a', '#9d8cff'][i]} />
            <rect x="-60" y="30" width="26" height="24" rx="4" fill="#ffd9a0" />
            <circle cx="20" cy="42" r="12" fill="#c9e7ff" />
          </g>
        ))}
      </Ground>
    </>
  );
}

/** A playground for the body: hearts, footprints and a height chart. */
function Body() {
  return (
    <>
      <Sky>
        <At x="4%" y="10%" w={60} style={{ opacity: 0.55 }}>
          <svg viewBox="0 0 60 220" width={60}>
            <rect x="8" y="0" width="44" height="220" rx="8" fill="#fff" stroke="#9fd8e6" strokeWidth="4" />
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d={`M8 ${20 + i * 20} L${i % 2 ? 26 : 36} ${20 + i * 20}`} stroke="#9fd8e6" strokeWidth="3" />
            ))}
          </svg>
        </At>
        {[
          { x: '20%', y: '14%', d: 0 },
          { x: '70%', y: '8%', d: 1.5 },
          { x: '88%', y: '26%', d: 3 },
        ].map((h, i) => (
          <At key={i} x={h.x} y={h.y} w={40} style={{ opacity: 0.5 }}>
            <svg viewBox="0 0 40 36" width={40} className="floaty" style={v({ '--delay': `${h.d}s` })}>
              <path d="M20 34 C 4 22, 0 12, 8 5 C 14 0, 20 4, 20 9 C 20 4, 26 0, 32 5 C 40 12, 36 22, 20 34 Z" fill="#ff8fab" />
            </svg>
          </At>
        ))}
        <At x="50%" y="12%" w={110}>
          <Cloud w={110} o={0.8} />
        </At>
      </Sky>
      <Ground>
        <path d="M0 180 C 300 150, 600 200, 900 170 C 1100 150, 1300 180, 1440 165 L1440 240 L0 240 Z" fill="#bdf0d9" />
        <path d="M0 205 C 400 185, 900 225, 1440 200 L1440 240 L0 240 Z" fill="#9de3c2" />
        {[220, 330, 1060, 1170].map((x, i) => (
          <g key={x} transform={`translate(${x} ${i % 2 ? 196 : 210}) rotate(${i % 2 ? 8 : -8})`} opacity=".45">
            <ellipse cx="0" cy="0" rx="12" ry="18" fill="#4fa889" />
            <circle cx="-8" cy="-24" r="4" fill="#4fa889" />
            <circle cx="0" cy="-27" r="4" fill="#4fa889" />
            <circle cx="8" cy="-24" r="4" fill="#4fa889" />
          </g>
        ))}
        <Flower x={600} y={200} c="#ff8fab" />
        <Flower x={760} y={206} c="#ffd23f" />
      </Ground>
    </>
  );
}

/** Kosmo's room: wallpaper, a window with curtains, a picture frame and a rug. */
function House() {
  return (
    <>
      <Sky>
        <div className="absolute inset-0 opacity-25" style={{ backgroundImage: 'repeating-linear-gradient(90deg, #ffd6a5 0 28px, transparent 28px 56px)' }} />
        <At x="72%" y="8%" w={170} style={{ opacity: 0.75 }}>
          <svg viewBox="0 0 170 150" width={170}>
            <rect x="25" y="10" width="120" height="110" rx="6" fill="#bfe6ff" stroke="#b08968" strokeWidth="6" />
            <circle cx="112" cy="40" r="12" fill="#ffd23f" />
            <path d="M85 10 L85 120 M25 65 L145 65" stroke="#b08968" strokeWidth="5" />
            <path d="M14 4 C 30 40, 30 90, 18 130 L4 130 L4 4 Z M156 4 C 140 40, 140 90, 152 130 L166 130 L166 4 Z" fill="#ff9bb3" />
            <rect x="0" y="0" width="170" height="8" rx="4" fill="#b08968" />
          </svg>
        </At>
        <At x="8%" y="14%" w={110} style={{ opacity: 0.6 }}>
          <svg viewBox="0 0 110 90" width={110}>
            <rect x="4" y="4" width="102" height="82" rx="6" fill="#fff8ec" stroke="#e0b84d" strokeWidth="6" />
            <circle cx="40" cy="40" r="14" fill="#5be3a8" />
            <path d="M14 76 L44 46 L64 66 L76 54 L96 76 Z" fill="#7cc2ff" />
          </svg>
        </At>
      </Sky>
      <Ground>
        <rect x="0" y="170" width="1440" height="70" fill="#e8c9a3" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M${i * 96} 170 L${i * 96} 240`} stroke="#d9b48c" strokeWidth="3" />
        ))}
        <ellipse cx="720" cy="212" rx="360" ry="26" fill="#ff9bb3" opacity=".7" />
        <ellipse cx="720" cy="212" rx="300" ry="18" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="10 10" opacity=".8" />
      </Ground>
    </>
  );
}

const SCENES: Record<SceneId, () => JSX.Element> = {
  space: Space,
  earth: Earth,
  colors: Colors,
  lab: Lab,
  animals: Animals,
  food: Food,
  clothes: Clothes,
  school: School,
  toys: Toys,
  body: Body,
  house: House,
};

export function sceneFor(unitId?: string): SceneId {
  return unitId && unitId in SCENES ? (unitId as SceneId) : 'space';
}

export function SceneBackdrop({ scene }: { scene: SceneId }) {
  const Art = SCENES[scene];
  useEffect(() => setMusicScene(scene), [scene]);
  return (
    <div className="scene" aria-hidden data-scene={scene}>
      <Art />
    </div>
  );
}
