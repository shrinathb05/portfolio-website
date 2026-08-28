# Shared Sub-Module & Architecture Guide

## 1. Purpose
The **Shared Sub-Module** (`src/modules/identity/shared/`) provides cross-cutting helper utilities, password validation regular expressions, security token extractors, and shared constants consumed across all identity sub-modules (`auth`, `user`, `role`, `session`).

---

## 2. Responsibilities
- Encapsulate common password complexity rules and validation helpers.
- Provide token extraction utilities for Express Request objects (`Bearer` token header parser, cookie extractor).
- Share reusable error messages and HTTP status codes specific to identity domain handling.

---

## 3. Planned APIs
- N/A (Internal module utility helpers; no direct public HTTP endpoints exposed).

---

## 4. Planned Services
- `PasswordUtils`: Password policy evaluation helpers, strength scoring, and complexity pattern matchers.
- `TokenExtractor`: Helper class parsing authorization headers and HttpOnly cookies.

---

## 5. Planned Repository
- N/A (Utility layer; data access delegates to specific entity repositories).

---

## 6. Planned Validation
- `passwordComplexityPattern`: Reusable regex pattern requiring uppercase, lowercase, numbers, and special characters.

---

## 7. Dependencies
- `express`: Request interface definitions for token extraction helpers.
- `zod`: Reusable custom refinement validators.

---

## 8. Future Enhancements
- Shared password breach check helper (integration with HaveIBeenPwned k-Anonymity API).
- Dynamic password policy rules engine configurable via environment flags.
