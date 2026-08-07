# Projects Backend System Specification

## Overview
The **Projects Module** is a core business feature of the platform, providing comprehensive data persistence, search/filtering, technology tagging, image galleries, and soft-delete capabilities for portfolio projects.

---

## Data Model (Prisma ORM)

```prisma
model Project {
  id            String    @id @default(uuid()) @db.Uuid
  title         String    @db.VarChar(255)
  slug          String    @unique @db.VarChar(255)
  summary       String?   @db.VarChar(500)
  description   String    @db.Text
  featuredImage String?   @map("featured_image") @db.VarChar(500)
  demoUrl       String?   @map("demo_url") @db.VarChar(500)
  githubUrl     String?   @map("github_url") @db.VarChar(500)
  isFeatured    Boolean   @default(false) @map("is_featured")
  isPublished   Boolean   @default(true) @map("is_published")
  order         Int       @default(0)
  startDate     DateTime? @map("start_date")
  endDate       DateTime? @map("end_date")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")
  deletedAt     DateTime? @map("deleted_at")

  images       ProjectImage[]
  technologies ProjectTechnology[]

  @@index([slug])
  @@index([isPublished])
  @@index([isFeatured])
  @@map("projects")
}
```

---

## API Endpoints

| HTTP Method | Route Path | Authorization | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/projects` | Public | Paginated project listing with filtering & search |
| `GET` | `/api/v1/projects/:id` | Public | Project details lookup by UUID or slug |
| `POST` | `/api/v1/projects` | Admin | Create a new project record |
| `PUT` | `/api/v1/projects/:id` | Admin | Update project details, images, or technology tags |
| `DELETE` | `/api/v1/projects/:id` | Admin | Soft delete a project record |

---

## Verification
- Strict TypeScript compilation (`npm run type-check`) — 0 errors.
- ESLint quality check (`npm run lint`) — 0 errors.
- Integration tests (`npm test`) — 15/15 tests passed via Vitest & Supertest.
