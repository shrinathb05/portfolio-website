'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, Terminal } from 'lucide-react';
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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // Check initial scroll offset
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-[1200] w-full transition-all duration-300 ${
        isScrolled
          ? 'py-2.5 bg-[var(--surface)]/90 backdrop-blur-xl border-b border-[var(--border)] shadow-lg shadow-black/10'
          : 'py-4 bg-[var(--background)]/60 backdrop-blur-md border-b border-[var(--border)]/50'
      }`}
    >
      <Container size="xl" className="flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus-ring rounded-xl p-1 shrink-0"
        >
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] text-white flex items-center justify-center font-bold shadow-md shadow-[var(--primary)]/20 transition-transform group-hover:scale-105">
            <Terminal className="h-4 w-4 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm tracking-tight text-[var(--text)] leading-tight group-hover:text-[var(--primary)] transition-colors">
                Shrinath Bhosale
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)] animate-pulse" />
            </div>
            <span className="text-[10px] text-[var(--primary)] font-mono font-semibold tracking-wider uppercase">
              Release Engineer & DevOps
            </span>
          </div>
        </Link>

        {/* AccessGrid Inspired Desktop Navigation */}
        <DesktopNavigation items={navItems} />

        {/* Action Controls & Mobile Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(true)}
            aria-label="Open mobile menu"
            className="lg:hidden text-[var(--text)]"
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
