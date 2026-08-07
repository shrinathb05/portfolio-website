'use client';

import React, { forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Spinner } from './spinner';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children?: React.ReactNode;
  isMagnetic?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      disabled,
      leftIcon,
      rightIcon,
      children,
      isMagnetic = false,
      whileHover,
      whileTap,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-medium transition-all duration-200 focus-ring disabled:opacity-50 disabled:pointer-events-none select-none rounded-lg cursor-pointer';

    const variants = {
      primary:
        'bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)] shadow-sm shadow-[var(--primary)]/20 active:scale-[0.98]',
      secondary:
        'bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:bg-[var(--muted-background)] hover:border-[var(--muted)]',
      outline:
        'border border-[var(--border)] bg-transparent text-[var(--text)] hover:bg-[var(--muted-background)] hover:border-[var(--primary)]',
      ghost:
        'bg-transparent text-[var(--text)] hover:bg-[var(--muted-background)] hover:text-[var(--primary)]',
      danger:
        'bg-rose-600 text-white hover:bg-rose-700 shadow-sm shadow-rose-600/20 active:scale-[0.98]',
      link: 'bg-transparent text-[var(--primary)] hover:underline p-0 h-auto underline-offset-4',
    };

    const sizes = {
      sm: 'text-xs px-3 py-1.5 h-8 gap-1.5',
      md: 'text-sm px-4 py-2 h-10 gap-2',
      lg: 'text-base px-6 py-3 h-12 gap-2.5 font-semibold',
      icon: 'h-10 w-10 p-0 text-sm justify-center',
    };

    return (
      <motion.button
        ref={ref}
        disabled={disabled || isLoading}
        whileHover={whileHover ?? (!disabled && !isLoading ? { y: isMagnetic ? -2 : -1 } : undefined)}
        whileTap={whileTap ?? (!disabled && !isLoading ? { scale: 0.97 } : undefined)}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <Spinner size={size === 'sm' ? 'sm' : 'md'} variant={variant === 'primary' || variant === 'danger' ? 'white' : 'primary'} />
        ) : (
          leftIcon
        )}
        {children && <span>{children}</span>}
        {!isLoading && rightIcon}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
