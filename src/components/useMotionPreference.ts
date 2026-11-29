'use client';

import { useSyncExternalStore } from 'react';

function subscribe(onChange: () => void) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  preference.addEventListener('change', onChange);
  document.addEventListener('visibilitychange', onChange);
  return () => {
    preference.removeEventListener('change', onChange);
    document.removeEventListener('visibilitychange', onChange);
  };
}

function getSnapshot() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return reduced ? 'reduced' : document.hidden ? 'hidden' : 'running';
}

export function useMotionPreference() {
  return useSyncExternalStore(subscribe, getSnapshot, () => 'reduced' as const);
}
