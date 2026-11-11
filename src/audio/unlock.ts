// Phones (iPhone, iPad, Android) only allow sound that a tap started. This
// listener runs at the very start of every tap, before the game handles it,
// and wakes up both the speech engine and Web Audio from inside the tap.
import { unlockSfx } from './sfx';
import { unlockSpeech } from './speech';

let installed = false;

export function installAudioUnlock() {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  const onTap = () => {
    unlockSfx();
    unlockSpeech();
  };
  // touchend/click/pointerup/keydown count as a user gesture on every browser
  // (touchstart and pointerdown do not on iOS). Kept for the whole session:
  // iOS can suspend audio again after a phone call or a locked screen.
  for (const type of ['pointerup', 'touchend', 'click', 'keydown']) {
    window.addEventListener(type, onTap, { capture: true, passive: true });
  }
}
