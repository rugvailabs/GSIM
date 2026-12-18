// Shared contract between IntroOverlay and Hero so the homepage hero's
// entrance can wait for the intro to hand off — decoupled via sessionStorage
// + a window event rather than prop-drilling through a server-component page.
const SESSION_KEY = 'gsim-intro-played';
const EVENT_NAME = 'gsim:intro-done';

export function hasIntroPlayed(): boolean {
  if (typeof window === 'undefined') return false;
  return window.sessionStorage.getItem(SESSION_KEY) === '1';
}

export function markIntroPlayed(): void {
  if (typeof window === 'undefined') return;
  window.sessionStorage.setItem(SESSION_KEY, '1');
}

export function dispatchIntroDone(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new Event(EVENT_NAME));
}

/** Registers a one-time listener; returns an unsubscribe function. */
export function onIntroDone(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(EVENT_NAME, callback, {once: true});
  return () => window.removeEventListener(EVENT_NAME, callback);
}
