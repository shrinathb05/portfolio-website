# Enterprise Coding Standards & Guidelines

## 1. Naming Conventions

### File & Folder Naming
- **Folders**: Lowercase kebab-case (e.g., `case-studies/`, `middlewares/`, `not-found/`).
- **TypeScript Files**: Kebab-case with descriptive suffix (e.g., `health.controller.ts`, `project.service.ts`, `auth.middleware.ts`).
- **Interfaces**: PascalCase, prefixed with `I` when representing global structural models or types (e.g., `IValidationErrorDetail`, `IApiResponsePayload`). Domain interfaces inside modules may omit `I` if acting as domain entities.
- **Classes**: PascalCase (e.g., `AppError`, `ApiResponse`, `ProjectService`).
- **Functions & Variables**: camelCase (e.g., `formatZodErrors`, `errorMiddleware`, `apiPrefix`).
- **Constants**: UPPER_SNAKE_CASE (e.g., `DEFAULT_PAGE_LIMIT`, `MAX_FILE_SIZE`).

## 2. TypeScript & Code Hygiene
- **Strict Mode**: `tsconfig.json` MUST have `"strict": true`.
- **No `any` Types**: Explicitly type all variables, function parameters, and return types. Use `unknown` with type narrowing when the type is truly dynamic.
- **Explicit Return Types**: Every public function and method MUST declare an explicit return type.
- **Immutability**: Prefer `readonly` properties for class instances, interface definitions, and DTOs.

## 3. SOLID & Clean Code Principles
1. **Single Responsibility Principle (SRP)**: Each class/module must have exactly one reason to change.
   - *Example*: Controllers handle HTTP responses; Services contain domain logic; Repositories handle database interactions.
2. **Open/Closed Principle (OCP)**: Code entities should be open for extension, but closed for modification.
   - *Example*: Use strategy interfaces for loggers or authentication handlers.
3. **Liskov Substitution Principle (LSP)**: Subtypes must be substitutable for their base types (`AppError` inherits cleanly from `Error`).
4. **Interface Segregation Principle (ISP)**: Keep interfaces small and specialized rather than monolithic.
5. **Dependency Inversion Principle (DIP)**: Depend upon abstractions (interfaces), not concrete implementations.
6. **DRY & KISS**: Never duplicate business logic; prefer clear, simple expressions over clever tricks.

## 4. Error Handling Standards
- Always throw domain exceptions via `AppError` or sub-classes.
- Never swallow exceptions in `catch` blocks without rethrowing or passing to `next(err)`.
- Use `asyncHandler` wrapper on all Express controller routes to ensure rejected Promises reach global error handling middleware.

## 5. Code Review Checklist
Before submitting code for review or commit, verify:
- [ ] No TypeScript compiler errors (`npm run type-check` returns code 0).
- [ ] Production build succeeds (`npm run build` returns code 0).
- [ ] Formatted with Prettier (`npm run format`).
- [ ] All functions have explicit return types.
- [ ] No `console.log` statements (use `logger.info` / `logger.error` via Pino).
- [ ] Inputs are validated via Zod schemas.
- [ ] No sensitive credentials hardcoded in files.
