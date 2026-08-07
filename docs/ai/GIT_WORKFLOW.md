# Git Workflow & Release Management Standard

## 1. Branching Strategy
This repository follows an adapted **Git Flow / GitHub Flow hybrid model** optimized for automated continuous delivery and semantic releases.

```
main (Production)  ───●─────────────────────────● (v1.0.0 Release Tag)
                      ▲                         ▲
                      │                         │ (Release PR)
dev (Development)  ───●───────●─────────●───────●
                              ▲         ▲
                              │         │ (Feature PRs)
feature/*          ───────────┴─────────┘
```

### Branch Types:
- `main`: Production-ready code. Every commit on `main` represents a stable, release-ready deployment.
- `dev`: Primary integration branch. All completed features are merged here first.
- `feature/<module-name>`: Short-lived feature branches created off `dev` (e.g., `feature/analytics-module`, `feature/zod-validation`).
- `release/vX.Y.Z`: Staging branch for preparing production release metadata, changelog updates, and version tags.
- `hotfix/<issue-name>`: Emergency production bugfixes created off `main` and back-merged into `dev`.

## 2. Commit Message Convention
Commit messages MUST strictly follow the **Conventional Commits** specification:

```text
<type>(<scope>): <short summary>

[optional body explaining rationale]
```

### Allowed Types:
- `feat`: A new feature added to the platform.
- `fix`: A bug fix in existing code.
- `docs`: Documentation changes only.
- `style`: Formatting, missing semicolons, no code change.
- `refactor`: Code refactoring without functionality changes.
- `test`: Adding or updating test suites.
- `chore`: Maintenance tasks, package updates, build config.
- `ci`: Changes to CI/CD workflows or scripts.

### Examples:
```bash
git commit -m "feat(backend): implement Pino request logger middleware"
git commit -m "fix(auth): resolve JWT expiration token parsing bug"
git commit -m "docs(ai): create enterprise AI knowledge base"
```

## 3. Semantic Versioning (SemVer)
Version numbers follow `MAJOR.MINOR.PATCH` format (`v1.2.3`):
- **MAJOR**: Breaking API or architectural changes.
- **MINOR**: Backward-compatible new features.
- **PATCH**: Backward-compatible bug fixes and security patches.

## 4. Pull Request & Commit Policy
- Every completed implementation MUST be committed cleanly.
- Code MUST pass all automated static checks before merging:
  1. `npm run type-check` (0 errors)
  2. `npm run build` (0 errors)
  3. Unit and integration tests passing
