'use client';

import {useSyncExternalStore} from 'react';

// Static value, never changes post-mount — subscribe is a no-op. Using
// useSyncExternalStore (rather than useEffect+useState) for the classic
// "different value on server vs. client" problem avoids a lint-flagged
// setState-in-effect while still being hydration-safe.
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function CurrentYear() {
  const isClient = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  return <>{isClient ? new Date().getFullYear() : ''}</>;
}
