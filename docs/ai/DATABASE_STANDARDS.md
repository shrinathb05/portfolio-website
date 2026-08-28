# Database Standards & Persistence Guidelines

## 1. Relational Database Engine
- **Engine**: PostgreSQL (v16+)
- **ORM / Query Engine**: Prisma ORM
- **Strategy**: Schema-first modeling in `backend/prisma/schema.prisma` with automated migrations (`npx prisma migrate dev`).

## 2. Model & Naming Conventions
- **Database Tables**: Lowercase plural `snake_case` mapped via `@@map` (e.g., `projects`, `case_studies`, `user_tokens`).
- **Database Columns**: Lowercase `snake_case` mapped via `@map` (e.g., `created_at`, `user_id`, `is_published`).
- **TypeScript Models**: PascalCase models (e.g., `Project`, `CaseStudy`) and camelCase fields in code.

```prisma
model Project {
  id          String    @id @default(uuid()) @db.Uuid
  title       String    @db.VarChar(255)
  slug        String    @unique @db.VarChar(255)
  description String    @db.Text
  isPublished Boolean   @default(false) @map("is_published")
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")
  deletedAt   DateTime? @map("deleted_at")

  @@map("projects")
}
```

## 3. Mandatory Model Standards
1. **Primary Keys**: Use **UUID v4** strings (`@id @default(uuid()) @db.Uuid`) for all entity primary keys to prevent ID enumeration attacks.
2. **Audit Fields**: Every database table MUST contain:
   - `createdAt`: `DateTime @default(now())`
   - `updatedAt`: `DateTime @updatedAt`
3. **Soft Delete**: Entities supporting deletion MUST implement soft deletes via `deletedAt DateTime?`. Hard deletes are strictly limited to temporary tokens or explicit purge jobs.
4. **Foreign Keys**: Explicit relational constraints with ON DELETE behavior specified (`Cascade`, `SetNull`, or `Restrict`).

## 4. Indexing & Optimization Strategy
- Add explicit indexes (`@@index([column_name])`) for fields used in:
  - Frequent filtering (`status`, `is_published`)
  - Sorting (`created_at`)
  - Foreign key lookups (`user_id`, `project_id`)
  - Unique queries (`slug`, `email`)

## 5. Migration Workflow
- All database schema changes MUST be executed via Prisma migration files stored under `backend/prisma/migrations/`.
- Never modify applied migration files directly.
- Always run `npx prisma migrate dev --name <migration_description>` during development.
