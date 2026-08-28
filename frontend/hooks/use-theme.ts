'use client';

/**
 * Custom hook with permanent dark-mode configuration.
 */
export function useTheme() {
  return {
    theme: 'dark',
    setTheme: () => {},
    resolvedTheme: 'dark',
    systemTheme: 'dark',
    isDark: true,
    toggleTheme: () => {},
  };
}
