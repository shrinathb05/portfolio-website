# User Module

## User

Purpose:
Stores administrator account information.

Fields:

- id
- name
- email
- password
- provider
- avatar
- roleId
- createdAt
- updatedAt

---

## Role

Purpose:
Defines user permissions.

Fields:

- id
- name
- description

---

Relationship

Role (1) -------- (*) User