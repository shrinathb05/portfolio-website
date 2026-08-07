# Password Security Sub-Module & Architecture Guide

## 1. Overview
The **Password Security Sub-Module** (`src/modules/identity/password/`) provides reusable utilities for salted password hashing via `bcrypt`, password comparison, password strength validation, and cryptographically secure temporary password generation.

> **Scope Note**: This module does NOT handle user authentication, session state, or JWT token issuance. It serves as a pure security domain service consumed by the Identity Module and future Auth services.

---

## 2. Key Capabilities
- **Salted Hashing (`hash`)**: Asynchronously hashes plaintext passwords using `bcrypt` with cost factor (`SALT_ROUNDS = 12`).
- **Hash Comparison (`compare`)**: Securely compares candidate plaintext passwords against stored bcrypt hashes.
- **Strength Validation (`validateStrength`)**: Evaluates password length, uppercase, lowercase, numeric, and special character rules using Zod schemas and regex matchers.
- **Temporary Password Generation (`generateTemporaryPassword`)**: Generates cryptographically secure temporary passwords using Node.js `crypto` module guaranteed to satisfy complexity constraints.

---

## 3. Usage Example
```typescript
import { passwordService } from './password.service';

// 1. Validate password strength
const strength = passwordService.validateStrength('P@ssword123!');
console.log(strength.isValid); // true

// 2. Hash password
const hashedPassword = await passwordService.hash('P@ssword123!');

// 3. Verify password
const isMatch = await passwordService.compare('P@ssword123!', hashedPassword);
console.log(isMatch); // true

// 4. Generate temporary password
const tempPassword = passwordService.generateTemporaryPassword({ length: 16 });
```

---

## 4. Dependencies
- `bcrypt`: Native salted password hashing algorithm.
- `@types/bcrypt`: TypeScript type definitions.
- `crypto`: Node.js built-in module for CSPRNG random generation.
- `zod`: Request schema validation engine.
