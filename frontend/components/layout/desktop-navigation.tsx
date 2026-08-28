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
      className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[#070b18]/80 p-1.5 rounded-full border border-white/[0.1] shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] backdrop-blur-2xl ring-1 ring-inset ring-white/[0.06]"
    >
      {items.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'relative px-2.5 xl:px-3 py-1.5 text-xs font-semibold transition-all duration-200 rounded-full focus-ring z-10 select-none whitespace-nowrap',
              isActive
                ? 'text-white font-bold'
                : 'text-slate-400 hover:text-white hover:bg-white/[0.07]'
            )}
          >
            {item.label}
            {isActive && (
              <motion.div
                layoutId="desktop-nav-active"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 shadow-md shadow-blue-500/30 -z-10 border border-white/20"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
