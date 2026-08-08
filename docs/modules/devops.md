# Stage 7 — DevOps & Infrastructure Specification

## 1. Overview
This document specifies the containerization, orchestration, health probing, graceful shutdown, Nginx reverse proxying, and automated CI/CD pipeline architecture for the Production-Grade Portfolio Platform.

---

## 2. Containerization Architecture (Docker)

### Frontend Container (`frontend/Dockerfile`)
- **Base Image**: `node:20-alpine` (Minimal attack surface).
- **Multi-Stage Pipeline**:
  1. `deps`: Installs production & development dependencies via `npm ci`.
  2. `builder`: Compiles Next.js 16 App Router production bundle.
  3. `runner`: Minimal Alpine runtime executing as non-root user `nextjs` (UID 1001).
- **Healthcheck Probe**: `wget --no-verbose --tries=1 --spider http://localhost:3000/ || exit 1`.

### Backend Container (`backend/Dockerfile`)
- **Base Image**: `node:20-slim` (Debian Bookworm Slim for Prisma OpenSSL 3.0 / glibc native runtime compatibility).
- **Multi-Stage Pipeline**:
  1. `builder`: Generates Prisma Client (`npx prisma generate`) and compiles TypeScript (`npm run build`).
  2. `runner`: Production runtime containing only `dist/`, Prisma engines, and production dependencies (`npm ci --omit=dev`), executing as non-root user `expressjs` (UID 1001).
- **Healthcheck Probe**: `curl -f http://localhost:5000/api/v1/health || exit 1`.

---

## 3. Service Orchestration (`docker-compose.yml`)

| Service | Container Name | Image / Build Context | Internal Port | External Port | Healthcheck |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`postgres`** | `portfolio_postgres` | `postgres:16-alpine` | `5432` | Internal | `pg_isready -U portfolio_user` |
| **`backend`** | `portfolio_backend` | `./backend` | `5000` | Internal | `curl -f /api/v1/health` |
| **`frontend`** | `portfolio_frontend` | `./frontend` | `3000` | Internal | `wget -q http://localhost:3000/` |
| **`nginx`** | `portfolio_nginx` | `nginx:1.25-alpine` | `80` | `80:80` | `wget -q http://localhost/nginx-health` |

### Data Persistence Strategy
- PostgreSQL database data is stored in named Docker volume `postgres_data` mapping to `/var/lib/postgresql/data`.
- Restarting containers or redeploying builds does NOT wipe database tables or records.

---

## 4. Reverse Proxy Architecture (`Nginx`)

- **Routing Rules**:
  - `http://localhost/` -> Proxied to `frontend:3000`
  - `http://localhost/api/` -> Proxied to `backend:5000`
  - `http://localhost/nginx-health` -> Returns `200 OK`
- **Security Hardening**:
  - `server_tokens off;` (Hides Nginx version header)
  - `client_max_body_size 10M;` (Limits payload size)
  - `X-Frame-Options: SAMEORIGIN`
  - `X-Content-Type-Options: nosniff`
  - `X-XSS-Protection: 1; mode=block`
  - `Referrer-Policy: strict-origin-when-cross-origin`

---

## 5. Automated CI/CD Pipeline (`.github/workflows/ci.yml`)

### Workflows Triggered
- Pushes to `main`, `dev`, `feature/**`
- Pull Requests targeting `main`, `dev`

### Pipeline Jobs
1. **`backend-ci`**:
   - Spins up PostgreSQL 16 container.
   - Runs `npm ci`, `npm run type-check`, `npm run lint`.
   - Generates Prisma client, applies schema via `npx prisma db push`.
   - Runs Vitest unit & integration test suite (`npm test`).
2. **`frontend-ci`**:
   - Runs `npm ci`, `npm run type-check`, `npm run lint`.
   - Executes production Next.js build (`npm run build`).
3. **`docker-verification`**:
   - Executes `docker build` for both frontend and backend images to verify multi-stage compilation.

---

## 6. Backup & Recovery Strategy

### Database Backup Command
```bash
docker exec -t portfolio_postgres pg_dump -U portfolio_user portfolio_db > backup_$(date +%Y%m%d_%H%M%S).sql
```

### Database Restore Command
```bash
cat backup.sql | docker exec -i portfolio_postgres psql -U portfolio_user -d portfolio_db
```
