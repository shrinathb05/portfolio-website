# Platform Security Guidelines & Hardening Guide

## 1. Security Architecture Strategy
The platform implements a multi-layered **Defense-in-Depth** security strategy adhering to **OWASP Top 10** guidelines for API and enterprise web applications.

```
Incoming Request
      │
  ┌───┴─────────────────────────────────────────┐
  │ 1. Network / Edge Layer: CORS & Rate Limits │
  └───┬─────────────────────────────────────────┘
      │
  ┌───┴─────────────────────────────────────────┐
  │ 2. HTTP Security Headers: Helmet            │
  └───┬─────────────────────────────────────────┘
      │
  ┌───┴─────────────────────────────────────────┐
  │ 3. Input Validation Layer: Zod Schemas      │
  └───┬─────────────────────────────────────────┘
      │
  ┌───┴─────────────────────────────────────────┐
  │ 4. Authentication Layer: JWT & Cookies      │
  └───┬─────────────────────────────────────────┘
      │
  ┌───┴─────────────────────────────────────────┐
  │ 5. Authorization & Data Access: RBAC & ORM  │
  └─────────────────────────────────────────────┘
```

## 2. Authentication & Session Management
- **Stateless JWT Tokens**:
  - Short-lived Access Tokens (e.g., 15-minute expiration) passed via Authorization header (`Bearer <token>`).
  - Long-lived Refresh Tokens (e.g., 7-day expiration) stored in **HttpOnly, Secure, SameSite=Strict** cookies.
- **Password Hashing**: Passwords stored using **Argon2id** or **Bcrypt** with dynamic salt generation.
- **Token Invalidation**: Refresh tokens tracked in database table to enable instant session revocation on logout or compromise.

## 3. Input Validation & Injection Defense
- **Strict Validation**: All HTTP payloads (`body`, `query`, `params`) MUST pass through Zod schema validation using `validate(schema)` middleware.
- **SQL Injection Prevention**: Database interactions MUST use Prisma ORM query builder. Direct raw SQL strings are strictly prohibited unless parameterized via `$queryRaw`.
- **Cross-Site Scripting (XSS)**: Sanitize user input strings before persistence and HTML output.

## 4. HTTP Headers & CORS Hardening
- **Helmet Middleware**: Activated globally in `app.ts` to set headers:
  - `Content-Security-Policy` (CSP)
  - `Strict-Transport-Security` (HSTS)
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: SAMEORIGIN`
  - `X-XSS-Protection: 0`
- **CORS Configuration**: Restrict allowed origins in production matching `CORS_ORIGIN` environment variable. Never use `origin: "*"` in production.

## 5. Secrets Management & Environment Security
- **No Hardcoded Credentials**: API keys, database connection strings, and JWT secrets MUST be stored in `.env` and loaded via `src/config/env.ts`.
- **Git Safety**: `.env` and sensitive key files are excluded in `.gitignore`. Provide documented defaults in `.env.example`.
- **Production Secrets**: In deployment pipelines, inject secrets via Docker environment parameters, GitHub Actions Secrets, or cloud secret managers (AWS Secrets Manager / HashiCorp Vault).

## 6. Rate Limiting & Denial of Service Protection
- Apply rate limiting middleware (`express-rate-limit`) to sensitive routes (`/api/v1/auth/login`, `/api/v1/contact`) to prevent brute force and resource exhaustion attacks.
