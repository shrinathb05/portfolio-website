'use client';

import React, { useState, useEffect } from 'react';
import {
  Search,
  Grid,
  List,
  Code2,
  ExternalLink,
  Layers,
  RotateCcw,
  Star,
  GitFork,
  X,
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
  getProjects,
  MOCK_TECHNOLOGY_FILTERS,
  PaginatedProjectsResponse,
} from '@/services/projects';

import { ParticleBackground } from '@/components/ui/particle-background';

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [projectData, setProjectData] = useState<PaginatedProjectsResponse>({
    data: [],
    meta: { total: 0, page: 1, limit: 6, totalPages: 1 },
  });

  useEffect(() => {
    let isSubscribed = true;
    getProjects({
      search: searchTerm,
      technology: selectedTech,
      page: currentPage,
      limit: 6,
    })
      .then((response) => {
        if (isSubscribed) {
          setProjectData(response);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (isSubscribed) {
          console.error('Error loading projects:', err);
          setIsLoading(false);
        }
      });

    return () => {
      isSubscribed = false;
    };
  }, [searchTerm, selectedTech, currentPage]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsLoading(true);
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleTechSelect = (tech: string) => {
    setIsLoading(true);
    setSelectedTech(tech);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setIsLoading(true);
    setSearchTerm('');
    setSelectedTech('All');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200 relative overflow-x-hidden">
      <ParticleBackground density="standard" />
      {/* Global Header */}
      <ResponsiveHeader />

      {/* Header Banner */}
      <Section spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-radial-hero relative overflow-hidden">
        <Container size="xl">
          <div className="flex flex-col gap-3">
            <FadeUp delay={0.1}>
              <div className="flex items-center gap-2 font-mono text-xs">
                <Badge variant="primary" icon={<Layers className="h-3.5 w-3.5" />}>
                  PORTFOLIO SHOWCASE
                </Badge>
                <Badge variant="secondary">PRODUCTION ARCHITECTURE</Badge>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <Heading level={1} size="display" gradient>
                Engineering Projects & Systems
              </Heading>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
                Explore enterprise release engineering pipelines, L2 production support automation scripts, BANCS24 uptime management, and full-stack portfolio system architecture.
              </p>
            </FadeUp>

            {/* Statistics Row */}
            <FadeUp delay={0.4}>
              <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 pt-6 border-t border-white/[0.08] text-xs sm:text-sm font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-blue-400">{projectData.meta.total}</span>
                  <span className="text-[var(--muted)]">Projects & Systems</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-purple-400">5 Yrs</span>
                  <span className="text-[var(--muted)]">IT Experience</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-emerald-400">100%</span>
                  <span className="text-[var(--muted)]">ITIL Release Compliance</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </Section>

      {/* Main Filter & Grid Body */}
      <main className="flex-1">
        <Section spacing="md">
          <Container size="xl">
            {/* Controls Bar: Search & View Toggle */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
              {/* Animated Search Bar */}
              <div className="relative flex-1 max-w-md">
                <Input
                  placeholder="Search projects, technologies, or keywords..."
                  value={searchTerm}
                  onChange={handleSearchChange}
                  leftIcon={<Search className="h-4 w-4 text-blue-500 dark:text-blue-400" />}
                  rightIcon={
                    searchTerm ? (
                      <button
                        onClick={() => setSearchTerm('')}
                        aria-label="Clear search input"
                        className="hover:text-blue-500 transition-colors p-0.5 rounded"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    ) : undefined
                  }
                  className="w-full font-mono text-xs"
                />
              </div>

              {/* View Mode Toggle Button */}
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-semibold uppercase tracking-wider hidden sm:inline">
                  LAYOUT:
                </span>
                <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] rounded-xl shadow-sm">
                  <Button
                    variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid View"
                    className="h-8 px-2.5"
                  >
                    <Grid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'primary' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    aria-label="List View"
                    className="h-8 px-2.5"
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Technology Filters Bar */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-semibold shrink-0 mr-1">
                FILTER STACK:
              </span>
              {MOCK_TECHNOLOGY_FILTERS.map((tech) => (
                <button
                  key={tech}
                  onClick={() => handleTechSelect(tech)}
                  className="shrink-0"
                >
                  <Badge
                    variant={selectedTech === tech ? 'primary' : 'outline'}
                    className="cursor-pointer transition-all font-mono text-xs"
                  >
                    {tech}
                  </Badge>
                </button>
              ))}
            </div>

            {/* Content Display: Loading / Empty / Grid / List */}
            {isLoading ? (
              /* Loading Skeletons */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <Card key={idx} variant="default" className="p-6 flex flex-col gap-4">
                    <Skeleton shape="rectangular" className="h-48 w-full" />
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
            ) : projectData.data.length === 0 ? (
              /* Empty Search State */
              <Card variant="outline" className="p-12 text-center flex flex-col items-center gap-4 max-w-lg mx-auto my-12">
                <div className="h-16 w-16 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.1] text-blue-500 dark:text-blue-400 flex items-center justify-center">
                  <Search className="h-8 w-8 text-blue-500 dark:text-blue-400" />
                </div>
                <Heading level={3} size="h3">
                  No Projects Found
                </Heading>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  No matching engineering projects were found for &quot;{searchTerm || selectedTech}&quot;. Try adjusting your search query or technology filter.
                </p>
                <Button
                  variant="outline"
                  leftIcon={<RotateCcw className="h-4 w-4 text-blue-500 dark:text-blue-400" />}
                  onClick={handleClearFilters}
                  className="mt-2 font-mono"
                >
                  Reset All Filters
                </Button>
              </Card>
            ) : viewMode === 'grid' ? (
              /* Grid Layout */
              <StaggerScrollContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projectData.data.map((project) => (
                  <StaggerScrollItem key={project.id}>
                    <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full transition-all duration-200">
                      <div>
                        {/* Cover Image Illustration */}
                        <div className="h-44 w-full rounded-2xl bg-slate-100/70 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.08] flex items-center justify-center relative overflow-hidden mb-5 group backdrop-blur-sm">
                          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-violet-600/10 opacity-50 group-hover:opacity-100 transition-opacity" />
                          <div className="flex flex-col items-center gap-2 text-slate-500 dark:text-slate-400 z-10 font-mono">
                            <Code2 className="h-8 w-8 text-blue-500 dark:text-blue-400 group-hover:scale-110 transition-transform" />
                            <span className="text-xs font-bold text-[var(--text)]">{project.category}</span>
                          </div>
                          {project.isFeatured && (
                            <Badge variant="primary" size="sm" className="absolute top-3 right-3 shadow-md font-mono">
                              Featured
                            </Badge>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h3 className="font-extrabold text-lg text-[var(--text)] tracking-tight hover:text-blue-500 transition-colors">
                            {project.title}
                          </h3>
                        </div>

                        <p className="text-sm text-[var(--muted)] leading-relaxed line-clamp-3">
                          {project.summary}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {project.technologies.map((t, i) => (
                            <Badge key={i} variant="outline" size="sm" className="font-mono text-xs">
                              {t}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* Card Footer Action Buttons */}
                      <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-amber-500" /> {project.starsCount}</span>
                          <span className="flex items-center gap-1"><GitFork className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" /> {project.forksCount}</span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <a href={project.githubUrl} target="_blank" rel="noreferrer">
                            <Button variant="outline" size="sm" leftIcon={<Code2 className="h-3.5 w-3.5" />}>
                              GitHub
                            </Button>
                          </a>
                          {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noreferrer">
                              <Button variant="primary" size="sm" rightIcon={<ExternalLink className="h-3.5 w-3.5" />} className="font-bold">
                                Live Demo
                              </Button>
                            </a>
                          )}
                        </div>
                      </div>
                    </Card>
                  </StaggerScrollItem>
                ))}
              </StaggerScrollContainer>
            ) : (
              /* List Layout */
              <StaggerScrollContainer className="flex flex-col gap-4">
                {projectData.data.map((project) => (
                  <StaggerScrollItem key={project.id}>
                    <Card variant="default" isHoverable className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-200">
                      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 flex-1">
                        <div className="h-16 w-16 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] shrink-0 flex items-center justify-center text-blue-500 dark:text-blue-400 font-bold">
                          <Code2 className="h-8 w-8 text-blue-500 dark:text-blue-400" />
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-extrabold text-lg text-[var(--text)]">{project.title}</h3>
                            {project.isFeatured && <Badge variant="primary" size="sm" className="font-mono">Featured</Badge>}
                          </div>
                          <p className="text-sm text-[var(--muted)] max-w-2xl leading-relaxed">
                            {project.summary}
                          </p>
                          <div className="flex flex-wrap gap-1.5 mt-2 font-mono text-xs">
                            {project.technologies.map((t, i) => (
                              <Badge key={i} variant="outline" size="sm">{t}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap md:flex-col items-end justify-between gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-200/80 dark:border-white/[0.08] font-mono text-xs">
                        <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
                          <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-amber-500" /> {project.starsCount}</span>
                          <span className="flex items-center gap-1"><GitFork className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" /> {project.forksCount}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <a href={project.githubUrl} target="_blank" rel="noreferrer">
                            <Button variant="outline" size="sm">GitHub</Button>
                          </a>
                          {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noreferrer">
                              <Button variant="primary" size="sm" rightIcon={<ExternalLink className="h-3.5 w-3.5" />} className="font-bold">
                                Live Demo
                              </Button>
                            </a>
                          )}
                        </div>
                      </div>
                    </Card>
                  </StaggerScrollItem>
                ))}
              </StaggerScrollContainer>
            )}

            {/* Pagination Controls */}
            <div className="mt-12">
              <Pagination
                currentPage={projectData.meta.page}
                totalPages={projectData.meta.totalPages}
                onPageChange={(p) => setCurrentPage(p)}
              />
            </div>
          </Container>
        </Section>
      </main>

      {/* Global Footer */}
      <ResponsiveFooter />
    </div>
  );
}
