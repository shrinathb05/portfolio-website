<<<<<<< HEAD
# Backend Dependencies

## express

Purpose

Web framework for building REST APIs.

Why?

- Lightweight
- Large ecosystem
- Easy to learn
- Production proven

Used In

Backend

Installed As

Production Dependency

Documentation

https://expressjs.com

---

## helmet

Purpose

Adds HTTP security headers.

Why?

Improves application security.

Used In

Backend

Installed As

Production Dependency

Documentation

https://helmetjs.github.io
=======
# Backend Dependencies & Package Governance

## 1. Production Dependencies (`dependencies`)

| Package Name | Version | License | Purpose & Rationale |
| :--- | :--- | :--- | :--- |
| **express** | `^4.19.2` | MIT | Core HTTP web framework for REST API routing and middleware pipeline |
| **@prisma/client** | `^5.10.2` | Apache-2.0 | Auto-generated, type-safe database client for PostgreSQL persistence |
| **pino** | `^9.0.0` | MIT | Ultra-fast JSON logger optimized for Grafana Loki log aggregation |
| **pino-http** | `^9.0.0` | MIT | Express middleware for HTTP request/response logging |
| **zod** | `^3.22.4` | MIT | Type-safe schema validation engine for request body, query, and path params |
| **helmet** | `^7.1.0` | MIT | Security middleware enforcing HTTP protection headers (CSP, HSTS, XSS) |
| **cors** | `^2.8.5` | MIT | Cross-Origin Resource Sharing middleware |
| **bcrypt** | `^5.1.1` | MIT | Password hashing library for salted password hashing and verification |
| **jsonwebtoken** | `^9.0.2` | MIT | JSON Web Token library for signing, verifying, and decoding access & refresh tokens |
| **cookie-parser** | `^1.4.6` | MIT | Cookie parsing middleware for HTTP session/refresh token handling |
| **compression** | `^1.7.4` | MIT | HTTP payload response compression (gzip/deflate) |
| **dotenv** | `^16.4.5` | BSD-2-Clause | Environment variable loader from `.env` |

---

## 2. Development Dependencies (`devDependencies`)

| Package Name | Version | License | Purpose & Rationale |
| :--- | :--- | :--- | :--- |
| **typescript** | `^5.3.3` | Apache-2.0 | TypeScript language compiler enforcing strict type safety |
| **prisma** | `^5.10.2` | Apache-2.0 | Prisma ORM CLI for schema management, migrations, and code generation |
| **tsx** | `^4.7.1` | MIT | Fast TypeScript execution engine for development and seeding |
| **nodemon** | `^3.1.0` | MIT | Development process monitor with automatic server reloading |
| **pino-pretty** | `^11.0.0` | MIT | Local development log formatter for human-readable console output |
| **prettier** | `^3.2.5` | MIT | Opinionated code formatter |
| **eslint** | `^8.57.0` | MIT | Pluggable linting utility for TypeScript code hygiene |
| **vitest** | `^3.0.0` | MIT | Ultra-fast unit & integration test runner for Node.js and TypeScript |
| **supertest** | `^7.0.0` | MIT | HTTP assertion library for API integration testing against Express |
| **@types/supertest** | `^6.0.2` | MIT | TypeScript type definitions for supertest |
| **@typescript-eslint/parser** | `^8.0.0` | BSD-2-Clause | ESLint parser for TypeScript AST analysis |
| **@typescript-eslint/eslint-plugin** | `^8.0.0` | MIT | ESLint rules plugin for TypeScript strict quality enforcement |
| **@types/express** | `^4.17.21` | MIT | TypeScript type definitions for Express |
| **@types/node** | `^20.11.24` | MIT | TypeScript type definitions for Node.js runtime |
| **@types/bcrypt** | `^5.0.2` | MIT | TypeScript type definitions for bcrypt library |
| **@types/jsonwebtoken** | `^9.0.5` | MIT | TypeScript type definitions for jsonwebtoken library |

---

## 3. Database Layer & Connection Governance

### Prisma Client Singleton (`src/lib/prisma.ts`)
- **Pattern**: Global Singleton Pattern using `globalThis.prismaGlobal`.
- **Purpose**: Prevents connection pool leaks during development Hot Module Replacement (HMR) and process restarts.
- **Log Levels**: Standardized logging based on `env.nodeEnv` (`['query', 'error', 'warn']` in development, `['error']` in production).

### Database Configuration (`src/config/database.ts`)
- **Centralized Connection**: `connectDatabase()` establishes Prisma PostgreSQL connection during server initialization (`src/server.ts`).
- **Health Verification**: `checkDatabaseConnection()` performs a lightweight `SELECT 1` ping query returning real-time database connectivity status.
- **Graceful Shutdown**: `disconnectDatabase()` cleanly closes PostgreSQL connection pools during process termination (`SIGINT` / `SIGTERM`).

---

## 4. Generic Repository Pattern Infrastructure (`src/shared/database/`)

### Architecture & Design Principles
- **Dependency Inversion Principle (DIP)**: Abstract interface `IBaseRepository<T, ...>` decouples business services from database ORM implementations.
- **Generic Implementation (`BaseRepository.ts`)**: Abstract generic class wrapping Prisma ORM model delegates (`IPrismaModelDelegate`) to eliminate code duplication across domain repositories.
- **Standardized CRUD & Soft Delete**: Encapsulates `findById`, `findMany`, `create`, `update`, `delete` (default soft-delete via `deletedAt`), and `count`.
- **Future Module Integration**: All vertical slice modules (`identity`, `projects`, `blog`, `case-studies`, `skills`, `certifications`) extend `BaseRepository` to inherit type-safe database persistence contracts.

---

## 5. Identity Module Architecture (`src/modules/identity/`)

### Sub-Module Vertical Slices
- **`auth/`**: Token pair DTOs, JWT payloads, login/register types (`auth.types.ts`), and route constants (`auth.constants.ts`).
- **`user/`**: User entity DTOs (`user.types.ts`), bounds/constants (`user.constants.ts`), and security DTO mapper (`user.mapper.ts`).
- **`role/`**: RBAC DTOs, permission scopes (`role.types.ts`), and default role definitions (`role.constants.ts`).
- **`password/`**: Salted password hashing (`bcrypt`), verification, Zod password complexity validation, and CSPRNG temporary password generation (`PasswordService`).
- **`jwt/`**: Stateless JWT Access & Refresh token signing, verification, decoding, and payload claim validation (`JWTService`).
- **`session/`**: Refresh session tracking and session revocation specifications.
- **`shared/`**: Cross-cutting identity password regex validators and token extraction helpers.





>>>>>>> feature/ui-design
