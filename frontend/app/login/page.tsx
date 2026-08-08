'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
  ArrowLeft,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/auth-context';
import { FadeUp, MagneticButton } from '@/components/animations/motion';

export default function LoginPage() {
  const { login, isLoading: authLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If already authenticated, redirect to /admin
  React.useEffect(() => {
    if (isAuthenticated) {
      router.push('/admin');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsSubmitting(true);
    const success = await login(email, password);
    setIsSubmitting(false);

    if (success) {
      router.push('/admin');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      <ResponsiveHeader />

      <main className="flex-1 flex items-center justify-center py-16 relative overflow-hidden">
        {/* Background Accent Glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
          <div className="h-[400px] w-[400px] rounded-full bg-[var(--primary)]/10 blur-[130px]" />
        </div>

        <Container size="sm">
          <FadeUp>
            <Card variant="default" className="p-6 md:p-10 border-[var(--border)] shadow-2xl relative overflow-hidden backdrop-blur-xl">
              {/* Header Title */}
              <div className="flex flex-col items-center text-center gap-2 mb-6">
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] text-white flex items-center justify-center shadow-lg shadow-[var(--primary)]/30 mb-1">
                  <ShieldCheck className="h-7 w-7 text-white" />
                </div>
                <Badge variant="primary" icon={<Lock className="h-3 w-3" />}>
                  Administrator Portal
                </Badge>
                <Heading level={1} size="h2" gradient>
                  Admin Authentication
                </Heading>
                <p className="text-xs md:text-sm text-[var(--muted)] max-w-sm">
                  Sign in with authorized administrator credentials to manage portfolio content, services, and system settings.
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input
                  label="Administrator Email *"
                  type="email"
                  placeholder="admin@portfolio.test"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail className="h-4 w-4 text-[var(--accent)]" />}
                  required
                />

                <Input
                  label="Password *"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  leftIcon={<Lock className="h-4 w-4 text-[var(--accent)]" />}
                  rightIcon={
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="hover:text-[var(--primary)] transition-colors"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  }
                  required
                />

                <MagneticButton className="mt-2">
                  <Button
                    type="submit"
                    size="lg"
                    isLoading={isSubmitting || authLoading}
                    leftIcon={<LogIn className="h-4 w-4" />}
                    className="w-full shadow-lg shadow-[var(--primary)]/30"
                  >
                    Authenticate & Access Dashboard
                  </Button>
                </MagneticButton>
              </form>

              {/* OAuth Placeholders */}
              <div className="mt-8 pt-6 border-t border-[var(--border)] text-center flex flex-col gap-3">
                <span className="text-xs text-[var(--muted)] font-medium">Or authenticate with OAuth Single Sign-On</span>
                <div className="grid grid-cols-2 gap-3">
                  <Button variant="outline" size="sm" disabled className="opacity-60 cursor-not-allowed">
                    Google OAuth
                  </Button>
                  <Button variant="outline" size="sm" disabled className="opacity-60 cursor-not-allowed">
                    GitHub OAuth
                  </Button>
                </div>
                <span className="text-[10px] text-[var(--muted)]">OAuth provider integrations ready for environment setup.</span>
              </div>

              <div className="mt-6 text-center">
                <Link href="/" className="text-xs text-[var(--muted)] hover:text-[var(--primary)] transition-colors inline-flex items-center gap-1">
                  <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent)]" /> Return to Public Portfolio
                </Link>
              </div>
            </Card>
          </FadeUp>
        </Container>
      </main>

      <ResponsiveFooter />
    </div>
  );
}
