# Architectural Specification & Pattern Guide

## 1. Architecture Overview
The backend is built upon a **Hybrid Modular Architecture** combining **Feature-Based Vertical Slices** with a layered **Clean Architecture**. This pattern guarantees high cohesion within domain feature modules while preserving strict coupling rules across shared core infrastructure.

```
Client Request
      │
      ▼
┌────────────────────────────────────────────────────────┐
│ Global Middlewares (Helmet, CORS, Pino Request Logger) │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│ Route Router & Zod Validation Middleware (validate()) │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│ Controller Layer (HTTP parsing, AsyncHandler)          │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│ Service Layer (Business Logic & Domain Validation)     │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
┌────────────────────────────────────────────────────────┐
│ Repository Layer (Prisma ORM / Data Storage Access)    │
└───────────────────────────┬────────────────────────────┘
                            │
                            ▼
                     PostgreSQL Database
```

## 2. Feature-Based Modular Architecture
Each business domain resides in an isolated vertical slice under `src/modules/<feature>/`. 

### Standard Module Directory Structure:
```text
src/modules/projects/
├── controller/        # HTTP Request handlers & response formatting
├── service/           # Business logic execution & domain rules
├── repository/        # Data access layer interfacing with database/Prisma
├── routes/            # Route declarations & middleware bindings
├── validation/        # Zod validation schemas
├── dto/               # Data Transfer Object definitions
├── interfaces/        # Module-specific TypeScript interface abstractions
├── types/             # Module-specific type definitions
└── index.ts           # Barrel export encapsulating external module boundary
```

## 3. Layer Responsibilities

| Layer | Responsibility | Allowed Imports | Forbidden Imports |
| :--- | :--- | :--- | :--- |
| **Routes** | URL mapping, middleware binding (`validate`, `auth`) | Controllers, Schemas, Middlewares | Repositories, Database Clients |
| **Controller** | Parse HTTP params/body, invoke Service, format `ApiResponse` | Services, DTOs, `ApiResponse`, `AsyncHandler` | Prisma Client, Direct DB Queries |
| **Service** | Execute core domain rules, orchestration, throw `AppError` | Repositories, DTOs, Interfaces, `AppError` | Express Request/Response objects |
| **Repository** | Data persistence operations via Prisma ORM | Prisma Client, Entity Models | Express HTTP context |
| **Validation** | Request payload, query, and path parameter validation | Zod library | Business logic, Database queries |

## 4. Repository Pattern & Data Access
To decouple application business logic from database technology details, all database operations MUST pass through a Repository class or interface:
- **Interface First**: Define repository methods (`findMany`, `findById`, `create`, `update`, `delete`) in `interfaces/`.
- **Implementation**: Implement class using Prisma Client in `repository/`.
- **Mocking**: Enables seamless unit testing of Services using mock repository implementations without touching PostgreSQL.

## 5. Request & Response Lifecycle
1. **Request Ingestion**: Express receives request; Pino `requestLogger` assigns request ID and logs metadata.
2. **Route Selection**: Router matches endpoint and invokes `validate(schema)` middleware.
3. **Payload Parsing**: Zod validates `body`, `query`, and `params`. Invalid requests trigger `ApiResponse.badRequest()`.
4. **Execution**: `asyncHandler` forwards call to `Controller` -> `Service` -> `Repository`.
5. **Success Response**: Controller returns `ApiResponse.success()` / `ApiResponse.created()`.
6. **Error Propagation**: Uncaught errors or explicit `AppError` instances flow to `errorLogger` and `errorMiddleware`.

## 6. Dependency Injection & Decoupling Strategy
- **Current Approach**: Explicit instantiation and barrel exports (`export const projectService = new ProjectService(projectRepository)`).
- **Future Growth Plan**: As the system grows, dependency injection containers (e.g., TSyringe or Awilix) can be introduced seamlessly because layers communicate strictly through interface abstractions.
