'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Terminal, ChevronRight } from 'lucide-react';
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
        <div className="fixed inset-0 z-[1500] lg:hidden flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 240 }}
            className="relative z-10 w-4/5 max-w-sm h-full bg-[var(--surface)] border-l border-[var(--border)] p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[var(--primary)] to-[var(--secondary)] text-white flex items-center justify-center font-bold shadow-md shadow-[var(--primary)]/30">
                    <Terminal className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm text-[var(--text)]">Shrinath Bhosale</span>
                    <span className="text-[10px] text-[var(--primary)] font-semibold font-mono uppercase">
                      Release Engineer & DevOps
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  aria-label="Close mobile menu"
                  className="rounded-full text-[var(--text)]"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* Navigation Links */}
              <nav aria-label="Mobile Navigation" className="mt-6 flex flex-col gap-1.5">
                {items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        'px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-between',
                        isActive
                          ? 'bg-gradient-to-r from-[var(--primary)]/20 to-[var(--secondary)]/10 text-[var(--primary)] border border-[var(--primary)]/30 font-extrabold'
                          : 'text-[var(--text)] hover:bg-[var(--surface-elevated)] hover:text-[var(--primary)]'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <div className="h-2 w-2 rounded-full bg-[var(--primary)] shadow-sm shadow-[var(--primary)]" />
                      ) : (
                        <ChevronRight className="h-4 w-4 opacity-40" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Footer */}
            <div className="pt-6 border-t border-[var(--border)] text-xs text-[var(--muted)] flex flex-col gap-1 font-mono">
              <p className="font-bold text-[var(--text)]">Shrinath Bhosale Portfolio</p>
              <p className="opacity-80">Release Engineering & 24/7 Support</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
