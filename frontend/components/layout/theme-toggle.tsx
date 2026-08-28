'use client';

import React, { useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';

const subscribe = (callback: () => void) => {
  const timer = setTimeout(callback, 0);
  return () => clearTimeout(timer);
};

export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();
  const isMounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

  if (!isMounted) {
    return (
      <div className="h-9 w-9 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center">
        <div className="h-4 w-4 rounded-full bg-[var(--muted)]/40 animate-pulse" />
      </div>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      className="relative h-9 w-9 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-sm hover:bg-[var(--muted-background)] hover:border-[var(--primary)]/40 transition-all focus-ring shrink-0 flex items-center justify-center overflow-hidden cursor-pointer"
    >
      <motion.div
        initial={false}
        animate={{
          scale: isDark ? 0 : 1,
          rotate: isDark ? -90 : 0,
          opacity: isDark ? 0 : 1,
        }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Sun className="h-4 w-4 text-amber-500" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{
          scale: isDark ? 1 : 0,
          rotate: isDark ? 0 : 90,
          opacity: isDark ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <Moon className="h-4 w-4 text-blue-400" />
      </motion.div>
    </button>
  );
}
