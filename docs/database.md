# LogivaultAI Google Sheets Database Structure

This document outlines the required structure for the Google Sheets database serving as the LogivaultAI backend.

## 1. Products Sheet
**Sheet Name:** `Products`
**Purpose:** Canonical product catalogue.

| Column Name | Description |
| :--- | :--- |
| id | Unique identifier (e.g., UUID) |
| slug | URL-safe identifier (e.g., build-rex) |
| name | Full product name |
| shortName | Abbreviated name |
| tagline | Short marketing tagline |
| shortDescription | Brief overview |
| longDescription | Comprehensive description |
| category | Product category |
| productType | SaaS, API, Platform, etc. |
| status | ACTIVE, BETA, COMING_SOON, DEPRECATED |
| visibility | PUBLIC, PRIVATE |
| featured | TRUE/FALSE |
| displayOrder | Numeric order (e.g., 1, 2) |
| logoUrl | Google Drive URL |
| heroImageUrl | Google Drive URL |
| thumbnailUrl | Google Drive URL |
| websiteUrl | External application URL |
| documentationUrl | Docs link |
| githubUrl | GitHub link |
| demoUrl | Demo link |
| industries | JSON string or comma-separated |
| targetUsers | JSON string or comma-separated |
| useCases | JSON string or comma-separated |
| features | JSON string or comma-separated |
| capabilities | JSON string or comma-separated |
| technologies | JSON string or comma-separated |
| integrations | JSON string or comma-separated |
| problemStatement | Markdown text |
| solution | Markdown text |
| howItWorks | Markdown text |
| benefits | JSON string or comma-separated |
| pricingModel | Description of pricing |
| primaryCta | Button text |
| secondaryCta | Button text |
| seoTitle | Meta title |
| seoDescription | Meta description |
| createdAt | ISO Timestamp |
| updatedAt | ISO Timestamp |

## 2. Categories Sheet
**Sheet Name:** `Categories`

| Column Name | Description |
| :--- | :--- |
| id | Unique identifier |
| name | Category name |
| slug | URL-safe slug |
| description | Category overview |
| displayOrder | Numeric order |
| active | TRUE/FALSE |
| createdAt | ISO Timestamp |
| updatedAt | ISO Timestamp |

## 3. Admins Sheet
**Sheet Name:** `Admins`

| Column Name | Description |
| :--- | :--- |
| email | Admin email address |
| passwordHash | Secure hashed password |
| role | e.g., superadmin |
| active | TRUE/FALSE |
| createdAt | ISO Timestamp |
| lastLogin | ISO Timestamp |

## 4. Settings Sheet
**Sheet Name:** `Settings`

| Column Name | Description |
| :--- | :--- |
| key | Setting identifier |
| value | Setting value |
| updatedAt | ISO Timestamp |

## 5. ContactMessages Sheet
**Sheet Name:** `ContactMessages`

| Column Name | Description |
| :--- | :--- |
| id | Unique identifier |
| name | Sender name |
| email | Sender email |
| company | Sender company |
| subject | Subject line |
| message | Message body |
| createdAt | ISO Timestamp |
| status | UNREAD, READ, REPLIED |

## 6. AuditLogs Sheet
**Sheet Name:** `AuditLogs`

| Column Name | Description |
| :--- | :--- |
| id | Unique identifier |
| adminEmail | Email of actor |
| action | e.g., CREATE_PRODUCT |
| entity | e.g., Product |
| entityId | ID of affected entity |
| timestamp | ISO Timestamp |
| metadata | Additional JSON details |
