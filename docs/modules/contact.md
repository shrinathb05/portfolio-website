# Contact Page & API Architecture

## Overview
The **Contact Page** (`/contact`) provides direct communication channels (email, LinkedIn, GitHub) and an interactive contact form connected to the backend Express API (`POST /api/v1/contact`).

## Architecture & Validation
- **Zod Schema**: Validates name (1-100 chars), email format, subject (optional, max 150 chars), and message (10-2000 chars).
- **Honeypot Spam Protection**: Silent honeypot field check to trap automated spam bots without interrupting genuine user submissions.
- **Backend API**: `POST /api/v1/contact` handles submission logging, Zod validation, and structured JSON responses.
- **Client Fallback**: Client gracefully notifies the user even if static hosting decouples from the live backend API.
