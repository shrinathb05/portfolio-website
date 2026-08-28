/**
 * Portfolio Platform Design System Tokens
 * Source of truth for spacing, typography, colors, animations, shadows, z-index, and responsive breakpoints.
 */

export const colors = {
  dark: {
    background: '#050816',
    surface: '#080B1F',
    card: '#0F1420',
    border: 'rgba(255, 255, 255, 0.1)',
    primary: '#4F7CFF',
    primaryHover: '#3B66EB',
    secondary: '#8B5CF6',
    accent: '#20D4BF',
    text: '#F8FAFC',
    muted: '#94A3B8',
  },
  light: {
    background: '#050816',
    surface: '#080B1F',
    card: '#0F1420',
    border: 'rgba(255, 255, 255, 0.1)',
    primary: '#4F7CFF',
    primaryHover: '#3B66EB',
    secondary: '#8B5CF6',
    accent: '#20D4BF',
    text: '#F8FAFC',
    muted: '#94A3B8',
  },
} as const;

export const spacing = {
  xs: '0.25rem',  // 4px
  sm: '0.5rem',   // 8px
  md: '1rem',     // 16px
  lg: '1.5rem',   // 24px
  xl: '2rem',     // 32px
  '2xl': '3rem',  // 48px
  '3xl': '4rem',  // 64px
  '4xl': '6rem',  // 96px
} as const;

export const typography = {
  fontFamily: {
    sans: 'var(--font-sans), Inter, system-ui, sans-serif',
    mono: 'var(--font-mono), "JetBrains Mono", monospace',
  },
  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],       // 12px
    sm: ['0.875rem', { lineHeight: '1.25rem' }],   // 14px
    base: ['1rem', { lineHeight: '1.5rem' }],      // 16px
    lg: ['1.125rem', { lineHeight: '1.75rem' }],   // 18px
    xl: ['1.25rem', { lineHeight: '1.75rem' }],    // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }],     // 24px
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],// 30px
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],  // 36px
    '5xl': ['3rem', { lineHeight: '1.16' }],       // 48px
    '6xl': ['3.75rem', { lineHeight: '1.1' }],     // 60px
  },
} as const;

export const borderRadius = {
  none: '0px',
  sm: '0.25rem',  // 4px
  md: '0.375rem', // 6px
  lg: '0.5rem',   // 8px
  xl: '0.75rem',  // 12px
  '2xl': '1rem',  // 16px
  full: '9999px',
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  glow: '0 0 25px -2px rgba(139, 92, 246, 0.3)',
} as const;

export const animation = {
  duration: {
    fast: '150ms',
    normal: '250ms',
    slow: '350ms',
  },
  easing: {
    easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
    easeOut: 'cubic-bezier(0, 0, 0.2, 1)',
    spring: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
} as const;

export const zIndex = {
  hide: -1,
  base: 0,
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  modalBackdrop: 1300,
  modal: 1400,
  popover: 1500,
  toast: 1600,
  tooltip: 1700,
} as const;

export const breakpoints = {
  sm: '640px',   // Mobile Landscape
  md: '768px',   // Tablet
  lg: '1024px',  // Laptop
  xl: '1280px',  // Desktop
  '2xl': '1536px',// Ultra Wide
} as const;
