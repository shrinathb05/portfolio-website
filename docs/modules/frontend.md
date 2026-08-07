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
- **Hero Section**: Large gradient headline, status indicator badge, introduction, CTA buttons (Resume PDF download, View Projects, Contact Me), floating background elements, scroll prompt.
- **About Preview (`#about`)**: Engineering summary & 4 statistics cards (Years Experience, Projects Delivered, Core Technologies, Certifications).
- **Skills Preview (`#skills`)**: Grid layout featuring 7 domain cards (Cloud, CI/CD, Containers, IaC, Monitoring, Databases, OS & Security).
- **Experience Timeline (`#experience`)**: Animated vertical timeline highlighting Staff DevOps & Systems Engineering roles.
- **Featured Projects Preview**: Responsive project card grid with technology badges, GitHub source link, and live demo triggers.
- **Latest Publications (`#blog`)**: Technical articles preview with reading time and category badges.
- **Call to Action (`#contact`)**: Interactive CTA section for consulting and staff role inquiries.
- **Footer**: Social links, quick links, theme toggle, and system operational badge.

### 2. Projects Showcase Page (`app/projects/page.tsx`)
- **Header**: Title, subtitle, system metrics (total systems, stars count, CI/CD coverage).
- **Search Bar**: Animated search input with real-time text matching against titles, summaries, and tech tags.
- **Technology Filters**: Interactive filter badges (All, Cloud, AWS, GCP, Docker, Kubernetes, Terraform, Ansible, Jenkins, GitHub Actions, Linux).
- **View Toggle**: Dynamic layout switch between Grid and List card arrangements.
- **Paginated Grid / List**: Responsive project cards with star/fork counts, architecture tags, GitHub links, and live demo links.
- **Pagination**: Reusable pagination control (`components/ui/pagination.tsx`).
- **Loading & Empty States**: Skeleton loading animation grid and 0-result empty search placeholder with reset trigger.

---

## API Integration Architecture (`services/`)
- `services/home.ts`: Mock data service for statistics, skill categories, experience timeline items, and publications (`getHomePageData()`).
- `services/projects.ts`: Mock data service providing filtered paginated project queries (`getProjects()`) structured to match the `/api/v1/projects` REST endpoint format.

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
- ESLint Hygiene Check (`npm run lint`) — `0 errors`.
- TypeScript Strict Mode — `0 errors`.
