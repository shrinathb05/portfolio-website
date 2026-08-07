import React from 'react';
import Link from 'next/link';
import { Layers, Code2, Globe, Share2, Heart } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';

export function ResponsiveFooter() {
  return (
    <footer className="w-full border-t border-[var(--border)] bg-[var(--surface)] text-[var(--text)] transition-colors duration-200 mt-20">
      <Container size="xl" className="py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Col 1: Brand & Status */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 rounded-xl bg-[var(--primary)] text-white flex items-center justify-center font-bold">
                <Layers className="h-4 w-4" />
              </div>
              <span className="font-bold text-lg tracking-tight">Portfolio Platform</span>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-sm leading-relaxed">
              Enterprise-grade Design System & Component Library built with Next.js App Router, TailwindCSS, Framer Motion, and WCAG accessibility standards.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Badge variant="success" icon={<span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />}>
                System Operational
              </Badge>
              <Badge variant="secondary">v0.4.0 Foundation</Badge>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Design System</h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li><Link href="#tokens" className="hover:text-[var(--primary)] transition-colors">Design Tokens</Link></li>
              <li><Link href="#components" className="hover:text-[var(--primary)] transition-colors">UI Components</Link></li>
              <li><Link href="#forms" className="hover:text-[var(--primary)] transition-colors">Form Controls</Link></li>
              <li><Link href="#animations" className="hover:text-[var(--primary)] transition-colors">Framer Motion</Link></li>
            </ul>
          </div>

          {/* Col 3: Architecture & Tech */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">Tech Stack</h4>
            <ul className="flex flex-col gap-2 text-sm text-[var(--muted)]">
              <li>Next.js 16 (App Router)</li>
              <li>TypeScript & TailwindCSS v4</li>
              <li>Framer Motion & Lucide Icons</li>
              <li>Next-Themes & React Hook Form</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <div className="flex items-center gap-1">
            <span>Built with precision & engineering excellence</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 mx-1" />
          </div>
          <div className="flex items-center gap-4 text-sm">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub Repository" className="hover:text-[var(--text)] transition-colors">
              <Code2 className="h-4 w-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter Profile" className="hover:text-[var(--text)] transition-colors">
              <Globe className="h-4 w-4" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn Profile" className="hover:text-[var(--text)] transition-colors">
              <Share2 className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
