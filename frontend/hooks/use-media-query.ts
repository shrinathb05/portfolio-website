'use client';

import { useState, useEffect } from 'react';

/**
 * Custom hook listening to CSS media query matches.
 * Hydration-safe execution that defaults to false on SSR and updates post-mount.
 *
 * @param query - Media query string (e.g. '(min-width: 768px)')
 * @returns boolean indicating if the query currently matches
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const media = window.matchMedia(query);
    queueMicrotask(() => {
      setMatches(media.matches);
    });

    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener('change', listener);

    return () => media.removeEventListener('change', listener);
  }, [query]);

  return matches;
}
