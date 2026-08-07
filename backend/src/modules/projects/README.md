# Projects Backend Module

## Overview
The **Projects Module** (`src/modules/projects/`) provides complete CRUD data persistence, search/filtering, technology associations, and image gallery management for portfolio projects.

---

## Architectural Vertical Slice

- `projects.types.ts`: Domain models, relation types, filter query interfaces.
- `projects.constants.ts`: Domain error messages, default page sizes, and sorting definitions.
- `project.entity.ts`: Domain entity class encapsulating business rules and attributes.
- `project.dto.ts`: DTOs for request creation, updating, and API response contracts.
- `project.validation.ts`: Zod validation schemas for input sanitization.
- `project.mapper.ts`: Transformation functions converting database entities to DTOs.
- `project.repository.ts`: Data access layer subclassing `BaseRepository`.
- `project.service.ts`: Business logic orchestrating slug generation, validation, and CRUD operations.
- `project.controller.ts`: Express controllers mapping HTTP requests to service methods.
- `projects.routes.ts`: Router mounting endpoints with validation and RBAC authentication.

---

## API Endpoint Matrix

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/projects` | Public | List projects with pagination & filters |
| `GET` | `/api/v1/projects/:id` | Public | Get single project by UUID or slug |
| `POST` | `/api/v1/projects` | Admin | Create a new project |
| `PUT` | `/api/v1/projects/:id` | Admin | Update an existing project |
| `DELETE` | `/api/v1/projects/:id` | Admin | Soft delete a project |
