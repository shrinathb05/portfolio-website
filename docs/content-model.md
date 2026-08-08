# Content Model & Content Layer Architecture

## Overview
The **Content Layer Architecture** provides a single source of truth for all professional portfolio data extracted directly from the candidate's authoritative resume (`DevOpsEngineer.pdf`).

This content layer is decoupled from presentation and persistence logic, allowing it to be consumed simultaneously by:
- Next.js Frontend Application (`frontend/`)
- Express PostgreSQL Backend & Prisma Seeders (`backend/`)
- Future Admin Panel & Headless CMS integration

---

## 1. Folder Structure (`content/profile/`)

```
content/
└── profile/
    ├── profile.json       # Core candidate details (name, title, tagline, location)
    ├── summary.json       # Short summary, full summary, and key highlights
    ├── experience.json    # Work history, roles, companies, dates, achievements
    ├── skills.json        # Technical skills matrix categorized by domain
    ├── projects.json      # Featured & production engineering projects
    ├── certifications.json# Certifications and security credentials
    ├── education.json     # Academic history and degrees
    ├── contact.json       # Direct contact information and preferences
    ├── socials.json       # Social media profiles (LinkedIn, GitHub)
    ├── resume.json        # Resume PDF metadata and download specifications
    ├── seo.json           # SEO meta tags, OpenGraph, Twitter, and JSON-LD schema
    └── metadata.json      # Content layer build metadata and timestamp
```

---

## 2. Resume Import Flow

```mermaid
flowchart TD
    A["DevOpsEngineer.pdf (Project Root)"] --> B["Resume Parsing Engine"]
    B --> C["Data Normalization & Validation"]
    C --> D["Generated JSON Schemas (content/profile/)"]
    D --> E["Frontend Services (services/)"]
    D --> F["Backend Database Seeders (prisma/seeds/)"]
    D --> G["Future Headless CMS Sync"]
```

---

## 3. Frontend Consumption

Frontend components import content via typed service modules in `frontend/services/`:
- `services/profile.ts` -> Reads `profile.json`, `summary.json`, `socials.json`, `seo.json`.
- `services/experience.ts` -> Reads `experience.json`, `education.json`.
- `services/skills.ts` -> Reads `skills.json`.
- `services/contact.ts` -> Reads `contact.json`, `socials.json`.
- `services/projects.ts` -> Reads `projects.json`.

Page components (`app/page.tsx` and `app/projects/page.tsx`) call these services asynchronously, ensuring a seamless upgrade path to backend REST APIs without code refactoring.

---

## 4. Backend Consumption

The PostgreSQL Prisma ORM seeds database records from the content layer via `backend/prisma/seeds/profile.seed.ts`. When initial database deployments occur, `seedProfileData(prisma)` imports the JSON content and upserts corresponding models (`User`, `Project`, `Technology`).

---

## 5. Future Headless CMS Integration

When migrating to a Headless CMS (e.g., Strapi, Sanity, or Decap CMS):
1. The JSON schemas in `content/profile/` serve as the target blueprint for CMS Content Types.
2. The frontend services in `frontend/services/` swap local JSON imports for REST/GraphQL API calls.
3. No UI components or page layouts require code changes.
