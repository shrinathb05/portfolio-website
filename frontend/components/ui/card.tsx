'use client';

import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'outline' | 'glass' | 'floating' | 'subtle';
  isHoverable?: boolean;
  children?: React.ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      isHoverable = false,
      children,
      whileHover,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'rounded-2xl overflow-hidden transition-all duration-300 p-6 relative';

    const variants = {
      default:
        'bg-[#0a0f1d]/75 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] ring-1 ring-inset ring-white/[0.05] text-[var(--text)]',
      outline:
        'bg-white/[0.02] backdrop-blur-md border border-white/[0.09] text-[var(--text)]',
      glass:
        'bg-white/[0.05] backdrop-blur-2xl border border-white/[0.14] shadow-[0_16px_40px_0_rgba(0,0,0,0.45)] ring-1 ring-inset ring-white/[0.08] text-[var(--text)]',
      floating:
        'bg-[#0c1120]/85 backdrop-blur-2xl border border-white/[0.12] shadow-[0_20px_50px_0_rgba(0,0,0,0.5)] ring-1 ring-inset ring-white/[0.06] text-[var(--text)]',
      subtle:
        'bg-white/[0.025] backdrop-blur-sm border border-white/[0.06] text-[var(--text)]',
    };

    const hoverMotion = isHoverable
      ? {
          y: -4,
          scale: 1.008,
          transition: { duration: 0.25, ease: 'easeOut' as const },
        }
      : undefined;

    return (
      <motion.div
        ref={ref}
        whileHover={whileHover ?? hoverMotion}
        className={cn(
          baseStyles,
          variants[variant],
          isHoverable &&
            'cursor-pointer hover:border-blue-500/40 hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.2)] hover:ring-blue-500/20 transition-all duration-300',
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1.5 mb-4', className)} {...props} />;
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-lg font-bold tracking-tight text-[var(--text)]', className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn('text-sm text-[var(--muted)] leading-relaxed', className)}
      {...props}
    >
      {children}
    </p>
  );
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex-1 text-sm', className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'mt-6 flex items-center justify-between pt-4 border-t border-[var(--border)]',
        className
      )}
      {...props}
    />
  );
}
