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
    display: 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl font-black tracking-tight leading-[1.18] pb-1 break-words',
    h1: 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl font-extrabold tracking-tight leading-[1.18] pb-0.5 break-words',
    h2: 'text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.22] pb-0.5 break-words',
    h3: 'text-lg sm:text-xl md:text-2xl font-bold tracking-snug pb-0.5 break-words',
    h4: 'text-base sm:text-lg font-semibold tracking-normal break-words',
    h5: 'text-sm sm:text-base font-semibold break-words',
    h6: 'text-xs sm:text-sm font-semibold uppercase tracking-wider break-words',
  };

  return (
    <Tag
      className={cn(
        sizes[visualSize],
        gradient
          ? 'bg-gradient-to-r from-white via-[#CBD5E1] to-[#C4B5FD] bg-clip-text text-transparent'
          : 'text-[var(--text)]',
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
