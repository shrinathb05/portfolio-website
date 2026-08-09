'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface NavItem {
  label: string;
  href: string;
}

export interface DesktopNavigationProps {
  items: NavItem[];
}

export function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main Navigation"
      className="hidden lg:flex items-center gap-0.5 bg-[var(--surface-elevated)]/90 p-1.5 rounded-full border border-[var(--border)] shadow-md backdrop-blur-xl"
    >
      {items.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'relative px-3 py-1.5 text-xs font-semibold transition-all duration-200 rounded-full focus-ring z-10 select-none',
              isActive
                ? 'text-white font-extrabold'
                : 'text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--surface)]/50'
            )}
          >
            {item.label}
            {isActive && (
              <motion.div
                layoutId="desktop-nav-active"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] shadow-sm shadow-[var(--primary)]/30 -z-10"
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
