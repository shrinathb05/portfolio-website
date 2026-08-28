# Stage 12 — Production Deployment & Infrastructure Specification

## 1. Executive Summary
This document specifies the production deployment architecture, container orchestration rules, environment configuration, database migration strategy, health monitoring, backup procedures, and deployment prerequisites for the Production-Grade Portfolio Platform for Shrinath Bhosale (Release Engineer & DevOps Specialist).

---

## 2. Intended Deployment Architecture

```
                       [ Public Internet / Clients ]
                                     │
                                     ▼ (HTTP :80 / HTTPS :443)
                         ┌───────────────────────┐
                         │ Nginx Reverse Proxy   │ (docker/nginx)
                         └───────────┬───────────┘
                                     │
                 ┌───────────────────┴───────────────────┐
                 │                                       │
                 ▼ (Port 3000)                           ▼ (Port 5000 /api/v1)
    ┌────────────────────────┐              ┌────────────────────────┐
    │ Next.js Frontend       │              │ Express Backend        │
    │ (node:20-alpine)       │              │ (node:20-slim Debian)  │
    │ USER nextjs (UID 1001) │              │ USER expressjs (1001)  │
    └────────────────────────┘              └───────────┬────────────┘
                                                        │
                                                        ▼ (Port 5432)
                                            ┌────────────────────────┐
                                            │ PostgreSQL 16 Alpine   │
                                            │ (Volume: postgres_data)│
                                            └────────────────────────┘
```

---

## 3. Environment Variable Matrix

| Variable | Scope | Production Value / Description | Sensitive |
| :--- | :--- | :--- | :---: |
| `NODE_ENV` | Global | `production` | No |
| `PORT` | Backend / Frontend | `5000` (Backend) / `3000` (Frontend) | No |
| `DATABASE_URL` | Backend | `postgresql://user:pass@postgres:5432/portfolio_db?schema=public` | **YES** |
| `JWT_SECRET` | Backend | High-entropy random 256-bit string | **YES** |
| `JWT_REFRESH_SECRET` | Backend | High-entropy random 256-bit string | **YES** |
| `CORS_ORIGIN` | Backend | `https://shribhosale025.online,http://localhost` | No |
| `NEXT_PUBLIC_API_URL` | Frontend | `https://api.shribhosale025.online` | No |
| `NEXT_PUBLIC_APP_URL` | Frontend | `https://shribhosale025.online` | No |

---

## 4. Production Database Migration Strategy

### 4.1 Safe Migration Protocol
1. **Never use `prisma migrate reset` in production.**
2. **Execute non-destructive migrations**:
   ```bash
   npx prisma migrate deploy
   # OR for direct schema synchronisation:
   npx prisma db push --accept-data-loss=false
   ```
3. **Database Health Verification**:
   ```bash
   curl -f http://localhost:5000/api/v1/health/ready
   ```

---

## 5. Deployment Prerequisites Checklist

1. **Host Server Provisioning**: Linux VM (Ubuntu 22.04/24.04 LTS or Debian 12) with Docker & Docker Compose v2 installed.
2. **Domain & DNS Records**: A/AAAA records pointing `shrinathbhosale.dev` to host IP address.
3. **TLS/SSL Certificates**: Certbot / Let's Encrypt SSL certificates configured on host Nginx or Cloudflare Proxy.
4. **Production Secrets Configuration**: Host `.env` file populated with production credentials.

---

## 6. Rollback & Disaster Recovery Strategy

1. **Container Rollback**:
   ```bash
   docker compose down
   git checkout <last-stable-commit-hash>
   docker compose up -d --build
   ```
2. **Database Volume Backup**:
   ```bash
   docker exec -t portfolio_postgres pg_dump -U portfolio_user portfolio_db > backup_$(date +%Y%m%d_%H%M%S).sql
   ```
3. **Database Restore**:
   ```bash
   cat backup_YYYYMMDD_HHMMSS.sql | docker exec -i portfolio_postgres psql -U portfolio_user -d portfolio_db
   ```
