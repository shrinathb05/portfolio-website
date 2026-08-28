# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [v1.3.0] - 2026-08-08

### Added
- **Managed Cloud Deployment Support (Vercel + Render + Supabase + Cloudflare)**:
  - **Dual-Architecture Strategy**: Prepared application for Mode A (Self-Hosted Docker/VPS) and Mode B (Managed Cloud Free Tier).
  - **Prisma Supabase Pooling**: Added `directUrl = env("DIRECT_URL")` to `schema.prisma` for PgBouncer connection pooling compatibility.
  - **Dynamic API Client (`frontend/lib/api.ts`)**: Built helper for dynamic API URL resolution supporting both relative VPS paths and cross-origin Vercel/Render URLs.
  - **Render Infrastructure-as-Code (`render.yaml`)**: Created Render blueprint specification for zero-downtime backend deployment from GitHub.
  - **Vercel Configuration (`frontend/vercel.json` & `frontend/next.config.ts`)**: Added Vercel build settings and API rewrites support.
  - **Configurable Cookie & Security Headers**: Made cookie `SameSite` and `Secure` attributes environment-configurable (`COOKIE_SAME_SITE`) for cross-domain auth support.
  - **Managed Cloud Guide (`docs/MANAGED_CLOUD_DEPLOYMENT.md`)**: Authored step-by-step setup documentation for Vercel, Render, Supabase, Cloudflare, and DNS routing.

## [v1.2.0] - 2026-08-08

### Added
- **Stage 12 — Production Deployment Preparation & Audit**:
  - **Deployment Specification (`docs/DEPLOYMENT.md`)**: Authored enterprise deployment guide detailing container topology, environment variables, safe Prisma migrations, disaster recovery backups, and host prerequisites.
  - **Production Docker Image Builds**: Verified multi-stage Docker builds (`portfolio-website-frontend:latest` and `portfolio-website-backend:latest`) running as unprivileged non-root users (`USER nextjs` & `USER expressjs`).
  - **Prerequisites Audit**: Documented missing external cloud deployment prerequisites (Cloud VM / ECS cluster, domain DNS records, SSL/TLS termination certificates, live database secrets).

## [v1.1.0] - 2026-08-08

### Added
- **Stage 11 — Full QA + Production Readiness**:
  - **Global Error Boundary (`frontend/app/error.tsx`)**: Created user-friendly React error boundary component for graceful client component failure recovery.
  - **Global 404 Handler (`frontend/app/not-found.tsx`)**: Created styled 404 page for missing pages or invalid route URLs.
  - **Production Readiness Specification (`docs/PRODUCTION_READINESS.md`)**: Authored final system audit checklist validating architecture, frontend, backend, security, DevOps, SEO, and performance requirements.
  - **Final System Quality Gate Verification**: 100% test pass rate across Vitest backend suite (19/19), Next.js production build (25/25 static & dynamic pages prerendered), TypeScript (0 errors), ESLint (0 errors), and Docker Compose orchestration.

## [v1.0.0] - 2026-08-08

### Added
- **Stage 9 — SEO Architecture & Search Engine Optimization**:
  - **Comprehensive Metadata Matrix**: Added route-level metadata layouts across all public routes (`/about`, `/projects`, `/experience`, `/skills`, `/problems`, `/blog`, `/certifications`, `/resume`, `/contact`) with unique title tags, meta descriptions, and canonical URLs.
  - **Dynamic Sitemap & Robots (`app/sitemap.ts` & `app/robots.ts`)**: Built dynamic sitemap generator mapping all static pages and dynamic case study/blog article slugs. Built robots.txt restricting `/admin/`, `/login`, `/api/`.
  - **Open Graph & Twitter Social Sharing Cards**: Created high-resolution Open Graph banner image (`public/og-image.jpg`) and configured `og:title`, `og:description`, `og:image`, and `twitter:card`.
  - **Structured Data (JSON-LD Schemas)**: Injected `Person` and `WebSite` schemas into root layout, `TechArticle` schema into case study views, and `BlogPosting` schema into blog article views.
  - **Indexing Controls**: Configured explicit `noindex, nofollow` metadata on administrative routes (`/admin` and `/login`).

- **Stage 10 — Performance Optimization**:
  - **Font Display Strategy**: Configured `next/font/google` (`Geist` and `Geist_Mono`) with `display: 'swap'` and zero render-blocking HTTP requests.
  - **GPU-Accelerated Animations**: Optimized Framer Motion animations to use composite-only properties (`transform` & `opacity`) with fast `0.18s`–`0.25s` durations.
  - **Reduced Motion Accessibility**: Added `@media (prefers-reduced-motion: reduce)` global CSS rule.
  - **Database Indexing**: Verified Prisma schema indexes on heavily queried columns (`slug`, `email`, `roleId`, `isPublished`, `isFeatured`).

## [v0.9.0] - 2026-08-08

### Added
- **Stage 7 — DevOps & Infrastructure**:
  - **Multi-Stage Production Dockerfiles**: Created `frontend/Dockerfile` and `backend/Dockerfile` using `node:20-alpine` base images, multi-stage builds, non-root users (`USER nextjs`, `USER expressjs`), and active container healthcheck probes.
  - **Docker Compose Orchestration (`docker-compose.yml`)**: Created multi-service orchestration comprising PostgreSQL 16 Alpine database with named volume persistence (`postgres_data`), Express backend, Next.js frontend, and Nginx reverse proxy.
  - **Nginx Reverse Proxy & Security (`docker/nginx/`)**: Created Nginx configuration with request forwarding (`/` to frontend, `/api/` to backend), body limit (`10MB`), Gzip compression, and security headers.
  - **GitHub Actions CI/CD Pipeline (`.github/workflows/ci.yml`)**: Configured automated multi-job pipeline performing ESLint, TypeScript type-check, Prisma schema validation, PostgreSQL database testing, Vitest integration testing, Next.js build, and Docker container build verification.
  - **Health & Readiness Endpoints**: Added `GET /api/v1/health` and `GET /api/v1/health/ready` endpoints in Express backend.

- **Stage 8 — Platform Security Hardening**:
  - **Rate Limiting Protection (`express-rate-limit`)**: Implemented standard rate limiting (`100 req / 15 min`) for API browsing and strict rate limiting (`10 req / 15 min`) for authentication (`/auth/login`, `/auth/register`) and contact submissions (`/contact`).
  - **HTTP Security Headers & CORS**: Hardened Helmet middleware with strict CSP, HSTS, frame protection, referrer policy, and explicit origin validation in CORS middleware.
  - **Cookie Security & CSRF Defense**: Configured refresh tokens in `HttpOnly, Secure, SameSite=Lax` cookies with token-based `Authorization: Bearer` authentication architecture.
  - **Request Body & Validation Safeguards**: Enforced JSON request body limits (`10MB`), Zod schema validation across all API routes, and Prisma parameterization.

## [v0.8.0] - 2026-08-08

### Added
- **Stage 5 — Authentication System (`/login` & `contexts/auth-context.tsx`)**: Built complete client authentication state provider (`useAuth()`), login page with email/password validation, JWT Bearer token integration, OAuth placeholders, and authentication guards.
- **Stage 6 — Admin Dashboard (`/admin` & Sub-pages)**: Built internal administration platform featuring a responsive sidebar layout, overview metric cards, system SLA monitors, and full CRUD management routes:
  - `/admin` (System Overview & Metrics)
  - `/admin/projects` (Projects Showcase CRUD)
  - `/admin/experience` (Experience Entries CRUD)
  - `/admin/skills` (Skills Matrix Management)
  - `/admin/certifications` (Certifications Management)
  - `/admin/problems` (Case Studies Management)
  - `/admin/blog` (Technical Articles Publishing)
  - `/admin/profile` (Profile Metadata Settings)
  - `/admin/messages` (Contact Inquiries & Mail Reader)

## [v0.7.0] - 2026-08-08

### Added
- **Certifications Showcase Page (`app/certifications/page.tsx`)**: Built professional certifications page featuring badge headers, metrics bar, grid layout for verified credentials, and fallback empty state card highlighting Shrinath's 5 years of production IT experience.
- **Interactive & Printable Resume Page (`app/resume/page.tsx`)**: Built structured resume showcase with PDF download trigger (`/DevOpsEngineer.pdf`), print support via `@media print` CSS engine, professional summary, experience summary, skills summary, and education summary.
- **Contact Page & Backend API Integration (`app/contact/page.tsx` & `backend/src/modules/contact/`)**: Built contact form with Zod schema validation, honeypot spam protection, direct email/LinkedIn/GitHub cards, and backend API integration (`POST /api/v1/contact`).
- **Contact API & Vitest Test Suite (`backend/tests/integration/contact.api.test.ts`)**: Built backend Express contact router with Zod validation, honeypot spam check, and automated integration test suite (4/4 tests passed).

## [v0.6.0] - 2026-08-08

### Added
- **Problems Solved Showcase (`app/problems/page.tsx`)**: Built engineering case studies listing page featuring instant text search, dynamic category filter pills, statistics bar, responsive case study cards, and pagination.
- **Problem Detail Page (`app/problems/[slug]/page.tsx`)**: Built detailed case study architecture supporting Problem Statement, Operational Context, Root Cause Analysis (RCA), Solution & Execution Steps, Verifiable Operational Results, Lessons Learned, and JSON-LD `TechArticle` structured data.
- **Technical Blog Listing (`app/blog/page.tsx`)**: Built engineering blog listing featuring Featured Article spotlight banner, category filter chips, search engine, reading time indicators, and responsive article cards grid.
- **Blog Detail Page (`app/blog/[slug]/page.tsx`)**: Built technical article layout with optimized typography, author metadata, category tags, author bio card, and JSON-LD `BlogPosting` structured data.
- **Structured Content Layer**: Created `content/profile/problems.json` and `content/profile/blog.json` datasets along with service abstractions `services/problems.ts` and `services/blog.ts`.
- **Navigation Integration**: Updated header and footer navigation to include `/problems` and `/blog`.

## [v0.5.0] - 2026-08-08

### Added
- **Dedicated About Page (`app/about/page.tsx`)**: Built Hero with status indicator badge, quick profile fact card, multi-paragraph professional story, core domain cards, education & languages grid, and career navigation CTA.
- **Dedicated Experience Page (`app/experience/page.tsx`)**: Built career history header, metrics bar, staggered vertical timeline cards highlighting client roles (L&T Finance, YES Bank) and C-edge Technologies, checkmarked responsibilities, technology badges, and academic foundation grid.
- **Dedicated Skills Showcase Page (`app/skills/page.tsx`)**: Built technical skills header, metrics bar, instant text search engine, category filter badges, core domain cards, and complete 10-domain technical matrix.
- **Header Navigation Routes**: Updated `ResponsiveHeader` navigation links to point directly to `/about`, `/experience`, and `/skills` routes.

## [v0.4.0] - 2026-08-08

### Added
- **Production Home Page (`app/page.tsx`)**: Built Hero with Shrinath Bhosale branding, status badge, resume PDF download (`/DevOpsEngineer.pdf`), About summary, Experience timeline (Micropoint Computers, Clover InfoTech, C-edge Technologies), Skills matrix, Featured Projects grid, and mailto Contact CTA.
- **Production Projects Showcase Page (`app/projects/page.tsx`)**: Built Projects page header, non-fabricated statistics, instant text search bar, dynamic technology filter chips, Grid/List view toggle, skeleton loading states, empty search state with filter reset, and pagination.
- **Resume Integration (`DevOpsEngineer.pdf`)**: Extracted single source of truth resume data into `content/profile/` JSON schemas and enabled static asset downloading at `/DevOpsEngineer.pdf`.
- **Content Layer & Next.js Build**: Synced `content/profile/` schemas into `frontend/content/` to support Turbopack and static page prerendering.

## [v0.3.0] - 2026-08-07

### Added
- **Projects Backend & Vitest Test Suite**: Created Projects vertical slice module (`src/modules/projects/`) and automated Vitest API integration test suite (`tests/integration/projects.api.test.ts`) with 15/15 passing tests.
- **Frontend Architecture & Design System**: Built Design Tokens, Theme Engine (`dark`/`light`), Framer Motion suite, and 15 reusable UI components in `frontend/components/ui/`.

## [v0.2.0] - 2026-08-07

### Added
- **Database Foundation**: Integrated Prisma ORM (`prisma` & `@prisma/client` v5.10.2).
- **PostgreSQL Schemas**: Created `User` and `Role` models implementing UUID v4 primary keys, audit timestamps (`createdAt`, `updatedAt`), soft delete fields (`deletedAt`), and relational index constraints.
- **Prisma Infrastructure**: Configured singleton Prisma Client instance (`src/lib/prisma.ts`), database connection helpers (`src/config/database.ts`), and seeding template (`prisma/seed.ts`).
- **Migrations**: Generated initial database SQL migration (`20260807065000_init_users_and_roles`).
- **Validation & Logging**: Added Zod validation system (`validate` middleware) and Pino centralized HTTP request/error logging.
- **AI Knowledge Base**: Authored enterprise AI Knowledge Base documentation in `docs/ai/`.

## [v0.1.0] - 2026-08-07

### Added
- **Backend Core**: Express server bootstrap, TypeScript configuration, health check endpoint (`GET /api/v1/health`), graceful shutdown handling (`SIGINT`/`SIGTERM`), and standard project structure.