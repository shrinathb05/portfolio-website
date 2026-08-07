# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
