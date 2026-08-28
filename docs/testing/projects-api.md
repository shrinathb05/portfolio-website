# Projects API Testing Suite

## Overview
The API testing suite for the **Projects Module** is built using **Vitest** and **Supertest** to execute automated end-to-end integration tests against Express route handlers, Zod input validation middlewares, RBAC authorization guards, and Prisma database persistence.

---

## Test Coverage Matrix

| Test Category | Test Case | Target Endpoint | Status |
| :--- | :--- | :--- | :--- |
| **Empty Database** | List projects on empty table returns 200 OK | `GET /api/v1/projects` | Passed |
| **Empty Database** | Non-existent UUID returns 404 Not Found | `GET /api/v1/projects/:id` | Passed |
| **Security Guard** | Missing token returns 401 Unauthorized | `POST /api/v1/projects` | Passed |
| **Security Guard** | USER role token returns 403 Forbidden | `POST /api/v1/projects` | Passed |
| **Validation** | Invalid title format returns 400 Bad Request | `POST /api/v1/projects` | Passed |
| **Creation** | Valid payload creates project (201 Created) | `POST /api/v1/projects` | Passed |
| **Listing** | Query list returns created project | `GET /api/v1/projects` | Passed |
| **Filtering** | Search term query filters matching project | `GET /api/v1/projects?search=...` | Passed |
| **Filtering** | Unmatched search term returns empty array | `GET /api/v1/projects?search=...` | Passed |
| **Lookup** | Lookup by UUID returns project details | `GET /api/v1/projects/:id` | Passed |
| **Lookup** | Lookup by slug returns project details | `GET /api/v1/projects/:id` | Passed |
| **Update** | Update title re-generates slug (200 OK) | `PUT /api/v1/projects/:id` | Passed |
| **Update** | Update non-existent ID returns 404 Not Found | `PUT /api/v1/projects/:id` | Passed |
| **Soft Delete** | Soft delete removes active project (200 OK) | `DELETE /api/v1/projects/:id` | Passed |
| **Soft Delete** | Subsequent lookup returns 404 Not Found | `GET /api/v1/projects/:id` | Passed |

---

## How to Execute Tests

```bash
cd backend
npm test
```
