# Frontend Design System & Architecture Specification

## Overview
The **Frontend Design System** is built on top of **Next.js 16 App Router**, **TypeScript**, **TailwindCSS v4**, **Framer Motion**, and **Next-Themes**, establishing a production-grade foundation comparable to Vercel, Linear, and Stripe.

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

## Component Suite (`components/ui/`)

| Component | Features | Variants |
| :--- | :--- | :--- |
| **`Button`** | Magnetic motion, loading state, icon slots | `primary`, `secondary`, `outline`, `ghost`, `danger`, `link` |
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
