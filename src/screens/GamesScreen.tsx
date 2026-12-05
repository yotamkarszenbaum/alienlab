// Version 2.1 mini-games, played with the words the child already met:
//   - Memory: pairs of a picture and its English word, face down.
//   - Catch the word: Kosmo says a word, bubbles float up, catch the right one.
// They are play, not tests: they do not change the learning data shown to
// parents; the best result of each game is kept.
import { useEffect, useMemo, useRef, useState } from 'react';
import { AlienStage, BigButton, Page, SpeakButton, TopBar } from '../components/ui';
import { ItemArt } from '../components/ItemArt';
import { IconArrowLeft, IconRefresh } from '../components/Icons';
import { useGame } from '../state/GameContext';
import { useNav } from '../state/nav';
import { getWord, WORDS } from '../content/words';
import { playSfx } from '../audio/sfx';
import { speak } from '../audio/speech';
import type { SaveData } from '../engine/types';

export const GAMES_MIN_WORDS = 4;

/** Words with an unambiguous picture (things, animals, food...) that the child already met. */
export function gameWords(d: SaveData): string[] {
  return WORDS.filter((w) => w.target.dim === 'kind' && w.id !== 'table' && d.learning[w.id]?.introduced).map((w) => w.id);
}

function shuffle<T>(xs: T[]): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Stars({ n }: { n: number }) {
  return (
    <span className="text-4xl tracking-widest" aria-label={`${n} כוכבים מתוך 3`} data-testid="game-stars" data-stars={n}>
      {[1, 2, 3].map((k) => (
        <span key={k} className={k <= n ? 'anim-pop inline-block' : 'opacity-25 grayscale inline-block'} style={{ animationDelay: `${k * 0.15}s` }}>
          ⭐
        </span>
      ))}
    </span>
  );
}

function useBest(game: 'memory' | 'catch') {
  const { data, update } = useGame();
  const best = data.game.minigames?.[game] ?? 0;
  const save = (stars: number) =>
    update((d) => (stars > (d.game.minigames?.[game] ?? 0) ? { ...d, game: { ...d.game, minigames: { ...d.game.minigames, [game]: stars } } } : d));
  return [best, save] as const;
}

// -------------------------------- memory -----------------------------------

type Card = { id: string; word: string; face: 'pic' | 'word' };

function MemoryGame({ onBack }: { onBack: () => void }) {
  const { data } = useGame();
  const [round, setRound] = useState(0);
  const deck = useMemo<Card[]>(() => {
    const pick = shuffle(gameWords(data)).slice(0, 6);
    return shuffle(pick.flatMap((w) => [{ id: `${w}-p`, word: w, face: 'pic' as const }, { id: `${w}-w`, word: w, face: 'word' as const }]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round]);
  const pairs = deck.length / 2;
  const [open, setOpen] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [lock, setLock] = useState(false);
  const [best, saveBest] = useBest('memory');
  const done = matched.length === pairs && pairs > 0;
  const stars = moves <= pairs + 2 ? 3 : moves <= pairs * 2 ? 2 : 1;
  const finishedOnce = useRef(false);

  useEffect(() => {
    if (done && !finishedOnce.current) {
      finishedOnce.current = true;
      saveBest(stars);
      window.setTimeout(() => playSfx('unlock'), 300);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const flip = (c: Card) => {
    if (lock || matched.includes(c.word) || open.includes(c.id)) return;
    void speak(getWord(c.word).english, 'en');
    const next = [...open, c.id];
    if (next.length < 2) {
      setOpen(next);
      playSfx('tap');
      return;
    }
    setMoves((m) => m + 1);
    const [a, b] = next.map((id) => deck.find((x) => x.id === id)!);
    if (a.word === b.word) {
      setOpen([]);
      setMatched((m) => [...m, a.word]);
      playSfx('correct');
    } else {
      setOpen(next);
      setLock(true);
      playSfx('tryAgain');
      window.setTimeout(() => {
        setOpen([]);
        setLock(false);
      }, 950);
    }
  };

  const restart = () => {
    finishedOnce.current = false;
    setOpen([]);
    setMatched([]);
    setMoves(0);
    setRound((r) => r + 1);
  };

  return (
    <div className="flex flex-col gap-4" data-testid="memory-game" data-pairs={pairs} data-matched={matched.length} data-moves={moves}>
      <AlienStage
        mood={done ? 'success' : matched.length ? 'happy' : 'curious'}
        text={
          done
            ? `מצאתם את כל ${pairs} הזוגות ב-${moves} ניסיונות! ${stars === 3 ? 'זיכרון של חייזר!' : 'כל הכבוד!'}`
            : 'הפכו שני קלפים: תמונה והמילה שלה באנגלית. כשהם מתאימים — זה זוג!'
        }
      />
      <div className="card p-2 flex items-center justify-between text-lg font-bold">
        <span>
          🧩 זוגות: {matched.length}/{pairs}
        </span>
        <span>🔄 ניסיונות: {moves}</span>
        {best > 0 && <span className="text-ink-soft">שיא: {'⭐'.repeat(best)}</span>}
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3 w-full max-w-[600px] mx-auto" data-testid="memory-grid">
        {deck.map((c) => {
          const up = open.includes(c.id) || matched.includes(c.word);
          const w = getWord(c.word);
          return (
            <button
              key={c.id}
              type="button"
              className={`mem-card ${up ? 'is-up' : ''} ${matched.includes(c.word) ? 'is-matched' : ''}`}
              onClick={() => flip(c)}
              data-testid="mem-card"
              data-word={c.word}
              data-face={c.face}
              aria-label={up ? (c.face === 'pic' ? w.hebrew : w.english) : 'קלף הפוך'}
            >
              <span className="mem-inner">
                <span className="mem-back" aria-hidden>
                  <span className="text-4xl">🛸</span>
                </span>
                <span className="mem-front" aria-hidden>
                  {c.face === 'pic' ? (
                    <ItemArt item={w.positiveExamples[0]} size="82%" decorative />
                  ) : (
                    <span className="en text-2xl sm:text-3xl text-primary-dark" dir="ltr">
                      {w.english}
                    </span>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {done && (
        <div className="card p-4 flex flex-col items-center gap-3 anim-pop" data-testid="game-done">
          <Stars n={stars} />
          <div className="flex gap-3 flex-wrap justify-center">
            <BigButton variant="soft" onClick={restart} testId="play-again">
              <IconRefresh size={22} /> עוד משחק
            </BigButton>
            <BigButton onClick={onBack} testId="games-back">
              למשחקונים <IconArrowLeft size={22} />
            </BigButton>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------- catch the word -------------------------------

const ROUNDS = 6;
const LANES = [10, 34, 58, 82];

function CatchGame({ onBack }: { onBack: () => void }) {
  const { data } = useGame();
  const [game, setGame] = useState(0);
  const plan = useMemo(() => {
    const pool = gameWords(data);
    const targets = shuffle(pool).slice(0, Math.min(ROUNDS, pool.length));
    return targets.map((t) => ({ target: t, options: shuffle([t, ...shuffle(pool.filter((x) => x !== t)).slice(0, 3)]) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game]);
  const [r, setR] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [caught, setCaught] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [best, saveBest] = useBest('catch');
  const done = r >= plan.length;
  const stars = score >= plan.length - 1 ? 3 : score >= Math.ceil(plan.length / 2) ? 2 : 1;
  const round = plan[r];

  useEffect(() => {
    if (done) {
      saveBest(stars);
      playSfx('unlock');
      return;
    }
    const t = window.setTimeout(() => void speak(getWord(round.target).english, 'en'), 450);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [r, done, game]);

  const tap = (w: string) => {
    if (done || caught || wrong.includes(w)) return;
    if (w === round.target) {
      setCaught(w);
      playSfx('correct');
      if (!wrong.length) setScore((s) => s + 1);
      window.setTimeout(() => {
        setCaught(null);
        setWrong([]);
        setR((x) => x + 1);
      }, 900);
    } else {
      setWrong((xs) => [...xs, w]);
      playSfx('tryAgain');
    }
  };

  const restart = () => {
    setR(0);
    setScore(0);
    setWrong([]);
    setCaught(null);
    setGame((g) => g + 1);
  };

  if (done)
    return (
      <div className="flex flex-col gap-4" data-testid="catch-game" data-round={r} data-score={score}>
        <AlienStage mood="success" text={`תפסתם ${score} מילים מתוך ${plan.length} בניסיון הראשון! ${stars === 3 ? 'אתם צוות תפיסה של חייזרים!' : 'כל הכבוד!'}`} />
        <div className="card p-4 flex flex-col items-center gap-3 anim-pop" data-testid="game-done">
          <Stars n={stars} />
          {best > 0 && <span className="text-ink-soft font-bold">שיא: {'⭐'.repeat(Math.max(best, stars))}</span>}
          <div className="flex gap-3 flex-wrap justify-center">
            <BigButton variant="soft" onClick={restart} testId="play-again">
              <IconRefresh size={22} /> עוד משחק
            </BigButton>
            <BigButton onClick={onBack} testId="games-back">
              למשחקונים <IconArrowLeft size={22} />
            </BigButton>
          </div>
        </div>
      </div>
    );

  const tw = getWord(round.target);
  return (
    <div className="flex flex-col gap-3" data-testid="catch-game" data-round={r} data-score={score} data-target={round.target}>
      <AlienStage mood={caught ? 'success' : wrong.length ? 'thinking' : 'curious'} text={caught ? `תפסתם! ${tw.english} — ${tw.hebrew}.` : wrong.length ? 'זו לא המילה. הקשיבו שוב ונסו בועה אחרת!' : 'הקשיבו למילה ותפסו את הבועה הנכונה!'} autoRead={false} />
      <div className="card p-3 flex items-center justify-between gap-3">
        <span className="font-bold text-lg">
          🫧 {r + 1}/{plan.length}
        </span>
        <span className="flex items-center gap-3">
          <SpeakButton text={tw.english} testId="catch-speak" />
          <span className="en text-3xl text-primary-dark" dir="ltr" data-testid="catch-word">
            {tw.english}
          </span>
        </span>
        <span className="font-bold text-lg">⭐ {score}</span>
      </div>
      <div className="catch-sky" data-testid="catch-sky">
        {round.options.map((w, i) => {
          const isWrong = wrong.includes(w);
          return (
            <button
              key={`${r}-${w}`}
              type="button"
              className={`catch-bubble ${isWrong ? 'is-wrong' : ''} ${caught === w ? 'is-caught' : ''}`}
              style={{ left: `${LANES[i]}%`, ['--delay' as string]: `${-i * 1.7}s`, ['--t' as string]: `${9 + (i % 2) * 1.5}s` }}
              onClick={() => tap(w)}
              data-testid="catch-bubble"
              data-word={w}
              data-correct={w === round.target ? 'true' : 'false'}
              aria-label={getWord(w).hebrew}
            >
              <ItemArt item={getWord(w).positiveExamples[0]} size="78%" decorative />
            </button>
          );
        })}
      </div>
    </div>
  );
}

// --------------------------------- menu ------------------------------------

export function GamesScreen({ game }: { game?: 'memory' | 'catch' }) {
  const { data } = useGame();
  const { go } = useNav();
  const words = gameWords(data);
  const open = words.length >= GAMES_MIN_WORDS;
  const back = () => go({ name: 'games' });
  return (
    <>
      <TopBar onHome={() => go({ name: game ? 'games' : 'lab' })} title={game === 'memory' ? 'משחק זיכרון' : game === 'catch' ? 'תפסו מילה' : 'משחקונים'} />
      <Page>
        {game === 'memory' && open ? (
          <MemoryGame onBack={back} />
        ) : game === 'catch' && open ? (
          <CatchGame onBack={back} />
        ) : (
          <div className="flex flex-col gap-4" data-testid="games-screen" data-open={open ? 'true' : 'false'}>
            <AlienStage
              mood={open ? 'happy' : 'curious'}
              text={open ? `בואו נשחק עם ${words.length} המילים שכבר הכרנו! במה נשחק?` : `המשחקונים ייפתחו כשנכיר ${GAMES_MIN_WORDS} מילים של דברים. בינתיים הכרנו ${words.length}.`}
            />
            <div className="grid sm:grid-cols-2 gap-4">
              {(
                [
                  { id: 'memory', icon: '🧩', title: 'משחק זיכרון', desc: 'מוצאים זוגות: תמונה והמילה שלה באנגלית' },
                  { id: 'catch', icon: '🫧', title: 'תפסו את המילה', desc: 'קוסמו אומר מילה — תופסים את הבועה הנכונה' },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  className={`card p-5 text-start flex items-center gap-4 ${open ? 'hover:ring-4 hover:ring-primary/30 hover:-translate-y-1 transition' : 'opacity-60'}`}
                  onClick={() => (open ? go({ name: 'games', game: g.id }) : playSfx('tryAgain'))}
                  data-testid={`game-${g.id}`}
                >
                  <span className="text-5xl" aria-hidden>
                    {g.icon}
                  </span>
                  <span className="flex-1">
                    <span className="block text-2xl font-extrabold">{g.title}</span>
                    <span className="block text-base">{g.desc}</span>
                    {(data.game.minigames?.[g.id] ?? 0) > 0 && <span className="block text-base font-bold mt-1">שיא: {'⭐'.repeat(data.game.minigames![g.id]!)}</span>}
                  </span>
                  <IconArrowLeft size={26} />
                </button>
              ))}
            </div>
          </div>
        )}
      </Page>
    </>
  );
}
