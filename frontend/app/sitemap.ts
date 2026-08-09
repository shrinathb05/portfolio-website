import type { MetadataRoute } from 'next';
import { getProblemsData } from '@/services/problems';
import { getBlogData } from '@/services/blog';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://shribhosale025.online';
  const currentDate = new Date().toISOString().split('T')[0];

  const staticRoutes = [
    '',
    '/about',
    '/experience',
    '/skills',
    '/projects',
    '/problems',
    '/blog',
    '/certifications',
    '/resume',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const problems = getProblemsData().map((p) => ({
    url: `${baseUrl}/problems/${p.slug}`,
    lastModified: p.updatedAt || p.createdAt || currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const posts = getBlogData().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.updatedAt || post.publishedAt || currentDate,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...problems, ...posts];
}
