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
      className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[#080b1f]/70 p-1.5 rounded-full border border-white/[0.12] shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] backdrop-blur-3xl ring-1 ring-inset ring-white/[0.08]"
    >
      {items.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'relative px-3 xl:px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 rounded-full focus-ring z-10 select-none whitespace-nowrap',
              isActive
                ? 'text-[#050816] font-bold'
                : 'text-slate-300 hover:text-white hover:bg-white/[0.08]'
            )}
          >
            {item.label}
            {isActive && (
              <motion.div
                layoutId="desktop-nav-active"
                className="absolute inset-0 rounded-full bg-white shadow-[0_0_20px_rgba(255,255,255,0.4)] -z-10 border border-white"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
