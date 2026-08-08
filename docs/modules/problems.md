# Problems Solved Architecture & Content Model

## Overview
The **Problems Solved** showcase (`/problems` and `/problems/[slug]`) highlights technical engineering problem-solving case studies derived from real release engineering, DevOps, and L2 production support experience.

## Content Model (`content/profile/problems.json`)
Each case study object adheres to the following interface:

```typescript
export interface ProblemCaseStudy {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  technologies: string[];
  problem: string;
  context: string;
  investigation: string;
  rootCause: string;
  solution: string;
  implementation: string[];
  result: string;
  lessonsLearned: string[];
  relatedProjects?: string[];
  createdAt: string;
  updatedAt: string;
}
```

## Routing & SSG
- `/problems`: Paginated listing with real-time text search and dynamic category filter badges.
- `/problems/[slug]`: Statically generated detail pages using `generateStaticParams()` and JSON-LD `TechArticle` structured data.
