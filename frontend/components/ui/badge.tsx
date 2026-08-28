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
      'bg-[#4F7CFF]/15 text-[#60A5FA] border border-[#4F7CFF]/30 shadow-sm backdrop-blur-md font-semibold',
    primary:
      'bg-[#8B5CF6]/20 text-[#C4B5FD] border border-[#8B5CF6]/35 shadow-sm backdrop-blur-md font-bold',
    secondary:
      'bg-white/[0.06] text-slate-200 border border-white/[0.12] backdrop-blur-md shadow-sm font-semibold',
    accent:
      'bg-[#20D4BF]/15 text-[#5EEAD4] border border-[#20D4BF]/30 shadow-sm backdrop-blur-md font-bold',
    success:
      'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm backdrop-blur-md font-bold',
    warning:
      'bg-amber-500/15 text-amber-300 border border-amber-500/30 shadow-sm backdrop-blur-md font-bold',
    danger:
      'bg-rose-500/15 text-rose-300 border border-rose-500/30 shadow-sm backdrop-blur-md font-bold',
    outline:
      'bg-white/[0.03] text-slate-300 border border-white/[0.14] hover:border-[#4F7CFF]/50 backdrop-blur-sm transition-colors font-semibold',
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
