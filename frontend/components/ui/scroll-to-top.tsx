'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Loader2 } from 'lucide-react';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [isScrollingUp, setIsScrollingUp] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

      if (scrollHeight > 0) {
        const progress = Math.min(100, Math.max(0, (currentScrollY / scrollHeight) * 100));
        setScrollProgress(progress);
      }

      if (currentScrollY > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsScrollingUp(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    setIsScrollingUp(true);
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    const checkTop = setInterval(() => {
      if (window.scrollY <= 10) {
        setIsScrollingUp(false);
        clearInterval(checkTop);
      }
    }, 80);
  };

  // Math for 52px viewBox circle ring around 48px button
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-[9999]"
        >
          <div className="relative flex items-center justify-center group">
            {/* SVG Circular Scroll Progress Ring */}
            <svg
              className="absolute h-[54px] w-[54px] -rotate-90 pointer-events-none drop-shadow-md"
              viewBox="0 0 52 52"
            >
              {/* Outer Track Ring */}
              <circle
                cx="26"
                cy="26"
                r={radius}
                className="stroke-[var(--border)] fill-none opacity-40"
                strokeWidth="2.5"
              />
              {/* Animated Progress Circle */}
              <circle
                cx="26"
                cy="26"
                r={radius}
                className="stroke-[var(--primary)] fill-none transition-all duration-150"
                strokeWidth="3"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>

            {/* Core Action Button */}
            <button
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-elevated)] text-[var(--text)] border border-[var(--border)] shadow-2xl shadow-black/70 hover:bg-[var(--surface)] hover:border-[var(--primary)] hover:shadow-[var(--primary)]/30 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer focus-ring z-10"
            >
              {isScrollingUp ? (
                <Loader2 className="h-5 w-5 animate-spin text-[var(--primary)] shrink-0" />
              ) : (
                <ArrowUp className="h-5 w-5 text-[var(--text)] group-hover:text-[var(--primary)] group-hover:-translate-y-0.5 transition-all shrink-0" />
              )}
            </button>

            {/* Floating Tooltip Banner */}
            <span className="absolute right-14 px-2.5 py-1 rounded-md bg-[var(--surface-elevated)] text-[var(--text)] text-[11px] font-mono font-semibold border border-[var(--border)] shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              Back to top
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
