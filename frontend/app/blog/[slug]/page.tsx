'use client';

import React, { use, useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  AlertTriangle,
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
import { getBlogPostBySlug, BlogPost } from '@/services/blog';
import { CommentSection } from '@/components/comments/comment-section';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export default function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getBlogPostBySlug(slug).then((res) => {
      setPost(res);
      setIsLoading(false);
    });
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)]">
        <ResponsiveHeader />
        <main className="flex-1 py-16">
          <Container size="xl">
            <div className="space-y-6 max-w-4xl">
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

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)]">
        <ResponsiveHeader />
        <main className="flex-1 flex items-center justify-center py-20">
          <Container size="sm">
            <Card variant="outline" className="p-10 text-center space-y-4">
              <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <Heading level={2} size="h3">Article Not Found</Heading>
              <p className="text-xs md:text-sm text-[var(--muted)]">
                The technical blog article (&quot;{slug}&quot;) could not be located in our index.
              </p>
              <div className="pt-2">
                <Link href="/blog">
                  <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                    Return to Blog Articles Overview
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
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author?.name || 'Shrinath Bhosale',
      jobTitle: post.author?.role || 'Release Engineer',
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text)] transition-colors duration-200">
      {/* JSON-LD Structured Data */}
      <script
        id="json-ld-blog-post"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        suppressHydrationWarning
      />

      <ResponsiveHeader />

      {/* Header Banner */}
      <Section spacing="md" className="border-b border-slate-200/80 dark:border-white/[0.06] bg-radial-hero">
        <Container size="xl">
          <div className="flex flex-col gap-4 max-w-4xl">
            <Link href="/blog" className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-colors w-fit">
              <ArrowLeft className="h-4 w-4" /> Back to All Articles
            </Link>

            <div className="flex items-center gap-2 flex-wrap mt-2">
              <Badge variant="primary">{post.category}</Badge>
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono">
                <Clock className="h-3.5 w-3.5 text-blue-500 dark:text-blue-400" /> {post.readingTime}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono">
                <Calendar className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" /> Published {post.publishedAt}
              </span>
            </div>

            <Heading level={1} size="h1" gradient className="leading-tight">
              {post.title}
            </Heading>

            <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed">
              {post.excerpt}
            </p>

            <div className="flex items-center gap-3 pt-4 border-t border-slate-200/80 dark:border-white/[0.08] mt-2">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-600 to-violet-600 text-white font-bold text-xs flex items-center justify-center shrink-0 border border-white/20 shadow-md">
                SB
              </div>
              <div className="flex flex-col font-mono text-xs">
                <span className="font-bold text-[var(--text)]">{post.author?.name || 'Shrinath Bhosale'}</span>
                <span className="text-[10px] text-blue-600 dark:text-blue-400">{post.author?.role || 'Release Engineer & DevOps Specialist'}</span>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Main Content Body */}
      <main className="flex-1">
        <Section spacing="lg">
          <Container size="xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Main Article Body (8 Cols) */}
              <div className="lg:col-span-8 space-y-6">
                <Card variant="default" className="p-6 md:p-10 space-y-6">
                  <div className="prose dark:prose-invert max-w-none text-xs md:text-sm leading-relaxed text-[var(--text)] whitespace-pre-line">
                    {post.content}
                  </div>
                </Card>

                {post.tags && post.tags.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap pt-4">
                    <Tag className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono">Tags:</span>
                    {post.tags.map((t, idx) => (
                      <Badge key={idx} variant="outline" size="sm" className="font-mono text-xs">
                        #{t}
                      </Badge>
                    ))}
                  </div>
                )}

                {/* YouTube Style Comment Section */}
                <CommentSection targetId={`blog-${post.id}`} targetTitle={post.title} />
              </div>

              {/* Sidebar (4 Cols) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <Card variant="default" className="p-6 flex flex-col gap-4 sticky top-24">
                  <h3 className="font-bold text-base text-[var(--text)] border-b border-slate-200/80 dark:border-white/[0.08] pb-3 font-mono">
                    Article Overview
                  </h3>
                  <div className="space-y-3 text-xs font-mono">
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">Category</span>
                      <span className="font-semibold text-[var(--text)]">{post.category}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">Published Date</span>
                      <span className="font-semibold text-[var(--text)]">{post.publishedAt}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 dark:text-slate-400 block">Reading Time</span>
                      <span className="font-semibold text-[var(--text)]">{post.readingTime}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                    <Link href="/blog">
                      <Button variant="outline" size="sm" className="w-full" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                        All Articles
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
