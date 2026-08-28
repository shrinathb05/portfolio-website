# REST API Design & Specification Standards

## 1. REST Naming Conventions & URL Formatting
- **Base Prefix**: All API endpoints MUST be prefixed with `/api/v1`.
- **Resource Nouns**: Use plural, lowercase nouns in kebab-case for resource routes:
  - Good: `/api/v1/projects`, `/api/v1/case-studies`
  - Bad: `/api/v1/getProjects`, `/api/v1/CaseStudy`
- **Sub-resources**: Nest resources logically to reflect hierarchy:
  - `/api/v1/projects/:projectId/comments`

## 2. HTTP Method Usage

| Method | Operation | Expected Status Code | Body Allowed |
| :--- | :--- | :--- | :--- |
| `GET` | Retrieve resource or collection | `200 OK` | No |
| `POST` | Create a new resource | `201 Created` | Yes |
| `PUT` | Full replacement of resource | `200 OK` | Yes |
| `PATCH` | Partial update of resource | `200 OK` | Yes |
| `DELETE` | Remove a resource | `200 OK` / `204 No Content` | Optional |

## 3. Standardized Response Format (`ApiResponse`)
All HTTP API responses MUST return the standardized JSON payload structure:

### Success Response (`200 OK` / `201 Created`):
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Resource retrieved successfully",
  "data": {
    "id": "c1a2b3c4-d5e6-7f8a-9b0c-1d2e3f4a5b6c",
    "title": "Production Portfolio Platform"
  },
  "errors": null,
  "timestamp": "2026-08-07T06:34:06.703Z"
}
```

### Error / Validation Response (`400 Bad Request` / `404 Not Found` / `500 Error`):
```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "data": null,
  "errors": [
    {
      "field": "title",
      "message": "Title is required"
    }
  ],
  "timestamp": "2026-08-07T06:34:06.703Z"
}
```

## 4. Pagination, Filtering, & Sorting Standards
Query parameters MUST follow standard names:
- **Pagination**: `?page=1&limit=10` (Default limit: 10, max: 100).
- **Sorting**: `?sortBy=createdAt&sortOrder=asc|desc`.
- **Filtering**: `?status=published&category=devops`.

### Paginated Payload Structure:
```json
{
  "success": true,
  "statusCode": 200,
  "message": "Projects retrieved successfully",
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "totalItems": 42,
      "totalPages": 5,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  },
  "errors": null,
  "timestamp": "2026-08-07T06:34:06.703Z"
}
```

## 5. API Versioning Strategy
- Version numbers are embedded in the URI path (`/api/v1/...`).
- Breaking changes require initializing a new version branch (`/api/v2/...`).
