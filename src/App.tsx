import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GameProvider } from './state/GameContext';
import { NavCtx, parentOf, type Screen } from './state/nav';
import { ErrorBoundary } from './components/ui';
import { HomeScreen, IntroScreen, LabScreen, LevelScreen } from './screens/HomeScreens';
import { UnitScreen } from './screens/UnitScreen';
import { ReviewScreen } from './screens/ReviewScreen';
import { BrainScreen } from './screens/BrainScreen';
import { WorkshopScreen } from './screens/WorkshopScreen';
import { MasteryScreen } from './screens/MasteryScreen';
import { ParentsScreen } from './screens/ParentsScreen';
import { AlbumScreen, ShipScreen } from './screens/RewardScreens';
import { GamesScreen } from './screens/GamesScreen';
import { initSpeech, stopSpeech } from './audio/speech';
import { CelebrationLayer } from './components/Celebrate';
import { SceneBackdrop, sceneFor } from './components/Scenes';
import { installAudioUnlock } from './audio/unlock';
import { ArtDefs } from './components/ArtDefs';

function Shell() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' });
  const current = useRef(screen);
  current.current = screen;

  const go = useCallback((s: Screen) => {
    stopSpeech();
    try {
      window.history.pushState({ alienlab: true }, '');
    } catch {
      /* sandboxed frames may block history */
    }
    setScreen(s);
    window.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    installAudioUnlock();
    initSpeech();
    try {
      window.history.replaceState({ alienlab: true }, '');
    } catch {
      /* ignore */
    }
    // Browser "back" always lands on a safe screen (lab / home), never mid-step.
    const onPop = () => {
      const parent = parentOf(current.current);
      if (parent) {
        stopSpeech();
        setScreen(parent);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const nav = useMemo(() => ({ screen, go }), [screen, go]);
  const key = screen.name + ('unitId' in screen ? screen.unitId ?? '' : '') + ('mode' in screen ? screen.mode : '') + ('game' in screen ? screen.game ?? '' : '');

  let body;
  switch (screen.name) {
    case 'home':
      body = <HomeScreen />;
      break;
    case 'intro':
      body = <IntroScreen />;
      break;
    case 'level':
      body = <LevelScreen />;
      break;
    case 'lab':
      body = <LabScreen message={screen.message} />;
      break;
    case 'unit':
      body = <UnitScreen key={screen.unitId} unitId={screen.unitId} />;
      break;
    case 'review':
      body = <ReviewScreen key={screen.mode + (screen.unitId ?? '')} mode={screen.mode} unitId={screen.unitId} />;
      break;
    case 'brain':
      body = <BrainScreen />;
      break;
    case 'workshop':
      body = <WorkshopScreen />;
      break;
    case 'mastery':
      body = <MasteryScreen />;
      break;
    case 'ship':
      body = <ShipScreen />;
      break;
    case 'album':
      body = <AlbumScreen />;
      break;
    case 'games':
      body = <GamesScreen key={screen.game ?? 'menu'} game={screen.game} />;
      break;
    case 'parents':
      body = <ParentsScreen />;
      break;
  }

  return (
    <NavCtx.Provider value={nav}>
      <ArtDefs />
      <ErrorBoundary resetKey={key} onReset={() => setScreen({ name: 'lab' })}>
        {screen.name !== 'parents' && <SceneBackdrop scene={sceneFor('unitId' in screen ? screen.unitId : undefined)} />}
        <div key={key} className="app-layer screen-in min-h-dvh" data-screen={screen.name}>
          {body}
        </div>
        <CelebrationLayer />
      </ErrorBoundary>
    </NavCtx.Provider>
  );
}

export default function App() {
  return (
    <GameProvider>
      <Shell />
    </GameProvider>
  );
}
