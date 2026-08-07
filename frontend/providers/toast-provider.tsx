'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastVariant = 'default' | 'success' | 'warning' | 'danger' | 'info';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  duration?: number;
}

interface ToastContextType {
  toasts: ToastItem[];
  addToast: (toast: Omit<ToastItem, 'id'>) => string;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    ({ title, description, variant = 'default', duration = 4000 }: Omit<ToastItem, 'id'>) => {
      const id = Math.random().toString(36).substring(2, 9);
      const newToast: ToastItem = { id, title, description, variant, duration };

      setToasts((prev) => [...prev, newToast]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }

      return id;
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-6 right-6 z-[1600] flex max-w-md flex-col gap-3 pointer-events-none"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={cn(
                'pointer-events-auto flex w-80 max-w-full items-start gap-3 rounded-xl border p-4 shadow-xl backdrop-blur-md',
                toast.variant === 'success' && 'bg-emerald-950/80 border-emerald-500/30 text-emerald-200',
                toast.variant === 'warning' && 'bg-amber-950/80 border-amber-500/30 text-amber-200',
                toast.variant === 'danger' && 'bg-rose-950/80 border-rose-500/30 text-rose-200',
                toast.variant === 'info' && 'bg-blue-950/80 border-blue-500/30 text-blue-200',
                (toast.variant === 'default' || !toast.variant) &&
                  'bg-[var(--card)] border-[var(--border)] text-[var(--text)]'
              )}
            >
              <div className="mt-0.5 shrink-0">
                {toast.variant === 'success' && <CheckCircle2 className="h-5 w-5 text-emerald-400" />}
                {toast.variant === 'warning' && <AlertTriangle className="h-5 w-5 text-amber-400" />}
                {toast.variant === 'danger' && <XCircle className="h-5 w-5 text-rose-400" />}
                {toast.variant === 'info' && <Info className="h-5 w-5 text-blue-400" />}
                {(!toast.variant || toast.variant === 'default') && (
                  <Info className="h-5 w-5 text-blue-500" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold leading-tight">{toast.title}</h4>
                {toast.description && (
                  <p className="mt-1 text-xs opacity-80 leading-relaxed">{toast.description}</p>
                )}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="shrink-0 rounded-md p-1 opacity-70 hover:opacity-100 focus-ring"
                aria-label="Close notification"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToastContext() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastContext must be used within ToastProvider');
  }
  return context;
}
