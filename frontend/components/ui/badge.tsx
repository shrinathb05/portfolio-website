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
      'bg-blue-500/15 text-blue-300 border border-blue-500/30 shadow-sm shadow-blue-500/10 backdrop-blur-sm',
    primary:
      'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-300 border border-blue-500/35 shadow-sm shadow-blue-500/15 backdrop-blur-md',
    secondary:
      'bg-white/[0.05] text-slate-300 border border-white/[0.1] backdrop-blur-md shadow-sm',
    accent:
      'bg-purple-500/15 text-purple-300 border border-purple-500/30 shadow-sm shadow-purple-500/10 backdrop-blur-sm',
    success:
      'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm shadow-emerald-500/10 backdrop-blur-sm',
    warning:
      'bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-sm shadow-amber-500/10 backdrop-blur-sm',
    danger:
      'bg-rose-500/15 text-rose-300 border border-rose-500/30 shadow-sm shadow-rose-500/10 backdrop-blur-sm',
    outline:
      'bg-white/[0.02] text-slate-300 border border-white/[0.12] hover:border-blue-400/40 backdrop-blur-sm transition-colors',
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
