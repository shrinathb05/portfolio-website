# Projects Schema

## Project

- id
- title
- slug
- shortDescription
- description
- architectureDiagram
- githubUrl
- liveDemo
- featured
- createdAt
- updatedAt

---

## Technology

- id
- name
- icon
- color

---

## ProjectTechnology

Many-to-Many Mapping

Project ←→ Technology

---

## ProjectImage

- id
- projectId
- imageUrl
- caption