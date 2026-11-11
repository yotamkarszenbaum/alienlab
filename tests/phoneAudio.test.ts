import { afterEach, describe, expect, it, vi } from 'vitest';

// A fake speech engine that behaves like a phone browser:
// - iOS: speak() is ignored until it has once been called inside a tap;
// - Chrome: before the first tap, speak() fails with "not-allowed".
type Utt = { text: string; lang?: string; volume?: number; voice?: unknown; onstart?: () => void; onend?: () => void; onerror?: (e: { error: string }) => void };

function fakePhone(kind: 'ios' | 'chrome', voices = [{ lang: 'he-IL', name: 'Carmit', localService: true }, { lang: 'en-US', name: 'Samantha', localService: true }]) {
  const spoken: string[] = [];
  let inTap = false;
  let unlocked = false;
  let activated = false;
  const synth = {
    speaking: false,
    paused: false,
    getVoices: () => voices,
    addEventListener: () => {},
    cancel: () => {},
    resume: () => {},
    speak: (u: Utt) => {
      if (kind === 'ios') {
        if (inTap) unlocked = true;
        if (!unlocked) return; // silently ignored, like Safari
      } else if (!activated) {
        setTimeout(() => u.onerror?.({ error: 'not-allowed' }), 5);
        return;
      }
      setTimeout(() => {
        if (u.volume !== 0) spoken.push(u.text);
        u.onstart?.();
        setTimeout(() => u.onend?.(), 5);
      }, 5);
    },
  };
  const g = globalThis as Record<string, unknown>;
  g.window = { speechSynthesis: synth };
  Object.defineProperty(globalThis, 'navigator', { value: { userActivation: { get hasBeenActive() { return activated; } } }, configurable: true, writable: true });
  g.SpeechSynthesisUtterance = class {
    text: string;
    constructor(t: string) {
      this.text = t;
    }
  };
  return {
    spoken,
    /** what a real tap does: the page's tap listener runs inside it */
    tap: (inside: () => void) => {
      activated = true;
      inTap = true;
      inside();
      inTap = false;
    },
  };
}

const realNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator');

afterEach(() => {
  vi.useRealTimers();
  vi.resetModules();
  const g = globalThis as Record<string, unknown>;
  delete g.window;
  if (realNavigator) Object.defineProperty(globalThis, 'navigator', realNavigator);
  delete g.SpeechSynthesisUtterance;
});

describe('voice on phones', () => {
  it('iPhone: after one tap, lines spoken later (not inside the tap) are heard', async () => {
    const phone = fakePhone('ios');
    const sp = await import('../src/audio/speech');
    sp.initSpeech();
    // before any tap: nothing is attempted, and the voice is not declared missing
    expect(await sp.speakMixed('שלום! אני קוסמו.')).toBe(false);
    expect(sp.getSpeechStatus('he')).not.toBe('unavailable');
    phone.tap(() => sp.unlockSpeech());
    expect(await sp.speakMixed('ברוכים הבאים למעבדה שלי!')).toBe(true);
    expect(await sp.speak('APPLE', 'en')).toBe(true);
    expect(phone.spoken).toEqual(['ברוכים הבאים למעבדה שלי!', 'APPLE']);
  });

  it('iPhone without the tap listener stays silent (the bug this fixes)', async () => {
    vi.useFakeTimers();
    const phone = fakePhone('ios');
    const sp = await import('../src/audio/speech');
    sp.initSpeech();
    phone.tap(() => {}); // a tap that does not touch the speech engine
    const p = sp.speak('APPLE', 'en');
    await vi.advanceTimersByTimeAsync(6000);
    expect(await p).toBe(false);
    expect(phone.spoken).toEqual([]);
    // silence with a voice installed must not hide the speaker buttons for good
    expect(sp.getSpeechStatus('en')).not.toBe('unavailable');
  });

  it('Chrome/Android: a line attempted before the first tap does not switch the voice off', async () => {
    const phone = fakePhone('chrome');
    const sp = await import('../src/audio/speech');
    sp.initSpeech();
    expect(await sp.speakMixed('שלום! אני קוסמו.')).toBe(false); // skipped: no tap yet
    phone.tap(() => sp.unlockSpeech());
    expect(await sp.speakMixed('ברוכים הבאים!')).toBe(true);
    expect(sp.getSpeechStatus('he')).toBe('ok');
    expect(phone.spoken).toContain('ברוכים הבאים!');
  });

  it('a device with no voice for a language still reports it as missing', async () => {
    vi.useFakeTimers();
    const phone = fakePhone('chrome', [{ lang: 'en-US', name: 'Samantha', localService: true }]);
    const sp = await import('../src/audio/speech');
    sp.initSpeech();
    phone.tap(() => sp.unlockSpeech());
    const p = sp.speak('שלום', 'he');
    await vi.advanceTimersByTimeAsync(6000);
    expect(await p).toBe(false);
    expect(sp.getSpeechStatus('he')).toBe('unavailable');
  });
});
