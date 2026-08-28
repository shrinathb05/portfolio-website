# Dependency Management & Licensing Guidelines

## 1. Dependency Selection Criteria
Before adding any third-party library to `package.json`, evaluate the following mandatory criteria:
1. **Necessity**: Can the required feature be implemented cleanly in pure TypeScript/Node.js without external packages?
2. **Maintenance**: Is the package actively maintained with recent release activity and prompt vulnerability resolution?
3. **Security**: Has the package been audited for security vulnerabilities (`npm audit`)?
4. **License**: Does the package use a permissive open-source license (MIT, Apache 2.0, BSD-3-Clause)? GPL or AGPL licensed libraries are prohibited.
5. **Types**: Does the package provide native TypeScript definitions or active `@types` declarations?

## 2. Dependency Classification

### Production Dependencies (`dependencies`):
Libraries strictly required for production runtime execution:
- `express` (HTTP framework)
- `helmet`, `cors`, `cookie-parser`, `compression` (Security & HTTP processing)
- `pino`, `pino-http` (Logging engine)
- `zod` (Input validation engine)
- `@prisma/client` (Database client)
- `dotenv` (Environment loader)

### Development Dependencies (`devDependencies`):
Tools required for building, testing, linting, and local development:
- `typescript` (TypeScript compiler)
- `tsx`, `nodemon` (Development runtime execution)
- `eslint`, `prettier` (Code quality & formatting)
- `@types/*` (TypeScript type declarations)
- `pino-pretty` (Development log formatter)
- `jest` / `vitest`, `supertest` (Testing suite)

## 3. Dependency Audit & Upgrade Strategy
- Run `npm audit` monthly or via automated GitHub Dependabot security alerts.
- Never run major version upgrades blindly. Perform upgrades in feature branches with full test suite verification.
- Lock exact dependency versions in `package-lock.json`. Always commit `package-lock.json` whenever dependencies change.

## 4. Software Bill of Materials (SBOM) & License Tracking
- Maintain software bill of materials traceability using standard `npm list` / `npm audit` commands.
- Ensure all installed libraries comply with corporate license policies.
