# Frontend Architecture & Component Specification

## Overview
The **Frontend Application** is built on top of **Next.js 16 App Router**, **TypeScript**, **TailwindCSS v4**, **Framer Motion**, and **Next-Themes**, delivering a production-grade DevOps & Software Engineering portfolio platform comparable in design and performance to Vercel, Linear, and Stripe.

---

## Color System Tokens

### Dark Mode (`#09090B`)
- **Background**: `#09090B`
- **Surface**: `#111827`
- **Card**: `#18181B`
- **Border**: `#27272A`
- **Primary**: `#3B82F6`
- **Accent**: `#06B6D4`
- **Text**: `#FAFAFA`
- **Muted**: `#A1A1AA`

### Light Mode (`#FAFAFA`)
- **Background**: `#FAFAFA`
- **Surface**: `#FFFFFF`
- **Card**: `#FFFFFF`
- **Border**: `#E5E7EB`
- **Primary**: `#2563EB`
- **Accent**: `#0891B2`
- **Text**: `#111827`
- **Muted**: `#6B7280`

---

## Page Architecture

### 1. Home Page (`app/page.tsx`)
- **Hero Section**: Headline ("Release Engineer | DevOps & Production Support Specialist"), status badge ("Available for Release Engineering & DevOps Roles"), introduction, CTA buttons with direct resume download (`/DevOpsEngineer.pdf`), View Projects, and mailto contact link.
- **About Preview (`#about`)**: Engineering summary & 4 statistics cards (Years Total Experience, Release Experience, Production Support, Supported Databases).
- **Skills Preview (`#skills`)**: Grid layout featuring 4 domain cards derived from `DevOpsEngineer.pdf` (Release Engineering & CI/CD, Cloud & Container Platforms, Databases & Scripting, Security & Quality Tools).
- **Experience Timeline (`#experience`)**: Animated vertical timeline highlighting Micropoint Computers Ltd (L&T Finance Client), Clover InfoTech (YES Bank Client), and C-edge Technologies.
- **Featured Projects Preview**: Responsive project card grid featuring BFSI Release Pipeline, YES Bank Support Automation, BANCS24 Server Uptime, and Portfolio Platform.
- **Latest Publications (`#blog`)**: Technical articles preview covering release engineering and operations.
- **Call to Action (`#contact`)**: Interactive CTA section linking directly to Shrinath Bhosale's email, LinkedIn, and GitHub.
- **Footer**: Shrinath Bhosale branding, social links (LinkedIn, GitHub, Email), navigation links, and tech stack.

### 2. Projects Showcase Page (`app/projects/page.tsx`)
- **Header**: Title, subtitle focused on release engineering and DevOps, system metrics derived from real data (total projects, 5 years IT experience, 100% ITIL release compliance).
- **Search Bar**: Animated search input with real-time text matching against titles, summaries, descriptions, and technology tags.
- **Technology Filters**: Interactive filter badges (All, Jenkins, HCL DevOps, Git, GitHub, AWS, Docker, Linux, Bash Shell Scripting, SQL, Oracle, PostgreSQL).
- **View Toggle**: Dynamic layout switch between Grid and List card arrangements.
- **Paginated Grid / List**: Responsive project cards with technology tags, GitHub links, and live demo links.
- **Pagination**: Reusable pagination control (`components/ui/pagination.tsx`).
- **Loading & Empty States**: Skeleton loading animation grid and 0-result empty search placeholder with reset trigger.

---

## Content Layer Architecture (`content/profile/`)
- Single source of truth parsed directly from `DevOpsEngineer.pdf`.
- Synced to `frontend/content/` for Turbopack & static build prerendering.
- Includes `profile.json`, `summary.json`, `experience.json`, `skills.json`, `projects.json`, `contact.json`, `socials.json`, `seo.json`, `education.json`.

---

## API Integration Architecture (`services/`)
- `services/profile.ts`, `services/experience.ts`, `services/skills.ts`, `services/contact.ts`: Consumes structured JSON content layer.
- `services/home.ts`: Aggregates profile, summary, statistics, experience timeline, and skills for Home page (`getHomePageData()`).
- `services/projects.ts`: Fetches and filters projects asynchronously matching `/api/v1/projects` REST endpoint format (`getProjects()`).

---

## UI Component Suite (`components/ui/`)

| Component | Features | Variants |
| :--- | :--- | :--- |
| **`Button`** | Magnetic motion, loading spinner, icon slots | `primary`, `secondary`, `outline`, `ghost`, `danger`, `link` |
| **`Card`** | Compound subcomponents, hover elevation | `default`, `outline`, `glass`, `floating` |
| **`Badge`** | Status indicators, icon support | `default`, `primary`, `secondary`, `success`, `warning`, `danger`, `outline` |
| **`Input`** | Form label, helper text, error state, icon slots | Text, Email, Password, Search |
| **`Textarea`** | Character counter, resizable height | Standard form textarea |
| **`Section`** | Responsive padding, container wrapping | `none`, `sm`, `md`, `lg` |
| **`Heading`** | H1-H6 levels, gradient text option | `display`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6` |
| **`Container`** | Responsive max-widths | `sm`, `md`, `lg`, `xl`, `2xl`, `full` |
| **`Avatar`** | Fallback initials, status badge | `sm`, `md`, `lg`, `xl` |
| **`Spinner`** | Circular SVG spinner | `primary`, `accent`, `white`, `muted` |
| **`Skeleton`** | Loading placeholder | `pulse`, `shimmer` |
| **`Modal`** | Backdrop blur, ESC key listener, focus trap | `sm`, `md`, `lg`, `xl` |
| **`Toast`** | Context provider & auto-dismiss notifications | `default`, `success`, `warning`, `danger`, `info` |
| **`Tooltip`** | Motion animated tooltip | `top`, `bottom`, `left`, `right` |
| **`Pagination`** | Previous/Next controls, page numbers | Standard pagination |

---

## Framer Motion Animations (`components/animations/motion.tsx`)
- `FadeUp`, `FadeIn`, `SlideLeft`, `SlideRight`, `ScaleIn`
- `StaggerContainer` & `StaggerItem`
- `PageTransition`, `ScrollReveal`
- `HoverLift`, `MagneticButton`, `FloatingCard`

---

## Verification
- Next.js Production Build (`npm run build`) — `✓ Compiled successfully`.
- ESLint Hygiene Check (`npm run lint`) — `0 errors, 0 warnings`.
- TypeScript Strict Mode — `0 errors`.
- Vitest Integration Suite — `15/15 tests passed`.
