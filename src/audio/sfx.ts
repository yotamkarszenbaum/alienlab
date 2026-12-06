// Interface sounds and soft background music, synthesised with Web Audio
// (no audio files). Music and interface sounds are muted independently of
// word pronunciation.
//
// Phones only let a page make sound after a tap, and only from inside the tap:
// - the AudioContext starts "suspended" and must be resumed during a tap
//   (iOS can also put it back to "interrupted" after a call or a lock);
// - on iPhone, Web Audio is silenced by the ring/silent switch unless the page
//   asks for the "playback" audio session (the same rule videos follow).
// unlockSfx() is called from a tap listener (see unlock.ts) and handles both.
type Sfx = 'tap' | 'correct' | 'tryAgain' | 'unlock' | 'think' | 'pop' | 'teach' | 'whoosh' | 'land';

let ctx: AudioContext | null = null;
let sfxOn = true;
let musicOn = false;
let musicTimer: number | null = null;
let primed = false;
let resumeUntil = 0;

function create(): AudioContext | null {
  try {
    if (!ctx) {
      const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    return ctx;
  } catch {
    return null;
  }
}

/** Sound may be scheduled now: the context runs, or a tap has just asked it to resume. */
function ready(c: AudioContext): boolean {
  return c.state === 'running' || performance.now() < resumeUntil;
}

/** Called synchronously from inside a tap (pointerup / touchend / click / keydown). */
export function unlockSfx() {
  try {
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession && nav.audioSession.type !== 'playback') nav.audioSession.type = 'playback';
  } catch {
    /* not supported */
  }
  const c = create();
  if (!c) return;
  if (c.state !== 'running') {
    resumeUntil = performance.now() + 600;
    try {
      void c.resume().catch(() => {});
    } catch {
      /* ignore */
    }
  }
  if (!primed) {
    // Old iOS versions also want a sound started inside the tap: a silent one-sample buffer.
    primed = true;
    try {
      const b = c.createBuffer(1, 1, 22050);
      const s = c.createBufferSource();
      s.buffer = b;
      s.connect(c.destination);
      s.start(0);
    } catch {
      /* ignore */
    }
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'triangle', vol = 0.12) {
  const c = create();
  if (!c || !ready(c)) return;
  const t = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

/** A pitch slide (the ship's engine). */
function sweep(from: number, to: number, start: number, dur: number, type: OscillatorType = 'sawtooth', vol = 0.05) {
  const c = create();
  if (!c || !ready(c)) return;
  const t = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  const f = c.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(900, t);
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.25);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(f).connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

// Visual effects (confetti) follow the same moments as the sounds, even when sound is off.
const sfxListeners = new Set<(name: Sfx) => void>();
export function onSfx(fn: (name: Sfx) => void): () => void {
  sfxListeners.add(fn);
  return () => {
    sfxListeners.delete(fn);
  };
}

export function playSfx(name: Sfx) {
  sfxListeners.forEach((l) => l(name));
  if (!sfxOn) return;
  switch (name) {
    case 'tap':
      tone(660, 0, 0.08, 'sine', 0.06);
      break;
    case 'pop':
      tone(520, 0, 0.06, 'sine', 0.07);
      tone(780, 0.05, 0.08, 'sine', 0.06);
      break;
    case 'correct':
      tone(523, 0, 0.16);
      tone(659, 0.1, 0.16);
      tone(784, 0.2, 0.3);
      break;
    case 'tryAgain':
      tone(392, 0, 0.18, 'sine', 0.08);
      tone(349, 0.16, 0.24, 'sine', 0.07);
      break;
    case 'unlock':
      [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.09, 0.25, 'triangle', 0.1));
      break;
    case 'think':
      tone(440, 0, 0.1, 'sine', 0.05);
      tone(494, 0.15, 0.1, 'sine', 0.05);
      tone(440, 0.3, 0.1, 'sine', 0.05);
      break;
    case 'whoosh':
      sweep(140, 520, 0, 0.9);
      sweep(520, 220, 0.9, 1.1);
      break;
    case 'land':
      sweep(300, 90, 0, 0.5, 'triangle', 0.07);
      tone(196, 0.45, 0.2, 'sine', 0.08);
      break;
    case 'teach':
      tone(587, 0, 0.12, 'triangle', 0.08);
      tone(880, 0.09, 0.18, 'triangle', 0.08);
      break;
  }
}

// One short loop per world (0 = rest). Quiet, slow and in a major or gentle
// minor key, so it stays in the background under Kosmo's voice.
type Tune = { notes: number[]; ms: number; wave: OscillatorType; bassEvery: number };
export const TUNES: Record<string, Tune> = {
  // the lab and menus: the original floating melody
  space: { notes: [523, 659, 784, 659, 587, 698, 880, 698, 523, 659, 784, 1046, 880, 784, 659, 587], ms: 480, wave: 'sine', bassEvery: 4 },
  // a walk in the park: bouncy C-major
  earth: { notes: [523, 0, 659, 784, 659, 0, 523, 587, 659, 0, 587, 523, 440, 0, 523, 0], ms: 400, wave: 'triangle', bassEvery: 4 },
  // the paint studio: a light waltz in F
  colors: { notes: [698, 880, 1046, 880, 784, 932, 880, 698, 587, 698, 880, 784], ms: 430, wave: 'sine', bassEvery: 3 },
  // the space lab: soft and a little mysterious (A minor)
  lab: { notes: [440, 0, 523, 659, 0, 587, 523, 0, 494, 0, 440, 392, 0, 440, 0, 0], ms: 520, wave: 'sine', bassEvery: 8 },
  // the zoo: a marimba-like hop in G
  animals: { notes: [784, 0, 784, 988, 0, 880, 784, 0, 659, 0, 740, 784, 0, 587, 0, 0], ms: 360, wave: 'triangle', bassEvery: 4 },
  // the picnic: a cosy tune in D
  food: { notes: [587, 740, 880, 0, 740, 587, 659, 0, 740, 659, 587, 0, 494, 587, 0, 0], ms: 450, wave: 'sine', bassEvery: 4 },
  // the windy washing line: rising, breezy arpeggios in G
  clothes: { notes: [392, 494, 587, 784, 587, 494, 440, 523, 659, 880, 659, 523], ms: 380, wave: 'sine', bassEvery: 6 },
  // the classroom: a music box
  school: { notes: [1046, 0, 1175, 1318, 0, 1046, 784, 0, 880, 0, 1046, 988, 0, 880, 0, 0], ms: 420, wave: 'sine', bassEvery: 8 },
  // the toy shop: a jolly, bouncy tune in C
  toys: { notes: [784, 659, 784, 0, 880, 784, 659, 0, 523, 587, 659, 784, 659, 0, 523, 0], ms: 340, wave: 'triangle', bassEvery: 4 },
  // the body: a gentle "head, shoulders" walk in F
  body: { notes: [698, 0, 784, 880, 0, 784, 698, 0, 587, 0, 698, 659, 0, 587, 0, 0], ms: 440, wave: 'sine', bassEvery: 4 },
  // the house: a calm lullaby in G
  house: { notes: [784, 0, 659, 0, 587, 659, 784, 0, 659, 0, 587, 0, 523, 587, 0, 0], ms: 520, wave: 'sine', bassEvery: 8 },
};
let tune: Tune = TUNES.space;
let tuneName = 'space';
let step = 0;

function musicTick() {
  if (!musicOn) return;
  if (document.hidden) return;
  // While the context waits for a tap, its clock stands still: notes scheduled
  // now would all sound at once when it resumes. Skip them instead.
  if (!ctx || ctx.state !== 'running') return;
  const f = tune.notes[step % tune.notes.length];
  if (f) tone(f / 2, 0, (tune.ms / 1000) * 1.05, tune.wave, 0.025);
  if (step % tune.bassEvery === 0) {
    const root = tune.notes.find((n) => n > 0) ?? 440;
    tone(root / 4, 0, (tune.ms / 1000) * tune.bassEvery * 0.6, 'sine', 0.02);
  }
  step++;
}

function restartMusic() {
  if (musicTimer !== null) window.clearInterval(musicTimer);
  musicTimer = musicOn ? window.setInterval(musicTick, tune.ms) : null;
}

/** Each world has its own music (the scene behind the screen picks it). */
export function setMusicScene(name: string) {
  const next = TUNES[name] ? name : 'space';
  try {
    document.documentElement.dataset.music = next;
  } catch {
    /* no DOM */
  }
  if (next === tuneName) return;
  tuneName = next;
  tune = TUNES[next];
  step = 0;
  if (musicOn) restartMusic();
}

export function setSfxEnabled(on: boolean) {
  sfxOn = on;
}

export function setMusicEnabled(on: boolean) {
  musicOn = on;
  if (on && musicTimer === null) restartMusic();
  else if (!on && musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

/** For the parents' sound check and tests. */
export function audioState(): string {
  return ctx ? ctx.state : 'none';
}
