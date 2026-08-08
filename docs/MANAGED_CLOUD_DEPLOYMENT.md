# Temporary Managed Cloud Deployment Guide (Mode B)

## 1. Overview & Dual-Architecture Strategy

This repository supports two distinct deployment modes without requiring code changes or vendor lock-in:

- **Mode A — Self-Hosted VPS / Local Docker Compose (Primary Target)**:
  - **Topology**: Cloudflare → VPS → Nginx Reverse Proxy → Next.js Frontend (`:3000`) & Express Backend (`:5000`) → PostgreSQL 16 (`:5432`).
  - **Use Case**: Production self-hosted hosting on personal VPS (e.g. AWS EC2, Hetzner, DigitalOcean) utilizing Docker Compose and host/Nginx TLS termination.

- **Mode B — Temporary Managed Cloud (Free-Tier Stack)**:
  - **Topology**: Cloudflare → Vercel (Next.js Frontend) → Render (Express Backend + Prisma ORM) → Supabase (PostgreSQL Database).
  - **Use Case**: Zero-cost, fully managed cloud hosting for live personal portfolio and job-search demonstrations.

---

## 2. Platform Component Roles

| Service | Platform Provider | Scope & Responsibilities | Free Tier Capabilities |
| :--- | :--- | :--- | :--- |
| **Edge DNS & CDN** | Cloudflare | Authoritative DNS, HTTPS termination, DDoS protection, edge caching | Unlimited free bandwidth & DNS |
| **Frontend Web App** | Vercel | Next.js 16 App Router SSR/SSG compilation, edge CDN deployment | 100 GB bandwidth / month, unlimited deployments |
| **Backend REST API** | Render | Node.js / Express Web Service runtime, Prisma ORM, health checks | 512 MB RAM, 0.1 CPU, automatic HTTPS, free web service |
| **Database** | Supabase | Managed PostgreSQL 16 database, Prisma migration support | 500 MB database storage, transaction pooler |

---

## 3. Environment Variable Matrix

### 3.1 Render Backend Environment Variables
Configure in **Render Dashboard → Service → Environment**:

| Variable | Recommended Production Value | Description |
| :--- | :--- | :--- |
| `NODE_ENV` | `production` | Set Node.js production runtime optimization |
| `PORT` | `10000` | Port assigned by Render runtime |
| `API_PREFIX` | `/api/v1` | Base API router prefix |
| `DATABASE_URL` | `postgresql://postgres.[ref]:[pass]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true` | Supabase PgBouncer transaction connection pooler URL |
| `DIRECT_URL` | `postgresql://postgres.[ref]:[pass]@aws-0-[region].pooler.supabase.com:5432/postgres` | Supabase direct PostgreSQL URL for Prisma DDL migrations |
| `JWT_SECRET` | High-entropy 256-bit random string | Session access token signature key |
| `JWT_REFRESH_SECRET` | High-entropy 256-bit random string | Session refresh token signature key |
| `JWT_EXPIRES_IN` | `15m` | Access token lifespan |
| `JWT_REFRESH_EXPIRES_IN` | `7d` | Refresh token lifespan |
| `COOKIE_SAME_SITE` | `none` (or `lax` if custom subdomain) | Cross-site cookie attribute for cross-domain auth |
| `CORS_ORIGIN` | `https://shribhosale025.online,https://www.shribhosale025.online,https://[your-app].vercel.app` | Comma-separated list of allowed frontend origins |
| `LOG_LEVEL` | `info` | Structured logging verbosity |

### 3.2 Vercel Frontend Environment Variables
Configure in **Vercel Dashboard → Project Settings → Environment Variables**:

| Variable | Recommended Value | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APP_NAME` | `"Shrinath Bhosale Portfolio"` | Application branding title |
| `NEXT_PUBLIC_APP_URL` | `https://shribhosale025.online` | Public frontend URL |
| `NEXT_PUBLIC_API_URL` | `https://[your-backend].onrender.com/api/v1` or `https://api.shribhosale025.online/api/v1` | Target Express API base URL |

---

## 4. Step-by-Step Managed Cloud Setup Protocol

### 4.1 Supabase PostgreSQL Setup
1. Create a free project at [supabase.com](https://supabase.com).
2. Note your database password and region.
3. In Supabase Dashboard → **Project Settings → Database**:
   - Copy the **Transaction Pooler URL** (Port `6543`, `pgbouncer=true`) → Assign to `DATABASE_URL`.
   - Copy the **Direct Connection URL** (Port `5432`) → Assign to `DIRECT_URL`.
4. Run first-time safe Prisma database migration locally:
   ```bash
   cd backend
   DATABASE_URL="your-supabase-pooler-url" DIRECT_URL="your-supabase-direct-url" npx prisma db push
   ```
5. Seed initial data (optional):
   ```bash
   DATABASE_URL="your-supabase-pooler-url" DIRECT_URL="your-supabase-direct-url" npm run prisma:seed
   ```

### 4.2 Render Express Backend Setup
1. Log into [render.com](https://render.com) and create a **New Web Service** connected to your GitHub repository.
2. Select repository root or configure:
   - **Root Directory**: `backend` (or leave root if using [`render.yaml`](../render.yaml))
   - **Build Command**: `npm ci --include=dev --production=false && npx prisma generate && npm run build`
   - **Start Command**: `npm run start`
   - **Health Check Path**: `/api/v1/health`
3. Populate Environment Variables matching Section 3.1.
4. Deploy web service and copy the generated Render service URL (e.g., `https://portfolio-backend.onrender.com`).

### 4.3 Vercel Next.js Frontend Setup
1. Log into [vercel.com](https://vercel.com) and import the repository.
2. Configure project settings:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
3. Add Environment Variables:
   - `NEXT_PUBLIC_APP_URL`: `https://shribhosale025.online`
   - `NEXT_PUBLIC_API_URL`: `https://portfolio-backend.onrender.com/api/v1`
4. Deploy project.

### 4.4 Cloudflare DNS & Custom Domain Setup
1. In Cloudflare Dashboard, add domain `shribhosale025.online`.
2. Configure DNS A / CNAME records:
   - `CNAME @` → `cname.vercel-dns.com` (Proxy status: Proxied 🟠)
   - `CNAME www` → `cname.vercel-dns.com` (Proxy status: Proxied 🟠)
   - `CNAME api` → `portfolio-backend.onrender.com` (Proxy status: Proxied 🟠 if using custom API subdomain)
3. SSL/TLS Encryption Mode: Set to **Full (strict)**.

---

## 5. Security & Authentication Architecture

- **Cross-Origin Authentication**:
  - The frontend accesses the API cross-origin via HTTPS.
  - JWT Access tokens are held in client state / `Authorization: Bearer <token>` header.
  - Refresh tokens are stored in `HttpOnly` cookies configured with `SameSite=none; Secure` in production mode.
- **Security Headers & CORS**:
  - Express backend restricts CORS origins strictly to defined `CORS_ORIGIN` entries (no wildcard `*` with credentials).
  - Helmet CSP automatically merges allowed origins into `connect-src` directives.
  - Rate limiting protects API endpoints (`100 req / 15m` standard, `10 req / 15m` auth/contact).

---

## 6. Verification & Health Probes

Run local quality gates before committing or redeploying:

```bash
# Backend Quality Verification
(cd backend && npm run type-check && npm run lint && npm test && npx prisma validate)

# Frontend Quality Verification
(cd frontend && npm run type-check && npm run lint && npm run build)

# Docker Self-Hosted Compatibility Verification
docker compose config
```

Verify backend health endpoints live on Render:
- `GET https://[your-backend].onrender.com/api/v1/health` → Returns HTTP 200 with application and database status.
- `GET https://[your-backend].onrender.com/api/v1/health/ready` → Returns HTTP 200 readiness signal.

---

## 7. Free-Tier Limitations & Mitigation Strategy

- **Render Cold Starts**: Free-tier Render Web Services spin down after 15 minutes of inactivity. First requests after idle periods may experience a ~30-second delay.
  - *Mitigation*: The frontend includes graceful loading skeletons and toast notifications to handle cold starts smoothly.
- **Supabase Storage Limit**: Free tier provides 500 MB database storage, which is more than sufficient for thousands of portfolio projects, blogs, and case studies.

---

## 8. Seamless Migration Back to Self-Hosted VPS (Mode A)

When moving back to a personal VPS:
1. Provision Linux VM and install Docker Compose.
2. Copy production credentials into `.env`.
3. Execute `docker compose up -d --build`.
4. Re-point Cloudflare A records to the VPS IP address.
5. Zero application code changes are required.
