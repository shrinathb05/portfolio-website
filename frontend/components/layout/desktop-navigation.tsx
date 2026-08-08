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
    <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-1 bg-[var(--surface)]/80 p-1.5 rounded-full border border-[var(--border)] shadow-md">
      {items.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'relative px-4 py-1.5 text-xs font-semibold transition-colors rounded-full focus-ring z-10',
              isActive
                ? 'text-white font-bold'
                : 'text-[var(--muted)] hover:text-[var(--text)]'
            )}
          >
            {item.label}
            {isActive && (
              <motion.div
                layoutId="desktop-nav-active"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] shadow-md shadow-[var(--primary)]/30 -z-10"
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
