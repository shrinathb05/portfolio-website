# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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