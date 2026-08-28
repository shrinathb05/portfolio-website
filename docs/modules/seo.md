# Stage 9 — SEO Architecture & Search Engine Optimization Guide

## 1. Executive Overview
This document specifies the search engine optimization (SEO) architecture for the Production-Grade Portfolio Platform. The system delivers optimal discoverability, semantic HTML structure, dynamic XML sitemaps, structured schema data, social media sharing cards, and WCAG accessibility compliance.

---

## 2. Core SEO Architecture

### 2.1 Metadata Strategy
- **Root Layout (`app/layout.tsx`)**: Configures `metadataBase`, global fallback titles, template patterns (`%s | Shrinath Bhosale`), keywords, author attribution, and default Open Graph / Twitter card properties.
- **Route Layouts (`app/[route]/layout.tsx`)**: Every indexable public route (`/about`, `/projects`, `/experience`, `/skills`, `/problems`, `/blog`, `/certifications`, `/resume`, `/contact`) exports page-specific title, description, canonical URL, and Open Graph metadata.
- **Private Route Protection**: Administrative gateway (`/login`) and control dashboard (`/admin`) set explicit indexing restrictions:
  ```typescript
  robots: {
    index: false,
    follow: false,
  }
  ```

---

## 3. Metadata Matrix

| Route | Canonical Path | Title Tag | Open Graph Image | Robots |
| :--- | :--- | :--- | :--- | :--- |
| **`/`** | `/` | Shrinath Bhosale - Release Engineer \| DevOps & Production Support Specialist | `/og-image.jpg` | `index, follow` |
| **`/about`** | `/about` | About Shrinath Bhosale - Release Engineer & Production Support Specialist | `/og-image.jpg` | `index, follow` |
| **`/projects`** | `/projects` | DevOps & Technical Projects Showcase - Shrinath Bhosale | `/og-image.jpg` | `index, follow` |
| **`/experience`** | `/experience` | Professional Experience & Career History - Shrinath Bhosale | `/og-image.jpg` | `index, follow` |
| **`/skills`** | `/skills` | DevOps & Technical Skills Matrix - Shrinath Bhosale | `/og-image.jpg` | `index, follow` |
| **`/problems`** | `/problems` | Engineering Case Studies & RCA Investigations - Shrinath Bhosale | `/og-image.jpg` | `index, follow` |
| **`/problems/[slug]`** | `/problems/[slug]` | `[Case Study Title] - Engineering Case Study` | `/og-image.jpg` | `index, follow` |
| **`/blog`** | `/blog` | Technical Blog & DevOps Articles - Shrinath Bhosale | `/og-image.jpg` | `index, follow` |
| **`/blog/[slug]`** | `/blog/[slug]` | `[Article Title] - Shrinath Bhosale Blog` | `/og-image.jpg` | `index, follow` |
| **`/certifications`**| `/certifications`| Certifications & Verified Credentials - Shrinath Bhosale | `/og-image.jpg` | `index, follow` |
| **`/resume`** | `/resume` | Resume & Curriculum Vitae - Shrinath Bhosale | `/og-image.jpg` | `index, follow` |
| **`/contact`** | `/contact` | Contact & Hire Shrinath Bhosale - Release Engineer | `/og-image.jpg` | `index, follow` |
| **`/login`** | `/login` | Admin Gateway Authentication - Shrinath Bhosale | N/A | `noindex, nofollow` |
| **`/admin`** | `/admin` | Admin Control Center - Shrinath Bhosale | N/A | `noindex, nofollow` |

---

## 4. Crawling & Indexing Control

### 4.1 Dynamic Sitemap (`app/sitemap.ts`)
Generates `/sitemap.xml` listing static routes and dynamically fetched case study (`/problems/[slug]`) and blog article (`/blog/[slug]`) URLs.

### 4.2 Dynamic Robots (`app/robots.ts`)
Generates `/robots.txt`:
```txt
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /login
Disallow: /api/

Sitemap: https://shribhosale025.online/sitemap.xml
```

---

## 5. Structured Data (JSON-LD Schemas)

1. **`Person` Schema**: Exported in root layout specifying Shrinath Bhosale's professional identity, sameAs links, job title, and domain expertise.
2. **`WebSite` Schema**: Identifies website authorship and publisher.
3. **`TechArticle` Schema**: Injected into Case Study detail views (`/problems/[slug]`).
4. **`BlogPosting` Schema**: Injected into Blog article detail views (`/blog/[slug]`).
