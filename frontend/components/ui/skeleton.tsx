import React from 'react';
import { cn } from '@/lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'pulse' | 'shimmer';
  shape?: 'text' | 'circular' | 'rectangular';
}

export function Skeleton({
  className,
  variant = 'pulse',
  shape = 'text',
  ...props
}: SkeletonProps) {
  const shapes = {
    text: 'h-4 w-full rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-xl',
  };

  const variants = {
    pulse: 'animate-pulse bg-[var(--muted-background)]',
    shimmer: 'animate-shimmer',
  };

  return (
    <div
      aria-hidden="true"
      className={cn(shapes[shape], variants[variant], className)}
      {...props}
    />
  );
}
