# 🚀 Production-Grade Portfolio Platform

A flagship production-grade portfolio platform designed for a Release Engineer / DevOps / Production Support Specialist (Shrinath Bhosale), demonstrating Clean Architecture, Domain Isolation, robust DevOps pipelines, security hardening, and enterprise software engineering practices.

---

## 📚 AI Knowledge Base & Documentation

The codebase includes an enterprise-grade AI Knowledge Base in [`docs/ai/`](docs/ai/README.md) governing architecture, coding standards, security guidelines, database schemas, and operational rules:

- 📘 [Project Context](docs/ai/PROJECT_CONTEXT.md)
- 🏗️ [Architecture Specification](docs/ai/ARCHITECTURE.md)
- 🛠️ [Tech Stack & Justifications](docs/ai/TECH_STACK.md)
- 💻 [Coding Standards](docs/ai/CODING_STANDARDS.md)
- 📄 [Documentation Standards](docs/ai/DOCUMENTATION_STANDARDS.md)
- 🔒 [Security Guidelines](docs/ai/SECURITY_GUIDELINES.md)
- 🌿 [Git Workflow & SemVer](docs/ai/GIT_WORKFLOW.md)
- 🌐 [API Standards](docs/ai/API_STANDARDS.md)
- 🗄️ [Database Standards](docs/ai/DATABASE_STANDARDS.md)
- 🧪 [Testing Standards](docs/ai/TESTING_STANDARDS.md)
- 📦 [Dependency Management](docs/ai/DEPENDENCY_MANAGEMENT.md)
- 🚀 [DevOps & VPS Infrastructure Specification](docs/modules/devops.md)
- ☁️ [Managed Cloud Deployment Specification (Vercel + Render + Supabase)](docs/MANAGED_CLOUD_DEPLOYMENT.md)
- 🔒 [Platform Security Guide](docs/modules/security.md)

---

## 🛠️ Quickstart & Local Setup

### 1. Local Development Mode

#### Backend Setup:
```bash
cd backend
npm install
cp .env.example .env
npx prisma generate
npx prisma db push
npm run dev
```

#### Frontend Setup:
```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

---

### 2. Multi-Container Production Orchestration (Docker Compose)

Start PostgreSQL 16 database, Express Backend, Next.js Frontend, and Nginx Reverse Proxy in a single command:

```bash
docker compose up --build -d
```

- **Frontend**: `http://localhost/`
- **Backend API**: `http://localhost/api/v1/health`
- **Nginx Health**: `http://localhost/nginx-health`

---

## 🧪 Testing & Verification

```bash
# Backend Vitest Suite & Linting
(cd backend && npm run type-check && npm run lint && npm test)

# Frontend Build & Linting
(cd frontend && npm run type-check && npm run lint && npm run build)

# Docker Compose Configuration Validation
docker compose config
```

---

## 🔐 Security Features

- **Rate Limiting**: `express-rate-limit` protecting API routes (`100 req/15min`) and auth/contact endpoints (`10 req/15min`).
- **Security Headers**: Helmet CSP, HSTS, frame protection, referrer policy, `X-Content-Type-Options: nosniff`.
- **Session Security**: JWT refresh tokens stored in `HttpOnly, Secure, SameSite=Lax` cookies.
- **Container Hardening**: Multi-stage Alpine images executing as non-root service users (`USER nextjs`, `USER expressjs`).

---

## Author

**Shrinath Bhosale** — Release Engineer & DevOps Specialist