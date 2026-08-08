# Certifications Showcase Architecture

## Overview
The **Certifications Showcase** (`/certifications`) displays verified professional credentials or a professional fallback card highlighting 5 years of production IT experience in release engineering, DevOps automation, and multi-database operations.

## Data Schema (`content/profile/certifications.json`)
```typescript
export interface CertificationItem {
  id?: string;
  name?: string;
  issuer?: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
  category?: string;
}
```
