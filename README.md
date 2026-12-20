# CivicEase — Government Services Made Simple

> **Independent Citizen Guide:** CivicEase is an independent, bilingual (English + Telugu) preparation workspace for Indian and Telangana government services. It is **not affiliated with, endorsed by, or operated by any Indian or Telangana government authority**.

CivicEase replaces static, confusing government directories with an **interactive preparation workspace** that works with **zero login required**, caches guides **offline as a PWA**, and links directly to verified `.gov.in` portals.

---

## Core Services Included (English + తెలుగు)

1. **Indian Passport** (`passportindia.gov.in`) — Fresh / Renewal, Adult / Minor, Normal / Tatkaal, ECNR / ECR.
2. **Driving Licence — Telangana RTA** (`transport.telangana.gov.in`) — Learner's Licence (LLR) & Permanent DL, 2W / 4W / Both, Age 40+ Form 1A rules.
3. **Income Certificate — Telangana MeeSeva** (`tg.meeseva.gov.in`) — Student, Salaried, and Self-Employed flows (verified ₹80 Category B tariff).
4. **Caste / Community & EWS Certificate — Telangana MeeSeva** (`tg.meeseva.gov.in`) — SC/ST, BC, and EWS (including Income prerequisite).
5. **Telangana ePASS Post-Matric Scholarship** (`telanganaepass.cgg.gov.in`) — Fresh & Renewal flows, NPCI bank-seeding checks, ₹0 official fee.

---

## Key Features

- **Smart Decision Tree Wizard:** Tap 2–4 cards to dynamically filter exact required documents, official statutory fees, guided steps, and rejection traps.
- **Document Readiness Tracker:** Instant `localStorage` persistence with live completion bar, Originals vs. Copy badges, and expandable alternatives/attestation tips.
- **Tactile 3D Dual-Theme UI:** Warm Cream Light Mode (`#faf7f0`) + Obsidian Tactile Dark Mode (`#0f0f12`) with zero-FOUC inline boot script, hard-offset shadows, press physics, and reduced-motion-safe 3D perspective cards.
- **True Bilingual Engine (`EN` / `తెలుగు`):** Instant switch without losing checklist progress (`Unbounded` + `Instrument Sans` + `Noto Sans Telugu`).
- **Citizen Utility Bar:**
  - **Copy for WhatsApp:** Exports remaining/missing documents in the active language with fee total & official URL.
  - **Print A4 Checklist:** Clean 1-page `@media print` view hiding navigation/chrome.
  - **Read Aloud:** Native `window.speechSynthesis` accessibility (`en-IN` / `te-IN`).
  - **Report Outdated Info:** Rate-limited, Zod-validated submission to `POST /api/v1/reports`.
- **Offline-First PWA:** `vite-plugin-pwa` Service Worker + synchronized bundled fallback blueprints (`fallbackData.ts`) so checklists open even with zero signal or during free-tier backend cold starts.
- **Optional Cloud Sync & Admin Console (`/admin`):** HTTP-only JWT cookie auth merges guest `localStorage` checklists on sign-in; Admin role triages citizen reports and updates fees / `lastVerifiedAt` live.

---

## Tech Stack (100% Free-Tier Deployable)

| Layer | Technologies |
|---|---|
| **Frontend (`/client`)** | React 19, TypeScript, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), React Router v7, TanStack Query, `i18next`, `lucide-react`, `vite-plugin-pwa` |
| **Backend (`/server`)** | Node.js, Express 5, TypeScript, Prisma ORM, PostgreSQL, `zod`, `helmet`, `cors`, `express-rate-limit`, `jsonwebtoken`, `bcryptjs` |
| **Testing** | Vitest, Supertest, React Testing Library, jsdom |
| **Free Hosting** | **Neon** (PostgreSQL) + **Render** (Web Service) + **Cloudflare Pages** (Frontend) |

---

## Local Development Setup

### Prerequisites
- Node.js 20+ (tested on Node 24)
- Docker Desktop (for local PostgreSQL 16) — *or a Neon PostgreSQL `DATABASE_URL`*

### 1. Start Local PostgreSQL
From the repository root (`C:\coding\CivicEase`):
```powershell
docker compose up -d --wait
```

### 2. Configure, Migrate, Seed & Start Backend (`/server`)
```powershell
cd server
copy .env.example .env
npm install
npx prisma migrate dev
npm run prisma:seed
npm run dev
```
- API runs at **http://localhost:4000/api/v1** (Health check: `GET /api/v1/health`).
- The seed script (`prisma/seed.ts`) is idempotent (`upsert` by `slug`) and also creates the default local Admin user defined in `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

### 3. Start Frontend (`/client`)
In a second terminal:
```powershell
cd client
npm install
npm run dev
```
- Web app runs at **http://localhost:5173** (Vite proxies `/api/*` to `http://localhost:4000`).

---

## Running Tests & Production Checks

### Backend (`/server`)
```powershell
cd server
npm run typecheck   # tsc --noEmit
npm test            # Vitest + Supertest live API integration tests
npm run build       # tsc -p tsconfig.build.json
```

### Frontend (`/client`)
```powershell
cd client
npm run typecheck   # tsc --noEmit
npm test            # Vitest + React Testing Library unit & workspace tests
npm run build       # Typecheck + Vite production bundle + PWA Service Worker
```

---

## Free-Tier Production Deployment Guide

### Step 1: Database — Neon PostgreSQL (Free Tier)
1. Create a free project at [neon.tech](https://neon.tech).
2. Copy the pooled connection string (`postgresql://...?sslmode=require`).

### Step 2: Backend API — Render Free Web Service
1. Push this repository to GitHub.
2. In [render.com](https://render.com), click **New → Blueprint** and select this repository—Render automatically reads [`render.yaml`](./render.yaml):
   - **Root Directory:** `server`
   - **Build Command:** `npm ci && npx prisma generate && npm run build`
   - **Start Command:** `npx prisma migrate deploy && npm start`
   - **Health Check Path:** `/api/v1/health`
3. Set the required secret environment variables in Render:
   - `DATABASE_URL`: Your Neon PostgreSQL URL
   - `CLIENT_ORIGIN`: Your Cloudflare Pages URL (e.g., `https://civicease.pages.dev`)
   - `ADMIN_PASSWORD`: A strong password for the Admin console
4. Seed the production database once via Render Shell (or locally pointing `DATABASE_URL` at Neon):
   ```bash
   npx prisma db seed
   ```
   *(Cross-origin auth cookies automatically use `SameSite=None; Secure; HttpOnly` when `NODE_ENV=production`.)*

### Step 3: Frontend PWA — Cloudflare Pages (Unlimited Free Bandwidth)
1. In [dash.cloudflare.com](https://dash.cloudflare.com), go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Configure the build:
   - **Root directory:** `client`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Add environment variable:
   - `VITE_API_BASE_URL`: Your Render API URL (e.g., `https://civicease-api.onrender.com`)
4. Deploy! [`client/public/_redirects`](./client/public/_redirects) (`/* /index.html 200`) ensures deep links like `/service/indian-passport` and `/admin` never 404 on refresh.

---

## Project Documentation
- [PRD.md](./PRD.md) — Product scope, verified 2026 official tariffs, and user journeys
- [DESIGN.md](./DESIGN.md) — Tactile 3D Neo-Brutalist Light/Dark tokens & typography
- [ARCHITECTURE.md](./ARCHITECTURE.md) — System architecture, Prisma schema, REST API & offline flow
