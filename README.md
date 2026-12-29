<div align="center">

<img src="./logivaultai-logo.png" alt="LogiVaultAI Logo" width="220" />

# LogiVaultAI

**Next-Generation AI Ecosystem Showcase & Enterprise Headless CMS Platform**

[![React](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Google Apps Script](https://img.shields.io/badge/Backend-Google_Apps_Script-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://developers.google.com/apps-script)
[![Google Sheets](https://img.shields.io/badge/Database-Google_Sheets-34A853?style=for-the-badge&logo=google-sheets&logoColor=white)](https://www.google.com/sheets/about/)

<br />

[Features](#-key-features) • [Quick Start](#-quick-start) • [How It Works](#-how-it-works) • [Storage Cleanup & Restoration](#-storage-cleanup--restoration-guide) • [Architecture](#-architecture) • [Configuration](#-configuration)

---

</div>

## 🌟 Overview

**LogiVaultAI** is a modern, high-performance web platform designed to discover, explore, and manage enterprise AI tools, platforms, and SaaS products. Built with a sleek glassmorphic user interface, LogiVaultAI combines an ultra-fast **React 19 + Vite** frontend with a serverless **Google Sheets Headless CMS** managed via **Google Apps Script**.

It eliminates complex database hosting overheads by using Google Sheets as a live, scalable backend with full CRUD support, token-based admin authentication, media asset management, and audit logging.

---

## 🚀 Key Features

### 🌐 Public Portal
- **Interactive AI Catalogue:** Instant search, multi-criteria filtering by category, status (Active, Beta, Coming Soon), and product type (SaaS, API, Platform).
- **Comprehensive Product Profiles:** Rich markdown-supported overviews, architecture breakdowns, problem statements, feature lists, pricing models, and direct action CTAs.
- **Dynamic Hero & Visual Experience:** Fluid animations powered by Framer Motion, glassmorphism, responsive navigation, and modern dark aesthetics.
- **Company Showcase:** Dedicated company story, vision, core values, and leadership milestones.

### 🛡️ Secure Admin CMS
- **Token-Based Authentication:** Direct credential validation against Google Sheets / Script properties with automatic session caching.
- **Real-Time Analytics Dashboard:** Instant metrics for total products, categories, active deployments, and system health.
- **Full Product Lifecycle Management:** Create, preview, edit, and publish AI solutions with schema-validated Google Sheets integration.
- **Media Library Manager:** Google Drive image asset linking and preview system.
- **Audit Logging:** Built-in tracking of admin mutations and catalog updates.

---

## ⚡ Quick Start

LogiVaultAI comes with pre-configured automated launchers (`setup.exe` and `setup.bat`) for immediate one-click installation and execution on Windows.

### Option 1: One-Click Executable Launcher (Recommended)
Simply double-click **`setup.exe`** in the project root:
```cmd
setup.exe
```
This native launcher will:
1. Detect and verify your **Node.js** and **npm** installation.
2. Verify and restore the `.env` backend connection.
3. Automatically install all necessary dependencies (`npm install`).
4. Launch the local development server at `http://localhost:5173` and open your default browser.

---

### Option 2: One-Click Batch Script
If you prefer standard Windows command scripts, double-click **`setup.bat`**:
```cmd
setup.bat
```
*(Or use `start.bat` for a direct instant start if dependencies are already installed).*

---

### Option 3: Manual Command Line Setup (Any OS)
You can also run standard commands directly in your terminal:

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The application will be accessible at:
👉 **`http://localhost:5173`**

To compile a production build:
```bash
npm run build
npm run preview
```

---

## 🔄 Storage Cleanup & Restoration Guide

> [!NOTE]
> If you need to clear disk space on your laptop, you can safely delete the contents of `C:\Users\srira\LogiVaultAI` after pushing to GitHub. When you want to work on the project again, follow these simple steps to restore everything with a single command.

### How to Free Up Space
1. **Option A (Lightweight Cleanup - Recommended):**
   Simply delete `frontend/node_modules/`. This frees up over **300 MB** of disk space without deleting any project code. You can reinstall anytime with `setup.exe` or `npm install`.
2. **Option B (Full Cleanup):**
   Delete all files inside `C:\Users\srira\LogiVaultAI` so that only the folder remains empty.

### How to Restore and Run from CMD
When you are ready to use or update the project again, open **Command Prompt (CMD)** and run:

```cmd
# 1. Navigate to your project folder
cd C:\Users\srira\LogiVaultAI

# 2. Pull the entire repository from GitHub
git clone https://github.com/Sriramkannan1/logivault-ai.git .

# 3. Launch the automated setup
setup.exe
```

Everything will be downloaded, configured, dependencies installed, and your dev server will launch automatically!

---

## 🏗️ Architecture

```mermaid
graph TD
    Client["User / Admin Browser"] -->|HTTP / React 19| Frontend["LogiVaultAI Frontend (Vite + React)"]
    Frontend -->|REST API Requests| GAS["Google Apps Script Web App (code.gs)"]
    GAS -->|CRUD Operations| GSheets[("Google Sheets Database")]
    GAS -->|Asset URLs| GDrive["Google Drive Storage"]
    GSheets -->|Tables| T1["Products"]
    GSheets -->|Tables| T2["Categories"]
    GSheets -->|Tables| T3["Admins"]
    GSheets -->|Tables| T4["Settings"]
    GSheets -->|Tables| T5["ContactMessages"]
    GSheets -->|Tables| T6["AuditLogs"]
```

### Tech Stack Breakdown
| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 19 + TypeScript | Component-driven, type-safe UI |
| **Build Tool** | Vite 8.x | Instant HMR, lightning-fast builds |
| **Styling** | Tailwind CSS 3.4 + PostCSS | Utility-first responsive glassmorphic design |
| **Icons & Motion** | Lucide React + Framer Motion | Dynamic icons & smooth transitions |
| **State & Data** | TanStack React Query | Asynchronous cache and server state sync |
| **Backend API** | Google Apps Script (`code.gs`) | Serverless microservice & CORS proxy |
| **Database** | Google Sheets | Zero-maintenance relational tabular storage |
| **Automated Setup** | C# .NET (`setup.exe`) + Batch | 1-Click cross-Windows dependency manager |

---

## 📁 Repository Structure

```plaintext
LogiVaultAI/
├── .gitignore                   # Git exclusion rules (ignores node_modules, preserves configs)
├── README.md                    # Project documentation & user guide
├── logivaultai-logo.png         # Master high-resolution brand logo
├── setup.exe                    # Native Windows 1-click installer and launcher
├── setup.cs                     # Source code for setup.exe compiler
├── setup.bat                    # Windows batch launcher script
├── start.bat                    # Instant dev server launcher
├── apps-script/
│   └── code.gs                  # Google Apps Script REST API & database handler
├── docs/
│   ├── database.md              # Complete Google Sheets database schema specification
│   └── Phase_1-12_Audit.md      # Architectural audit & component review
└── frontend/
    ├── .env                     # Live backend API connection URL
    ├── .env.example             # Configuration reference template
    ├── index.html               # Entry HTML with meta & brand icons
    ├── package.json             # NPM dependencies and scripts
    ├── tsconfig.json            # TypeScript compiler configuration
    ├── vite.config.ts           # Vite bundler configuration
    ├── tailwind.config.js       # Custom colors, theme extensions & fonts
    ├── public/                  # Static assets, brand logos & icons
    └── src/
        ├── App.tsx              # Application router & layout controller
        ├── main.tsx             # React DOM root mounting
        ├── index.css            # Custom CSS utilities & glassmorphic styles
        ├── components/          # Reusable UI components (Hero, Navbar, Admin, Products)
        ├── pages/               # Route views (ProductDetail, About, Admin CMS)
        ├── services/            # API client communication layer
        └── types/               # TypeScript interfaces (Product, Media, Company)
```

---

## ⚙️ Configuration

### Environment Variables
The application reads its backend API endpoint from `frontend/.env`:

```env
VITE_LOGIVAULT_API_URL=https://script.google.com/macros/s/AKfycby-dzuW2tBrdIIdNJIe9Jzbt0PnR8ESzLl1S4P-41rDshNrcw2NHmRiPrMp-hWMWqMv/exec
```

This URL routes directly to your deployed Google Apps Script web service. All frontend queries (`getAllPublic`, `adminLogin`, `contactForm`, etc.) communicate seamlessly with this endpoint.

---

## 📊 Google Sheets Database Setup

The backend script in [`apps-script/code.gs`](./apps-script/code.gs) manages all tables automatically:
1. Open [Google Sheets](https://sheets.new) and create a new Spreadsheet.
2. Go to **Extensions > Apps Script**.
3. Paste the contents of [`apps-script/code.gs`](./apps-script/code.gs).
4. Run `setupDatabase()` once to automatically generate all required sheets and header columns:
   - `Products`
   - `Categories`
   - `Admins`
   - `Settings`
   - `ContactMessages`
   - `AuditLogs`
5. Click **Deploy > New deployment**, select **Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
6. Copy the generated Web App URL and paste it into `frontend/.env`.

---

## 🤝 Contributing & License

Contributions, feature requests, and improvements are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'feat: Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
  <sub>Built with ❤️ by the LogiVaultAI Team</sub>
</div>
