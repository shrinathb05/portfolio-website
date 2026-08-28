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
      'inline-flex items-center justify-center font-semibold transition-all duration-200 focus-ring disabled:opacity-50 disabled:pointer-events-none select-none rounded-full cursor-pointer';

    const variants = {
      primary:
        'bg-gradient-to-r from-[#8B78FA] via-[#7B66F9] to-[#6F5AE8] text-white hover:brightness-110 shadow-lg shadow-purple-500/25 hover:shadow-[0_0_24px_rgba(139,120,250,0.4)] active:scale-[0.98] border border-white/30 dark:from-[#4F7CFF] dark:via-[#6366F1] dark:to-[#8B5CF6] dark:shadow-indigo-500/30',
      secondary:
        'bg-[#C4B8FD]/25 dark:bg-white/[0.08] text-[#171B2F] dark:text-white hover:bg-[#C4B8FD]/40 dark:hover:bg-white/[0.14] border border-[#8B78FA]/20 dark:border-white/[0.14] backdrop-blur-2xl shadow-sm hover:shadow-[0_0_20px_rgba(139,120,250,0.25)]',
      outline:
        'border border-[#8B78FA]/25 dark:border-white/[0.16] bg-white/60 dark:bg-white/[0.03] text-[#171B2F] dark:text-white hover:bg-white/90 dark:hover:bg-white/[0.1] hover:border-[#8B78FA]/50 backdrop-blur-xl shadow-sm hover:shadow-[0_0_18px_rgba(139,120,250,0.2)]',
      ghost:
        'bg-transparent text-[var(--text)] hover:bg-[#8B78FA]/10 dark:hover:bg-white/[0.08] backdrop-blur-sm',
      danger:
        'bg-rose-500/90 text-white hover:bg-rose-600 shadow-md shadow-rose-600/30 border border-rose-400/30 active:scale-[0.98]',
      link: 'bg-transparent text-[#8B78FA] dark:text-[#4F7CFF] hover:underline p-0 h-auto underline-offset-4',
    };

    const sizes = {
      sm: 'text-xs px-4 py-1.5 h-8 gap-1.5',
      md: 'text-sm px-5 py-2.5 h-10 gap-2',
      lg: 'text-base px-7 py-3.5 h-12 gap-2.5 font-bold',
      icon: 'h-10 w-10 p-0 text-sm justify-center rounded-full',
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
