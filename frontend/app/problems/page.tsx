'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Wrench,
  Search,
  RotateCcw,
  ArrowRight,
  Code2,
  X,
  CheckCircle2,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Pagination } from '@/components/ui/pagination';
import {
  FadeUp,
  StaggerScrollContainer,
  StaggerScrollItem,
} from '@/components/animations/motion';
import {
  getProblems,
  getProblemCategories,
  ProblemCaseStudy,
  PaginatedProblemsResponse,
} from '@/services/problems';

import { ParticleBackground } from '@/components/ui/particle-background';

export default function ProblemsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [categories, setCategories] = useState<string[]>(['All']);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [problemData, setProblemData] = useState<PaginatedProblemsResponse>({
    data: [],
    meta: { total: 0, page: 1, limit: 6, totalPages: 1 },
  });

  useEffect(() => {
    getProblemCategories().then((cats) => setCategories(cats));
  }, []);

  useEffect(() => {
    let isSubscribed = true;
    getProblems({
      search: searchTerm,
      category: selectedCategory,
      page: currentPage,
      limit: 6,
    })
      .then((res) => {
        if (isSubscribed) {
          setProblemData(res);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (isSubscribed) {
          console.error('Error loading problems:', err);
          setIsLoading(false);
        }
      });

    return () => {
      isSubscribed = false;
    };
  }, [searchTerm, selectedCategory, currentPage]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsLoading(true);
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCategorySelect = (cat: string) => {
    setIsLoading(true);
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setIsLoading(true);
    setSearchTerm('');
    setSelectedCategory('All');
    setCurrentPage(1);
  };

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
                <Badge variant="primary" icon={<Wrench className="h-3.5 w-3.5" />}>
                  INCIDENT MANAGEMENT & RCA
                </Badge>
                <Badge variant="success" icon={<CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}>
                  ZERO-FAIL RELEASES
                </Badge>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <Heading level={1} size="display" gradient>
                Production Troubleshooting & RCA
              </Heading>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
                Real-world Root Cause Analysis (RCA) case studies, incident resolution protocols, database datafix scripts, and release failure prevention.
              </p>
            </FadeUp>

            {/* Statistics Bar */}
            <FadeUp delay={0.4}>
              <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 pt-6 border-t border-white/[0.08] text-xs sm:text-sm font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-blue-400">{problemData.meta.total}</span>
                  <span className="text-[var(--muted)]">RCA Case Studies</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-emerald-400">100%</span>
                  <span className="text-[var(--muted)]">Resolved & Documented</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-purple-400">0%</span>
                  <span className="text-[var(--muted)]">Data Loss In Production</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </Section>

      {/* Main Content */}
      <main className="flex-1">
        <Section spacing="md">
          <Container size="xl">
            {/* Search and Category Filter Controls */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Input
                  placeholder="Search incident RCA, keywords, or error codes..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  leftIcon={<Search className="h-4 w-4 text-blue-500 dark:text-blue-400" />}
                  rightIcon={
                    searchTerm ? (
                      <button
                        onClick={() => setSearchTerm('')}
                        aria-label="Clear search"
                        className="hover:text-blue-500 transition-colors p-0.5 rounded"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    ) : undefined
                  }
                  className="w-full font-mono text-xs"
                />
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-semibold shrink-0 mr-1">
                  CATEGORY:
                </span>
                {categories.map((cat) => (
                  <button key={cat} onClick={() => handleCategorySelect(cat)} className="shrink-0">
                    <Badge
                      variant={selectedCategory === cat ? 'primary' : 'outline'}
                      className="cursor-pointer transition-all font-mono text-xs"
                    >
                      {cat}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            {/* Grid / Loading / Empty */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((idx) => (
                  <Card key={idx} variant="default" className="p-6 flex flex-col gap-4">
                    <Skeleton shape="text" className="w-1/3 h-4" />
                    <Skeleton shape="text" className="w-full h-6" />
                    <Skeleton shape="text" className="w-full h-4" />
                  </Card>
                ))}
              </div>
            ) : problemData.data.length === 0 ? (
              <Card variant="outline" className="p-12 text-center flex flex-col items-center gap-4 max-w-lg mx-auto my-12">
                <div className="h-16 w-16 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.1] text-blue-500 dark:text-blue-400 flex items-center justify-center">
                  <Search className="h-8 w-8 text-blue-500 dark:text-blue-400" />
                </div>
                <Heading level={3} size="h3">
                  No RCA Case Studies Found
                </Heading>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  No matching production incidents were found for &quot;{searchTerm || selectedCategory}&quot;.
                </p>
                <Button
                  variant="outline"
                  leftIcon={<RotateCcw className="h-4 w-4 text-blue-500 dark:text-blue-400" />}
                  onClick={handleResetFilters}
                  className="mt-2 font-mono"
                >
                  Reset All Filters
                </Button>
              </Card>
            ) : (
              <StaggerScrollContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {problemData.data.map((problem: ProblemCaseStudy) => (
                  <StaggerScrollItem key={problem.id}>
                    <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full transition-all duration-200 terminal-scanline">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <Badge variant="warning" size="sm" className="font-mono text-[10px]">INCIDENT RCA</Badge>
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold uppercase tracking-wider flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" /> RESOLVED
                          </span>
                        </div>

                        <h3 className="font-bold text-base md:text-lg text-[var(--text)] tracking-tight leading-snug hover:text-blue-500 transition-colors">
                          {problem.title}
                        </h3>

                        <p className="text-xs md:text-sm text-[var(--muted)] mt-2 line-clamp-3 leading-relaxed">
                          {problem.shortDescription}
                        </p>

                        <div className="mt-4 p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] font-mono text-xs">
                          <span className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider block mb-1">Root Cause:</span>
                          <p className="text-slate-700 dark:text-slate-300 line-clamp-2">{problem.rootCause}</p>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex items-center justify-between text-xs text-[var(--muted)] font-mono">
                        <span className="flex items-center gap-1"><Code2 className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" /> {problem.category}</span>
                        <Link href={`/problems/${problem.slug}`}>
                          <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1 hover:underline cursor-pointer">
                            View RCA Details <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </Link>
                      </div>
                    </Card>
                  </StaggerScrollItem>
                ))}
              </StaggerScrollContainer>
            )}

            {/* Pagination */}
            {problemData.meta.totalPages > 1 && (
              <div className="mt-12">
                <Pagination
                  currentPage={problemData.meta.page}
                  totalPages={problemData.meta.totalPages}
                  onPageChange={(p) => setCurrentPage(p)}
                />
              </div>
            )}
          </Container>
        </Section>
      </main>

      {/* Footer */}
      <ResponsiveFooter />
    </div>
  );
}
