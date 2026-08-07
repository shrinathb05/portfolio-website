# Project Context & Engineering Overview

## 1. Project Vision
The **Production-Grade Portfolio Platform** is an enterprise-caliber showcase platform designed specifically for a **Release Engineer / DevOps / Backend Engineer**. Unlike tutorial projects or superficial static portfolios, this platform demonstrates production-ready software engineering, cloud-native architecture, robust automated CI/CD pipelines, high-grade security practices, strict domain isolation, and observability.

## 2. Goals
- **Architectural Excellence**: Showcase Clean Architecture, Domain Isolation, and SOLID principles in TypeScript/Node.js and modern Web technologies.
- **Production-Ready Quality**: Implement zero-compromise error handling, structured logging (Pino), input validation (Zod), and secure request processing.
- **DevOps Showcase**: Demonstrate containerization, infrastructure-as-code, dynamic environment management, multi-stage Docker builds, automated CI/CD workflows, and future Kubernetes deployments.
- **Observability & Reliability**: Support structured JSON logging, standard health check metrics, and readiness for Prometheus/Grafana and Grafana Loki integration.

## 3. Target Users
- **Technical Recruiters & Engineering Managers**: Inspecting high-level features, interactive architecture diagrams, live system status, and deployment metrics.
- **Senior Technical Interviewers & Staff Engineers**: Reviewing codebase structure, module boundaries, database schemas, API design, security implementations, and unit/integration test coverage.
- **Public Visitors**: Viewing interactive project case studies, blog posts, certifications, experience timeline, and contact/newsletter subscription services.

## 4. Architecture Philosophy
- **Hybrid Modular Architecture**: Vertical slice feature modules (`auth`, `projects`, `blog`, `case-studies`, `analytics`, etc.) paired with horizontal shared core services (`config`, `logger`, `middlewares`, `exceptions`, `utils`).
- **Strict Separation of Concerns**: Controllers handle HTTP framing; Services contain business logic; Repositories manage data storage; DTOs/Validation enforce contract boundaries.
- **Defensive & Explicit Design**: Fail fast with explicit error types (`AppError`), strict schema validation (`Zod`), and zero implicit `any` types.

## 5. Development Workflow
1. **Context Alignment**: Inspect `docs/ai/` documentation and `PROMPT_TEMPLATE.md` prior to writing code.
2. **Feature Branching**: Create feature branches (`feature/module-name`) off `dev`.
3. **Test-Driven / Contract-First Implementation**: Define DTOs, Zod schemas, and unit/integration test specifications first.
4. **Clean Execution**: Build feature logic enforcing TypeScript strict mode, formatting with Prettier, and linting with ESLint.
5. **Empirical Verification**: Verify compilation via `npm run build` and `npm run type-check`, test endpoints, inspect logs, and commit changes cleanly.

## 6. Repository Structure
```text
portfolio-website/
├── .github/              # CI/CD Workflows & GitHub Configurations
├── backend/              # Node.js, Express, TypeScript, Prisma Backend Service
│   ├── logs/             # Local runtime logs
│   ├── prisma/           # Database schemas & migrations
│   ├── src/
│   │   ├── config/       # Environment loading & app configuration
│   │   ├── constants/    # Global constants & system definitions
│   │   ├── exceptions/   # Domain exception classes (AppError)
│   │   ├── helpers/      # Pure utility functions
│   │   ├── interfaces/   # Shared contracts & abstraction definitions
│   │   ├── lib/          # External library initializations
│   │   ├── logger/       # Pino logging foundation & middlewares
│   │   ├── middlewares/  # Express middlewares (error, not-found, validate)
│   │   ├── modules/      # Feature-based vertical slices
│   │   ├── types/        # Shared TypeScript types
│   │   └── utils/        # Shared responses (ApiResponse) & wrappers (AsyncHandler)
│   └── tests/            # Unit & Integration test suites
├── docker/               # Container configurations (Dockerfiles, Docker Compose)
├── docs/                 # Platform documentation & AI Knowledge Base (docs/ai/)
├── frontend/             # Single Page / Web application user interfaces
└── scripts/              # Automation, deployment, and operational scripts
```

## 7. Engineering Principles
- **SOLID Principles**: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.
- **DRY (Don't Repeat Yourself)**: Reusable validation wrappers, global error handling, and standardized API response formatters.
- **KISS (Keep It Simple, Stupid)**: Explicit, readable logic over clever abstractions.
- **Explicit Contracting**: Strongly typed interfaces, DTOs, and schemas at every integration boundary.

## 8. Future Roadmap
- **Phase 1 (Foundation)**: Backend architecture setup, configuration, logging, error handling, validation, health check (Completed).
- **Phase 2 (Database & Auth)**: Prisma schema definition, PostgreSQL database migrations, JWT authentication, RBAC.
- **Phase 3 (Core Feature Modules)**: Projects, Experience, Skills, Certifications, Blog, Case Studies, Contact, Newsletter APIs.
- **Phase 4 (Analytics & Dashboard)**: Visitor telemetry, analytics aggregations, admin management dashboard.
- **Phase 5 (Containerization & CI/CD)**: Multi-stage Docker packaging, GitHub Actions matrix workflows, production deployments.
