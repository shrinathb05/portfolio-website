'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, Layers } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from './theme-toggle';
import { DesktopNavigation, NavItem } from './desktop-navigation';
import { MobileNavigation } from './mobile-navigation';

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Skills', href: '/skills' },
  { label: 'Projects', href: '/projects' },
  { label: 'Problems', href: '/problems' },
  { label: 'Blog', href: '/blog' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

export interface ResponsiveHeaderProps {
  navItems?: NavItem[];
}

export function ResponsiveHeader({
  navItems = DEFAULT_NAV_ITEMS,
}: ResponsiveHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[1200] w-full border-b border-[var(--border)]/60 glass-effect transition-colors duration-200 shadow-lg shadow-black/5">
      <Container size="xl" className="h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus-ring rounded-xl p-1"
        >
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] text-white flex items-center justify-center font-bold shadow-lg shadow-[var(--primary)]/30 transition-transform group-hover:scale-105 group-hover:rotate-3">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-base tracking-tight text-[var(--text)] leading-tight group-hover:text-[var(--primary)] transition-colors">
              Shrinath Bhosale
            </span>
            <span className="text-[10px] text-[var(--accent)] font-bold tracking-wider uppercase">
              Release Engineer & DevOps
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <DesktopNavigation items={navItems} />

        {/* Action Controls & Mobile Trigger */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(true)}
            aria-label="Open mobile menu"
            className="md:hidden text-[var(--text)]"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </Container>

      {/* Mobile Drawer Navigation */}
      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={navItems}
      />
    </header>
  );
}
