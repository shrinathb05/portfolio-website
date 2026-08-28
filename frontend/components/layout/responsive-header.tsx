'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, Terminal, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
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
          ? 'py-2.5 bg-[#050816]/85 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.45)]'
          : 'py-4 bg-[#050816]/40 backdrop-blur-xl border-b border-white/[0.05]'
      }`}
    >
      <Container size="xl" className="relative flex items-center justify-between gap-4">
        {/* Brand Logo (Left) */}
        <div className="flex items-center shrink-0">
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus-ring rounded-xl p-1 shrink-0"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-500/25 border border-white/20 transition-transform group-hover:scale-105">
              <Terminal className="h-4 w-4 text-white" />
            </div>
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xs sm:text-sm tracking-tight text-[var(--text)] leading-tight group-hover:text-blue-400 transition-colors truncate">
                  Shrinath Bhosale
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)] shrink-0" />
              </div>
              <span className="text-[9px] sm:text-[10px] text-blue-400 font-mono font-semibold tracking-wider uppercase truncate">
                Release Engineer & DevOps
              </span>
            </div>
          </Link>
        </div>

        {/* AccessGrid Inspired Desktop Navigation (Centered) */}
        <div className="hidden lg:flex items-center justify-center flex-1 mx-2 xl:mx-4">
          <DesktopNavigation items={navItems} />
        </div>

        {/* Action Controls & Mobile Trigger (Right) */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:flex items-center gap-2">
            <Button
              href="/contact"
              variant="outline"
              size="sm"
              rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}
              className="rounded-full text-xs font-semibold border-white/[0.18] bg-white/[0.04] hover:bg-white/[0.1] hover:border-white/40 text-white px-4 py-2 transition-all shadow-sm"
            >
              Get In Touch
            </Button>
          </div>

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
