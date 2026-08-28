'use client';

import React, { forwardRef } from 'react';
import Link from 'next/link';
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
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
}

const MotionLink = motion.create(Link);

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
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
      href,
      target,
      rel,
      download,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center font-semibold transition-all duration-200 focus-ring disabled:opacity-50 disabled:pointer-events-none select-none rounded-xl cursor-pointer';

    const variants = {
      primary:
        'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white hover:brightness-110 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 active:scale-[0.98] border border-white/20',
      secondary:
        'bg-white/[0.06] text-white hover:bg-white/[0.12] border border-white/[0.12] hover:border-white/[0.24] backdrop-blur-xl shadow-md shadow-black/25',
      outline:
        'border border-white/[0.14] bg-white/[0.02] text-white hover:bg-white/[0.08] hover:border-blue-400/50 backdrop-blur-md shadow-sm',
      ghost:
        'bg-transparent text-white/80 hover:text-white hover:bg-white/[0.07] backdrop-blur-sm',
      danger:
        'bg-rose-500/90 text-white hover:bg-rose-600 shadow-md shadow-rose-600/25 border border-rose-400/30 active:scale-[0.98]',
      link: 'bg-transparent text-blue-400 hover:text-blue-300 hover:underline p-0 h-auto underline-offset-4',
    };

    const sizes = {
      sm: 'text-xs px-3.5 py-1.5 h-8 gap-1.5',
      md: 'text-sm px-4 py-2.5 h-10 gap-2',
      lg: 'text-base px-6 py-3.5 h-12 gap-2.5 font-bold',
      icon: 'h-10 w-10 p-0 text-sm justify-center',
    };

    const hoverProps =
      whileHover ??
      (!disabled && !isLoading
        ? { y: isMagnetic ? -2 : -1, scale: 1.02 }
        : undefined);

    const tapProps =
      whileTap ?? (!disabled && !isLoading ? { scale: 0.97 } : undefined);

    const content = (
      <>
        {isLoading ? (
          <Spinner
            size={size === 'sm' ? 'sm' : 'md'}
            variant={variant === 'primary' || variant === 'danger' ? 'white' : 'primary'}
          />
        ) : (
          leftIcon
        )}
        {children && <span>{children}</span>}
        {!isLoading && rightIcon}
      </>
    );

    const combinedClassName = cn(baseStyles, variants[variant], sizes[size], className);

    if (href) {
      const isInternal = (href.startsWith('/') || href.startsWith('#')) && !download;
      if (isInternal) {
        const linkProps = props as unknown as HTMLMotionProps<'a'>;
        return (
          <MotionLink
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            target={target}
            rel={rel}
            whileHover={hoverProps}
            whileTap={tapProps}
            className={combinedClassName}
            {...linkProps}
          >
            {content}
          </MotionLink>
        );
      }

      const anchorProps = props as unknown as HTMLMotionProps<'a'>;
      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          download={download}
          whileHover={hoverProps}
          whileTap={tapProps}
          className={combinedClassName}
          {...anchorProps}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        disabled={disabled || isLoading}
        whileHover={hoverProps}
        whileTap={tapProps}
        className={combinedClassName}
        {...props}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
