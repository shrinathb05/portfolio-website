import React from 'react';
import { cn } from '@/lib/utils';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: 'display' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  gradient?: boolean;
}

export function Heading({
  className,
  level = 2,
  size,
  gradient = false,
  children,
  ...props
}: HeadingProps) {
  const Tag = `h${level}` as React.ElementType;

  const visualSize = size || (`h${level}` as const);

  const sizes = {
    display: 'text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]',
    h1: 'text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight',
    h2: 'text-2xl sm:text-3xl font-bold tracking-tight leading-snug',
    h3: 'text-xl sm:text-2xl font-bold tracking-snug',
    h4: 'text-lg font-semibold tracking-normal',
    h5: 'text-base font-semibold',
    h6: 'text-sm font-semibold uppercase tracking-wider',
  };

  return (
    <Tag
      className={cn(
        sizes[visualSize],
        gradient
          ? 'bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--primary)] bg-clip-text text-transparent'
          : 'text-[var(--text)]',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
