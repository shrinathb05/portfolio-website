# Master AI Prompt Template

> **Instructions for AI Assistants**: This template MUST be used as the structural format for constructing future task prompts. Prior to executing any prompt generated with this template, inspect the referenced AI Knowledge Base documents in `docs/ai/`.

---

```markdown
<USER_REQUEST>
# PROJECT CONTEXT
You are working on a Production-Grade Portfolio Platform for a Release Engineer / DevOps / Backend Engineer.

This repository follows enterprise software engineering practices, Clean Architecture, and Domain Isolation.

Tech Stack: Node.js, Express, TypeScript, PostgreSQL, Prisma ORM, Pino, Zod, Docker.

------------------------------------------------------------

WORKING DIRECTORY
~/projects/portfolio/portfolio-website

------------------------------------------------------------

ALLOWED TO MODIFY
[Specify explicit files or globs, e.g., backend/src/modules/projects/**]

------------------------------------------------------------

DO NOT MODIFY
[Specify restricted paths, e.g., frontend/**, docs/ai/**, package.json, etc.]

------------------------------------------------------------

TASK
[Clear, unambiguous statement of the task to be performed]

------------------------------------------------------------

REQUIREMENTS
- Requirement 1: [Detailed functional requirement]
- Requirement 2: [Detailed architectural constraint]
- Requirement 3: [Detailed contract / interface requirement]

------------------------------------------------------------

ARCHITECTURE & CODING RULES
- Adhere strictly to Feature-Based Modular Architecture (`src/modules/<feature>/`).
- Use `AppError` for domain exceptions and `ApiResponse` for standard JSON outputs.
- Wrap all async Express controllers with `asyncHandler`.
- Validate all incoming request payloads (`body`, `query`, `params`) using Zod schemas with `validate()`.
- Ensure TypeScript strict mode compliance (`npm run type-check` returns 0 errors).
- Log all operational and uncaught errors via Pino (`logger.error`).

------------------------------------------------------------

SECURITY RULES
- Validate inputs using Zod.
- Never log sensitive credentials, secret keys, or passwords.
- Use parameterized queries / Prisma ORM builder.

------------------------------------------------------------

DOCUMENTATION REQUIREMENTS
- Update `CHANGELOG.md` upon completion.
- Log implementation milestone in `docs/journal.md`.
- Keep documentation intact.

------------------------------------------------------------

TESTING REQUIREMENTS
- Verify implementation via `npm run type-check`.
- Verify production build via `npm run build`.
- Test endpoints via curl or automated integration test.

------------------------------------------------------------

SELF REVIEW & VERIFICATION
Before declaring completion, verify:
1. `npm run type-check` passes with zero errors.
2. `npm run build` succeeds cleanly.
3. Git status shows only allowed paths were modified.
4. Changes are committed to git with Conventional Commit message.

------------------------------------------------------------

EXPECTED OUTPUT
1. List of files created/updated.
2. Code/architecture summary.
3. Verification results.
4. Git commit details.

------------------------------------------------------------

DEFINITION OF DONE
✔ Feature implemented to enterprise standards
✔ Zero TypeScript / compilation errors
✔ Output format verified
✔ Committed cleanly to git
</USER_REQUEST>
```
