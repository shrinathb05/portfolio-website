'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log exception silently in production
    console.error('Unhandled Client Exception:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] text-[var(--text)] p-6">
      <Card className="max-w-md w-full p-8 text-center border-[var(--border)] shadow-2xl flex flex-col items-center gap-6">
        <div className="h-16 w-16 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center border border-red-500/20">
          <AlertTriangle className="h-8 w-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight">Something Went Wrong</h1>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            An unexpected application error occurred. You can retry loading the component or return home.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full">
          <Button
            variant="outline"
            size="sm"
            onClick={() => reset()}
            leftIcon={<RefreshCw className="h-4 w-4" />}
            className="flex-1 text-xs"
          >
            Try Again
          </Button>
          <Link href="/" className="flex-1">
            <Button variant="primary" size="sm" leftIcon={<Home className="h-4 w-4" />} className="w-full text-xs">
              Go Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
