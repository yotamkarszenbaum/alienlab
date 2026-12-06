// Version 2.1 rewards: Kosmo's spaceship (a part per finished station) and the
// sticker album (a sticker per word recognised alone, gold when mastered).
import { useEffect, useState } from 'react';
import { AlienStage, BigButton, Page, TopBar } from '../components/ui';
import { ItemArt } from '../components/ItemArt';
import { SpaceShip } from '../components/SpaceShip';
import { IconCheck, IconLock } from '../components/Icons';
import { useGame } from '../state/GameContext';
import { useNav } from '../state/nav';
import { getWord } from '../content/words';
import { UNITS_BY_ID } from '../content/units';
import { albumPages, markStickersSeen, newStickers, SHIP_PARTS, shipParts, shipReady, stickerCounts, stickerState, type StickerState } from '../engine/rewards';
import { playSfx } from '../audio/sfx';
import { speak } from '../audio/speech';

// --------------------------------- ship ------------------------------------

export function ShipScreen() {
  const { data } = useGame();
  const { go } = useNav();
  const parts = shipParts(data);
  const ready = shipReady(data);
  const [flying, setFlying] = useState(false);
  const next = SHIP_PARTS.find((p) => !parts.has(p.part));
  const line = ready
    ? 'החללית מוכנה! כל חלק בה הגיע מתחנה שסיימנו יחד. בואו נמריא!'
    : parts.size === 0
      ? 'זו החללית שלי, אבל עוד אין לה חלקים. כל תחנה שנסיים תוסיף לה חלק!'
      : `יש כבר ${parts.size} חלקים מתוך ${SHIP_PARTS.length}! החלק הבא, ${next?.labelHe}, יגיע כשנסיים את "${UNITS_BY_ID[next!.unitId].titleHe}".`;
  return (
    <>
      <TopBar onHome={() => go({ name: 'lab' })} title="החללית" />
      <Page>
        <div className="flex flex-col gap-4" data-testid="ship-screen" data-parts={parts.size}>
          <AlienStage mood={ready ? 'success' : 'happy'} text={flying ? 'ווווש! אנחנו טסים! תודה שבניתם איתי את החללית!' : line} />
          <div className="grid sm:grid-cols-[1fr_1fr] gap-4 items-center">
            <div className="card p-4 grid place-items-center overflow-hidden relative" style={{ minHeight: 320 }}>
              <SpaceShip parts={parts} lights={data.game.workshopParts.length} flying={flying} />
              {data.game.workshopParts.length > 0 && (
                <p className="font-bold text-center" data-testid="ship-stars">
                  ✨ {Math.min(data.game.workshopParts.length, 8)} כוכבים מהסדנה
                </p>
              )}
            </div>
            <ul className="card p-4 flex flex-col gap-2" aria-label="חלקי החללית">
              {SHIP_PARTS.map((p) => {
                const got = parts.has(p.part);
                return (
                  <li key={p.part} className={`flex items-center gap-3 rounded-2xl px-3 py-2 ${got ? 'bg-good-bg' : 'bg-[#f4f1ff]'}`} data-testid={`ship-part-${p.part}`} data-got={got ? 'true' : 'false'}>
                    <span className={`w-8 h-8 rounded-full grid place-items-center border-3 ${got ? 'bg-good border-good text-white' : 'border-line text-ink-soft'}`}>{got ? <IconCheck size={18} /> : <IconLock size={16} />}</span>
                    <span className="flex-1">
                      <b>{p.labelHe}</b>
                      <span className="block text-sm text-ink-soft">מהתחנה "{UNITS_BY_ID[p.unitId].titleHe}"</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          {ready && (
            <div className="flex justify-center">
              <BigButton
                testId="launch-btn"
                onClick={() => {
                  if (flying) return;
                  setFlying(true);
                  playSfx('unlock');
                  window.setTimeout(() => setFlying(false), 4200);
                }}
              >
                🚀 שיגור!
              </BigButton>
            </div>
          )}
        </div>
      </Page>
    </>
  );
}

// -------------------------------- album ------------------------------------

function Sticker({ wordId, state, fresh }: { wordId: string; state: StickerState; fresh: boolean }) {
  const w = getWord(wordId);
  const pic = w.positiveExamples[0];
  const tilt = ((wordId.length * 7) % 9) - 4;
  const shown = state === 'earned' || state === 'gold';
  return (
    <button
      type="button"
      className={`sticker sticker--${state} ${fresh ? 'sticker--new' : ''}`}
      style={{ ['--tilt' as string]: `${tilt}deg` }}
      data-testid={`sticker-${wordId}`}
      data-state={state}
      aria-label={shown ? `מדבקה: ${w.english} — ${w.hebrew}${state === 'gold' ? ' (זהב)' : ''}` : state === 'almost' ? `כמעט! ${w.hebrew}` : 'מדבקה שעוד לא נאספה'}
      onClick={() => {
        if (shown) void speak(w.english, 'en');
      }}
    >
      {fresh && <span className="sticker-badge">חדש!</span>}
      <span className="sticker-art">{state === 'locked' ? <span className="sticker-q">?</span> : <ItemArt item={pic} size="100%" decorative />}</span>
      <span className="sticker-label en" dir="ltr">
        {shown || state === 'almost' ? w.english : '???'}
      </span>
    </button>
  );
}

export function AlbumScreen() {
  const { data, update } = useGame();
  const { go } = useNav();
  const [fresh] = useState(() => new Set(newStickers(data)));
  const counts = stickerCounts(data);
  useEffect(() => {
    update((d) => markStickersSeen(d));
    if (fresh.size) playSfx('pop');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const line = counts.earned === 0
    ? 'זה אלבום המדבקות שלכם! כל מילה שתזהו לבד, בפעם הראשונה ובלי רמז, תיתן לכם מדבקה.'
    : fresh.size
      ? `וואו, ${fresh.size === 1 ? 'מדבקה חדשה' : `${fresh.size} מדבקות חדשות`}! יש לכם ${counts.earned} מתוך ${counts.total}.`
      : `יש לכם ${counts.earned} מדבקות מתוך ${counts.total}. מדבקת זהב מקבלים כשכל חמשת הכוכבים של המילה דולקים במפה שלי.`;
  return (
    <>
      <TopBar onHome={() => go({ name: 'lab' })} title="המדבקות" />
      <Page>
        <div className="flex flex-col gap-4" data-testid="album-screen" data-earned={counts.earned} data-total={counts.total}>
          <AlienStage mood={fresh.size ? 'success' : 'happy'} text={line} />
          <div className="card p-3 flex flex-wrap gap-x-5 gap-y-1 justify-center text-base">
            <span>⭐ מדבקה: זיהיתם לבד</span>
            <span>🏅 זהב: כל חמשת הכוכבים במפה</span>
            <span>👀 כמעט: הכרתם בעזרה</span>
          </div>
          {albumPages(data).map((p) => (
            <section key={p.unitId} className="card p-4" style={{ borderColor: p.accent }} data-testid={`album-page-${p.unitId}`}>
              <h2 className="font-extrabold text-xl mb-3 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ background: p.accent }} />
                {p.titleHe}
                <span className="text-base text-ink-soft font-bold">
                  {p.words.filter((w) => ['earned', 'gold'].includes(stickerState(data, w))).length}/{p.words.length}
                </span>
              </h2>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(86px,1fr))] gap-3">
                {p.words.map((w) => (
                  <Sticker key={w} wordId={w} state={stickerState(data, w)} fresh={fresh.has(w)} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Page>
    </>
  );
}
