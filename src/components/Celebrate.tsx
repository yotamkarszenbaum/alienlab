// Confetti and stars on the moments that matter: a small burst where the child
// tapped a right answer, a big shower when a station is done or a door opens.
// Pieces are plain elements with CSS animations (no canvas, no images) and
// nothing is drawn with "reduce motion".
import { useEffect, useState } from 'react';
import { onSfx } from '../audio/sfx';

const COLORS = ['#7c5cff', '#ffd23f', '#ff7b9c', '#45d0a0', '#3b82f6', '#fb923c', '#ef4444'];
type Piece = { id: number; style: React.CSSProperties; className: string; text?: string };
type Burst = { id: number; pieces: Piece[]; big: boolean };

let lastX = 0;
let lastY = 0;
let seq = 0;
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(xs: T[]) => xs[Math.floor(Math.random() * xs.length)];

function piece(extra: React.CSSProperties, className: string, text?: string): Piece {
  const shape = Math.random();
  const w = shape < 0.4 ? rnd(7, 11) : rnd(8, 12);
  return {
    id: seq++,
    className,
    text,
    style: {
      background: text ? undefined : pick(COLORS),
      ['--w' as string]: `${w}px`,
      ['--h' as string]: `${shape < 0.4 ? w : rnd(12, 18)}px`,
      ['--br' as string]: shape < 0.4 ? '50%' : '2px',
      ['--rot' as string]: `${rnd(-540, 540)}deg`,
      ...extra,
    },
  };
}

function smallBurst(x: number, y: number): Piece[] {
  const out: Piece[] = [];
  for (let i = 0; i < 18; i++) {
    const a = (Math.PI * 2 * i) / 18 + rnd(-0.2, 0.2);
    const d = rnd(60, 130);
    out.push(piece({ left: x, top: y, ['--dx' as string]: `${Math.cos(a) * d}px`, ['--dy' as string]: `${Math.sin(a) * d + 30}px`, ['--t' as string]: `${rnd(0.7, 1)}s` }, 'confetti confetti--burst'));
  }
  for (let i = 0; i < 3; i++) {
    const a = rnd(-Math.PI, 0);
    out.push(piece({ left: x, top: y, ['--dx' as string]: `${Math.cos(a) * 90}px`, ['--dy' as string]: `${Math.sin(a) * 90}px`, ['--fs' as string]: `${rnd(20, 30)}px`, ['--delay' as string]: '.05s' }, 'confetti-star', '⭐'));
  }
  return out;
}

function bigShower(): Piece[] {
  const out: Piece[] = [];
  for (let i = 0; i < 90; i++) {
    out.push(piece({ left: `${rnd(0, 100)}%`, top: 0, ['--dx' as string]: `${rnd(-120, 120)}px`, ['--t' as string]: `${rnd(2.2, 3.6)}s`, ['--delay' as string]: `${rnd(0, 0.9)}s` }, 'confetti confetti--fall'));
  }
  out.push({ id: seq++, className: 'cheer-star', style: {}, text: '🌟' });
  return out;
}

export function CelebrationLayer() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  useEffect(() => {
    const track = (e: PointerEvent) => {
      lastX = e.clientX;
      lastY = e.clientY;
    };
    window.addEventListener('pointerdown', track, { passive: true, capture: true });
    const off = onSfx((name) => {
      if (name !== 'correct' && name !== 'unlock') return;
      if (document.documentElement.classList.contains('reduce-motion')) return;
      const big = name === 'unlock';
      const x = lastX || window.innerWidth / 2;
      const y = lastY || window.innerHeight / 2;
      const b: Burst = { id: seq++, big, pieces: big ? bigShower() : smallBurst(x, y) };
      setBursts((bs) => [...bs.slice(-3), b]);
      window.setTimeout(() => setBursts((bs) => bs.filter((o) => o.id !== b.id)), big ? 4800 : 1500);
    });
    return () => {
      off();
      window.removeEventListener('pointerdown', track, { capture: true });
    };
  }, []);
  if (!bursts.length) return null;
  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden" aria-hidden data-testid="celebration">
      {bursts.map((b) =>
        b.pieces.map((p) => (
          <span key={p.id} className={p.className} style={p.style}>
            {p.text}
          </span>
        )),
      )}
    </div>
  );
}
