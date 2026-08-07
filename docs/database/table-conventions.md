# Table Conventions

## Primary Key

- UUID

---

## Audit Columns

Every table contains

- createdAt
- updatedAt

Optional

- createdBy
- updatedBy

---

## Soft Delete

Use

deletedAt

instead of DELETE operations.

---

## Naming

Tables

PascalCase

Columns

camelCase

Foreign Keys

tableNameId