'use client';

import { useToastContext, ToastVariant } from '@/providers/toast-provider';

export interface ShowToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

/**
 * Custom hook to show toast notifications across application components.
 */
export function useToast() {
  const { addToast, removeToast } = useToastContext();

  const showToast = (options: ShowToastOptions) => addToast(options);
  const success = (title: string, description?: string) =>
    addToast({ title, description, variant: 'success' });
  const error = (title: string, description?: string) =>
    addToast({ title, description, variant: 'danger' });
  const warning = (title: string, description?: string) =>
    addToast({ title, description, variant: 'warning' });
  const info = (title: string, description?: string) =>
    addToast({ title, description, variant: 'info' });

  return {
    toast: Object.assign(showToast, {
      success,
      error,
      warning,
      info,
    }),
    removeToast,
  };
}
