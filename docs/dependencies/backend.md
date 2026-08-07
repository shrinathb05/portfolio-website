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
| **@types/express** | `^4.17.21` | MIT | TypeScript type definitions for Express |
| **@types/node** | `^20.11.24` | MIT | TypeScript type definitions for Node.js runtime |
