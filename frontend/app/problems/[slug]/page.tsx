'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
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
import { Skeleton } from '@/components/ui/skeleton';
import { getProblemBySlug, ProblemCaseStudy } from '@/services/problems';
import { CommentSection } from '@/components/comments/comment-section';

interface ProblemPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProblemDetailPage({ params }: ProblemPageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const [problem, setProblem] = useState<ProblemCaseStudy | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getProblemBySlug(slug).then((res) => {
      setProblem(res);
      setIsLoading(false);
    });
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)]">
        <ResponsiveHeader />
        <main className="flex-1 py-16">
          <Container size="xl">
            <div className="space-y-6">
              <Skeleton shape="text" className="w-48 h-6" />
              <Skeleton shape="rectangular" className="w-3/4 h-10 rounded-xl" />
              <Skeleton shape="rectangular" className="w-full h-64 rounded-2xl" />
            </div>
          </Container>
        </main>
        <ResponsiveFooter />
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)]">
        <ResponsiveHeader />
        <main className="flex-1 flex items-center justify-center py-20">
          <Container size="sm">
            <Card variant="outline" className="p-10 text-center space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <Heading level={2} size="h3">Case Study Not Found</Heading>
              <p className="text-xs md:text-sm text-[var(--muted)]">
                The engineering case study you requested (&quot;{slug}&quot;) could not be located in our records.
              </p>
              <div className="pt-2">
                <Link href="/problems">
                  <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                    Return to Case Studies Overview
                  </Button>
                </Link>
              </div>
            </Card>
          </Container>
        </main>
        <ResponsiveFooter />
      </div>
    );
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: problem.title,
    description: problem.shortDescription,
    datePublished: problem.createdAt,
    dateModified: problem.updatedAt || problem.createdAt,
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
      <Section spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-radial-hero">
        <Container size="xl">
          <div className="flex flex-col gap-4 max-w-4xl">
            <Link href="/problems" className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors w-fit">
              <ArrowLeft className="h-4 w-4" /> Back to All Case Studies
            </Link>

            <div className="flex items-center gap-2 flex-wrap mt-2">
              <Badge variant="primary" icon={<Wrench className="h-3.5 w-3.5" />}>
                {problem.category}
              </Badge>
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono">
                <Calendar className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" /> Published {problem.createdAt}
              </span>
            </div>

            <Heading level={1} size="h1" gradient className="leading-tight">
              {problem.title}
            </Heading>

            <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed">
              {problem.shortDescription}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {problem.technologies && problem.technologies.map((tech, idx) => (
                <Badge key={idx} variant="outline" className="font-mono text-xs">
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
                {problem.problem && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                        <AlertTriangle className="h-5 w-5" />
                      </div>
                      <Heading level={2} size="h3" gradient>
                        Problem Statement
                      </Heading>
                    </div>
                    <Card variant="default" className="p-6 border-l-4 border-l-rose-500/80">
                      <p className="text-sm md:text-base text-[var(--text)] leading-relaxed">
                        {problem.problem}
                      </p>
                    </Card>
                  </div>
                )}

                {/* 2. System Context */}
                {problem.context && (
                  <div className="space-y-3">
                    <Heading level={2} size="h3" gradient>
                      Operational Context
                    </Heading>
                    <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed">
                      {problem.context}
                    </p>
                  </div>
                )}

                {/* 3. Investigation & Root Cause */}
                {(problem.investigation || problem.rootCause) && (
                  <div className="space-y-4">
                    <Heading level={2} size="h3" gradient>
                      Investigation & Root Cause Analysis (RCA)
                    </Heading>
                    {problem.investigation && (
                      <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed">
                        {problem.investigation}
                      </p>
                    )}
                    {problem.rootCause && (
                      <Card variant="default" className="p-5 bg-slate-50/80 dark:bg-white/[0.03] border-slate-200/80 dark:border-white/[0.08]">
                        <h4 className="font-bold text-sm text-blue-600 dark:text-blue-400 mb-1 font-mono">Identified Root Cause:</h4>
                        <p className="text-xs md:text-sm text-[var(--muted)] leading-relaxed">
                          {problem.rootCause}
                        </p>
                      </Card>
                    )}
                  </div>
                )}

                {/* 4. Solution & Implementation */}
                {(problem.solution || (problem.implementation && problem.implementation.length > 0)) && (
                  <div className="space-y-4">
                    <Heading level={2} size="h3" gradient>
                      Solution & Execution Steps
                    </Heading>
                    {problem.solution && (
                      <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed">
                        {problem.solution}
                      </p>
                    )}
                    {problem.implementation && problem.implementation.length > 0 && (
                      <div className="space-y-3 pt-2">
                        {problem.implementation.map((step, idx) => (
                          <Card key={idx} variant="default" className="p-4 flex items-start gap-3">
                            <div className="h-6 w-6 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold font-mono">
                              {idx + 1}
                            </div>
                            <p className="text-xs md:text-sm text-[var(--text)] font-medium leading-normal">
                              {step}
                            </p>
                          </Card>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* 5. Result & Lessons Learned */}
                {(problem.result || (problem.lessonsLearned && problem.lessonsLearned.length > 0)) && (
                  <div className="space-y-4 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                    <Heading level={2} size="h3" gradient>
                      Outcome & Operational Lessons Learned
                    </Heading>
                    {problem.result && (
                      <Card variant="glass" className="p-6 border-emerald-500/30 bg-emerald-500/[0.03]">
                        <div className="flex items-center gap-2 mb-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm font-mono">
                          <CheckCircle2 className="h-5 w-5" /> Verifiable Operational Result
                        </div>
                        <p className="text-sm text-[var(--text)] font-medium leading-relaxed">
                          {problem.result}
                        </p>
                      </Card>
                    )}

                    {problem.lessonsLearned && problem.lessonsLearned.length > 0 && (
                      <div className="space-y-2 pt-2">
                        <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">Key Takeaways:</h4>
                        <div className="space-y-2">
                          {problem.lessonsLearned.map((lesson, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-xs md:text-sm text-[var(--muted)]">
                              <span className="text-blue-500 dark:text-blue-400 font-bold">•</span>
                              <span>{lesson}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* YouTube Style Comment Section */}
                <CommentSection targetId={`prob-${problem.id}`} targetTitle={problem.title} />
              </div>

              {/* Right Column (4 Cols): Sidebar Specs */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <Card variant="default" className="p-6 flex flex-col gap-4 sticky top-24">
                  <h3 className="font-bold text-base text-[var(--text)] border-b border-slate-200/80 dark:border-white/[0.08] pb-3 font-mono">
                    Case Study Summary
                  </h3>
                  <div className="space-y-3 text-xs font-mono">
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">Domain Category</span>
                      <span className="font-semibold text-[var(--text)]">{problem.category}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">Engineer & Author</span>
                      <span className="font-semibold text-[var(--text)]">Shrinath Bhosale</span>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">Verification Date</span>
                      <span className="font-semibold text-[var(--text)]">{problem.createdAt}</span>
                    </div>
                  </div>

                  {problem.technologies && problem.technologies.length > 0 && (
                    <div className="pt-3 border-t border-slate-200/80 dark:border-white/[0.08]">
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold block mb-2 font-mono">Technologies Used</span>
                      <div className="flex flex-wrap gap-1.5">
                        {problem.technologies.map((t, idx) => (
                          <Badge key={idx} variant="outline" size="sm" className="font-mono">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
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
