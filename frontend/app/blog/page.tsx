'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  Search,
  RotateCcw,
  Clock,
  ArrowRight,
  X,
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
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Pagination } from '@/components/ui/pagination';
import {
  FadeUp,
  StaggerScrollContainer,
  StaggerScrollItem,
} from '@/components/animations/motion';
import {
  getBlogPosts,
  getBlogCategories,
  getFeaturedBlogPost,
  BlogPost,
  PaginatedBlogResponse,
} from '@/services/blog';

import { ParticleBackground } from '@/components/ui/particle-background';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [categories, setCategories] = useState<string[]>(['All']);
  const [featuredPost, setFeaturedPost] = useState<BlogPost | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [blogData, setBlogData] = useState<PaginatedBlogResponse>({
    data: [],
    meta: { total: 0, page: 1, limit: 6, totalPages: 1 },
  });

  useEffect(() => {
    Promise.all([getBlogCategories(), getFeaturedBlogPost()]).then(([cats, feat]) => {
      setCategories(cats);
      setFeaturedPost(feat);
    });
  }, []);

  useEffect(() => {
    let isSubscribed = true;
    getBlogPosts({
      search: searchTerm,
      category: selectedCategory,
      page: currentPage,
      limit: 6,
    })
      .then((res) => {
        if (isSubscribed) {
          setBlogData(res);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        if (isSubscribed) {
          console.error('Error loading blog posts:', err);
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
      <Section spacing="md" className="border-b border-[var(--border)] bg-radial-hero">
        <Container size="xl">
          <div className="flex flex-col gap-3">
            <FadeUp delay={0.1}>
              <div className="flex items-center gap-2 font-mono text-xs">
                <Badge variant="primary" icon={<FileText className="h-3.5 w-3.5" />}>
                  TECHNICAL PUBLICATIONS
                </Badge>
                <Badge variant="secondary">ENGINEERING INSIGHTS</Badge>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <Heading level={1} size="display" gradient>
                Engineering Blog & Articles
              </Heading>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="text-base md:text-lg text-[var(--muted)] max-w-3xl leading-relaxed">
                Technical articles on release engineering lifecycle management, database deployment automation, L2 production operations, and shell scripting.
              </p>
            </FadeUp>

            {/* Stats Bar */}
            <FadeUp delay={0.4}>
              <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 pt-6 border-t border-[var(--border)] text-xs sm:text-sm font-mono">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-blue-400">{blogData.meta.total}</span>
                  <span className="text-[var(--muted)]">Articles Published</span>
                </div>
                <div className="hidden sm:block h-4 w-px bg-white/[0.1]" />
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-xl text-emerald-400">Shrinath Bhosale</span>
                  <span className="text-[var(--muted)]">Author & Engineer</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </Container>
      </Section>

      {/* Main Content */}
      <main className="flex-1">
        {/* Featured Article Banner */}
        {featuredPost && !searchTerm && selectedCategory === 'All' && (
          <Section spacing="md" className="border-b border-[var(--border)]">
            <Container size="xl">
              <Card variant="glass" className="p-6 md:p-10 relative overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-radial-hero" />
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
                  <div className="flex flex-col gap-3 max-w-3xl">
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <Badge variant="primary" size="sm">Featured Article</Badge>
                      <Badge variant="outline" size="sm">{featuredPost.category}</Badge>
                      <span className="text-xs text-[var(--muted)] font-medium font-mono flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#4F39F6] dark:text-blue-400" /> {featuredPost.readingTime}
                      </span>
                    </div>

                    <Heading level={2} size="h2" gradient className="leading-snug">
                      {featuredPost.title}
                    </Heading>

                    <p className="text-sm md:text-base text-[var(--muted)] leading-relaxed">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex items-center gap-4 pt-2 font-mono text-xs">
                      <Link href={`/blog/${featuredPost.slug}`}>
                        <Button rightIcon={<ArrowRight className="h-4 w-4" />} className="font-bold shadow-lg shadow-indigo-500/25">
                          Read Full Article
                        </Button>
                      </Link>
                      <span className="text-xs text-[var(--muted)] font-medium font-mono flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#4F39F6] dark:text-blue-400" /> {featuredPost.publishedAt}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </Container>
          </Section>
        )}

        <Section spacing="md">
          <Container size="xl">
            {/* Search and Category Filter Controls */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Input
                  placeholder="Search articles, tags, or topics..."
                  value={searchTerm}
                  onChange={(e) => {
                    setIsLoading(true);
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  leftIcon={<Search className="h-4 w-4 text-blue-400 shrink-0" />}
                  rightIcon={
                    searchTerm ? (
                      <button
                        onClick={() => {
                          setSearchTerm('');
                          setCurrentPage(1);
                        }}
                        aria-label="Clear search input"
                        className="hover:text-white text-slate-400 transition-colors p-0.5 rounded"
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
                <span className="text-xs text-[var(--muted)] font-mono font-bold shrink-0 mr-1">
                  CATEGORY:
                </span>
                {categories.map((cat: string) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setIsLoading(true);
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                    className="shrink-0"
                  >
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

            {/* Articles List or Grid */}
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((idx) => (
                  <Card key={idx} variant="default" className="p-6 flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                      <Skeleton shape="text" className="w-20 h-5" />
                      <Skeleton shape="text" className="w-16 h-4" />
                    </div>
                    <Skeleton shape="text" className="w-3/4 h-6" />
                    <Skeleton shape="text" className="w-full h-4" />
                    <Skeleton shape="text" className="w-2/3 h-4" />
                    <div className="flex gap-2 pt-2">
                      <Skeleton shape="text" className="w-12 h-5" />
                      <Skeleton shape="text" className="w-12 h-5" />
                    </div>
                  </Card>
                ))}
              </div>
            ) : blogData.data.length === 0 ? (
              /* Empty Search State */
              <Card variant="outline" className="p-12 text-center flex flex-col items-center gap-4 max-w-lg mx-auto my-8">
                <div className="h-16 w-16 rounded-2xl bg-[#EDE9FE] dark:bg-white/[0.04] border border-[#C4B8FD]/50 dark:border-white/[0.1] text-[#4F39F6] dark:text-blue-400 flex items-center justify-center">
                  <Search className="h-8 w-8 text-[#4F39F6] dark:text-blue-400" />
                </div>
                <Heading level={3} size="h3">
                  No Articles Found
                </Heading>
                <p className="text-sm text-[var(--muted)]">
                  No articles matched your current query &quot;{searchTerm || selectedCategory}&quot;. Try resetting your filters.
                </p>
                <Button
                  variant="outline"
                  leftIcon={<RotateCcw className="h-4 w-4 text-[#4F39F6] dark:text-blue-400" />}
                  onClick={handleResetFilters}
                  className="mt-2 font-mono"
                >
                  Reset All Filters
                </Button>
              </Card>
            ) : (
              <StaggerScrollContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogData.data.map((post: BlogPost) => (
                  <StaggerScrollItem key={post.id}>
                    <Card variant="default" isHoverable className="p-6 flex flex-col justify-between h-full transition-all duration-200">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <Badge variant="outline" size="sm" className="font-mono text-xs">
                            {post.category}
                          </Badge>
                          <span className="text-xs text-[var(--muted)] font-mono font-medium flex items-center gap-1">
                            <Clock className="h-3 w-3 text-[#4F39F6] dark:text-blue-400" /> {post.readingTime}
                          </span>
                        </div>

                        <h3 className="font-bold text-base md:text-lg text-[var(--text)] tracking-tight leading-snug hover:text-[#4F39F6] dark:hover:text-blue-500 transition-colors">
                          {post.title}
                        </h3>

                        <p className="text-xs md:text-sm text-[var(--muted)] mt-2 line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {post.tags.slice(0, 3).map((tag: string, idx: number) => (
                            <Badge key={idx} variant="secondary" size="sm" className="font-mono text-xs">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs text-[var(--muted)] font-mono">
                        <span className="font-medium">{post.publishedAt}</span>
                        <Link href={`/blog/${post.slug}`}>
                          <span className="text-[#4F39F6] dark:text-blue-400 font-bold flex items-center gap-1 hover:underline cursor-pointer">
                            Read Post <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </Link>
                      </div>
                    </Card>
                  </StaggerScrollItem>
                ))}
              </StaggerScrollContainer>
            )}

            {/* Pagination */}
            {blogData.meta.totalPages > 1 && (
              <div className="mt-12">
                <Pagination
                  currentPage={blogData.meta.page}
                  totalPages={blogData.meta.totalPages}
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
