# Testing Strategy & Quality Assurance Standards

## 1. Testing Philosophy
The repository enforces automated quality verification across multiple testing tiers: **Unit Tests**, **Integration Tests**, and **API Tests**. Automated tests guarantee that refactoring or new module additions introduce zero regressions.

```
       / \
      /   \     E2E / Playwright Tests (Future)
     /-----\
    /       \   Integration Tests (Supertest & Database)
   /---------\
  /           \ Unit Tests (Services, Helpers, Schemas)
 /-------------\
```

## 2. Test Placement & Structure
All backend tests reside under `backend/tests/`:

```text
backend/tests/
├── unit/               # Isolated unit tests for services, schemas, and utils
│   ├── modules/
│   │   └── health/
│   └── utils/
├── integration/        # Endpoint tests touching full Express HTTP stack
│   └── health.test.ts
└── index.ts            # Test suite entry helper
```

## 3. Testing Tiers & Rules

### Unit Testing
- **Target**: Pure logic, Zod validation schemas, helper functions, and isolated domain Services.
- **Mocking**: Mock external dependencies (e.g., Prisma Client, Pino Logger, third-party APIs).
- **Execution Speed**: Must run in milliseconds without network or database I/O.

### Integration & API Testing
- **Target**: Express routers, controllers, middlewares, error handlers, and database persistence.
- **Tools**: `supertest` to dispatch HTTP requests against `app.ts`.
- **Database**: Run tests against an isolated PostgreSQL test database instance.

## 4. Test Naming & Assertion Conventions
- **Test File Naming**: `<target-file>.test.ts` or `<target-file>.spec.ts`.
- **BDD Style**: Use `describe`, `it` / `test` blocks clearly declaring expected behavior:

```typescript
describe('HealthController', () => {
  describe('GET /api/v1/health', () => {
    it('should return HTTP 200 with status UP and timestamp', async () => {
      const response = await request(app).get('/api/v1/health');
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'UP');
      expect(response.body).toHaveProperty('environment');
    });
  });
});
```

## 5. Coverage Goals & Quality Gates
- **Minimum Unit Test Coverage**: 80%+ line coverage across services and utilities.
- **Critical Paths**: 100% test coverage on authentication, payment/contact logic, and error handlers.
