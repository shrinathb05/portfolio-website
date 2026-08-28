import rawBlogData from '@content/profile/blog.json';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  featuredImage: string;
  content: string;
  technologies: string[];
  relatedPosts?: string[];
  isFeatured?: boolean;
}

export interface BlogFilterQuery {
  search?: string;
  category?: string;
  tag?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedBlogResponse {
  data: BlogPost[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export function getBlogData(): BlogPost[] {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('admin_blog_data');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch {
        // Fallback
      }
    }
  }
  return rawBlogData as BlogPost[];
}

export async function getBlogPosts(query: BlogFilterQuery = {}): Promise<PaginatedBlogResponse> {
  const { search = '', category = 'All', tag = 'All', page = 1, limit = 6 } = query;

  await new Promise((resolve) => setTimeout(resolve, 50));

  const allPosts = getBlogData();
  let filtered = [...allPosts];

  if (search.trim() !== '') {
    const term = search.toLowerCase();
    filtered = filtered.filter(
      (post) =>
        post.title.toLowerCase().includes(term) ||
        post.excerpt.toLowerCase().includes(term) ||
        post.category.toLowerCase().includes(term) ||
        (post.tags && post.tags.some((t) => t.toLowerCase().includes(term)))
    );
  }

  if (category !== 'All') {
    filtered = filtered.filter((post) => post.category === category);
  }

  if (tag !== 'All') {
    filtered = filtered.filter((post) => post.tags && post.tags.includes(tag));
  }

  const total = filtered.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginatedData = filtered.slice(startIndex, startIndex + limit);

  return {
    data: paginatedData,
    meta: {
      total,
      page,
      limit,
      totalPages,
    },
  };
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const allPosts = getBlogData();
  const found = allPosts.find((post) => post.slug === slug);
  return found || null;
}

export async function getFeaturedBlogPost(): Promise<BlogPost | null> {
  const allPosts = getBlogData();
  const featured = allPosts.find((post) => post.isFeatured);
  return featured || allPosts[0] || null;
}

export async function getBlogCategories(): Promise<string[]> {
  const allPosts = getBlogData();
  const categories = Array.from(new Set(allPosts.map((post) => post.category)));
  return ['All', ...categories];
}

export async function getBlogTags(): Promise<string[]> {
  const allPosts = getBlogData();
  const tagsSet = new Set<string>();
  allPosts.forEach((post) => post.tags && post.tags.forEach((tag) => tagsSet.add(tag)));
  return ['All', ...Array.from(tagsSet)];
}
