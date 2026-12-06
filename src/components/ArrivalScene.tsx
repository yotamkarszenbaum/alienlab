// The first time the child enters a station, Kosmo's ship lands in that world
// and something small happens there (the animals run off, the picnic tips
// over...). It gives each station a reason to play, takes about 4 seconds, and
// can be left at any moment with "יוצאים לדרך!".
import { useEffect, type CSSProperties } from 'react';
import { Alien } from './Alien';
import { ItemArt } from './ItemArt';
import { BigButton, SpeechBubble } from './ui';
import { Rocket } from './GalaxyMap';
import { speakMixed, stopSpeech, useSpeaking, useSpeechStatus } from '../audio/speech';
import { playSfx } from '../audio/sfx';
import { useGame } from '../state/GameContext';
import type { UnitDef } from '../engine/types';

type ArrivalEvent = 'peek' | 'splash' | 'shake' | 'scatter' | 'fall' | 'blow' | 'bounce';

export const ARRIVALS: Record<string, { line: string; event: ArrivalEvent }> = {
  earth: { line: 'נחתנו בכדור הארץ! יש פה המון דברים, ואין לי מושג איך קוראים להם. תלמדו אותי?', event: 'peek' },
  colors: { line: 'וואו, סטודיו של צבעים! אבל כל הצבעים התערבבו לי בראש... בואו נסדר אותם יחד.', event: 'splash' },
  lab: { line: 'חזרנו למעבדה, אבל הדלת נתקעה! אם נלמד את המילים הנכונות, נוכל לפתוח אותה.', event: 'shake' },
  animals: { line: 'גן חיות! אוי, החיות ברחו מהכלובים. בואו נלמד איך קוראים להן, ונקרא להן לחזור.', event: 'scatter' },
  food: { line: 'איזה ריח טוב! אבל סל הפיקניק התהפך והאוכל התפזר. בואו נאסוף אותו.', event: 'fall' },
  clothes: { line: 'רוח חזקה העיפה את הבגדים מהחבל! בואו נמצא אותם לפני שיתחיל לרדת גשם.', event: 'blow' },
  school: { line: 'צלצול! השיעור מתחיל, ואני לא יודע איך קוראים לשום דבר בכיתה. תלמדו אותי?', event: 'bounce' },
  toys: { line: 'חנות צעצועים! אוי, נפל לי המדף וכל הצעצועים התפזרו. בואו נחזיר אותם למקום.', event: 'fall' },
  body: { line: 'פגשתי רובוט חדש! הוא רוצה לדעת איך קוראים לכל החלקים בגוף. נעזור לו?', event: 'peek' },
  house: { line: 'הגענו הביתה! אבל הכל הפוך פה. בואו נלמד איך קוראים לדברים בבית, ונסדר אותם.', event: 'shake' },
};

const LAND_MS = 1300;

export function ArrivalScene({ unit, onDone }: { unit: UnitDef; onDone: () => void }) {
  const { data } = useGame();
  const heStatus = useSpeechStatus('he');
  const speaking = useSpeaking();
  const a = ARRIVALS[unit.id] ?? { line: `נחתנו בתחנה "${unit.titleHe}"! בואו נתחיל.`, event: 'bounce' as ArrivalEvent };
  const quick = data.settings.reducedMotion;

  useEffect(() => {
    const t1 = window.setTimeout(() => playSfx('land'), quick ? 0 : LAND_MS - 300);
    const t2 = window.setTimeout(() => {
      if (data.settings.readAloudHe && heStatus !== 'unavailable') void speakMixed(a.line);
    }, quick ? 250 : LAND_MS + 500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="arrival flex flex-col gap-4" data-testid="arrival-scene" data-event={a.event} data-unit={unit.id}>
      <div className="arrival-bubble">
        <SpeechBubble text={a.line} testId="arrival-line" />
      </div>
      <div className="arrival-stage" style={{ '--accent': unit.accent } as CSSProperties} aria-hidden>
        <div className="arrival-glow" />
        <div className="arrival-ship">
          <Rocket flying />
        </div>
        <div className="arrival-puff" />
        <div className="arrival-kosmo">
          <Alien mood="discovery" talking={speaking} size={150} />
        </div>
        <div className={`arrival-items arrival--${a.event}`}>
          {unit.icon.slice(0, 3).map((it, i) => (
            <span key={i} className="arrival-item" style={{ '--i': i } as CSSProperties}>
              <ItemArt item={it} size="100%" decorative />
            </span>
          ))}
        </div>
      </div>
      <div className="flex justify-center">
        <BigButton
          onClick={() => {
            stopSpeech();
            onDone();
          }}
          testId="arrival-go"
        >
          יוצאים לדרך! 🚀
        </BigButton>
      </div>
    </div>
  );
}
