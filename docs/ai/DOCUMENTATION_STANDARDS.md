# Documentation Standards & Maintenance Guidelines

## 1. Overview & Objectives
Documentation is treated as a **first-class engineering artifact** in this repository. All architecture decisions, API contracts, dependency updates, and maintenance steps must be documented immediately upon implementation.

## 2. Formatting & Markdown Guidelines
- **Standard Markdown**: Use GitHub Flavored Markdown (GFM).
- **Structure**: Every document must start with a `# Level 1 Heading`, followed by a brief summary, table of contents, and organized `## Level 2` sections.
- **Code Blocks**: Always specify syntax language (e.g., ````typescript`, ````json`, ````bash`, ````mermaid`).
- **File Links**: Use relative clickable file links (e.g., `[AppError.ts](../../backend/src/exceptions/AppError.ts)`).

## 3. Core Documentation Ecosystem

```text
docs/
├── ai/                         # Master AI Knowledge Base & Rules
├── api/                        # OpenAPI / Swagger specifications & endpoint guides
├── architecture/               # Architecture diagrams & component interaction docs
├── database/                   # Schema documentation & entity-relationship diagrams
├── ADR/                        # Architecture Decision Records (0001-record-name.md)
├── CHANGELOG.md                # Global version history & release entries
├── journal.md                  # Chronological engineering log
└── requirements.md             # Functional and non-functional platform requirements
```

## 4. Architecture Decision Records (ADR)
When making major architectural choices (e.g., adopting Pino logger, Prisma ORM, Zod validation), create an ADR under `docs/ADR/` following this structure:
```markdown
# ADR 000X: Title of Decision

## Status
[Proposed | Accepted | Superseded | Deprecated]

## Context
What was the problem or requirement driving this decision?

## Decision
What solution was selected and why?

## Consequences
What are the positive and negative tradeoffs of this decision?
```

## 5. Maintenance Rules
- **Changelog**: Update `CHANGELOG.md` after every feature completion following Keep a Changelog formatting.
- **Journal**: Log major implementation milestones in `docs/journal.md`.
- **AI Knowledge Base**: Never overwrite AI Knowledge Base documentation files without explicit user instructions.
