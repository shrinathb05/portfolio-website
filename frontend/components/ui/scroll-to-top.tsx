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

      if (currentScrollY > 300) {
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

    // Reset scrolling animation indicator after reaching top
    const checkTop = setInterval(() => {
      if (window.scrollY <= 10) {
        setIsScrollingUp(false);
        clearInterval(checkTop);
      }
    }, 100);
  };

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 z-[1300]"
        >
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[var(--surface-elevated)] text-[var(--text)] border border-[var(--border)] shadow-xl hover:bg-[var(--surface)] hover:border-[var(--primary)] hover:shadow-2xl hover:shadow-[var(--primary)]/20 transition-all duration-200 cursor-pointer focus-ring"
          >
            {/* Circular Scroll Progress Ring */}
            <svg className="absolute inset-0 h-12 w-12 -rotate-90 pointer-events-none" viewBox="0 0 44 44">
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-[var(--border)] fill-none"
                strokeWidth="2.5"
              />
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-[var(--primary)] fill-none transition-all duration-150"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>

            {/* Icon State: Spinning Loader when scrolling up, ArrowUp when idle */}
            {isScrollingUp ? (
              <Loader2 className="h-5 w-5 animate-spin text-[var(--primary)] z-10" />
            ) : (
              <ArrowUp className="h-5 w-5 text-[var(--text)] group-hover:text-[var(--primary)] group-hover:-translate-y-0.5 transition-all z-10" />
            )}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
