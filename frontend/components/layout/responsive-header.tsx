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
    <header className="sticky top-0 z-[1200] w-full border-b border-[var(--border)] glass-effect transition-colors duration-200">
      <Container size="xl" className="h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus-ring rounded-lg p-1"
        >
          <div className="h-9 w-9 rounded-xl bg-[var(--primary)] text-white flex items-center justify-center font-bold shadow-md shadow-[var(--primary)]/20 transition-transform group-hover:scale-105">
            <Layers className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-tight text-[var(--text)] leading-tight">
              Shrinath Bhosale
            </span>
            <span className="text-[10px] text-[var(--muted)] font-medium tracking-wider uppercase">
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
            className="md:hidden"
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
