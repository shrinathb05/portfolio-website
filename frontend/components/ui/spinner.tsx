import React from 'react';
import { cn } from '@/lib/utils';

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'accent' | 'white' | 'muted';
}

export function Spinner({
  size = 'md',
  variant = 'primary',
  className,
  ...props
}: SpinnerProps) {
  const sizes = {
    sm: 'h-3.5 w-3.5 border-2',
    md: 'h-5 w-5 border-2',
    lg: 'h-8 w-8 border-3',
  };

  const variants = {
    primary: 'border-[var(--primary)] border-t-transparent',
    accent: 'border-[var(--accent)] border-t-transparent',
    white: 'border-white border-t-transparent',
    muted: 'border-[var(--muted)] border-t-transparent',
  };

  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        'inline-block animate-spin rounded-full',
        sizes[size],
        variants[variant],
        className
      )}
      {...props}
    >
      <span className="sr-only">Loading...</span>
    </span>
  );
}
