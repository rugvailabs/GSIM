import {useSyncExternalStore} from 'react';

// Static after mount — subscribe is a no-op, matching the useSyncExternalStore
// "client-only value" pattern (see usePrefersReducedMotion) so the server and
// first client render agree (false) without tripping React's set-state-in-effect
// lint rule, and the real result lands on the next render post-hydration.
const subscribe = () => () => {};

function detectWebgl() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

function getServerSnapshot() {
  return false;
}

export function useWebglSupport() {
  return useSyncExternalStore(subscribe, detectWebgl, getServerSnapshot);
}
