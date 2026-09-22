# Phase 1-12 Audit

This document is the result of the non-destructive audit of the existing LogivaultAI Phase 1-12 foundation before proceeding with Phase 13.

## 1. Existing Routes (`frontend/src/App.tsx`)
**Public:**
- `/` -> `<Hero />`
- `/products` -> `<ProductCatalogue />`
- `/about` -> Placeholder text

**Admin:**
- `/admin/login` -> `<AdminLogin />`
- `/admin` -> `<AdminLayout />` (wraps nested routes)
- `/admin/dashboard` -> `<AdminDashboard />`
- `/admin/products` -> CMS Placeholder
- `/admin/categories` -> CMS Placeholder
- `/admin/settings` -> CMS Placeholder

## 2. Existing Components
- `Navbar`: Glassmorphic top navigation.
- `Hero`: Animated ecosystem visualization.
- `ProductCatalogue`: Currently uses mock data for visual validation.
- `AdminLogin`: Uses `text/plain` POST fetch to avoid CORS preflight errors.
- `AdminLayout`: Sidebar and main content layout.
- `AdminDashboard`: Displays stats (currently hardcoded from API).

## 3. Existing API Actions (`apps-script/code.gs`)
**GET (`doGet`):**
- `products`: Fetches all ACTIVE/PUBLIC products.
- `featured`: Fetches all featured products.
- `product`: Fetches single product by slug.
- `categories`: Placeholder.
- `adminDashboard`: Validates token, returns dashboard stats.

**POST (`doPost`):**
- `adminLogin`: Validates credentials, returns token.
- `contact`: Sends email via `MailApp`.

## 4. Existing Sheets Schema
- Defined by `setupDatabase()` in `code.gs`.
- Covered sheets: `Products`, `Categories`, `Admins`, `Settings`, `ContactMessages`, `AuditLogs`.

## 5. Existing Authentication Flow
- Client sends email/password via `POST`.
- Server checks `Script Properties` (primary) or `Admins` sheet (secondary).
- On success, generates a UUID `token`, stores in `CacheService` (24h expiry).
- Client stores `adminToken` in `localStorage` and redirects to `/admin/dashboard`.

## 6. Existing Environment Variables
- `VITE_LOGIVAULT_API_URL`: Points to the active Apps Script deployment `https://script.google.com/macros/s/.../exec`.

## 7. Existing Logo Location
- `frontend/public/brand/logivaultai-logo.png` (also referenced in `index.html`).

## 8. Existing Apps Script Deployment Assumptions
- Deployed as a Web App ("Execute as Me", "Who has access: Anyone").
- Requires manual version bumping ("New version") upon code changes.
- Relies on Script Properties (`SPREADSHEET_ID`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `COMPANY_EMAIL`).

## 9. Compatibility Issues for Phase 13+
- **JSON Parsing:** `ProductAPI.getAllPublic()` returns raw string data from Sheets. It needs to `JSON.parse` specific array fields (e.g., `features`, `useCases`, `capabilities`) before sending them to React.
- **Missing Mutations:** `doPost` needs new handlers for `createProduct`, `updateProduct`, `deleteProduct`, etc.
- **Audit Logging:** Not currently hooked up to any actions. Needs a central `AuditLog.write()` utility to be called during mutations.
- **Dashboard Stats:** `DashboardAPI.getStats()` returns hardcoded dummy data (`totalProducts: 3`, etc.) instead of reading from the spreadsheet.
- **Draft Isolation:** Ensure `ProductAPI` filters correctly when fetching for the public site, but a new `adminProducts` action is needed to fetch ALL products (including drafts) for the CMS.
