# Stage 6 — Admin Dashboard Architecture

## Overview
The **Admin Dashboard** (`/admin`) provides a dedicated, internal management platform for administrator operations across all portfolio domains.

## Dashboard Structure
- `/admin` (Overview Dashboard with statistics derived from live data)
- `/admin/projects` (CRUD operations for Projects showcase)
- `/admin/experience` (CRUD operations for Work Experience entries)
- `/admin/skills` (10-domain Technical Skills Matrix management)
- `/admin/certifications` (Verified Certifications & Empty State management)
- `/admin/problems` (Engineering Case Studies & RCA management)
- `/admin/blog` (Technical Blog Article publishing & management)
- `/admin/profile` (Public Metadata Settings)
- `/admin/messages` (Contact Form Messages Inspector & Mail Reply)

## Protected Layout Guard
- Client-side and server-side verification using `useAuth()`.
- Unauthenticated or non-ADMIN users are blocked and redirected to `/login`.
- Responsive navigation drawer for mobile and desktop sidebar with active route highlights.
