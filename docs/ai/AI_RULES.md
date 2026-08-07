# Mandatory AI Rules & Operational Constraints

> **CRITICAL DIRECTIVE**: All AI coding assistants interacting with this codebase MUST strictly adhere to the following rules without exception.

## 1. Governance & File System Rules
1. **Never Delete Files**: Do not delete existing files or directories unless explicitly instructed by the user.
2. **Never Rename Folders or Files**: Do not rename folders, modules, or files without explicit written consent.
3. **Never Overwrite Documentation**: Never delete or erase existing documentation in `docs/` or `README.md`. Always update, append, or refine.
4. **Scope Control**: Strictly obey the `ALLOWED TO MODIFY` and `DO NOT MODIFY` constraints in every prompt. Never alter `frontend/**`, `docker/**`, `.github/**`, or `scripts/**` when working on `backend/**` tasks unless instructed.
5. **No Unrequested Dependencies**: Never install new npm packages or modify `package.json` unless the user explicitly requests package additions.

## 2. Architectural & Code Quality Rules
6. **Follow Feature-Based Modular Architecture**: All domain code MUST be structured under `src/modules/<feature_name>/` using dedicated `controller/`, `service/`, `repository/`, `routes/`, `validation/`, `dto/`, `interfaces/`, and `types/` sub-folders.
7. **Always Reuse Existing Code & Utilities**:
   - Throw domain errors using [`AppError`](../../backend/src/exceptions/AppError.ts).
   - Format HTTP JSON responses using [`ApiResponse`](../../backend/src/utils/ApiResponse.ts).
   - Wrap async Express route handlers using [`asyncHandler`](../../backend/src/utils/AsyncHandler.ts).
   - Validate payloads using [`validate(schema)`](../../backend/src/middlewares/validate.middleware.ts).
   - Log errors and events using Pino [`logger`](../../backend/src/logger/logger.ts).
8. **TypeScript Strictness**: Zero implicit `any` types. All functions must declare explicit parameter and return types.
9. **Never Mask Errors**: Never swallow exceptions silently, use empty `catch` blocks, or return generic fallback data without logging.

## 3. Documentation & Post-Execution Rules
10. **Always Update Documentation After Implementation**:
    - Update `CHANGELOG.md` under the appropriate release version header.
    - Log significant progress milestones in `docs/journal.md`.
    - Update `docs/ai/` documentation if new architectural modules or standards were established.
11. **Always Commit Changes to Git**: After completing each task/phase, verify compilation, stage modified files, and create a clean git commit using Conventional Commit format (e.g., `feat(module): description`).
12. **Mandatory Self-Review**: Run `npm run type-check` and `npm run build` to verify clean compilation before declaring a task done.
