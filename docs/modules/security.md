# Stage 8 — Platform Security Architecture & Hardening Guide

## 1. Security Architecture Strategy
The platform implements a multi-layered **Defense-in-Depth** security strategy adhering to **OWASP Top 10** guidelines for modern enterprise applications.

```
Incoming Request
      │
  ┌───┴───────────────────────────────────────────┐
  │ 1. Network / Proxy Layer: Nginx & Rate Limits │
  └───┬───────────────────────────────────────────┘
      │
  ┌───┴───────────────────────────────────────────┐
  │ 2. HTTP Security Headers: Helmet & Nginx      │
  └───┬───────────────────────────────────────────┘
      │
  ┌───┴───────────────────────────────────────────┐
  │ 3. Request Validation: Zod Schemas & Body Size│
  └───┬───────────────────────────────────────────┘
      │
  ┌───┴───────────────────────────────────────────┐
  │ 4. Authentication Layer: JWT & Secure Cookies │
  └───┬───────────────────────────────────────────┘
      │
  ┌───┴───────────────────────────────────────────┐
  │ 5. Authorization & ORM: RBAC Middleware & ORM │
  └───────────────────────────────────────────────┘
```

---

## 2. Authentication & Cookie Security

- **Access Tokens**: Short-lived JWT access tokens passed via `Authorization: Bearer <token>` headers.
- **Refresh Tokens**: Long-lived JWT refresh tokens stored in **HttpOnly, Secure, SameSite=Lax/Strict** cookies (`refresh_token`).
- **Cookie Security Attributes**:
  - `httpOnly: true` (Prevents client-side JavaScript access / XSS theft).
  - `secure: process.env.NODE_ENV === 'production'` (Enforces HTTPS transmission).
  - `sameSite: 'lax'` (Defends against Cross-Site Request Forgery / CSRF).
  - `maxAge: 7 * 24 * 60 * 60 * 1000` (7 days expiration).

---

## 3. CSRF Strategy Decision

- **Decision**: Token-based authentication using `Authorization: Bearer` headers for API requests combined with `SameSite=Lax/Strict` and `HttpOnly` cookie settings for session refresh.
- **Rationale**: Browsers do NOT automatically attach custom `Authorization` headers on cross-site requests (e.g. form submissions or image tags). Combined with `SameSite` cookies, explicit CSRF tokens are unnecessary for standard REST API endpoints.

---

## 4. Rate Limiting Protection

- **Standard Browsing Rate Limiter**: `100 requests / 15 minutes` window per IP address for general API browsing.
- **Strict Rate Limiter**: `10 requests / 15 minutes` window per IP address for sensitive routes:
  - `POST /api/v1/auth/login` (Prevents credential brute-forcing).
  - `POST /api/v1/auth/register` (Prevents spam account creation).
  - `POST /api/v1/contact` (Prevents contact form spamming).

---

## 5. Input Validation & Injection Defense

- **Zod Schema Validation**: Every incoming request payload (`body`, `query`, `params`) is validated against strict Zod schemas via `validate(schema)` middleware.
- **SQL Injection Defenses**: All database interactions execute via Prisma ORM parameterized queries. String concatenation in database queries is strictly forbidden.
- **Honeypot Anti-Spam**: Contact form includes an invisible `honeypot` field. Bot submissions triggering the honeypot are silently accepted without sending notification emails or storing spam.

---

## 6. HTTP Security Headers (Helmet)

Activated globally in Express `app.ts`:
- `Content-Security-Policy` (CSP)
- `Strict-Transport-Security` (HSTS)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`

---

## 7. Container & Ecosystem Security

- **Non-Root Execution**: Docker container images run as non-root unprivileged service users (`USER nextjs` UID 1001, `USER expressjs` UID 1001).
- **Minimal Runtime**: Alpine Linux base images containing zero unnecessary shell utilities.
- **Port Exposure**: PostgreSQL port `5432` is unexposed externally and isolated to the internal `portfolio_net` Docker bridge network.
- **Dependency Audit**: Clean `npm audit` report with `0 vulnerabilities`.
