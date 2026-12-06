// Two short "sounds" steps, one per age:
//
// SoundsStep (level 1, ages 6–7): listening only. Kosmo says a word and the
//   child finds the picture that rhymes with it, or starts with the same sound.
//   Every picture has its own listen button, so no reading is needed. This is
//   the phonological-awareness stage that comes before letters.
//
// PhonicsStep (levels 2–3): the word is written with a gap and spoken; the
//   child picks the missing letters. Level 2 practises word families (_AT:
//   CAT, HAT, BAT) and short vowels (P_N); level 3 letter pairs (SH, CH, EE, AI).
//
// Neither step is recorded per word: they practise sounds and letters, not
// the meaning of words.
import { useEffect, useMemo, useState } from 'react';
import type { ItemSpec, PhonicsRoundDef, SoundRoundDef } from '../../engine/types';
import type { ChoiceOption } from '../../engine/tasks';
import { getWord, WORDS_BY_ID } from '../../content/words';
import { useGame } from '../../state/GameContext';
import { inRange } from '../../content/levels';
import { levelOfGame } from '../../engine/gameProgress';
import { speak } from '../../audio/speech';
import { playSfx } from '../../audio/sfx';
import { AlienStage, BigButton, EnglishWord, OptionCard, SpeakButton, TaskLine, type OptionState } from '../../components/ui';
import { ItemArt } from '../../components/ItemArt';
import type { AlienMood } from '../../components/Alien';

function shuffled<T>(xs: T[], seed: string): T[] {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) | 0;
  const out = [...xs];
  for (let i = out.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) | 0;
    const j = Math.abs(h) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const pictureOf = (wordId: string): ItemSpec => getWord(wordId).positiveExamples[0];

// ------------------------------ level 1: sounds -----------------------------

export function SoundsStep({ stepId, rounds, onDone }: { stepId: string; rounds: SoundRoundDef[]; onDone: () => void }) {
  const [i, setI] = useState(0);
  const r = rounds[i];
  const last = i + 1 >= rounds.length;
  return (
    <div className="flex flex-col gap-2" data-testid="sounds-step" data-round={i}>
      <p className="text-center font-bold text-ink-soft" aria-live="polite">
        👂 משחק צלילים — סיבוב {i + 1} מתוך {rounds.length}
      </p>
      <SoundRound key={`${stepId}:${r.id}`} round={r} roundKey={`${stepId}:${r.id}`} last={last} onNext={() => (last ? onDone() : setI(i + 1))} />
    </div>
  );
}

function SoundRound({ round, roundKey, last, onNext }: { round: SoundRoundDef; roundKey: string; last: boolean; onNext: () => void }) {
  const ref = getWord(round.ref);
  const ans = getWord(round.answer);
  const options: ChoiceOption[] = useMemo(
    () =>
      shuffled([round.answer, ...round.others], roundKey).map((id) => ({
        key: id,
        wordId: id,
        item: pictureOf(id),
        correct: id === round.answer,
        labelHe: getWord(id).hebrew,
        similarity: 0,
      })),
    [round, roundKey],
  );
  const rhyme = round.kind === 'rhyme';
  const ask = rhyme ? `מה נשמע כמו ${ref.english}? הקשיבו לכל תמונה ולחצו על מה שמתחרז.` : `מה מתחיל באותו צליל כמו ${ref.english}? הקשיבו לכל תמונה ולחצו.`;
  const [line, setLine] = useState(ask);
  const [mood, setMood] = useState<AlienMood>('curious');
  const [wrong, setWrong] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => void speak(ref.english, 'en'), 900);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const why = rhyme
    ? `${ref.english} ו-${ans.english} נגמרות באותו צליל: ${ending(ref.english)}.`
    : `${ref.english} ו-${ans.english} מתחילות באותו צליל.`;

  function choose(o: ChoiceOption) {
    if (done || wrong.includes(o.key)) return;
    if (o.correct) {
      setDone(true);
      setMood('happy');
      setLine(`נכון! ${why}`);
      playSfx('correct');
      void speak(`${ref.english}... ${ans.english}!`, 'en');
      return;
    }
    playSfx('tryAgain');
    setWrong([...wrong, o.key]);
    setMood('thinking');
    const w = getWord(o.wordId!);
    setLine(`${w.english} לא ${rhyme ? 'נשמע כמו' : 'מתחיל כמו'} ${ref.english}. הקשיבו שוב ונסו תמונה אחרת.`);
    void speak(`${ref.english}... ${w.english}`, 'en');
  }

  const stateOf = (o: ChoiceOption): OptionState => (done && o.correct ? 'correct' : wrong.includes(o.key) ? 'wrong' : 'idle');

  return (
    <div className="flex flex-col gap-4" data-testid="sound-round" data-kind={round.kind}>
      <AlienStage mood={mood} text={line} />
      <div className="card px-4 py-4 flex flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <ItemArt item={pictureOf(round.ref)} size="clamp(96px, 24vw, 140px)" decorative />
          <EnglishWord text={ref.english} size="lg" />
          <SpeakButton text={ref.english} sayHe={ref.sayItHe} size="lg" testId="sound-ref-speak" />
        </div>
        {!done && <TaskLine icon="👂">{rhyme ? `מה נשמע כמו ${ref.english}?` : `מה מתחיל כמו ${ref.english}?`}</TaskLine>}
      </div>
      <div className="grid grid-cols-3 gap-3 sm:gap-4" data-testid="options">
        {options.map((o) => (
          <div key={o.key} className="flex flex-col items-stretch gap-2 min-w-0">
            <OptionCard option={o} state={stateOf(o)} onClick={() => choose(o)} disabled={done} />
            <div className="flex justify-center">
              <SpeakButton text={getWord(o.wordId!).english} size="sm" label={`השמעה: ${getWord(o.wordId!).english}`} />
            </div>
          </div>
        ))}
      </div>
      {done && (
        <div className="flex justify-center">
          <BigButton onClick={onNext} testId="next-btn">
            {last ? 'המשך' : 'לסיבוב הבא'}
          </BigButton>
        </div>
      )}
    </div>
  );
}

/** "-AT", "-OG", "-OX": the rhyming end of a short word (for the explanation). */
export function ending(en: string): string {
  const w = en.toUpperCase();
  const m = w.match(/[AEIOU]+[^AEIOU]*$/);
  return `-${m ? m[0] : w.slice(-2)}`;
}

// ---------------------------- levels 2–3: letters ---------------------------

export function PhonicsStep({ stepId, rounds, onDone }: { stepId: string; rounds: PhonicsRoundDef[]; onDone: () => void }) {
  const { data } = useGame();
  const level = levelOfGame(data.game);
  const visible = rounds.filter((r) => inRange(r.minLevel, r.maxLevel, level));
  const [i, setI] = useState(0);
  const r = visible[i];
  const last = i + 1 >= visible.length;
  useEffect(() => {
    if (!r) onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!r) return null;
  return (
    <div className="flex flex-col gap-2" data-testid="phonics-step" data-round={i}>
      <p className="text-center font-bold text-ink-soft" aria-live="polite">
        🔤 אותיות וצלילים — סיבוב {i + 1} מתוך {visible.length}
      </p>
      <PhonicsRound key={`${stepId}:${r.id}`} round={r} roundKey={`${stepId}:${r.id}`} last={last} onNext={() => (last ? onDone() : setI(i + 1))} />
    </div>
  );
}

function PhonicsRound({ round, roundKey, last, onNext }: { round: PhonicsRoundDef; roundKey: string; last: boolean; onNext: () => void }) {
  const [start, len] = round.gap;
  const answer = round.word.slice(start, start + len);
  const options = useMemo(() => shuffled(round.options, roundKey), [round, roundKey]);
  const w = round.wordId ? WORDS_BY_ID[round.wordId] : undefined;
  const he = w?.hebrew ?? round.he ?? '';
  const where = start === 0 ? 'בהתחלה' : start + len === round.word.length ? 'בסוף' : 'באמצע';
  const ask = len > 1 ? `הקשיבו ל-${round.word}. אילו אותיות חסרות ${where}?` : `הקשיבו ל-${round.word}. איזו אות חסרה ${where}?`;
  const [line, setLine] = useState(ask);
  const [mood, setMood] = useState<AlienMood>('curious');
  const [wrong, setWrong] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => void speak(round.word, 'en'), 900);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function choose(opt: string) {
    if (done || wrong.includes(opt)) return;
    if (opt === answer) {
      setDone(true);
      setMood('happy');
      playSfx('correct');
      const fam = round.family && round.family.length > 1 ? ` ועוד מילים מאותה משפחה: ${round.family.join(' · ')}.` : '';
      setLine(`נכון! ${round.word}${he ? ` = ${he}` : ''}.${fam}`);
      void speak(round.family && round.family.length > 1 ? round.family.join('... ') : round.word, 'en');
      return;
    }
    playSfx('tryAgain');
    setWrong([...wrong, opt]);
    setMood('thinking');
    const made = round.word.slice(0, start) + opt + round.word.slice(start + len);
    setLine(`עם ${opt} יוצא ${made}, וזה לא מה שקוסמו אמר. הקשיבו שוב: ${round.word}.`);
    void speak(round.word, 'en');
  }

  const letters = round.word.split('');
  return (
    <div className="flex flex-col gap-4" data-testid="phonics-round" data-word={round.word}>
      <AlienStage mood={mood} text={line} />
      <div className="card px-4 py-4 flex flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-4 flex-wrap justify-center">
          {w && <ItemArt item={w.positiveExamples[0]} size="clamp(90px, 22vw, 130px)" decorative />}
          <bdi dir="ltr" lang="en" className="phonics-word" data-testid="phonics-word">
            {letters.map((ch, k) => {
              const inGap = k >= start && k < start + len;
              return (
                <span key={k} className={`phonics-letter ${inGap ? (done ? 'is-filled anim-pop' : 'is-gap') : ''}`}>
                  {inGap && !done ? '_' : ch}
                </span>
              );
            })}
          </bdi>
          <SpeakButton text={round.word} sayHe={w?.sayItHe} size="lg" testId="phonics-speak" />
        </div>
        {!done && <TaskLine icon="👂">{len > 1 ? 'בחרו את האותיות החסרות' : 'בחרו את האות החסרה'}</TaskLine>}
      </div>
      <div className="flex justify-center gap-3 sm:gap-4 flex-wrap" data-testid="options">
        {options.map((opt) => {
          const st = done && opt === answer ? 'is-correct anim-pop' : wrong.includes(opt) ? 'is-wrong anim-shake' : '';
          return (
            <button
              key={opt}
              type="button"
              className={`letter-tile ${st}`}
              onClick={() => choose(opt)}
              disabled={done || wrong.includes(opt)}
              data-testid="phonics-option"
              data-correct={opt === answer ? 'true' : 'false'}
              aria-label={`האותיות ${opt.split('').join(' ')}`}
            >
              <bdi dir="ltr" lang="en">
                {opt}
              </bdi>
            </button>
          );
        })}
      </div>
      {done && (
        <div className="flex justify-center">
          <BigButton onClick={onNext} testId="next-btn">
            {last ? 'המשך' : 'לסיבוב הבא'}
          </BigButton>
        </div>
      )}
    </div>
  );
}
