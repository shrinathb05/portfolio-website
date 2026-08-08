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
  Layers,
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
  StaggerContainer,
  StaggerItem,
} from '@/components/animations/motion';
import {
  getProblems,
  getProblemCategories,
  PaginatedProblemsResponse,
} from '@/services/problems';

export default function ProblemsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [categories, setCategories] = useState<string[]>(['All']);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [problemsData, setProblemsData] = useState<PaginatedProblemsResponse>({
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
          setProblemsData(res);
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
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      {/* Header */}
      <ResponsiveHeader />

      {/* Page Banner */}
      <Section spacing="md" className="border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <Container size="xl">
          <FadeUp>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="primary" icon={<Wrench className="h-3.5 w-3.5" />}>
                Engineering Case Studies
              </Badge>
              <Badge variant="success">Factual Technical Analysis</Badge>
            </div>
            <Heading level={1} size="display" gradient>
              Problems I&apos;ve Solved
            </Heading>
            <p className="mt-3 text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
              In-depth engineering problem-solving case studies detailing challenges, root cause investigation, solutions, and operational lessons learned.
            </p>

            {/* Statistics Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-6 pt-6 border-t border-[var(--border)] text-sm">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-[var(--primary)]">{problemsData.meta.total}</span>
                <span className="text-[var(--muted)] font-medium">Case Studies</span>
              </div>
              <div className="h-4 w-px bg-[var(--border)]" />
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-emerald-500">100%</span>
                <span className="text-[var(--muted)] font-medium">Root Cause Resolved</span>
              </div>
              <div className="h-4 w-px bg-[var(--border)]" />
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl text-[var(--accent)]">BFSI & L2</span>
                <span className="text-[var(--muted)] font-medium">Domain Environments</span>
              </div>
            </div>
          </FadeUp>
        </Container>
      </Section>

      {/* Main Content */}
      <main className="flex-1">
        <Section spacing="md">
          <Container size="xl">
            {/* Search and Filter Controls */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Input
                  placeholder="Search problem titles, technologies, or keywords..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  leftIcon={<Search className="h-4 w-4" />}
                  rightIcon={
                    searchTerm ? (
                      <button
                        onClick={() => setSearchTerm('')}
                        aria-label="Clear search"
                        className="hover:text-[var(--text)] transition-colors p-0.5 rounded"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    ) : undefined
                  }
                  className="w-full"
                />
              </div>

              {/* Category Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                <span className="text-xs text-[var(--muted)] font-semibold shrink-0 mr-1">
                  Category:
                </span>
                {categories.map((cat) => (
                  <button key={cat} onClick={() => handleCategorySelect(cat)} className="shrink-0">
                    <Badge
                      variant={selectedCategory === cat ? 'primary' : 'outline'}
                      className="cursor-pointer transition-all hover:scale-105"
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
                    <Skeleton shape="text" className="w-3/4 h-6" />
                    <Skeleton shape="text" className="w-full h-4" />
                    <Skeleton shape="text" className="w-2/3 h-4" />
                    <div className="flex gap-2 pt-2">
                      <Skeleton shape="text" className="w-16 h-6" />
                      <Skeleton shape="text" className="w-16 h-6" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : problemsData.data.length === 0 ? (
              <Card variant="outline" className="p-12 text-center flex flex-col items-center gap-4 max-w-lg mx-auto my-12">
                <div className="h-16 w-16 rounded-2xl bg-[var(--muted-background)] border border-[var(--border)] text-[var(--muted)] flex items-center justify-center">
                  <Search className="h-8 w-8" />
                </div>
                <Heading level={3} size="h3">
                  No Case Studies Found
                </Heading>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  No matching problem case studies were found for &quot;{searchTerm || selectedCategory}&quot;.
                </p>
                <Button
                  variant="outline"
                  leftIcon={<RotateCcw className="h-4 w-4" />}
                  onClick={handleResetFilters}
                  className="mt-2"
                >
                  Reset All Filters
                </Button>
              </Card>
            ) : (
              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {problemsData.data.map((item) => (
                  <StaggerItem key={item.id}>
                    <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <Badge variant="primary" size="sm">
                            {item.category}
                          </Badge>
                          <span className="text-xs text-[var(--muted)] font-mono flex items-center gap-1">
                            <Layers className="h-3 w-3" /> Case Study
                          </span>
                        </div>

                        <h3 className="font-bold text-lg text-[var(--text)] tracking-tight leading-snug">
                          {item.title}
                        </h3>

                        <p className="text-sm text-[var(--muted)] mt-2 line-clamp-3 leading-relaxed">
                          {item.shortDescription}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {item.technologies.slice(0, 4).map((tech, idx) => (
                            <Badge key={idx} variant="outline" size="sm">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between">
                        <Link href={`/problems/${item.slug}`}>
                          <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                            Read Full Case Study
                          </Button>
                        </Link>
                        <div className="p-2 rounded-lg bg-[var(--surface)] text-[var(--primary)] border border-[var(--border)]">
                          <Code2 className="h-4 w-4" />
                        </div>
                      </div>
                    </Card>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            )}

            {/* Pagination */}
            {problemsData.meta.totalPages > 1 && (
              <div className="mt-12">
                <Pagination
                  currentPage={problemsData.meta.page}
                  totalPages={problemsData.meta.totalPages}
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
