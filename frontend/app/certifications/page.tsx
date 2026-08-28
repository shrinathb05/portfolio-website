'use client';

import React from 'react';
import {
  Award,
  ExternalLink,
  ShieldCheck,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  FadeUp,
  StaggerScrollContainer,
  StaggerScrollItem,
} from '@/components/animations/motion';
import { ParticleBackground } from '@/components/ui/particle-background';
import rawCertificationsData from '@content/profile/certifications.json';

export interface CertificationItem {
  id?: string;
  name?: string;
  issuer?: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
  category?: string;
}

export default function CertificationsPage() {
  const certifications: CertificationItem[] = rawCertificationsData as CertificationItem[];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200 relative overflow-x-hidden">
      <ParticleBackground density="standard" />
      {/* Header */}
      <ResponsiveHeader />

      {/* Page Banner */}
      <Section spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-radial-hero">
        <Container size="xl">
          <div className="flex flex-col gap-3">
            <FadeUp delay={0.1}>
              <div className="flex items-center gap-2 font-mono text-xs">
                <Badge variant="primary" icon={<Award className="h-3.5 w-3.5" />}>
                  PROFESSIONAL CREDENTIALS
                </Badge>
                <Badge variant="success" icon={<ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}>
                  VERIFIED EXPERTISE
                </Badge>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <Heading level={1} size="display" gradient>
                Certifications & Credentials
              </Heading>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
                Technical qualifications, enterprise domain training, and ongoing professional development in release engineering, DevOps, and database operations.
              </p>
            </FadeUp>

            {/* Metrics Bar */}
            <FadeUp delay={0.4}>
              <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 pt-6 border-t border-white/[0.08] text-xs sm:text-sm font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-blue-400">{certifications.length}</span>
                  <span className="text-[var(--muted)]">Formal Certifications</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-emerald-400">5 Yrs</span>
                  <span className="text-[var(--muted)]">IT Experience</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-purple-400">100%</span>
                  <span className="text-[var(--muted)]">ITIL & CAB Compliance</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </Section>

      {/* Main Content */}
      <main className="flex-1">
        <Section spacing="lg">
          <Container size="xl">
            {certifications.length === 0 ? (
              <Card variant="glass" className="p-8 md:p-12 text-center flex flex-col items-center gap-6 max-w-3xl mx-auto my-6 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-radial-hero" />
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-violet-600 text-white flex items-center justify-center border border-white/20 shadow-xl shadow-indigo-500/30 relative z-10">
                  <ShieldCheck className="h-8 w-8 text-white" />
                </div>

                <div className="space-y-2 relative z-10">
                  <Heading level={2} size="h2" gradient>
                    Hands-On Enterprise Experience
                  </Heading>
                  <p className="text-sm md:text-base text-[var(--muted)] max-w-xl mx-auto leading-relaxed">
                    Shrinath&apos;s technical capabilities are validated through 5 years of production release engineering at Micropoint Computers (L&T Finance), Clover InfoTech (YES Bank), and C-edge Technologies.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full text-left pt-4 border-t border-slate-200/80 dark:border-white/[0.08] font-mono text-xs relative z-10">
                  <Card variant="default" className="p-4 flex flex-col gap-1">
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-bold uppercase">Release Pipeline</span>
                    <span className="text-xs text-slate-700 dark:text-slate-300">Jenkins & HCL DevOps</span>
                  </Card>
                  <Card variant="default" className="p-4 flex flex-col gap-1">
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold uppercase">Governance</span>
                    <span className="text-xs text-slate-700 dark:text-slate-300">ITIL RFC & CAB Checkpoints</span>
                  </Card>
                  <Card variant="default" className="p-4 flex flex-col gap-1">
                    <span className="text-xs text-purple-600 dark:text-purple-400 font-bold uppercase">Multi-Database</span>
                    <span className="text-xs text-slate-700 dark:text-slate-300">Oracle, Postgres, MSSQL, MySQL</span>
                  </Card>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-2 font-mono text-xs relative z-10">
                  <Button href="/skills" variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
                    Explore Technical Skills Matrix
                  </Button>
                  <Button href="/experience" variant="outline" size="md" className="font-semibold">
                    View Experience Timeline
                  </Button>
                </div>
              </Card>
            ) : (
              <StaggerScrollContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((cert, idx) => (
                  <StaggerScrollItem key={cert.id || idx}>
                    <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full transition-all duration-200">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <Badge variant="primary" size="sm" className="font-mono text-xs">
                            {cert.category || 'Certification'}
                          </Badge>
                          {cert.issueDate && (
                            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono flex items-center gap-1">
                              <Calendar className="h-3 w-3 text-blue-500 dark:text-blue-400" /> {cert.issueDate}
                            </span>
                          )}
                        </div>

                        <h3 className="font-bold text-lg text-[var(--text)] tracking-tight">
                          {cert.name}
                        </h3>

                        {cert.issuer && (
                          <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mt-1 font-mono">
                            Issued by {cert.issuer}
                          </p>
                        )}

                        {cert.description && (
                          <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed line-clamp-3">
                            {cert.description}
                          </p>
                        )}

                        {cert.credentialId && (
                          <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-3">
                            ID: {cert.credentialId}
                          </p>
                        )}
                      </div>

                      {cert.credentialUrl && (
                        <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                          <a href={cert.credentialUrl} target="_blank" rel="noreferrer">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full font-mono"
                              rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
                            >
                              Verify Credential
                            </Button>
                          </a>
                        </div>
                      )}
                    </Card>
                  </StaggerScrollItem>
                ))}
              </StaggerScrollContainer>
            )}
          </Container>
        </Section>
      </main>

      {/* Footer */}
      <ResponsiveFooter />
    </div>
  );
}
