'use client';

import { useTheme as useNextTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function useTheme() {
  const { theme, setTheme } = useNextTheme();

  return {
    theme: 'dark',
    setTheme,
    resolvedTheme: 'dark',
    isDark: true,
    toggleTheme: () => {},
    mounted: true,
  };
}
