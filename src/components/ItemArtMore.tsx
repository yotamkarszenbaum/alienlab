// Drawings for the stations added in version 2.0: animals, food, clothes &
// weather, school. Same rules as ItemArt.tsx: viewBox 0 0 120 120, ground at
// y≈112, thick outline, a light highlight, colours from the shared palette.
import type { ReactNode } from 'react';

export const OUT = '#2b2350';
export type Tone = { base: string; dark: string; light: string };
const S = { stroke: OUT, strokeWidth: 3.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };

function Eye({ x, y, r = 4 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={OUT} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="#fff" />
    </g>
  );
}

// ------------------------------- animals -----------------------------------

export function Fish({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M86 70 L110 50 L108 92 Z" fill={t.dark} {...S} />
      <path d="M14 70 C 24 42, 70 36, 92 70 C 70 104, 24 98, 14 70 Z" fill={t.base} {...S} />
      <path d="M48 52 C 56 60, 56 80, 48 88" stroke={t.dark} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M54 46 L 66 30 L 74 50 Z" fill={t.dark} {...S} />
      <path d="M26 58 C 32 52, 42 50, 50 50" stroke={t.light} strokeWidth="5" fill="none" strokeLinecap="round" opacity=".9" />
      <Eye x={30} y={66} r={5} />
      <circle cx="102" cy="30" r="4" fill="#fff" stroke="#9cc5ff" strokeWidth="2.5" />
      <circle cx="94" cy="18" r="2.8" fill="#fff" stroke="#9cc5ff" strokeWidth="2" />
    </g>
  );
}

export function Bird({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M50 104 L46 112 M62 104 L66 112" stroke="#f29b2b" strokeWidth="4" strokeLinecap="round" />
      <path d="M92 64 L112 52 L108 74 Z" fill={t.dark} {...S} />
      <ellipse cx="58" cy="74" rx="36" ry="30" fill={t.base} {...S} />
      <circle cx="40" cy="44" r="20" fill={t.base} {...S} />
      <path d="M22 44 L 8 48 L 22 52 Z" fill="#fbb03b" {...S} />
      <path d="M50 70 C 62 62, 80 66, 84 80 C 70 88, 56 84, 50 70 Z" fill={t.dark} {...S} />
      <ellipse cx="50" cy="88" rx="18" ry="10" fill={t.light} opacity=".8" />
      <Eye x={36} y={40} r={4} />
      <path d="M40 24 Q 44 14 52 18" stroke={OUT} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Cow() {
  return (
    <g>
      <rect x="26" y="88" width="10" height="22" rx="4" fill="#fff" {...S} />
      <rect x="82" y="88" width="10" height="22" rx="4" fill="#fff" {...S} />
      <ellipse cx="62" cy="76" rx="40" ry="24" fill="#fff" {...S} />
      <path d="M44 62 C 52 58, 58 66, 54 74 C 46 78, 40 70, 44 62 Z" fill={OUT} />
      <path d="M76 82 C 84 76, 92 82, 88 90 C 80 94, 74 88, 76 82 Z" fill={OUT} />
      <path d="M100 70 Q 112 72 108 86" stroke={OUT} strokeWidth="3" fill="none" />
      <circle cx="108" cy="88" r="4" fill={OUT} />
      <ellipse cx="26" cy="56" rx="20" ry="18" fill="#fff" {...S} />
      <path d="M10 42 L 4 34 M 36 40 L 42 32" stroke={OUT} strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="22" cy="68" rx="14" ry="9" fill="#ffc2d1" {...S} />
      <circle cx="17" cy="68" r="2" fill={OUT} />
      <circle cx="27" cy="68" r="2" fill={OUT} />
      <Eye x={20} y={52} r={3.5} />
      <Eye x={32} y={52} r={3.5} />
    </g>
  );
}

export function Frog() {
  const g = { base: '#4cb944', dark: '#2f7d2a', light: '#a9e8a2' };
  return (
    <g>
      <ellipse cx="60" cy="84" rx="40" ry="26" fill={g.base} {...S} />
      <ellipse cx="60" cy="92" rx="24" ry="14" fill={g.light} />
      <path d="M24 104 q -8 6 -14 4 M 96 104 q 8 6 14 4" stroke={OUT} strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="30" cy="106" rx="14" ry="6" fill={g.base} {...S} />
      <ellipse cx="90" cy="106" rx="14" ry="6" fill={g.base} {...S} />
      <circle cx="40" cy="54" r="15" fill={g.base} {...S} />
      <circle cx="80" cy="54" r="15" fill={g.base} {...S} />
      <circle cx="40" cy="54" r="8" fill="#fff" />
      <circle cx="80" cy="54" r="8" fill="#fff" />
      <Eye x={41} y={55} r={4.5} />
      <Eye x={79} y={55} r={4.5} />
      <path d="M42 80 Q 60 92 78 80" stroke={OUT} strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Lion() {
  return (
    <g>
      <circle cx="60" cy="64" r="44" fill="#d9822b" {...S} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <circle key={i} cx={60 + Math.cos(a) * 40} cy={64 + Math.sin(a) * 40} r="10" fill="#c56f1f" />;
      })}
      <circle cx="60" cy="66" r="30" fill="#fbbf4b" {...S} />
      <circle cx="38" cy="40" r="8" fill="#fbbf4b" {...S} />
      <circle cx="82" cy="40" r="8" fill="#fbbf4b" {...S} />
      <ellipse cx="60" cy="80" rx="14" ry="10" fill="#ffe2a8" />
      <path d="M54 74 L66 74 L60 81 Z" fill={OUT} />
      <path d="M60 81 Q 54 90 48 86 M60 81 Q 66 90 72 86" stroke={OUT} strokeWidth="3" fill="none" strokeLinecap="round" />
      <Eye x={48} y={62} r={4} />
      <Eye x={72} y={62} r={4} />
      <rect x="40" y="104" width="12" height="8" rx="4" fill="#fbbf4b" {...S} />
      <rect x="68" y="104" width="12" height="8" rx="4" fill="#fbbf4b" {...S} />
    </g>
  );
}

export function Monkey() {
  return (
    <g>
      <path d="M86 96 C 112 96, 112 60, 96 58" stroke={OUT} strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="M86 96 C 112 96, 112 60, 96 58" stroke="#8b5a2b" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="60" cy="90" rx="26" ry="20" fill="#8b5a2b" {...S} />
      <ellipse cx="60" cy="94" rx="14" ry="11" fill="#e8c19a" />
      <circle cx="24" cy="50" r="11" fill="#e8c19a" {...S} />
      <circle cx="96" cy="50" r="11" fill="#e8c19a" {...S} />
      <circle cx="60" cy="50" r="30" fill="#8b5a2b" {...S} />
      <path d="M38 52 C 38 34, 58 34, 60 44 C 62 34, 82 34, 82 52 C 82 70, 70 76, 60 76 C 50 76, 38 70, 38 52 Z" fill="#e8c19a" />
      <Eye x={50} y={50} r={4} />
      <Eye x={70} y={50} r={4} />
      <path d="M50 64 Q 60 72 70 64" stroke={OUT} strokeWidth="3.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Elephant() {
  const g = '#a3acb9';
  return (
    <g>
      <rect x="30" y="86" width="14" height="24" rx="5" fill={g} {...S} />
      <rect x="76" y="86" width="14" height="24" rx="5" fill={g} {...S} />
      <ellipse cx="66" cy="72" rx="42" ry="28" fill={g} {...S} />
      <path d="M106 70 Q 114 74 112 84" stroke={OUT} strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="30" cy="56" rx="24" ry="22" fill={g} {...S} />
      <path d="M20 60 C 6 72, 8 96, 16 104 C 20 108, 26 104, 22 98 C 16 90, 18 78, 26 70" fill={g} {...S} />
      <path d="M38 40 C 58 30, 70 52, 58 70 C 50 78, 38 72, 38 64 Z" fill="#c3cad4" {...S} />
      <Eye x={26} y={50} r={3.8} />
    </g>
  );
}

export function Rabbit({ t }: { t: Tone }) {
  return (
    <g>
      <ellipse cx="50" cy="20" rx="8" ry="22" fill={t.base} {...S} transform="rotate(-10 50 30)" />
      <ellipse cx="72" cy="20" rx="8" ry="22" fill={t.base} {...S} transform="rotate(10 70 30)" />
      <ellipse cx="50" cy="22" rx="3.5" ry="14" fill="#ffc2d1" transform="rotate(-10 50 30)" />
      <ellipse cx="72" cy="22" rx="3.5" ry="14" fill="#ffc2d1" transform="rotate(10 70 30)" />
      <ellipse cx="60" cy="88" rx="30" ry="24" fill={t.base} {...S} />
      <circle cx="90" cy="92" r="9" fill="#fff" {...S} />
      <circle cx="60" cy="56" r="22" fill={t.base} {...S} />
      <ellipse cx="60" cy="94" rx="16" ry="12" fill={t.light} />
      <Eye x={52} y={52} r={3.6} />
      <Eye x={68} y={52} r={3.6} />
      <path d="M57 62 L63 62 L60 66 Z" fill="#ff7b9c" />
      <path d="M60 66 v4 M 54 70 q 6 4 12 0" stroke={OUT} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
  );
}

// --------------------------------- food ------------------------------------

export function Bread() {
  return (
    <g>
      <path d="M14 86 C 10 52, 30 40, 60 40 C 90 40, 110 52, 106 86 C 104 104, 16 104, 14 86 Z" fill="#d99a52" {...S} />
      <path d="M22 84 C 20 60, 36 52, 60 52 C 84 52, 100 60, 98 84" fill="#f6d39b" />
      <path d="M38 50 L 46 66 M 58 46 L 64 64 M 78 48 L 82 66" stroke="#b5732e" strokeWidth="4" strokeLinecap="round" />
      <path d="M26 66 C 30 56, 40 52, 48 52" stroke="#fff" strokeWidth="4" fill="none" opacity=".6" strokeLinecap="round" />
    </g>
  );
}

export function Milk() {
  return (
    <g>
      <path d="M36 30 L 84 30 L 80 108 L 40 108 Z" fill="#eaf4ff" {...S} />
      <path d="M39 50 L 81 50 L 79 106 L 41 106 Z" fill="#fff" />
      <path d="M39 50 Q 50 46 60 50 Q 70 54 81 50" stroke="#dfe7f2" strokeWidth="3" fill="none" />
      <path d="M44 60 L 46 98" stroke="#eef3fa" strokeWidth="5" strokeLinecap="round" />
      <path d="M36 30 L 84 30" stroke={OUT} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

export function Egg({ t }: { t: Tone }) {
  const white = t.base === '#f7f5f2';
  return (
    <g>
      <path d="M60 18 C 84 18, 98 58, 98 76 C 98 98, 82 110, 60 110 C 38 110, 22 98, 22 76 C 22 58, 36 18, 60 18 Z" fill={white ? '#fbf6ee' : '#d9a066'} {...S} />
      <path d="M40 56 C 42 44, 48 36, 54 32" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round" opacity={white ? 1 : 0.6} />
      <ellipse cx="72" cy="90" rx="14" ry="8" fill={white ? '#efe4d3' : '#c08850'} opacity=".8" />
    </g>
  );
}

export function Banana({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M22 40 C 22 82, 56 108, 100 96 C 104 94, 104 88, 98 88 C 64 92, 40 72, 36 40 C 36 34, 22 34, 22 40 Z" fill={t.base} {...S} />
      <path d="M30 46 C 34 74, 56 90, 88 90" stroke={t.dark} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
      <path d="M24 40 L 26 28 L 34 30 L 34 40" fill="#8b5a2b" {...S} />
      <path d="M44 58 C 48 70, 56 78, 66 82" stroke={t.light} strokeWidth="5" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Pizza() {
  return (
    <g>
      <path d="M60 106 L 16 30 C 44 14, 76 14, 104 30 Z" fill="#fbc96b" {...S} />
      <path d="M22 38 C 46 26, 74 26, 98 38 L 60 100 Z" fill="#ef7a4a" />
      <path d="M16 30 C 44 14, 76 14, 104 30" stroke="#d99a52" strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx="48" cy="44" r="7" fill="#c0392b" {...S} strokeWidth={2.5} />
      <circle cx="72" cy="46" r="7" fill="#c0392b" {...S} strokeWidth={2.5} />
      <circle cx="60" cy="70" r="7" fill="#c0392b" {...S} strokeWidth={2.5} />
      <path d="M36 52 q 4 4 8 0 M78 62 q 4 4 8 0 M50 84 q 4 4 8 0" stroke="#fff3c4" strokeWidth="4" fill="none" strokeLinecap="round" />
    </g>
  );
}

export function Cake({ t }: { t: Tone }) {
  return (
    <g>
      <ellipse cx="60" cy="106" rx="46" ry="7" fill="#fff" {...S} />
      <path d="M20 60 L 100 60 L 100 100 L 20 100 Z" fill={t.base} {...S} />
      <path d="M20 60 C 20 50, 100 50, 100 60 C 100 72, 90 64, 84 74 C 78 64, 70 76, 62 68 C 54 78, 46 64, 40 74 C 34 64, 24 74, 20 64 Z" fill="#fff" {...S} />
      <path d="M20 84 L 100 84" stroke={t.dark} strokeWidth="4" />
      <rect x="56" y="30" width="8" height="22" rx="3" fill="#9cc5ff" {...S} strokeWidth={2.5} />
      <path d="M60 30 C 54 22, 60 14, 60 12 C 62 18, 68 22, 60 30 Z" fill="#ffd23f" stroke="#f29b2b" strokeWidth="2" />
      <circle cx="40" cy="58" r="4" fill="#ef4444" />
      <circle cx="80" cy="58" r="4" fill="#ef4444" />
    </g>
  );
}

export function Cheese() {
  return (
    <g>
      <path d="M14 98 L 14 64 L 98 40 L 106 98 Z" fill="#fbd02b" {...S} />
      <path d="M14 64 L 98 40 L 106 52 L 22 72 Z" fill="#fde68a" {...S} />
      <circle cx="40" cy="84" r="7" fill="#e6b800" />
      <circle cx="74" cy="72" r="9" fill="#e6b800" />
      <circle cx="86" cy="90" r="5" fill="#e6b800" />
      <circle cx="58" cy="94" r="4" fill="#e6b800" />
    </g>
  );
}

export function Water() {
  return (
    <g>
      <path d="M32 24 L 88 24 L 82 108 L 38 108 Z" fill="#eef7ff" {...S} />
      <path d="M35 50 Q 48 44 60 50 Q 72 56 85 50 L 82 106 L 38 106 Z" fill="#7cc2ff" opacity=".85" />
      <path d="M42 60 L 45 98" stroke="#d6ecff" strokeWidth="5" strokeLinecap="round" />
      <circle cx="66" cy="74" r="3" fill="#d6ecff" />
      <circle cx="58" cy="88" r="2.4" fill="#d6ecff" />
      <path d="M32 24 L 88 24" stroke={OUT} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

// --------------------------- clothes & weather -----------------------------

export function Shirt({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M42 20 L 22 30 L 8 54 L 26 64 L 32 54 L 32 108 L 88 108 L 88 54 L 94 64 L 112 54 L 98 30 L 78 20 C 74 30, 46 30, 42 20 Z" fill={t.base} {...S} />
      <path d="M42 20 C 46 34, 74 34, 78 20" fill="none" stroke={OUT} strokeWidth="3.5" />
      <path d="M44 52 L 44 98" stroke={t.light} strokeWidth="6" strokeLinecap="round" opacity=".8" />
      <circle cx="60" cy="50" r="3" fill={t.dark} />
      <circle cx="60" cy="68" r="3" fill={t.dark} />
      <circle cx="60" cy="86" r="3" fill={t.dark} />
    </g>
  );
}

export function Shoes({ t }: { t: Tone }) {
  const one = (x: number) => (
    <g transform={`translate(${x} 0)`}>
      <path d="M6 100 L 6 70 L 24 70 C 26 82, 36 86, 50 88 C 56 90, 56 100, 50 104 L 10 104 C 7 104, 6 102, 6 100 Z" fill={t.base} {...S} />
      <path d="M6 98 L 54 98" stroke="#fff" strokeWidth="5" />
      <path d="M16 78 L 26 76 M 18 84 L 30 82" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      {one(4)}
      {one(58)}
    </g>
  );
}

export function Sun() {
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x="56" y="6" width="8" height="18" rx="4" fill="#fbbf24" {...S} strokeWidth={2.5} transform={`rotate(${i * 36} 60 62)`} />
      ))}
      <circle cx="60" cy="62" r="30" fill="#fde047" {...S} />
      <circle cx="50" cy="56" r="3.5" fill={OUT} />
      <circle cx="70" cy="56" r="3.5" fill={OUT} />
      <path d="M48 70 Q 60 80 72 70" stroke={OUT} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <ellipse cx="42" cy="68" rx="5" ry="3" fill="#fb923c" opacity=".6" />
      <ellipse cx="78" cy="68" rx="5" ry="3" fill="#fb923c" opacity=".6" />
    </g>
  );
}

export function Rain() {
  return (
    <g>
      <path d="M26 66 C 8 66, 8 42, 28 40 C 30 22, 56 16, 66 32 C 76 18, 106 22, 104 44 C 118 46, 116 66, 100 66 Z" fill="#cfd7e3" {...S} />
      <path d="M30 50 C 34 42, 42 40, 48 40" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      {[[34, 76], [54, 82], [74, 76], [94, 84], [44, 96], [66, 98], [86, 100]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} c -4 6, -4 10, 0 10 c 4 0, 4 -4, 0 -10 Z`} fill="#3b82f6" stroke={OUT} strokeWidth="2" />
      ))}
    </g>
  );
}

export function Dress({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M46 14 L 46 30 L 40 52 L 14 108 L 106 108 L 80 52 L 74 30 L 74 14 L 64 20 L 56 20 Z" fill={t.base} {...S} />
      <path d="M40 52 L 80 52" stroke={t.dark} strokeWidth="5" />
      <path d="M26 98 Q 38 92 48 98 Q 60 92 72 98 Q 84 92 94 98" stroke={t.light} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M50 60 L 34 100" stroke={t.light} strokeWidth="5" strokeLinecap="round" opacity=".8" />
      <circle cx="60" cy="52" r="5" fill="#ffd23f" {...S} strokeWidth={2} />
    </g>
  );
}

export function Coat({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M40 16 L 18 28 L 10 104 L 30 104 L 34 60 L 34 110 L 86 110 L 86 60 L 90 104 L 110 104 L 102 28 L 80 16 L 60 30 Z" fill={t.base} {...S} />
      <path d="M40 16 L 52 44 L 60 30 L 68 44 L 80 16" fill={t.dark} {...S} />
      <path d="M60 30 L 60 110" stroke={OUT} strokeWidth="3" />
      {[54, 70, 86].map((y) => (
        <circle key={y} cx="68" cy={y} r="3.5" fill="#ffd23f" stroke={OUT} strokeWidth="2" />
      ))}
      <rect x="38" y="78" width="16" height="12" rx="3" fill={t.dark} {...S} strokeWidth={2.5} />
    </g>
  );
}

export function Snow() {
  const arm = (a: number) => (
    <g transform={`rotate(${a} 60 62)`} key={a}>
      <path d="M60 62 L 60 16" stroke="#7cc2ff" strokeWidth="7" strokeLinecap="round" />
      <path d="M60 30 L 50 20 M 60 30 L 70 20 M 60 44 L 52 36 M 60 44 L 68 36" stroke="#7cc2ff" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      {[0, 60, 120, 180, 240, 300].map(arm)}
      <circle cx="60" cy="62" r="9" fill="#fff" stroke="#7cc2ff" strokeWidth="4" />
    </g>
  );
}

export function Socks({ t }: { t: Tone }) {
  const one = (x: number, r: number) => (
    <g transform={`rotate(${r} ${x + 20} 60)`}>
      <path d={`M${x} 14 L ${x + 26} 14 L ${x + 26} 78 C ${x + 26} 98, ${x + 48} 92, ${x + 50} 104 C ${x + 50} 112, ${x + 8} 112, ${x + 2} 100 C ${x - 2} 92, ${x} 82, ${x} 78 Z`} fill={t.base} {...S} />
      <path d={`M${x} 28 L ${x + 26} 28`} stroke="#fff" strokeWidth="5" />
      <path d={`M${x} 38 L ${x + 26} 38`} stroke={t.dark} strokeWidth="4" />
    </g>
  );
  return (
    <g>
      {one(22, -6)}
      {one(58, 6)}
    </g>
  );
}

// -------------------------------- school -----------------------------------

export function Book({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M18 30 L 92 22 L 102 96 L 28 104 Z" fill={t.base} {...S} />
      <path d="M28 104 L 30 110 L 104 102 L 102 96" fill="#fff" {...S} />
      <path d="M24 30 L 34 104" stroke={t.dark} strokeWidth="6" />
      <rect x="46" y="44" width="38" height="16" rx="3" fill="#fff" transform="rotate(-6 64 52)" />
      <path d="M50 52 L 78 49" stroke={t.dark} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export function Pen({ t }: { t: Tone }) {
  return (
    <g transform="rotate(-38 60 62)">
      <rect x="52" y="10" width="16" height="78" rx="6" fill={t.base} {...S} />
      <path d="M52 88 L 60 108 L 68 88 Z" fill="#e3e7ec" {...S} />
      <path d="M58 102 L 60 108 L 62 102 Z" fill={OUT} />
      <rect x="49" y="10" width="22" height="14" rx="5" fill={t.dark} {...S} />
      <path d="M70 22 L 74 22 L 74 50" stroke={OUT} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M57 32 L 57 80" stroke={t.light} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

export function Bag({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M42 34 C 42 14, 78 14, 78 34" stroke={OUT} strokeWidth="9" fill="none" />
      <path d="M42 34 C 42 14, 78 14, 78 34" stroke={t.dark} strokeWidth="4" fill="none" />
      <rect x="20" y="32" width="80" height="76" rx="16" fill={t.base} {...S} />
      <rect x="32" y="62" width="56" height="34" rx="8" fill={t.dark} {...S} />
      <path d="M20 54 L 100 54" stroke={OUT} strokeWidth="3" />
      <rect x="54" y="48" width="12" height="12" rx="3" fill="#ffd23f" {...S} strokeWidth={2.5} />
      <path d="M28 44 L 28 96" stroke={t.light} strokeWidth="4" strokeLinecap="round" opacity=".7" />
    </g>
  );
}

export function Chair({ t }: { t: Tone }) {
  return (
    <g>
      <rect x="30" y="14" width="56" height="50" rx="8" fill={t.base} {...S} />
      <path d="M40 26 L 76 26 M 40 38 L 76 38" stroke={t.light} strokeWidth="4" strokeLinecap="round" />
      <rect x="24" y="62" width="72" height="14" rx="5" fill={t.dark} {...S} />
      <path d="M32 76 L 30 110 M 88 76 L 90 110 M 40 76 L 42 100 M 80 76 L 78 100" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

export function Pencil({ t }: { t: Tone }) {
  return (
    <g transform="rotate(-38 60 62)">
      <rect x="50" y="18" width="20" height="72" fill={t.base} {...S} />
      <path d="M57 18 L 57 90 M 63 18 L 63 90" stroke={t.dark} strokeWidth="2" />
      <path d="M50 90 L 60 112 L 70 90 Z" fill="#f6d39b" {...S} />
      <path d="M56 104 L 60 112 L 64 104 Z" fill={OUT} />
      <rect x="50" y="10" width="20" height="10" fill="#a3acb9" {...S} />
      <rect x="50" y="2" width="20" height="10" rx="4" fill="#ff9fb8" {...S} />
    </g>
  );
}

export function Ruler({ t }: { t: Tone }) {
  return (
    <g transform="rotate(-20 60 62)">
      <rect x="6" y="44" width="108" height="32" rx="5" fill={t.base} {...S} />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${16 + i * 9} 44 L ${16 + i * 9} ${i % 2 ? 54 : 60}`} stroke={OUT} strokeWidth="2.5" strokeLinecap="round" />
      ))}
      <path d="M14 70 L 106 70" stroke={t.light} strokeWidth="3" strokeLinecap="round" opacity=".8" />
    </g>
  );
}

export function Clock({ t }: { t: Tone }) {
  return (
    <g>
      <circle cx="34" cy="22" r="12" fill={t.dark} {...S} />
      <circle cx="86" cy="22" r="12" fill={t.dark} {...S} />
      <circle cx="60" cy="64" r="44" fill={t.base} {...S} />
      <circle cx="60" cy="64" r="34" fill="#fff" {...S} strokeWidth={3} />
      {[0, 90, 180, 270].map((a) => (
        <rect key={a} x="58" y="33" width="4" height="8" rx="2" fill={OUT} transform={`rotate(${a} 60 64)`} />
      ))}
      <path d="M60 64 L 60 42 M 60 64 L 76 72" stroke={OUT} strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="60" cy="64" r="4" fill={OUT} />
      <path d="M34 106 L 40 98 M 86 106 L 80 98" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

export function Eraser({ t }: { t: Tone }) {
  return (
    <g transform="rotate(-12 60 70)">
      <path d="M16 62 L 76 46 L 104 66 L 44 84 Z" fill={t.light} {...S} />
      <path d="M16 62 L 44 84 L 44 104 L 16 82 Z" fill={t.base} {...S} />
      <path d="M44 84 L 104 66 L 104 86 L 44 104 Z" fill={t.dark} {...S} />
      <path d="M58 80 L 92 70" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".8" />
    </g>
  );
}

export const MORE_SHAPES: Record<string, (p: { t: Tone }) => ReactNode> = {
  fish: Fish,
  bird: Bird,
  cow: Cow,
  frog: Frog,
  lion: Lion,
  monkey: Monkey,
  elephant: Elephant,
  rabbit: Rabbit,
  bread: Bread,
  milk: Milk,
  egg: Egg,
  banana: Banana,
  pizza: Pizza,
  cake: Cake,
  cheese: Cheese,
  water: Water,
  shirt: Shirt,
  shoes: Shoes,
  sun: Sun,
  rain: Rain,
  dress: Dress,
  coat: Coat,
  snow: Snow,
  socks: Socks,
  book: Book,
  pen: Pen,
  bag: Bag,
  chair: Chair,
  pencil: Pencil,
  ruler: Ruler,
  clock: Clock,
  eraser: Eraser,
};
