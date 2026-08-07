'use client';

import { useCallback, useSyncExternalStore } from 'react';

/**
 * Custom hook listening to CSS media query matches.
 * Uses useSyncExternalStore for hydration-safe SSR execution.
 *
 * @param query - Media query string (e.g. '(min-width: 768px)')
 * @returns boolean indicating if the query currently matches
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (callback: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', callback);
      return () => media.removeEventListener('change', callback);
    },
    [query]
  );

  const getSnapshot = () => window.matchMedia(query).matches;
  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
