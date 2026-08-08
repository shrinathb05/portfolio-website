'use client';

import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'outline' | 'glass' | 'floating';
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
      'rounded-2xl overflow-hidden transition-all duration-300 p-6 backdrop-blur-sm';

    const variants = {
      default:
        'bg-[var(--card)] border border-[var(--card-border)] shadow-md shadow-black/20 text-[var(--text)]',
      outline:
        'bg-transparent border border-[var(--border)] text-[var(--text)]',
      glass:
        'glass-effect border border-[var(--primary)]/20 shadow-xl text-[var(--text)]',
      floating:
        'bg-[var(--card)] border border-[var(--card-border)] shadow-2xl shadow-[var(--primary)]/10 text-[var(--text)]',
    };

    const hoverMotion = isHoverable
      ? {
          y: -5,
          scale: 1.01,
          boxShadow: '0 20px 30px -10px rgba(139, 92, 246, 0.25)',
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
            'cursor-pointer hover:border-[var(--primary)]/50 hover:shadow-violet-500/20 transition-all duration-300',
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
