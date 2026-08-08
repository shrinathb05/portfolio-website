import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  FileText,
} from 'lucide-react';
import { ResponsiveHeader } from '@/components/layout/responsive-header';
import { ResponsiveFooter } from '@/components/layout/responsive-footer';
import { Section } from '@/components/ui/section';
import { Container } from '@/components/ui/container';
import { Heading } from '@/components/ui/heading';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getBlogPostBySlug, getBlogPosts, BlogPost } from '@/services/blog';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts({ limit: 100 });
  return posts.data.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found - Shrinath Bhosale',
    };
  }

  return {
    title: `${post.title} - Shrinath Bhosale Blog`,
    description: post.excerpt,
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
    },
  };
}

export default async function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post: BlogPost | null = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author.name,
      jobTitle: post.author.role,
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
      <Section spacing="md" className="border-b border-[var(--border)] bg-gradient-to-b from-[var(--surface)] to-[var(--background)]">
        <Container size="xl">
          <div className="flex flex-col gap-4 max-w-4xl">
            <Link href="/blog" className="flex items-center gap-2 text-xs font-semibold text-[var(--muted)] hover:text-[var(--primary)] transition-colors w-fit">
              <ArrowLeft className="h-4 w-4" /> Back to All Articles
            </Link>

            <div className="flex items-center gap-3 flex-wrap mt-2">
              <Badge variant="primary" icon={<FileText className="h-3.5 w-3.5" />}>
                {post.category}
              </Badge>
              <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {post.readingTime}
              </span>
              <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" /> {post.publishedAt}
              </span>
            </div>

            <Heading level={1} size="h1" gradient className="leading-snug">
              {post.title}
            </Heading>

            <p className="text-base md:text-lg text-[var(--muted)] leading-relaxed">
              {post.excerpt}
            </p>

            {/* Author Byline */}
            <div className="flex items-center gap-3 pt-3 border-t border-[var(--border)]">
              <div className="h-10 w-10 rounded-full bg-[var(--primary)] text-white flex items-center justify-center font-bold text-sm">
                SB
              </div>
              <div>
                <p className="font-bold text-sm text-[var(--text)]">{post.author.name}</p>
                <p className="text-xs text-[var(--muted)]">{post.author.role}</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Main Article Body */}
      <main className="flex-1">
        <Section spacing="lg">
          <Container size="xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Main Column (8 Cols): Typography Content */}
              <div className="lg:col-span-8 flex flex-col gap-8 text-base text-[var(--text)] leading-relaxed">
                <Card variant="default" className="p-6 md:p-10 space-y-6">
                  <div className="whitespace-pre-line text-sm md:text-base text-[var(--text)] space-y-4">
                    {post.content}
                  </div>
                </Card>

                {/* Article Tags */}
                <div className="flex items-center gap-2 flex-wrap pt-4 border-t border-[var(--border)]">
                  <span className="text-xs font-semibold text-[var(--muted)] flex items-center gap-1">
                    <Tag className="h-3.5 w-3.5" /> Tags:
                  </span>
                  {post.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary" size="sm">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Sidebar Column (4 Cols) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <Card variant="default" className="p-6 flex flex-col gap-4 sticky top-24">
                  <h3 className="font-bold text-base text-[var(--text)] border-b border-[var(--border)] pb-3">
                    About the Author
                  </h3>
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-xl bg-[var(--primary)] text-white flex items-center justify-center font-bold">
                      SB
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[var(--text)]">{post.author.name}</h4>
                      <p className="text-xs text-[var(--muted)]">{post.author.role}</p>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed pt-1">
                    Release Engineer with 5 years of IT experience specializing in enterprise BFSI releases, CI/CD automation, and multi-database operations.
                  </p>

                  <div className="pt-4 border-t border-[var(--border)] flex flex-col gap-2">
                    <Link href="/blog">
                      <Button variant="outline" size="sm" className="w-full" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                        Explore More Articles
                      </Button>
                    </Link>
                    <a href="mailto:bhosaleshri05@gmail.com">
                      <Button variant="primary" size="sm" className="w-full">
                        Contact Author
                      </Button>
                    </a>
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
