'use client';

import React from 'react';
import Link from 'next/link';
import { Terminal, Code2, Globe, Share2, Heart } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Badge } from '@/components/ui/badge';

export function ResponsiveFooter() {
  return (
    <footer className="w-full border-t border-[rgba(139,120,250,0.15)] dark:border-white/[0.08] bg-[#F8F7FF]/90 dark:bg-[#050816]/90 backdrop-blur-2xl text-[var(--text)] transition-colors duration-200 mt-20 relative overflow-hidden font-sans">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[300px] w-[700px] bg-gradient-to-t from-[#8B78FA]/10 via-[#C4B8FD]/10 to-transparent dark:from-blue-600/[0.08] dark:via-purple-600/[0.05] dark:to-transparent blur-[140px] -z-10" />

      <Container size="xl" className="py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Col 1: Brand & Status */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-500/25 border border-white/20">
                <Terminal className="h-4 w-4 text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">Shrinath Bhosale</span>
            </div>
            <p className="text-sm text-[var(--muted)] max-w-sm leading-relaxed">
              Release Engineer | DevOps & Production Support Specialist with 5 years of IT experience across enterprise BFSI application releases, CI/CD pipelines, and database deployments.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-2 font-mono text-xs">
              <Badge variant="success" icon={<span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />}>
                AVAILABLE FOR ROLES
              </Badge>
              <Badge variant="secondary">THANE, INDIA</Badge>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400">Navigation</h4>
            <ul className="grid grid-cols-2 gap-2 text-sm text-[var(--muted)] font-medium">
              <li><Link href="/" className="hover:text-blue-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">About</Link></li>
              <li><Link href="/experience" className="hover:text-blue-400 transition-colors">Experience</Link></li>
              <li><Link href="/skills" className="hover:text-blue-400 transition-colors">Skills</Link></li>
              <li><Link href="/projects" className="hover:text-blue-400 transition-colors">Projects</Link></li>
              <li><Link href="/problems" className="hover:text-blue-400 transition-colors">Problems</Link></li>
              <li><Link href="/blog" className="hover:text-blue-400 transition-colors">Blog</Link></li>
              <li><Link href="/certifications" className="hover:text-blue-400 transition-colors">Certifications</Link></li>
              <li><Link href="/resume" className="hover:text-blue-400 transition-colors">Resume</Link></li>
              <li><Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Col 3: Core Stack */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400">Core Stack</h4>
            <ul className="flex flex-col gap-2 text-xs font-mono text-[var(--muted)] font-medium">
              <li>Jenkins & HCL DevOps</li>
              <li>Docker & Kubernetes</li>
              <li>AWS (EC2, S3, IAM, VPC)</li>
              <li>Linux, Bash & SQL</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--muted)]">
          <div className="flex items-center gap-1">
            <span>© 2026 Shrinath Bhosale. Engineered for high availability</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500 mx-1" />
          </div>
          <div className="flex items-center gap-3">
            <a href="https://github.com/shrinathb05" target="_blank" rel="noreferrer" aria-label="GitHub Profile" className="p-2 rounded-xl bg-white/60 dark:bg-white/[0.04] border border-[rgba(139,120,250,0.15)] dark:border-white/[0.08] text-[var(--text)] hover:border-[#8B78FA]/50 dark:hover:border-blue-400/50 hover:text-[#8B78FA] dark:hover:text-blue-400 transition-all duration-200 backdrop-blur-md shadow-sm">
              <Code2 className="h-4 w-4" />
            </a>
            <a href="https://www.linkedin.com/in/shrinathbhosale05" target="_blank" rel="noreferrer" aria-label="LinkedIn Profile" className="p-2 rounded-xl bg-white/60 dark:bg-white/[0.04] border border-[rgba(139,120,250,0.15)] dark:border-white/[0.08] text-[var(--text)] hover:border-[#8B78FA]/50 dark:hover:border-blue-400/50 hover:text-[#8B78FA] dark:hover:text-blue-400 transition-all duration-200 backdrop-blur-md shadow-sm">
              <Share2 className="h-4 w-4" />
            </a>
            <a href="mailto:bhosaleshri05@gmail.com" aria-label="Email Shrinath" className="p-2 rounded-xl bg-white/60 dark:bg-white/[0.04] border border-[rgba(139,120,250,0.15)] dark:border-white/[0.08] text-[var(--text)] hover:border-[#8B78FA]/50 dark:hover:border-blue-400/50 hover:text-[#8B78FA] dark:hover:text-blue-400 transition-all duration-200 backdrop-blur-md shadow-sm">
              <Globe className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
