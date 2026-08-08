import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'danger' | 'outline';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
}

export function Badge({
  className,
  variant = 'default',
  size = 'md',
  icon,
  children,
  ...props
}: BadgeProps) {
  const baseStyles =
    'inline-flex items-center font-semibold rounded-full transition-all duration-200 select-none';

  const variants = {
    default:
      'bg-[var(--primary)]/10 text-[var(--primary)] border border-[var(--primary)]/20 shadow-sm shadow-[var(--primary)]/10',
    primary:
      'bg-[var(--primary)] text-white shadow-md shadow-[var(--primary)]/30 border border-[var(--primary)]',
    secondary:
      'bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)] shadow-sm',
    accent:
      'bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/30 shadow-sm shadow-[var(--accent)]/10',
    success:
      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 shadow-sm',
    warning:
      'bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shadow-sm',
    danger:
      'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 shadow-sm',
    outline:
      'bg-transparent text-[var(--text)] border border-[var(--border)] hover:border-[var(--primary)]/40',
  };

  const sizes = {
    sm: 'text-[10px] px-2.5 py-0.5 gap-1 tracking-wide uppercase',
    md: 'text-xs px-3 py-1 gap-1.5',
  };

  return (
    <span className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
