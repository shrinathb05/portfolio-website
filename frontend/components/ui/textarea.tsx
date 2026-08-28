'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  maxLength?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      error,
      helperText,
      maxLength,
      value,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
    const charCount = typeof value === 'string' ? value.length : 0;

    return (
      <div className="w-full flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={textareaId}
              className="text-xs font-semibold text-[var(--text)] tracking-tight select-none"
            >
              {label}
            </label>
          )}
          {maxLength && (
            <span className="text-[10px] text-[var(--muted)]">
              {charCount}/{maxLength}
            </span>
          )}
        </div>
        <textarea
          id={textareaId}
          ref={ref}
          value={value}
          maxLength={maxLength}
          disabled={disabled}
          className={cn(
            'w-full min-h-[120px] rounded-2xl border border-[var(--border)] bg-white/60 dark:bg-[#0f1420]/60 backdrop-blur-2xl px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] shadow-inner focus:border-[#8B78FA] focus:ring-2 focus:ring-[#8B78FA]/25 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed resize-y',
            error && 'border-rose-500/80 focus-visible:ring-rose-500/30',
            className
          )}
          {...props}
        />
        {error ? (
          <span className="text-xs text-rose-500 font-medium">{error}</span>
        ) : helperText ? (
          <span className="text-xs text-[var(--muted)]">{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
