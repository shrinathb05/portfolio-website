'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { NavItem } from './desktop-navigation';

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  items: NavItem[];
}

export function MobileNavigation({
  isOpen,
  onClose,
  items,
}: MobileNavigationProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1500] md:hidden flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative z-10 w-4/5 max-w-sm h-full bg-[var(--background)] border-l border-[var(--border)] p-6 flex flex-col justify-between shadow-2xl"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-[var(--primary)] text-white flex items-center justify-center font-bold">
                    <Layers className="h-4 w-4" />
                  </div>
                  <span className="font-bold text-sm text-[var(--text)]">Design System</span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  aria-label="Close mobile menu"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Navigation Links */}
              <nav aria-label="Mobile Navigation" className="mt-6 flex flex-col gap-2">
                {items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        'px-4 py-3 rounded-lg text-base font-medium transition-colors flex items-center justify-between',
                        isActive
                          ? 'bg-[var(--primary)]/10 text-[var(--primary)] font-semibold'
                          : 'text-[var(--text)] hover:bg-[var(--muted-background)]'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <div className="h-2 w-2 rounded-full bg-[var(--primary)]" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Footer */}
            <div className="pt-6 border-t border-[var(--border)] text-xs text-[var(--muted)]">
              <p>Portfolio Platform Design System</p>
              <p className="mt-1 opacity-75">WCAG AAA / AA Accessible & Responsive</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
