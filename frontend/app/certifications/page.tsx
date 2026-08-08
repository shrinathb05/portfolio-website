'use client';

import React from 'react';
import Link from 'next/link';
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
  StaggerContainer,
  StaggerItem,
} from '@/components/animations/motion';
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
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      {/* Header */}
      <ResponsiveHeader />

      {/* Page Banner */}
      <Section spacing="md" className="border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <Container size="xl">
          <FadeUp>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="primary" icon={<Award className="h-3.5 w-3.5" />}>
                Professional Credentials
              </Badge>
              <Badge variant="success">Verified Expertise</Badge>
            </div>
            <Heading level={1} size="display" gradient>
              Certifications & Credentials
            </Heading>
            <p className="mt-3 text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
              Technical qualifications, enterprise domain training, and ongoing professional development in release engineering, DevOps, and database operations.
            </p>

            {/* Metrics Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-6 pt-6 border-t border-[var(--border)] text-sm">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-[var(--primary)]">{certifications.length}</span>
                <span className="text-[var(--muted)] font-medium">Formal Certifications</span>
              </div>
              <div className="h-4 w-px bg-[var(--border)]" />
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-emerald-500">5 Yrs</span>
                <span className="text-[var(--muted)] font-medium">IT Industry Experience</span>
              </div>
              <div className="h-4 w-px bg-[var(--border)]" />
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-[var(--accent)]">100%</span>
                <span className="text-[var(--muted)] font-medium">ITIL & CAB Compliance</span>
              </div>
            </div>
          </FadeUp>
        </Container>
      </Section>

      {/* Main Content */}
      <main className="flex-1">
        <Section spacing="lg">
          <Container size="xl">
            {certifications.length === 0 ? (
              <Card variant="glass" className="p-8 md:p-12 border-[var(--primary)]/20 text-center flex flex-col items-center gap-6 max-w-3xl mx-auto my-6">
                <div className="h-16 w-16 rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center border border-[var(--primary)]/20">
                  <ShieldCheck className="h-8 w-8" />
                </div>

                <div className="space-y-2">
                  <Heading level={2} size="h2" gradient>
                    Hands-On Enterprise Experience
                  </Heading>
                  <p className="text-sm md:text-base text-[var(--muted)] max-w-xl mx-auto leading-relaxed">
                    Shrinath&apos;s technical capabilities are validated through 5 years of production release engineering at Micropoint Computers (L&T Finance), Clover InfoTech (YES Bank), and C-edge Technologies.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full text-left pt-4 border-t border-[var(--border)]">
                  <Card variant="default" className="p-4 flex flex-col gap-1">
                    <span className="text-xs text-[var(--primary)] font-bold uppercase">Release Pipeline</span>
                    <span className="text-xs text-[var(--muted)] font-medium">Jenkins & HCL DevOps</span>
                  </Card>
                  <Card variant="default" className="p-4 flex flex-col gap-1">
                    <span className="text-xs text-emerald-500 font-bold uppercase">Governance</span>
                    <span className="text-xs text-[var(--muted)] font-medium">ITIL RFC & CAB Checkpoints</span>
                  </Card>
                  <Card variant="default" className="p-4 flex flex-col gap-1">
                    <span className="text-xs text-[var(--accent)] font-bold uppercase">Multi-Database</span>
                    <span className="text-xs text-[var(--muted)] font-medium">Oracle, Postgres, MSSQL, MySQL</span>
                  </Card>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <Link href="/skills">
                    <Button variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                      Explore Technical Skills Matrix
                    </Button>
                  </Link>
                  <Link href="/experience">
                    <Button variant="outline" size="md">
                      View Experience Timeline
                    </Button>
                  </Link>
                </div>
              </Card>
            ) : (
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((cert, idx) => (
                  <StaggerItem key={cert.id || idx}>
                    <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <Badge variant="primary" size="sm">
                            {cert.category || 'Certification'}
                          </Badge>
                          {cert.issueDate && (
                            <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                              <Calendar className="h-3 w-3" /> {cert.issueDate}
                            </span>
                          )}
                        </div>

                        <h3 className="font-bold text-lg text-[var(--text)] tracking-tight">
                          {cert.name}
                        </h3>

                        {cert.issuer && (
                          <p className="text-xs font-semibold text-[var(--primary)] mt-1">
                            Issued by {cert.issuer}
                          </p>
                        )}

                        {cert.description && (
                          <p className="text-xs text-[var(--muted)] mt-2 leading-relaxed line-clamp-3">
                            {cert.description}
                          </p>
                        )}

                        {cert.credentialId && (
                          <p className="text-xs font-mono text-[var(--muted)] mt-3">
                            ID: {cert.credentialId}
                          </p>
                        )}
                      </div>

                      {cert.credentialUrl && (
                        <div className="mt-6 pt-4 border-t border-[var(--border)]">
                          <a href={cert.credentialUrl} target="_blank" rel="noreferrer">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full"
                              rightIcon={<ExternalLink className="h-3.5 w-3.5" />}
                            >
                              Verify Credential
                            </Button>
                          </a>
                        </div>
                      )}
                    </Card>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}
          </Container>
        </Section>
      </main>

      {/* Footer */}
      <ResponsiveFooter />
    </div>
  );
}
