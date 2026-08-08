import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  Calendar,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getProblemBySlug, getProblems, ProblemCaseStudy } from '@/services/problems';

interface ProblemPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const problems = await getProblems({ limit: 100 });
  return problems.data.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProblemPageProps): Promise<Metadata> {
  const { slug } = await params;
  const problem = await getProblemBySlug(slug);

  if (!problem) {
    return {
      title: 'Case Study Not Found - Shrinath Bhosale',
    };
  }

  return {
    title: `${problem.title} - Engineering Case Study`,
    description: problem.shortDescription,
    openGraph: {
      title: problem.title,
      description: problem.shortDescription,
      type: 'article',
    },
  };
}

export default async function ProblemDetailPage({ params }: ProblemPageProps) {
  const { slug } = await params;
  const problem: ProblemCaseStudy | null = await getProblemBySlug(slug);

  if (!problem) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: problem.title,
    description: problem.shortDescription,
    datePublished: problem.createdAt,
    dateModified: problem.updatedAt,
    author: {
      '@type': 'Person',
      name: 'Shrinath Bhosale',
      jobTitle: 'Release Engineer & DevOps Specialist',
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      {/* JSON-LD Structured Data */}
      <script
        id="json-ld-problem-case-study"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        suppressHydrationWarning
      />

      <ResponsiveHeader />

      {/* Header Banner */}
      <Section spacing="md" className="border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <Container size="xl">
          <div className="flex flex-col gap-4 max-w-4xl">
            <Link href="/problems" className="flex items-center gap-2 text-xs font-semibold text-[var(--muted)] hover:text-[var(--primary)] transition-colors w-fit">
              <ArrowLeft className="h-4 w-4" /> Back to All Case Studies
            </Link>

            <div className="flex items-center gap-2 flex-wrap mt-2">
              <Badge variant="primary" icon={<Wrench className="h-3.5 w-3.5" />}>
                {problem.category}
              </Badge>
              <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> Published {problem.createdAt}
              </span>
            </div>

            <Heading level={1} size="h1" gradient className="leading-tight">
              {problem.title}
            </Heading>

            <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed">
              {problem.shortDescription}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {problem.technologies.map((tech, idx) => (
                <Badge key={idx} variant="outline">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Main Content Body */}
      <main className="flex-1">
        <Section spacing="lg">
          <Container size="xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Column (8 Cols): Main Case Study Breakdown */}
              <div className="lg:col-span-8 flex flex-col gap-10">
                {/* 1. Problem Statement */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                      <AlertTriangle className="h-5 w-5" />
                    </div>
                    <Heading level={2} size="h3">
                      Problem Statement
                    </Heading>
                  </div>
                  <Card variant="default" className="p-6 border-l-4 border-l-[var(--primary)]">
                    <p className="text-sm md:text-base text-[var(--text)] leading-relaxed">
                      {problem.problem}
                    </p>
                  </Card>
                </div>

                {/* 2. System Context */}
                <div className="space-y-3">
                  <Heading level={2} size="h3">
                    Operational Context
                  </Heading>
                  <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed">
                    {problem.context}
                  </p>
                </div>

                {/* 3. Investigation & Root Cause */}
                <div className="space-y-4">
                  <Heading level={2} size="h3">
                    Investigation & Root Cause Analysis (RCA)
                  </Heading>
                  <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed">
                    {problem.investigation}
                  </p>
                  <Card variant="default" className="p-5 bg-[var(--surface)] border-[var(--border)]">
                    <h4 className="font-bold text-sm text-[var(--text)] mb-1">Identified Root Cause:</h4>
                    <p className="text-xs md:text-sm text-[var(--muted)] leading-relaxed">
                      {problem.rootCause}
                    </p>
                  </Card>
                </div>

                {/* 4. Solution & Implementation */}
                <div className="space-y-4">
                  <Heading level={2} size="h3">
                    Solution & Execution Steps
                  </Heading>
                  <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed">
                    {problem.solution}
                  </p>
                  <div className="space-y-3 pt-2">
                    {problem.implementation.map((step, idx) => (
                      <Card key={idx} variant="default" className="p-4 flex items-start gap-3">
                        <div className="h-6 w-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                          {idx + 1}
                        </div>
                        <p className="text-xs md:text-sm text-[var(--text)] font-medium leading-normal">
                          {step}
                        </p>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* 5. Result & Lessons Learned */}
                <div className="space-y-4 pt-4 border-t border-[var(--border)]">
                  <Heading level={2} size="h3">
                    Outcome & Operational Lessons Learned
                  </Heading>
                  <Card variant="glass" className="p-6 border-emerald-500/30">
                    <div className="flex items-center gap-2 mb-2 text-emerald-500 font-bold text-sm">
                      <CheckCircle2 className="h-5 w-5" /> Verifiable Operational Result
                    </div>
                    <p className="text-sm text-[var(--text)] font-medium leading-relaxed">
                      {problem.result}
                    </p>
                  </Card>

                  <div className="space-y-2 pt-2">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-[var(--muted)]">Key Takeaways:</h4>
                    <div className="space-y-2">
                      {problem.lessonsLearned.map((lesson, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs md:text-sm text-[var(--muted)]">
                          <span className="text-[var(--primary)] font-bold">•</span>
                          <span>{lesson}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column (4 Cols): Sidebar Specs */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <Card variant="default" className="p-6 flex flex-col gap-4 sticky top-24">
                  <h3 className="font-bold text-base text-[var(--text)] border-b border-[var(--border)] pb-3">
                    Case Study Summary
                  </h3>
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-[var(--muted)] block">Domain Category</span>
                      <span className="font-semibold text-[var(--text)]">{problem.category}</span>
                    </div>
                    <div>
                      <span className="text-[var(--muted)] block">Engineer & Author</span>
                      <span className="font-semibold text-[var(--text)]">Shrinath Bhosale</span>
                    </div>
                    <div>
                      <span className="text-[var(--muted)] block">Verification Date</span>
                      <span className="font-semibold text-[var(--text)]">{problem.createdAt}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border)]">
                    <span className="text-xs text-[var(--muted)] font-semibold block mb-2">Technologies Used</span>
                    <div className="flex flex-wrap gap-1.5">
                      {problem.technologies.map((t, idx) => (
                        <Badge key={idx} variant="outline" size="sm">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)]">
                    <Link href="/problems">
                      <Button variant="outline" size="sm" className="w-full" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                        All Case Studies
                      </Button>
                    </Link>
                  </div>
                </Card>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <ResponsiveFooter />
    </div>
  );
}
