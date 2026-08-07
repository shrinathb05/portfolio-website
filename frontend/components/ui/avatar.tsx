import React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'away';
}

export function Avatar({
  className,
  src,
  alt = 'Avatar',
  initials = 'U',
  size = 'md',
  status,
  ...props
}: AvatarProps) {
  const sizes = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base',
    xl: 'h-16 w-16 text-lg font-bold',
  };

  const statusSizes = {
    sm: 'h-2 w-2 ring-1',
    md: 'h-2.5 w-2.5 ring-2',
    lg: 'h-3 w-3 ring-2',
    xl: 'h-4 w-4 ring-2',
  };

  const statuses = {
    online: 'bg-emerald-500',
    offline: 'bg-zinc-500',
    away: 'bg-amber-500',
  };

  return (
    <div className={cn('relative inline-block shrink-0 select-none', className)} {...props}>
      <div
        className={cn(
          'relative flex items-center justify-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] font-medium text-[var(--text)]',
          sizes[size]
        )}
      >
        {src ? (
          <Image src={src} alt={alt} fill className="object-cover" />
        ) : (
          <span>{initials}</span>
        )}
      </div>
      {status && (
        <span
          className={cn(
            'absolute bottom-0 right-0 rounded-full ring-[var(--background)]',
            statusSizes[size],
            statuses[status]
          )}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
}
