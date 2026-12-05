import { useState } from 'react';
import { Alien, type AlienMood } from '../components/Alien';
import { ItemArt } from '../components/ItemArt';
import { AlienStage, BigButton, Dialog, Page, SoundToggles, TaskLine, TopBar } from '../components/ui';
import { IconArrowLeft, IconBrain, IconBulb, IconCheck, IconLock, IconParent, IconRefresh, IconSpeaker, IconStar } from '../components/Icons';
import { useGame, now } from '../state/GameContext';
import { useNav } from '../state/nav';
import { hasProgress } from '../engine/storage';
import { UNITS, REWARD_LABELS, unitWordIds } from '../content/units';
import { LEVELS, LEVELS_BY_ID } from '../content/levels';
import { hasNewSteps, levelOfGame, setLevel, stepIndexOf, unitStatus, visibleSteps } from '../engine/gameProgress';
import type { Level } from '../engine/types';
import { dueWords, wordsNeedingPractice } from '../engine/session';
import { kosmoDictionary } from '../engine/kosmo';
import { workshopOpen, WORKSHOP_GOAL, WORKSHOP_MIN_WORDS } from '../engine/workshop';
import { newStickers, shipParts, stickerCounts } from '../engine/rewards';
import { gameWords, GAMES_MIN_WORDS } from './GamesScreen';
import { WORDS } from '../content/words';
import { item } from '../content/items';
import { playSfx } from '../audio/sfx';

// ------------------------------- Home ---------------------------------------

export function HomeScreen() {
  const { data, loadStatus, canSave, resetAll } = useGame();
  const { go } = useNav();
  const saved = hasProgress(data);
  const [confirmNew, setConfirmNew] = useState(false);
  const notice =
    loadStatus === 'corrupt_reset'
      ? 'לא הצלחנו לקרוא את השמירה הקודמת, אז פתחנו מעבדה חדשה.'
      : loadStatus === 'unavailable'
        ? 'בדפדפן הזה אי אפשר לשמור התקדמות. אפשר לשחק, אבל ההתקדמות לא תישמר.'
        : loadStatus === 'newer_version'
          ? 'השמירה נוצרה בגרסה חדשה יותר של המשחק ולכן לא נשמור עליה שינויים.'
          : null;
  return (
    <div className="min-h-dvh flex flex-col">
      <div className="flex justify-end px-4 pt-3 max-w-5xl mx-auto w-full">
        <SoundToggles />
      </div>
      <Page className="flex-1 flex flex-col items-center justify-center gap-5 text-center pt-2">
        <div className="relative">
          <div className="absolute -inset-6 rounded-full bg-white/60 blur-2xl" aria-hidden />
          <svg viewBox="0 0 320 120" className="absolute -top-6 left-1/2 -translate-x-1/2 w-[min(90vw,420px)] opacity-90" aria-hidden>
            <circle cx="40" cy="40" r="22" fill="#ffd23f" stroke="#2b2350" strokeWidth="3" />
            <ellipse cx="40" cy="40" rx="36" ry="9" fill="none" stroke="#2b2350" strokeWidth="3" />
            <circle cx="282" cy="70" r="14" fill="#ff9fb8" stroke="#2b2350" strokeWidth="3" />
            <path d="M250 22 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 Z" fill="#7c5cff" />
          </svg>
          <Alien mood="happy" size="clamp(170px, 40vw, 230px)" className="relative" />
        </div>
        <h1 className="en text-[clamp(3rem,12vw,5.5rem)] leading-none text-primary-dark drop-shadow-[0_4px_0_#fff]" lang="en" dir="ltr">
          AlienLab
        </h1>
        <p className="text-2xl font-bold -mt-2">לומדים אנגלית עם החייזר קוסמו</p>
        <div className="flex gap-4 items-end justify-center" aria-hidden>
          <ItemArt item={item('apple', 'red')} size={58} decorative />
          <ItemArt item={item('ball', 'blue')} size={58} decorative />
          <ItemArt item={item('star', 'yellow')} size={58} decorative />
          <ItemArt item={item('key', 'yellow')} size={58} decorative />
        </div>
        {notice && <p className="card px-4 py-3 text-lg font-medium max-w-md">{notice}</p>}
        <div className="flex flex-col items-center gap-4 mt-2">
          {saved ? (
            <BigButton
              onClick={() => go(!data.game.level ? { name: 'level' } : data.game.introSeen ? { name: 'lab' } : { name: 'intro' })}
              className="!text-2xl !px-10 !min-h-[68px]"
              testId="continue-btn"
            >
              המשך משחק <IconArrowLeft size={28} />
            </BigButton>
          ) : null}
          {saved ? (
            <BigButton variant="sun" onClick={() => setConfirmNew(true)} className="!text-lg" testId="new-game-btn">
              <IconRefresh size={22} /> משחק חדש מההתחלה
            </BigButton>
          ) : (
            <BigButton onClick={() => go({ name: 'level' })} className="!text-2xl !px-10 !min-h-[68px]" testId="start-btn">
              התחל משחק <IconArrowLeft size={28} />
            </BigButton>
          )}
          <BigButton variant="soft" onClick={() => go({ name: 'parents' })} className="!text-lg" testId="parents-btn">
            <IconParent /> אזור להורים
          </BigButton>
        </div>
        {!canSave && loadStatus !== 'unavailable' && loadStatus !== 'newer_version' && <p className="text-sm text-ink-soft">ההתקדמות לא נשמרת במכשיר הזה.</p>}
        <p className="text-sm text-ink-soft max-w-sm">בלי הרשמה ובלי פרטים אישיים. ההתקדמות נשמרת רק במכשיר הזה.</p>
        <p className="text-xs text-ink-soft" data-testid="app-version" dir="ltr">
          AlienLab v{__APP_VERSION__}
        </p>
      </Page>
      <Dialog open={confirmNew} title="להתחיל משחק חדש?" onClose={() => setConfirmNew(false)}>
        <p className="text-lg mb-2">המשחק יתחיל מההתחלה, עם בחירת רמה חדשה.</p>
        <p className="text-base mb-5 text-ink-soft">כל ההתקדמות שנשמרה במכשיר הזה תימחק: המילים, מה שקוסמו למד והנתונים באזור ההורים. אי אפשר לבטל את זה.</p>
        <div className="flex gap-3 flex-wrap">
          <button
            type="button"
            className="btn btn-primary"
            data-testid="confirm-new-game"
            onClick={() => {
              resetAll();
              setConfirmNew(false);
              go({ name: 'level' });
            }}
          >
            כן, להתחיל מההתחלה
          </button>
          <button type="button" className="btn btn-soft" data-testid="cancel-new-game" onClick={() => setConfirmNew(false)}>
            לא, להמשיך
          </button>
        </div>
      </Dialog>
    </div>
  );
}

// ------------------------------- Intro --------------------------------------

const INTRO: { text: string; mood: AlienMood; howTo?: boolean }[] = [
  { text: 'שלום! אני קוסמו, חייזר קטן שהגיע לכדור הארץ.', mood: 'happy' },
  { text: 'אני רוצה ללמוד אנגלית, אבל אני לא יודע אפילו מילה אחת.', mood: 'confused' },
  { text: 'רוצים שנלמד יחד? קודם נגלה מילים חדשות, ואחר כך אתם תלמדו אותי!', mood: 'curious' },
  { text: 'ככה משחקים: בכל מסך יש שורה שאומרת מה ללחוץ. ואם קשה — יש כפתור עזרה!', mood: 'happy', howTo: true },
];

/** The four controls a child meets on every screen, shown once before the game starts. */
function HowToPlay() {
  const row = 'flex items-center gap-3 text-start';
  return (
    <div className="card p-4 sm:p-5 w-full max-w-xl flex flex-col gap-3 text-lg" data-testid="how-to-play">
      <div className="flex flex-col items-center gap-1">
        <TaskLine icon="👆" testId="how-task">לחצו על התמונה שמתאימה למילה</TaskLine>
        <span className="text-base text-ink-soft">השורה הזאת אומרת מה עושים עכשיו</span>
      </div>
      <div className={row}>
        <span className="icon-btn shrink-0" style={{ width: 52, height: 52 }} aria-hidden>
          <IconSpeaker size={26} />
        </span>
        <span>
          <b>רמקול</b> — לשמוע את המילה שוב
        </span>
      </div>
      <div className={row}>
        <span className="btn btn-sun !px-4 !min-h-[48px] !text-lg shrink-0 pointer-events-none" aria-hidden>
          <IconBulb size={22} /> עזרה
        </span>
        <span>
          <b>עזרה</b> — רמז כשלא בטוחים. מותר ללחוץ כמה שרוצים!
        </span>
      </div>
      <div className={row}>
        <span className="btn btn-primary !px-4 !min-h-[48px] !text-lg shrink-0 pointer-events-none" aria-hidden>
          המשך <IconArrowLeft size={20} />
        </span>
        <span>
          <b>המשך</b> — לשלב הבא, אחרי שעניתם
        </span>
      </div>
    </div>
  );
}

export function IntroScreen() {
  const { update } = useGame();
  const { go } = useNav();
  const [i, setI] = useState(0);
  const last = i === INTRO.length - 1;
  return (
    <>
      <TopBar onHome={() => go({ name: 'home' })} homeLabel="חזרה למסך הפתיחה" />
      <Page className="flex flex-col items-center gap-6 pt-4" >
        <div data-testid="intro-screen" className="w-full flex flex-col items-center gap-6">
          {INTRO[i].howTo ? <HowToPlay /> : <Alien mood={INTRO[i].mood} size="clamp(170px, 42vw, 240px)" />}
          <div className="w-full max-w-xl">
            <AlienStage mood={INTRO[i].mood} text={INTRO[i].text} compact />
          </div>
          <div className="flex gap-2" aria-hidden>
            {INTRO.map((_, k) => (
              <span key={k} className="w-3 h-3 rounded-full" style={{ background: k <= i ? '#7c5cff' : '#d9d1fb' }} />
            ))}
          </div>
          <div className="flex gap-3">
            {i > 0 && (
              <BigButton variant="soft" onClick={() => setI(i - 1)}>
                אחורה
              </BigButton>
            )}
            {last ? (
              <BigButton
                className="!text-2xl !px-8"
                testId="intro-start"
                onClick={() => {
                  update((d) => ({ ...d, game: { ...d.game, introSeen: true, startedAt: d.game.startedAt ?? now(), lastPlayedAt: now() } }));
                  go({ name: 'lab' });
                }}
              >
                בואו נתחיל! 🚀
              </BigButton>
            ) : (
              <BigButton onClick={() => setI(i + 1)} testId="intro-next">
                הבא <IconArrowLeft size={24} />
              </BigButton>
            )}
          </div>
        </div>
      </Page>
    </>
  );
}

// -------------------------------- Lab ---------------------------------------

/** "תפוח, כדור, חתול וכלב" */
function listHe(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} ו${items[items.length - 1]}`;
}

export function LabScreen({ message }: { message?: string }) {
  const { data } = useGame();
  const { go } = useNav();
  const [lockedMsg, setLockedMsg] = useState<string | null>(message ?? null);
  const t = now();
  const due = dueWords(data, t);
  const practice = wordsNeedingPractice(data);
  const allDone = UNITS.every((u) => data.game.completedUnits.includes(u.id));
  const fresh = Object.values(data.game.doneSteps).every((s) => !s.length) && data.attempts.length === 0;
  const firstVisit = fresh;
  const level = levelOfGame(data.game);
  const returning = data.game.lastPlayedAt && t - data.game.lastPlayedAt > 12 * 60 * 60 * 1000;

  let line = 'איזה כיף שחזרתם! נמשיך מאיפה שעצרנו?';
  let mood: AlienMood = 'happy';
  if (lockedMsg) {
    line = lockedMsg;
    mood = 'thinking';
  } else if (due.length) {
    line = returning ? 'ברוכים השבים! שכחתי כמה מילים מאז הפעם הקודמת... תעזרו לי להיזכר?' : 'הממ, שכחתי כמה מילים... תעזרו לי להיזכר?';
    mood = 'thinking';
  } else if (fresh) {
    line = 'ברוכים הבאים למעבדה שלי! לחצו על התחנה הראשונה כדי להתחיל.';
    mood = 'curious';
  } else if (allDone) {
    line = 'סיימנו את כל התחנות! אפשר לתרגל עוד, או לראות מה יש לי בראש.';
  }

  return (
    <>
      <TopBar
        onHome={() => go({ name: 'home' })}
        homeLabel="חזרה למסך הפתיחה"
        title={
          <span className="flex items-center gap-2 flex-wrap">
            המעבדה של קוסמו
            <span className="text-sm font-bold rounded-full bg-white border-2 border-line px-2 py-0.5" data-testid="level-chip">
              {'⭐'.repeat(level)} {LEVELS_BY_ID[level].titleHe}
            </span>
          </span>
        }
      />
      <Page>
        <div className="flex flex-col gap-5" data-testid="lab-screen">
          <AlienStage mood={mood} text={line} />

          {due.length > 0 && (
            <button
              type="button"
              className="card anim-pop p-4 flex items-center gap-4 text-start bg-[#fff8dc] border-sun-dark cursor-pointer"
              onClick={() => go({ name: 'review', mode: 'due' })}
              data-testid="review-station"
            >
              <span className="text-4xl" aria-hidden>
                🧠
              </span>
              <span className="flex-1">
                <span className="block text-xl font-extrabold">משימת זיכרון: עוזרים לקוסמו להיזכר</span>
                <span className="block text-base">
                  {due.length} {due.length === 1 ? 'מילה' : 'מילים'} מהפעם הקודמת
                </span>
              </span>
              <IconArrowLeft size={28} />
            </button>
          )}

          <div className="grid sm:grid-cols-3 gap-4" data-testid="stations">
            {UNITS.map((u) => {
              const startHere = firstVisit && unitStatus(data.game, u) === 'available' && u.order === 1;
              const st = unitStatus(data.game, u);
              const idx = stepIndexOf(data.game, u);
              const prev = UNITS.find((p) => p.unlocksUnitId === u.id);
              const words = unitWordIds(u, level);
              const met = words.filter((w) => data.learning[w]?.introduced).length;
              const fresh = hasNewSteps(data.game, u);
              const total = visibleSteps(data.game, u).length;
              return (
                <button
                  key={u.id}
                  type="button"
                  data-testid={`station-${u.id}`}
                  data-status={st}
                  aria-label={`${u.titleHe} — ${st === 'locked' ? 'נעול' : st === 'completed' ? 'הושלם' : 'פתוח'}`}
                  data-start-here={startHere ? 'true' : undefined}
                  className={`card anim-fade relative text-start p-4 flex flex-col gap-3 transition ${st === 'locked' ? 'opacity-70 grayscale-[.5]' : 'hover:ring-4 hover:ring-primary/30 hover:-translate-y-1'} ${startHere ? 'ring-6 ring-sun anim-glow' : ''} cursor-pointer`}
                  style={{ borderColor: st === 'locked' ? undefined : u.accent, animationDelay: `${(u.order - 1) * 90}ms` }}
                  onClick={() => {
                    if (st === 'locked') {
                      playSfx('tryAgain');
                      setLockedMsg(`התחנה "${u.titleHe}" עוד נעולה. היא תיפתח כשנסיים את "${prev?.titleHe ?? ''}".`);
                      return;
                    }
                    go({ name: 'unit', unitId: u.id });
                  }}
                >
                  {startHere && (
                    <span className="anim-point absolute -top-5 inset-x-0 mx-auto w-fit rounded-full bg-sun border-3 border-ink px-3 py-0.5 text-lg font-extrabold shadow-[0_4px_0_#2b2350]" data-testid="start-here">
                      👇 מתחילים כאן
                    </span>
                  )}
                  <div className="flex items-end justify-center gap-1 h-[84px] rounded-2xl" style={{ background: `${u.accent}1f` }}>
                    {u.icon.map((i, k) => (
                      <ItemArt key={k} item={i} size={70} decorative />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="grid place-items-center w-9 h-9 rounded-full text-white font-extrabold border-2 border-ink" style={{ background: u.accent }}>
                      {u.order}
                    </span>
                    <span className="text-xl font-extrabold flex-1">{u.titleHe}</span>
                  </div>
                  <span className="text-base text-ink-soft">{listHe(words.map((w) => WORDS.find((x) => x.id === w)?.hebrew ?? w))}</span>
                  <span className="flex items-center gap-2 font-bold">
                    {st === 'locked' && (
                      <>
                        <IconLock size={22} /> נעול — ייפתח אחרי "{prev?.titleHe}"
                      </>
                    )}
                    {st === 'available' && (
                      <span className="rounded-full bg-sun border-2 border-ink px-3 py-0.5">
                        <IconStar size={16} className="inline -mt-1" /> פתוח! בואו נתחיל
                      </span>
                    )}
                    {st === 'in_progress' && (
                      <span>
                        בתהליך: שלב {idx + 1} מתוך {total} · {met}/{words.length} מילים
                      </span>
                    )}
                    {st === 'completed' && !fresh && (
                      <span className="text-good flex items-center gap-1">
                        <IconCheck size={22} /> הושלם! אפשר לבקר שוב
                      </span>
                    )}
                    {st === 'completed' && fresh && (
                      <span className="rounded-full bg-sun border-2 border-ink px-3 py-0.5" data-testid={`new-words-${u.id}`}>
                        ✨ יש כאן פעילויות חדשות!
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {data.game.completedUnits.length > 0 && (
            <div className="card p-3 flex flex-wrap items-center gap-2" data-testid="station-practice">
              <span className="font-extrabold text-lg">🔁 עוד תרגול בתחנה:</span>
              {UNITS.filter((u) => data.game.completedUnits.includes(u.id)).map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className="btn btn-soft !min-h-[44px] !py-1 !px-4 !text-base"
                  style={{ borderColor: u.accent }}
                  onClick={() => go({ name: 'review', mode: 'station', unitId: u.id })}
                  data-testid={`practice-${u.id}`}
                >
                  {u.titleHe}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-3 gap-3" data-testid="rewards-row">
            <button type="button" className="card reward-tile" onClick={() => go({ name: 'ship' })} data-testid="ship-btn" data-parts={shipParts(data).size}>
              <span className="reward-icon" aria-hidden>
                🚀
              </span>
              <span className="font-extrabold">החללית של קוסמו</span>
              <span className="text-sm font-bold text-ink-soft">{shipParts(data).size}/7 חלקים</span>
            </button>
            <button type="button" className="card reward-tile" onClick={() => go({ name: 'album' })} data-testid="album-btn">
              {newStickers(data).length > 0 && (
                <span className="reward-badge" data-testid="album-new" data-count={newStickers(data).length}>
                  {newStickers(data).length} חדשות!
                </span>
              )}
              <span className="reward-icon" aria-hidden>
                📒
              </span>
              <span className="font-extrabold">אלבום המדבקות</span>
              <span className="text-sm font-bold text-ink-soft">
                {stickerCounts(data).earned}/{stickerCounts(data).total} מדבקות
              </span>
            </button>
            <button type="button" className="card reward-tile" onClick={() => go({ name: 'games' })} data-testid="games-btn" data-open={gameWords(data).length >= GAMES_MIN_WORDS ? 'true' : 'false'}>
              <span className="reward-icon" aria-hidden>
                🎮
              </span>
              <span className="font-extrabold">משחקונים</span>
              <span className="text-sm font-bold text-ink-soft">{gameWords(data).length >= GAMES_MIN_WORDS ? 'זיכרון ותפיסת מילים' : `🔒 עוד ${GAMES_MIN_WORDS - gameWords(data).length} מילים`}</span>
            </button>
          </div>

          <button
            type="button"
            className={`card p-4 flex items-center gap-4 text-start cursor-pointer ${workshopOpen(data) ? 'bg-[#f2fff9] border-teal' : ''}`}
            onClick={() => go({ name: 'workshop' })}
            data-testid="workshop-card"
            data-open={workshopOpen(data) ? 'true' : 'false'}
          >
            <span className="text-4xl" aria-hidden>
              🛠️
            </span>
            <span className="flex-1">
              <span className="block text-xl font-extrabold">הסדנה של קוסמו</span>
              <span className="block text-base">
                {workshopOpen(data)
                  ? `תנו לקוסמו הוראות במילים שלימדתם אותו, ובנו איתו חללית · 🚀 ${Math.min(data.game.workshopParts.length, WORKSHOP_GOAL)}/${WORKSHOP_GOAL} חלקים`
                  : `🔒 נפתחת כשקוסמו יידע ${WORKSHOP_MIN_WORDS} מילים שלימדתם אותו (עכשיו: ${Math.min(kosmoDictionary(data).length, WORKSHOP_MIN_WORDS)})`}
              </span>
            </span>
            <IconArrowLeft size={28} />
          </button>

          <div className="flex flex-wrap gap-3 justify-center">
            <BigButton variant="soft" onClick={() => go({ name: 'mastery' })} testId="mastery-btn">
              🗺️ המפה שלי
            </BigButton>
            <BigButton variant="soft" onClick={() => go({ name: 'brain' })} testId="brain-btn">
              <IconBrain /> המוח של קוסמו
              {kosmoDictionary(data).length > 0 && (
                <span className="rounded-full bg-good-bg border-2 border-good text-good text-base px-2" data-testid="dictionary-count" data-count={kosmoDictionary(data).length}>
                  📖 {kosmoDictionary(data).length} מילים ממך
                </span>
              )}
            </BigButton>
            {practice.length > 0 && (
              <BigButton variant="soft" onClick={() => go({ name: 'review', mode: 'practice' })} testId="practice-btn">
                🔁 תרגול נוסף ({practice.length})
              </BigButton>
            )}
          </div>

          {(data.alien.abilities.length > 0 || data.game.inventory.length > 0) && (
            <div className="card p-4 flex flex-col gap-2" data-testid="inventory">
              <p className="font-extrabold">מה קוסמו השיג עד עכשיו</p>
              <div className="flex flex-wrap gap-2">
                {data.alien.abilities.map((a) => {
                  const w = WORDS.find((x) => x.teach?.ability.id === a);
                  return (
                    <span key={a} className="rounded-full bg-[#e6fbf5] border-2 border-teal px-3 py-1 font-bold">
                      ⭐ {w?.teach?.ability.labelHe}
                    </span>
                  );
                })}
                {data.game.inventory.map((r) => (
                  <span key={r} className="rounded-full bg-[#fff6d6] border-2 border-sun-dark px-3 py-1 font-bold">
                    🎁 {REWARD_LABELS[r] ?? r}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Page>
    </>
  );
}


// ------------------------------ Level ---------------------------------------

export function LevelScreen() {
  const { data, update } = useGame();
  const { go } = useNav();
  const pick = (level: Level) => {
    update((d) => ({ ...d, game: setLevel(d.game, level) }));
    go(data.game.introSeen ? { name: 'lab' } : { name: 'intro' });
  };
  return (
    <>
      <TopBar onHome={() => go({ name: 'home' })} homeLabel="חזרה למסך הפתיחה" />
      <Page>
        <div className="flex flex-col gap-5" data-testid="level-screen">
          <AlienStage mood="curious" text="לפני שמתחילים: באיזו רמה נשחק? בחרו לפי הגיל. אפשר לשנות את זה אחר כך באזור ההורים." />
          <div className="grid sm:grid-cols-3 gap-4">
            {LEVELS.map((l) => (
              <button
                key={l.level}
                type="button"
                data-testid={`level-${l.level}`}
                onClick={() => pick(l.level)}
                className={`card p-5 flex flex-col items-center gap-3 text-center cursor-pointer hover:ring-4 hover:ring-primary/30 transition-shadow ${data.game.level === l.level ? 'ring-4 ring-primary' : ''}`}
              >
                <span className="flex gap-1 text-sun-dark" aria-hidden>
                  {Array.from({ length: l.stars }).map((_, k) => (
                    <IconStar key={k} size={34} />
                  ))}
                </span>
                <span className="text-2xl font-extrabold">{l.titleHe}</span>
                <span className="rounded-full bg-lab border-2 border-line px-3 py-1 font-bold">{l.agesHe}</span>
                <span className="text-base">{l.descriptionHe}</span>
              </button>
            ))}
          </div>
        </div>
      </Page>
    </>
  );
}
