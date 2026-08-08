import React from 'react';
import Link from 'next/link';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)] text-[var(--text)] p-6">
      <Card className="max-w-md w-full p-8 text-center border-[var(--border)] shadow-2xl flex flex-col items-center gap-6">
        <div className="h-16 w-16 rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center border border-[var(--primary)]/20 font-mono text-2xl font-black">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-bold tracking-tight">Page Not Found</h1>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            The requested resource or page does not exist or has been moved.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full">
          <Link href="/" className="w-full">
            <Button variant="primary" size="sm" leftIcon={<Home className="h-4 w-4" />} className="w-full text-xs">
              Return to Portfolio
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
