# Authentication Schema

## User

| Column | Type | Required | Notes |
|---------|------|----------|------|
| id | UUID | ✅ | Primary Key |
| firstName | String | ✅ | |
| lastName | String | ✅ | |
| email | String | ✅ | Unique |
| password | String | ❌ | Null for OAuth |
| provider | Enum | ✅ | LOCAL / GOOGLE / GITHUB |
| avatar | String | ❌ | Profile Image |
| roleId | UUID | ✅ | FK Role |
| isActive | Boolean | ✅ | Default true |
| lastLogin | DateTime | ❌ | |
| createdAt | DateTime | ✅ | |
| updatedAt | DateTime | ✅ | |
| deletedAt | DateTime | ❌ | Soft Delete |

---

## Role

| Column | Type |
|---------|------|
| id | UUID |
| name | String |
| description | String |

Relationship

Role (1) → (*) User