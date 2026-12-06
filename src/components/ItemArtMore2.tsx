// Drawings for the stations added in version 2.4: toys, the body, the house.
// Same rules as ItemArt.tsx and ItemArtMore.tsx: viewBox 0 0 120 120, ground
// at y≈112, thick ink outline, a light highlight, colours from the palette.
// Body parts always use the same skin tones (their colour name is not used).
import type { ReactNode } from 'react';
import { OUT, type Tone } from './ItemArtMore';

const S = { stroke: OUT, strokeWidth: 3.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const SKIN: Tone = { base: '#ffc99a', dark: '#e9a06a', light: '#ffe4cc' };

function Eye({ x, y, r = 4 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={OUT} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.35} fill="#fff" />
    </g>
  );
}

// --------------------------------- toys ------------------------------------

export function Doll({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M48 104 L46 112 M72 104 L74 112" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <path d="M60 52 L86 104 L34 104 Z" fill={t.base} {...S} />
      <path d="M40 92 L80 92" stroke={t.light} strokeWidth="5" strokeLinecap="round" />
      <path d="M46 60 L30 80 M74 60 L90 80" stroke={SKIN.dark} strokeWidth="7" strokeLinecap="round" />
      <path d="M46 60 L30 80 M74 60 L90 80" stroke={SKIN.base} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M38 34 C 36 6, 84 6, 82 34 L 84 52 L 36 52 Z" fill="#a0522d" {...S} />
      <circle cx="60" cy="34" r="17" fill={SKIN.base} {...S} />
      <path d="M43 28 C 48 18, 72 18, 77 28 C 66 24, 54 24, 43 28 Z" fill="#a0522d" />
      <Eye x={53} y={34} r={3} />
      <Eye x={67} y={34} r={3} />
      <circle cx="48" cy="41" r="3" fill="#ff9db0" opacity=".8" />
      <circle cx="72" cy="41" r="3" fill="#ff9db0" opacity=".8" />
      <path d="M55 44 Q60 48 65 44" stroke={OUT} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M78 22 l6 -6 l2 8 z" fill={t.dark} stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
    </g>
  );
}

export function Kite({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M60 84 C 52 94, 70 98, 58 112" stroke={OUT} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M55 92 l-8 -4 l2 8 z M63 102 l8 -4 l-2 8 z" fill={t.dark} stroke={OUT} strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 8 L94 40 L60 84 L26 40 Z" fill={t.base} {...S} />
      <path d="M60 8 L60 84 M26 40 L94 40" stroke={t.dark} strokeWidth="3.5" />
      <path d="M60 8 L94 40 L60 40 Z" fill={t.light} opacity=".55" />
      <path d="M60 40 L26 40 L60 84 Z" fill={t.dark} opacity=".35" />
      <path d="M60 8 L94 40 L60 84 L26 40 Z" fill="none" {...S} />
    </g>
  );
}

export function Robot({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M48 98 L48 112 M72 98 L72 112" stroke={OUT} strokeWidth="7" strokeLinecap="round" />
      <path d="M48 98 L48 112 M72 98 L72 112" stroke={t.dark} strokeWidth="3" strokeLinecap="round" />
      <path d="M34 66 L22 82 M86 66 L98 82" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      <rect x="34" y="58" width="52" height="42" rx="8" fill={t.base} {...S} />
      <rect x="46" y="68" width="28" height="16" rx="4" fill={t.light} stroke={OUT} strokeWidth="2.5" />
      <circle cx="53" cy="76" r="3" fill="#ff5d7a" />
      <circle cx="60" cy="76" r="3" fill="#ffd23f" />
      <circle cx="67" cy="76" r="3" fill="#5be3a8" />
      <path d="M60 22 L60 12" stroke={OUT} strokeWidth="3.5" />
      <circle cx="60" cy="10" r="5" fill="#ff5d7a" stroke={OUT} strokeWidth="2.5" />
      <rect x="38" y="22" width="44" height="34" rx="9" fill={t.base} {...S} />
      <rect x="44" y="30" width="32" height="14" rx="7" fill="#2b2350" />
      <circle cx="52" cy="37" r="4" fill="#7ef0ff" />
      <circle cx="68" cy="37" r="4" fill="#7ef0ff" />
      <path d="M52 50 L68 50" stroke={OUT} strokeWidth="3" strokeLinecap="round" />
      <path d="M44 26 C 50 24, 58 24, 64 25" stroke={t.light} strokeWidth="3" strokeLinecap="round" opacity=".9" />
    </g>
  );
}

export function Drum({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M26 54 L26 94 C 26 106, 94 106, 94 94 L94 54" fill={t.base} {...S} />
      <path d="M28 60 L44 92 L60 60 L76 92 L92 60" stroke="#ffd23f" strokeWidth="4" fill="none" strokeLinejoin="round" />
      <ellipse cx="60" cy="54" rx="34" ry="12" fill="#fff8ec" {...S} />
      <path d="M26 94 C 26 106, 94 106, 94 94" fill="none" stroke={t.dark} strokeWidth="6" />
      <path d="M30 66 C 30 76, 32 84, 34 90" stroke={t.light} strokeWidth="4" strokeLinecap="round" opacity=".8" />
      <path d="M44 14 L66 50 M86 18 L60 52" stroke="#c98a4b" strokeWidth="6" strokeLinecap="round" />
      <circle cx="44" cy="14" r="6" fill="#ff5d7a" stroke={OUT} strokeWidth="2.5" />
      <circle cx="86" cy="18" r="6" fill="#ff5d7a" stroke={OUT} strokeWidth="2.5" />
    </g>
  );
}

export function Bus({ t }: { t: Tone }) {
  return (
    <g>
      <rect x="10" y="34" width="100" height="62" rx="12" fill={t.base} {...S} />
      <rect x="18" y="44" width="20" height="18" rx="3" fill="#bfe6ff" stroke={OUT} strokeWidth="2.5" />
      <rect x="42" y="44" width="20" height="18" rx="3" fill="#bfe6ff" stroke={OUT} strokeWidth="2.5" />
      <rect x="66" y="44" width="20" height="18" rx="3" fill="#bfe6ff" stroke={OUT} strokeWidth="2.5" />
      <rect x="90" y="44" width="14" height="34" rx="3" fill="#bfe6ff" stroke={OUT} strokeWidth="2.5" />
      <path d="M12 74 L88 74" stroke={t.dark} strokeWidth="4" />
      <path d="M16 40 C 30 38, 50 38, 70 38" stroke={t.light} strokeWidth="3.5" strokeLinecap="round" opacity=".9" />
      <circle cx="32" cy="98" r="11" fill="#3a3550" {...S} />
      <circle cx="32" cy="98" r="4" fill="#c9c0ef" />
      <circle cx="86" cy="98" r="11" fill="#3a3550" {...S} />
      <circle cx="86" cy="98" r="4" fill="#c9c0ef" />
      <circle cx="106" cy="86" r="3.5" fill="#ffd23f" stroke={OUT} strokeWidth="2" />
    </g>
  );
}

export function Bike({ t }: { t: Tone }) {
  return (
    <g>
      <circle cx="28" cy="86" r="20" fill="none" stroke={OUT} strokeWidth="5" />
      <circle cx="92" cy="86" r="20" fill="none" stroke={OUT} strokeWidth="5" />
      <circle cx="28" cy="86" r="3" fill={OUT} />
      <circle cx="92" cy="86" r="3" fill={OUT} />
      <path d="M28 86 L50 56 L80 56 L92 86 M50 56 L60 86 L80 56 M60 86 L28 86" fill="none" stroke={OUT} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M28 86 L50 56 L80 56 L92 86 M50 56 L60 86 L80 56 M60 86 L28 86" fill="none" stroke={t.base} strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M46 48 L58 48" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      <path d="M50 48 L50 56" stroke={OUT} strokeWidth="3.5" />
      <path d="M80 56 L76 40 L86 38" stroke={OUT} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="60" cy="86" r="5" fill={t.dark} stroke={OUT} strokeWidth="2.5" />
    </g>
  );
}

export function Balloon({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M60 78 C 54 88, 66 96, 58 112" stroke={OUT} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M54 80 L66 80 L60 72 Z" fill={t.dark} stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M60 74 C 28 70, 26 12, 60 10 C 94 12, 92 70, 60 74 Z" fill={t.base} {...S} />
      <path d="M44 26 C 40 34, 40 44, 44 52" stroke={t.light} strokeWidth="6" strokeLinecap="round" fill="none" opacity=".9" />
      <ellipse cx="49" cy="22" rx="4" ry="6" fill="#fff" opacity=".8" />
    </g>
  );
}

export function Puzzle() {
  const piece = 'M0 0 H14 C 14 -8, 26 -8, 26 0 H40 V14 C 48 14, 48 26, 40 26 V40 H0 Z';
  return (
    <g transform="translate(18 26)">
      <path d={piece} fill="#ff5d7a" {...S} />
      <path d={piece} transform="translate(42 0) scale(-1 1) translate(-40 0)" fill="#4f8dff" {...S} />
      <path d={piece} transform="translate(0 44)" fill="#ffd23f" {...S} />
      <path d={piece} transform="translate(42 44) scale(-1 1) translate(-40 0)" fill="#5be3a8" {...S} />
      <path d="M6 8 C 10 6, 16 6, 20 7" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7" />
    </g>
  );
}

// --------------------------------- body ------------------------------------

export function Head() {
  return (
    <g>
      <ellipse cx="26" cy="62" rx="7" ry="10" fill={SKIN.base} {...S} />
      <ellipse cx="94" cy="62" rx="7" ry="10" fill={SKIN.base} {...S} />
      <ellipse cx="60" cy="62" rx="34" ry="40" fill={SKIN.base} {...S} />
      <path d="M26 54 C 22 12, 98 12, 94 54 C 86 36, 70 32, 60 40 C 50 30, 34 36, 26 54 Z" fill="#7a4a2a" {...S} />
      <Eye x={47} y={62} r={4.5} />
      <Eye x={73} y={62} r={4.5} />
      <path d="M60 66 L56 78 L62 78" stroke={SKIN.dark} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M48 86 Q60 96 72 86" stroke={OUT} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="78" r="5" fill="#ff9db0" opacity=".6" />
      <circle cx="80" cy="78" r="5" fill="#ff9db0" opacity=".6" />
    </g>
  );
}

export function Hand() {
  return (
    <g>
      <path
        d="M42 110 L40 70 L28 52 C 24 46, 32 40, 37 46 L46 58 L46 22 C 46 15, 56 15, 56 22 L57 50 L59 14 C 59 7, 69 7, 69 14 L69 50 L72 20 C 72 13, 82 13, 82 20 L80 54 L86 32 C 88 25, 97 27, 95 34 L88 74 C 86 92, 80 100, 78 110 Z"
        fill={SKIN.base}
        {...S}
      />
      <path d="M57 50 L57 60 M69 50 L69 60 M80 54 L79 62" stroke={SKIN.dark} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M49 26 L49 40" stroke={SKIN.light} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

export function EyePart() {
  return (
    <g>
      <path d="M20 60 C 38 30, 82 30, 100 60 C 82 90, 38 90, 20 60 Z" fill="#fff" {...S} />
      <circle cx="60" cy="60" r="18" fill="#4f8dff" stroke={OUT} strokeWidth="3" />
      <circle cx="60" cy="60" r="9" fill={OUT} />
      <circle cx="54" cy="54" r="4.5" fill="#fff" />
      <path d="M30 44 L24 36 M44 36 L41 27 M60 33 L60 24 M76 36 L79 27 M90 44 L96 36" stroke={OUT} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

export function Nose() {
  return (
    <g>
      <path d="M60 18 C 54 40, 40 62, 34 76 C 28 92, 44 100, 52 94 C 56 100, 64 100, 68 94 C 76 100, 92 92, 86 76 C 80 62, 66 40, 60 18 Z" fill={SKIN.base} {...S} />
      <path d="M46 86 C 48 82, 52 82, 54 86 M66 86 C 68 82, 72 82, 74 86" stroke={SKIN.dark} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M58 34 C 56 46, 52 56, 48 64" stroke={SKIN.light} strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

export function Ear() {
  return (
    <g>
      <path d="M44 22 C 74 8, 100 34, 88 62 C 82 76, 72 78, 70 92 C 68 106, 50 110, 42 96 C 36 86, 46 82, 44 74 C 42 60, 26 54, 30 38 C 32 30, 38 25, 44 22 Z" fill={SKIN.base} {...S} />
      <path d="M50 38 C 66 28, 80 44, 72 58 C 66 68, 58 66, 58 76" stroke={SKIN.dark} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M44 30 C 38 34, 36 40, 37 46" stroke={SKIN.light} strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

export function Leg() {
  return (
    <g>
      <path d="M48 8 L72 8 L70 56 C 70 64, 68 70, 70 80 L72 96 L96 98 C 104 100, 104 112, 96 112 L50 112 C 46 112, 44 108, 46 100 L48 80 C 50 70, 46 62, 46 56 Z" fill={SKIN.base} {...S} />
      <path d="M54 60 C 58 64, 64 64, 68 60" stroke={SKIN.dark} strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M54 14 L54 44" stroke={SKIN.light} strokeWidth="4" strokeLinecap="round" />
      <path d="M44 6 L76 6 L76 22 L44 22 Z" fill="#4f8dff" {...S} />
    </g>
  );
}

export function Mouth() {
  return (
    <g>
      <path d="M14 56 C 30 40, 48 46, 60 50 C 72 46, 90 40, 106 56 C 92 86, 28 86, 14 56 Z" fill="#ff6f8a" {...S} />
      <path d="M22 58 C 42 64, 78 64, 98 58 C 90 72, 30 72, 22 58 Z" fill="#fff" stroke={OUT} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M40 61 L40 68 M52 62 L52 70 M64 62 L64 70 M76 61 L76 68" stroke="#d9d3ef" strokeWidth="2" />
      <path d="M34 50 C 40 46, 48 47, 54 50" stroke="#ffc1cd" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

export function Foot() {
  return (
    <g>
      <path d="M22 108 C 12 108, 12 90, 22 86 L36 78 C 44 74, 46 60, 48 50 L74 50 C 76 64, 80 74, 96 82 C 110 88, 110 108, 96 108 Z" fill={SKIN.base} {...S} />
      <circle cx="98" cy="88" r="6" fill={SKIN.base} stroke={OUT} strokeWidth="2.5" />
      <circle cx="88" cy="83" r="5" fill={SKIN.base} stroke={OUT} strokeWidth="2.5" />
      <circle cx="79" cy="79" r="4.5" fill={SKIN.base} stroke={OUT} strokeWidth="2.5" />
      <circle cx="71" cy="76" r="4" fill={SKIN.base} stroke={OUT} strokeWidth="2.5" />
      <path d="M52 56 C 52 64, 50 70, 46 74" stroke={SKIN.light} strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M44 48 L78 48 L78 32 L44 32 Z" fill="#5be3a8" {...S} />
    </g>
  );
}

// --------------------------------- house -----------------------------------

export function Bed({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M14 60 L14 112 M106 74 L106 112" stroke={OUT} strokeWidth="6" strokeLinecap="round" />
      <path d="M14 34 C 14 26, 34 26, 34 34 L34 70 L14 70 Z" fill={t.dark} {...S} />
      <rect x="14" y="70" width="92" height="22" rx="4" fill="#fff" {...S} />
      <path d="M44 66 C 60 58, 92 58, 106 66 L106 92 L44 92 Z" fill={t.base} {...S} />
      <path d="M50 70 C 62 66, 86 66, 100 70" stroke={t.light} strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M22 64 C 20 54, 42 52, 42 62 C 42 70, 22 72, 22 64 Z" fill="#fff" {...S} />
    </g>
  );
}

export function Lamp({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M60 10 L60 4" stroke="#ffd23f" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 22 L24 16 M90 22 L96 16" stroke="#ffd23f" strokeWidth="3" strokeLinecap="round" />
      <path d="M40 16 L80 16 L94 52 L26 52 Z" fill={t.base} {...S} />
      <path d="M44 22 L36 46" stroke={t.light} strokeWidth="4" strokeLinecap="round" />
      <path d="M38 52 C 46 60, 74 60, 82 52" fill="#fff6c2" opacity=".9" />
      <path d="M60 52 L60 100" stroke={OUT} strokeWidth="7" strokeLinecap="round" />
      <path d="M60 52 L60 100" stroke="#b9b0d6" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="60" cy="104" rx="22" ry="7" fill={t.dark} {...S} />
    </g>
  );
}

export function WindowPane() {
  return (
    <g>
      <rect x="18" y="14" width="84" height="84" rx="6" fill="#bfe6ff" {...S} />
      <circle cx="82" cy="34" r="9" fill="#ffd23f" />
      <path d="M26 74 C 34 66, 46 66, 52 72 C 58 64, 74 64, 80 74 Z" fill="#fff" opacity=".9" />
      <path d="M60 14 L60 98 M18 56 L102 56" stroke={OUT} strokeWidth="5" />
      <path d="M60 14 L60 98 M18 56 L102 56" stroke="#fff" strokeWidth="2" />
      <rect x="12" y="98" width="96" height="10" rx="3" fill="#fff" {...S} />
      <path d="M26 22 L40 22" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
    </g>
  );
}

export function Sofa({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M22 100 L20 110 M98 100 L100 110" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <path d="M22 34 C 22 26, 98 26, 98 34 L98 70 L22 70 Z" fill={t.dark} {...S} />
      <rect x="22" y="66" width="76" height="26" rx="6" fill={t.base} {...S} />
      <path d="M60 68 L60 90" stroke={t.dark} strokeWidth="3" />
      <rect x="8" y="54" width="20" height="46" rx="9" fill={t.base} {...S} />
      <rect x="92" y="54" width="20" height="46" rx="9" fill={t.base} {...S} />
      <path d="M30 36 C 44 32, 70 32, 90 36" stroke={t.light} strokeWidth="4" strokeLinecap="round" fill="none" opacity=".8" />
      <rect x="22" y="92" width="76" height="8" rx="2" fill={t.dark} {...S} />
    </g>
  );
}

export function Bath() {
  return (
    <g>
      <path d="M26 102 L22 112 M94 102 L98 112" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <path d="M98 50 L98 24 C 98 14, 84 14, 84 24" stroke={OUT} strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="42" r="8" fill="#e8f4ff" stroke="#9cc5ff" strokeWidth="2.5" />
      <circle cx="56" cy="36" r="10" fill="#e8f4ff" stroke="#9cc5ff" strokeWidth="2.5" />
      <circle cx="72" cy="42" r="7" fill="#e8f4ff" stroke="#9cc5ff" strokeWidth="2.5" />
      <path d="M10 54 L110 54 L104 88 C 102 100, 92 104, 82 104 L38 104 C 28 104, 18 100, 16 88 Z" fill="#fff" {...S} />
      <path d="M14 54 L106 54" stroke="#7ec8ff" strokeWidth="5" />
      <path d="M22 64 C 24 78, 28 90, 38 96" stroke="#e3ddf7" strokeWidth="4" strokeLinecap="round" fill="none" />
    </g>
  );
}

export function Rug({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M22 70 L98 70 L112 104 L8 104 Z" fill={t.base} {...S} />
      <path d="M30 78 L90 78 L98 96 L22 96 Z" fill="none" stroke={t.light} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M60 80 L68 87 L60 94 L52 87 Z" fill={t.dark} stroke={OUT} strokeWidth="2" strokeLinejoin="round" />
      <path d="M12 106 L10 112 M24 106 L22 112 M36 106 L35 112 M48 106 L47 112 M60 106 L60 112 M72 106 L73 112 M84 106 L85 112 M96 106 L98 112 M108 106 L110 112" stroke={OUT} strokeWidth="2.5" strokeLinecap="round" />
    </g>
  );
}

export function Mirror() {
  return (
    <g>
      <path d="M44 100 L40 112 M76 100 L80 112" stroke={OUT} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="60" cy="56" rx="34" ry="46" fill="#e0b84d" {...S} />
      <ellipse cx="60" cy="56" rx="25" ry="37" fill="#d6f0ff" stroke={OUT} strokeWidth="3" />
      <path d="M44 40 L62 24 M44 56 L72 30" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".95" />
      <circle cx="60" cy="12" r="5" fill="#e0b84d" stroke={OUT} strokeWidth="2.5" />
    </g>
  );
}

export function Pillow({ t }: { t: Tone }) {
  return (
    <g>
      <path d="M18 56 C 14 34, 24 30, 40 34 C 60 30, 80 30, 92 34 C 108 30, 110 44, 104 60 C 110 78, 108 94, 92 92 C 80 98, 50 98, 34 94 C 16 98, 10 80, 18 56 Z" fill={t.base} {...S} />
      <circle cx="60" cy="64" r="4" fill={t.dark} stroke={OUT} strokeWidth="2" />
      <path d="M28 46 C 40 42, 54 42, 66 44" stroke={t.light} strokeWidth="5" strokeLinecap="round" fill="none" opacity=".9" />
      <path d="M30 84 C 50 88, 80 88, 94 82" stroke={t.dark} strokeWidth="3" strokeLinecap="round" fill="none" opacity=".7" />
    </g>
  );
}

export const MORE_SHAPES_2: Record<string, (p: { t: Tone }) => ReactNode> = {
  doll: Doll,
  kite: Kite,
  robot: Robot,
  drum: Drum,
  bus: Bus,
  bike: Bike,
  balloon: Balloon,
  puzzle: Puzzle,
  head: Head,
  hand: Hand,
  eye: EyePart,
  nose: Nose,
  ear: Ear,
  leg: Leg,
  mouth: Mouth,
  foot: Foot,
  bed: Bed,
  lamp: Lamp,
  window: WindowPane,
  sofa: Sofa,
  bath: Bath,
  rug: Rug,
  mirror: Mirror,
  pillow: Pillow,
};
