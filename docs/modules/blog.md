# Technical Blog Architecture & Content Model

## Overview
The **Technical Engineering Blog** (`/blog` and `/blog/[slug]`) publishes in-depth articles covering enterprise release engineering, multi-database deployment automation, and L2 production support scripting.

## Content Model (`content/profile/blog.json`)
Each blog post object adheres to the following interface:

```typescript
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
```

## Routing & SSG
- `/blog`: Paginated listing with Featured Article banner spotlight, real-time search, and category filter chips.
- `/blog/[slug]`: Statically generated detail pages with typography layout, author metadata, category tags, author bio card, and JSON-LD `BlogPosting` structured data.
