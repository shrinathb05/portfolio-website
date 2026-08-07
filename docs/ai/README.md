# AI Knowledge Base Master Index

Welcome to the **AI Knowledge Base** for the **Production-Grade Portfolio Platform**.

This directory contains the authoritative specification documents, architectural standards, security guidelines, coding practices, and operational rules governing this codebase.

> **Instruction for AI Assistants**: Before executing any code generation, refactoring, or infrastructure modifications, read and align your proposed solution with the relevant documents listed below.

---

## Knowledge Base Navigation Matrix

| Document | Primary Focus | Key Responsibilities |
| :--- | :--- | :--- |
| 📘 [`PROJECT_CONTEXT.md`](./PROJECT_CONTEXT.md) | Vision & Engineering Overview | Project goals, target users, high-level architecture, roadmap |
| 🏗️ [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Architectural Specifications | Hybrid Modular Architecture, layer boundaries, request flow |
| 🛠️ [`TECH_STACK.md`](./TECH_STACK.md) | Technology Stack | Tech selections, justifications, libraries, ecosystem |
| 💻 [`CODING_STANDARDS.md`](./CODING_STANDARDS.md) | Code Quality & Conventions | Naming conventions, TypeScript strictness, SOLID, Clean Code |
| 📄 [`DOCUMENTATION_STANDARDS.md`](./DOCUMENTATION_STANDARDS.md) | Documentation Strategy | Formatting, ADRs, Changelog maintenance, Journal logging |
| 🔒 [`SECURITY_GUIDELINES.md`](./SECURITY_GUIDELINES.md) | Platform Hardening | JWT, cookies, Zod validation, Helmet, CORS, OWASP rules |
| 🌿 [`GIT_WORKFLOW.md`](./GIT_WORKFLOW.md) | Version Control | Branching strategy, Conventional Commits, SemVer |
| 🌐 [`API_STANDARDS.md`](./API_STANDARDS.md) | REST API Contract | `/api/v1` routes, `ApiResponse` format, HTTP status codes |
| 🗄️ [`DATABASE_STANDARDS.md`](./DATABASE_STANDARDS.md) | Database & ORM | PostgreSQL, Prisma ORM, UUIDs, soft deletes, migrations |
| 🧪 [`TESTING_STANDARDS.md`](./TESTING_STANDARDS.md) | Quality Assurance | Unit tests, integration tests, supertest, coverage targets |
| 📦 [`DEPENDENCY_MANAGEMENT.md`](./DEPENDENCY_MANAGEMENT.md) | Package Governance | Dependency selection, auditing, licensing, SBOM |
| 🚀 [`DEVOPS_STANDARDS.md`](./DEVOPS_STANDARDS.md) | Infrastructure & CI/CD | Multi-stage Docker, GitHub Actions, Pino logging, Prometheus |
| 📋 [`PROMPT_TEMPLATE.md`](./PROMPT_TEMPLATE.md) | Master Prompt Template | Structured template for forming future task prompts |
| 🤖 [`AI_RULES.md`](./AI_RULES.md) | Operational AI Directives | Mandatory rules: scope control, git commits, self-review |

---

## How AI Assistants Must Use This Knowledge Base

1. **Pre-Execution Context Loading**:
   - Read [`AI_RULES.md`](./AI_RULES.md) to understand non-negotiable boundaries.
   - Inspect [`ARCHITECTURE.md`](./ARCHITECTURE.md) and [`CODING_STANDARDS.md`](./CODING_STANDARDS.md) to ensure code aligns with feature-based vertical slices.
   - Check [`SECURITY_GUIDELINES.md`](./SECURITY_GUIDELINES.md) and [`API_STANDARDS.md`](./API_STANDARDS.md) for request validation, error handling, and response signatures.
2. **Implementation**:
   - Write clean, strongly-typed TypeScript code using standard utilities ([`AppError`](../../backend/src/exceptions/AppError.ts), [`ApiResponse`](../../backend/src/utils/ApiResponse.ts), [`asyncHandler`](../../backend/src/utils/AsyncHandler.ts), [`validate`](../../backend/src/middlewares/validate.middleware.ts), [`logger`](../../backend/src/logger/logger.ts)).
3. **Verification**:
   - Execute `npm run type-check` and `npm run build` in `backend/` to verify 0 errors.
4. **Documentation & Commitment**:
   - Update `CHANGELOG.md` and `docs/journal.md`.
   - Stage and commit changes to git using Conventional Commit syntax.
