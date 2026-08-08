# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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

## [v0.4.0] - 2026-08-07

### Added
- **Structured Content Layer Architecture (`content/profile/`)**:
  - Automatically parsed resume source file `DevOpsEngineer.pdf` and constructed 12 structured JSON files (`profile.json`, `summary.json`, `experience.json`, `skills.json`, `projects.json`, `certifications.json`, `education.json`, `contact.json`, `socials.json`, `resume.json`, `seo.json`, `metadata.json`).
  - Implemented typed frontend content services in `frontend/services/` (`profile.ts`, `experience.ts`, `skills.ts`, `contact.ts`, `projects.ts`).
  - Implemented future-ready backend Prisma seed script in `backend/prisma/seeds/profile.seed.ts`.
  - Authored content model architecture documentation in `docs/content-model.md`.
- **Production Pages Implementation**:
  - **Home Page (`app/page.tsx`)**: Complete 8-section engineering portfolio home page (Hero, About Stats Preview, Skills Category Grid, Experience Timeline, Featured Projects Grid, Technical Blog Preview, CTA, and Footer).
  - **Projects Page (`app/projects/page.tsx`)**: Dedicated system showcase page featuring real-time search, technology filter bar, Grid/List view toggle, reusable Pagination controls, Skeleton loading state, and 0-result Empty state.
- **Frontend Architecture & Design System Foundation**: Implemented full design system in `frontend/`:
  - **API Service Layer**: `services/home.ts` and `services/projects.ts` isolating mock data and async fetch functions structured for `/api/v1/projects` REST endpoint integration.
  - **Design Tokens & Theme Engine**: `styles/tokens.ts`, `styles/theme.css` (Dark `#09090B` & Light `#FAFAFA`), `styles/animations.css`, `styles/globals.css`, and `providers/theme-provider.tsx`.
  - **UI Component Suite**: Implemented 15 core components in `components/ui/` (`Button`, `Card`, `Badge`, `Input`, `Textarea`, `Section`, `Heading`, `Container`, `Avatar`, `Spinner`, `Skeleton`, `Modal`, `Toast`, `Tooltip`, `Pagination`).
  - **Custom Hooks**: `useTheme`, `useMediaQuery`, `useToast`, `useModal`.
  - **Responsive Layout System**: `ResponsiveHeader`, `ResponsiveFooter`, `DesktopNavigation`, `MobileNavigation` drawer, `ThemeToggle`.
  - **Framer Motion Architecture**: `components/animations/motion.tsx` (`FadeUp`, `FadeIn`, `SlideLeft`, `SlideRight`, `ScaleIn`, `StaggerContainer`, `ScrollReveal`, `MagneticButton`, `FloatingCard`).

## [v0.3.0] - 2026-08-07

### Added
- **Projects Backend Module**: Complete business domain feature implemented under `src/modules/projects/`:
  - **Prisma Schema & Migration**: Created `Project`, `Technology`, `ProjectImage`, and `ProjectTechnology` models with `20260807183242_add_projects_schema` migration.
  - **Entity & DTOs**: `ProjectEntity` (`project.entity.ts`), `CreateProjectDto`, `UpdateProjectDto`, `ProjectResponseDto`, `ProjectListResponseDto` (`project.dto.ts`).
  - **Repository & Service**: `ProjectRepository` (`project.repository.ts`) subclassing `BaseRepository`, `ProjectService` (`project.service.ts`) with slug generation, search filtering, tag syncing, and soft deletes.
  - **Controllers & Routes**: `ProjectController` (`project.controller.ts`) and Express router (`projects.routes.ts`) mounted at `/api/v1/projects`.
  - **Validation & Mappers**: Zod schemas (`project.validation.ts`) for create, update, params, and list queries; data mappers (`project.mapper.ts`).
- **Comprehensive API Testing Suite**:
  - Integrated Vitest and Supertest testing framework (`vitest.config.mts`).
  - Implemented 15 integration tests in `tests/integration/projects.api.test.ts` covering empty DB checks, RBAC guards, creation, validation, search, slug lookup, update, and soft deletion.

## [v0.2.0] - 2026-08-07

### Added
- **Authentication Service Module**: Implemented core authentication business logic service in `src/modules/identity/auth/`:
  - **Service**: `AuthenticationService` (`auth.service.ts`) providing `validateUser()`, `registerUser()`, `loginUser()`, `logoutUser()`, `refreshSession()`, and `verifySession()`.
  - **Validation & DTOs**: `registerSchema`, `loginSchema`, `refreshTokenSchema` (`auth.validation.ts`), `RegisterDto`, `LoginDto`, `ClientInfoDto`, `AuthResponseDto` (`auth.dto.ts`).
  - **Constants & Types**: `auth.constants.ts`, `auth.types.ts`, `index.ts`, `README.md`.
- **Authorization Infrastructure Module**: Created reusable RBAC & permission module under `src/modules/identity/authorization/`:
  - **Service**: `AuthorizationService` (`authorization.service.ts`) providing `getPermissionsForRole()`, `hasRoleRank()`, `hasPermission()`, `hasPermissions()`, and `authorize()`.
  - **Role Hierarchy**: `ROLE_HIERARCHY` (`authorization.constants.ts`) rank ordering (`ADMIN` > `USER` > `GUEST`).
  - **Permission Model**: Fine-grained domain permissions (`permission.constants.ts`, `PERMISSIONS`, `ROLE_PERMISSIONS`).
  - **Types & Specification**: `permission.types.ts`, `authorization.types.ts`, `index.ts`, `README.md`.

- **Session Infrastructure Module**: Created reusable session persistence layer under `src/modules/identity/session/`:
  - **Prisma Migration**: Generated and applied `20260807181747_add_user_sessions` migration creating `user_sessions` table.
  - **Entity**: `SessionEntity` (`session.entity.ts`) with computed `isActive`, `isRevoked`, and `isExpired` getters.
  - **Repository**: `SessionRepository` (`session.repository.ts` & `session.repository.interface.ts`) subclassing `BaseRepository` with `findByTokenHash()`, `findActiveByUserId()`, `revokeSession()`, and `revokeAllUserSessions()`.
  - **Service**: `SessionService` (`session.service.ts`) encapsulating session creation, validation, single revocation, and bulk user session revocation.
  - **DTOs & Mapper**: `CreateSessionDto`, `SessionResponseDto` (`session.dto.ts`), `session.types.ts`, and transformation mapper `toSessionResponseDto` (`session.mapper.ts`).

- **JWT Infrastructure Module**: Created reusable stateless JWT module under `src/modules/identity/jwt/`:
  - Installed `jsonwebtoken` (`^9.0.2`) and `@types/jsonwebtoken` (`^9.0.5`).
  - **Service**: `JWTService` (`jwt.service.ts`) providing `generateAccessToken()`, `generateRefreshToken()`, `verifyAccessToken()`, `verifyRefreshToken()`, `decodeToken()`, and `generateTokenPair()`.
  - **Validation & Types**: Zod schemas (`jwt.validation.ts`) for token string format and payload claims (`jwtAccessPayloadSchema`, `jwtRefreshPayloadSchema`); type definitions (`jwt.types.ts`).
  - **Environment Configuration**: Extended `env.ts` with `jwt.secret`, `jwt.refreshSecret`, `jwt.expiresIn`, and `jwt.refreshExpiresIn`.

- **Password Security Module**: Created reusable password security module under `src/modules/identity/password/`:
  - Installed `bcrypt` (`^5.1.1`) and `@types/bcrypt` (`^5.0.2`).
  - **Service**: `PasswordService` (`password.service.ts`) providing `hash()`, `compare()`, `validateStrength()`, and CSPRNG `generateTemporaryPassword()`.
  - **Validation**: Zod schema (`password.validation.ts`) enforcing minimum length, uppercase, lowercase, number, and special character rules.
  - **Constants & Types**: `password.constants.ts` (salt rounds, min/max length, regexes), `password.types.ts` (`IPasswordStrengthResult`), `index.ts`, `README.md`.

- **Role Domain Layer**: Created complete domain layer under `src/modules/identity/role/`:
  - **Entity**: `RoleEntity` (`role.entity.ts`) with computed `isSystemRole` and `isDeleted` getters.
  - **Repository**: `RoleRepository` (`role.repository.ts` & `role.repository.interface.ts`) subclassing `BaseRepository` with `findById`, `findByName`, `create`, `update`, `softDelete`, and `findMany`.
  - **Service**: `RoleService` (`role.service.ts`) encapsulating role business rules and enforcing system role protection (prevents deletion or renaming of `ADMIN`, `USER`, `GUEST`).
  - **Validation**: Zod schemas (`role.validation.ts`) for `createRoleSchema`, `updateRoleSchema`, `roleQuerySchema`, `roleIdParamSchema`.
  - **DTOs & Mapper**: DTOs (`role.dto.ts`) and transformation mapper `toRoleResponseDto` (`role.mapper.ts`) with computed `isSystemRole` and `userCount`.
  - **Progress Tracker**: Created milestone progress tracking document `docs/progress/M2-identity.md`.

- **User Domain Layer**: Created complete domain layer under `src/modules/identity/user/`:
  - **Entity**: `UserEntity` (`user.entity.ts`) with computed `fullName` and `isDeleted` getters.
  - **Repository**: `UserRepository` (`user.repository.ts` & `user.repository.interface.ts`) subclassing `BaseRepository` with `findById`, `findByEmail`, `create`, `update`, `softDelete`, and `findMany`.
  - **Service**: `UserService` (`user.service.ts`) encapsulating domain business rules without authentication framing.
  - **Validation**: Zod schemas (`user.validation.ts`) for `createUserSchema`, `updateUserSchema`, `userQuerySchema`, `userIdParamSchema`.
  - **DTOs & Mapper**: DTOs (`user.dto.ts`) and security transformation mapper `toUserResponseDto` (`user.mapper.ts`) stripping hashed passwords.
- **Identity Module Foundation**: Created feature-based modular structure under `src/modules/identity/` with dedicated sub-modules (`auth/`, `user/`, `role/`, `session/`, `shared/`), barrel exports (`index.ts`), and architectural READMEs.
- **Identity Types & Constants**: Defined strongly-typed DTO contracts, JWT payloads, and constants:
  - Auth: `auth.types.ts`, `auth.constants.ts`
  - User: `user.types.ts`, `user.constants.ts`, `user.mapper.ts` (`toUserResponseDto`)
  - Role: `role.types.ts`, `role.constants.ts` (RBAC `PermissionScope` & `SYSTEM_ROLES`)
- **Identity Module Documentation**: Authored system specification guide in `docs/modules/identity.md` covering API contracts, database schemas (`User`, `Role`, `UserSession`), authentication sequence flow, and security hardening rules.
- **Generic Repository Pattern Foundation**: Created abstract generic `BaseRepository` (`src/shared/database/BaseRepository.ts`), `IBaseRepository` interface contract (`src/shared/database/Repository.interface.ts`), and options types (`src/shared/database/Repository.types.ts`) encapsulating `findById`, `findMany`, `create`, `update`, `delete` (soft delete support), and `count`.
- **Reusable Prisma Database Layer**: Created singleton Prisma Client instance (`src/lib/prisma.ts`) with development HMR protection and environment-specific query logging.
- **Centralized Database Configuration**: Implemented `connectDatabase()`, connection ping verification `checkDatabaseConnection()`, and graceful shutdown `disconnectDatabase()` in `src/config/database.ts`.
- **Health Check Integration**: Updated health module (`src/modules/health/`) to query real-time database status via `checkDatabaseConnection()`, returning application status (`UP`/`DEGRADED`), database status (`HEALTHY`/`UNHEALTHY`), ISO timestamp, and environment details.
- **PostgreSQL Schemas**: Created `User` and `Role` models implementing UUID v4 primary keys, audit timestamps (`createdAt`, `updatedAt`), soft delete fields (`deletedAt`), and relational index constraints.
- **Migrations**: Generated initial database SQL migration (`20260807065000_init_users_and_roles`).
- **Validation & Logging**: Added Zod validation system (`validate` middleware) and Pino centralized HTTP request/error logging.
- **AI Knowledge Base**: Authored enterprise AI Knowledge Base documentation in `docs/ai/`.






## [v0.1.0] - 2026-08-07

### Added
- **Backend Core**: Express server bootstrap, TypeScript configuration, health check endpoint (`GET /api/v1/health`), graceful shutdown handling (`SIGINT`/`SIGTERM`), and standard project structure.
