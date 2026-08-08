# Stage 5 — Authentication Architecture

## Overview
The **Authentication System** provides secure user registration, credential verification, JWT token issuance, session management, HttpOnly refresh cookies, and Role-Based Access Control (RBAC).

## Key Features
1. **JWT Authentication**: Access tokens signed with secret algorithms; refresh token rotation.
2. **Password Security**: Passwords hashed using bcrypt/argon2; safe comparison; password hashes stripped from API payloads.
3. **Role-Based Access Control (RBAC)**: `ADMIN` and `USER` role verification enforced server-side via `authenticate` and `authorize('ADMIN')` Express middlewares.
4. **OAuth Architecture**: Clean configuration placeholders in `.env.example` for Google OAuth and GitHub OAuth.
5. **Frontend Auth Context & Login Page**: `/login` route built with Design System card layout, input validation, status notifications, and client state provider (`useAuth()`).
