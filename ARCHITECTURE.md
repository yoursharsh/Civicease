# CivicEase — System & Technical Architecture (`ARCHITECTURE.md`)

## 1. High-Level Architecture

CivicEase is a monorepo containing a React 19 PWA frontend (`/client`) and a modular Express + Prisma + PostgreSQL REST API (`/server`), designed for **100% free-tier deployment** and **zero-downtime offline resilience**.

```mermaid
flowchart LR
    subgraph Citizen["Citizen Browser / Mobile PWA"]
        UI["React 19 + Tailwind v4 UI"]
        TQ["TanStack Query Cache"]
        LS["localStorage (Progress, Theme, Lang)"]
        SW["Workbox Service Worker (vite-plugin-pwa)"]
        FB["Bundled fallbackData.ts (5 Services)"]
    end

    subgraph API["Render Free Web Service (/server)"]
        MW["Helmet + CORS + RateLimit + Zod"]
        RT["Express Routes (/api/v1)"]
        CT["Controllers"]
        SV["Services Layer"]
        PR["Prisma ORM"]
    end

    DB[("Neon PostgreSQL (Free Tier)")]

    UI --> TQ
    UI --> LS
    TQ --> SW
    SW -- "Online: StaleWhileRevalidate" --> MW
    SW -. "Offline / Cold-Start Timeout" .-> FB
    MW --> RT --> CT --> SV --> PR --> DB
```

### Graceful Offline & Cold-Start Fallback Flow
Free-tier backends (e.g., Render) sleep after inactivity. Citizens in MeeSeva/RTA offices also face intermittent cellular coverage.
1. **Immediate Render:** TanStack Query checks cache / Service Worker cache first, and falls back seamlessly to bundled `fallbackData.ts` (containing the full bilingual dataset for all 5 verified services) if the network fails or times out (`> 4s`).
2. **Local-First Progress:** Checking off documents or answering decision-tree questions writes synchronously to `localStorage` (`civicease-progress-v1`).
3. **Optional Cloud Sync:** When a citizen signs in, `useProgressSync` merges guest `localStorage` selections with `GET /api/v1/progress` (union of checked doc IDs, most-recent decision answers) and debounces `PUT /api/v1/progress/:slug` calls while online.

---

## 2. Monorepo Directory Structure

```text
C:\coding\CivicEase\
├── PRD.md
├── DESIGN.md
├── ARCHITECTURE.md
├── README.md
├── docker-compose.yml              # Optional local PostgreSQL 16 for development
├── client/                         # React 19 + TS + Vite + Tailwind v4 + PWA
│   ├── index.html                  # Zero-FOUC theme script + Google Fonts + meta
│   ├── vite.config.ts              # @tailwindcss/vite + vite-plugin-pwa + API proxy
│   ├── src/
│   │   ├── main.tsx
│   │   ├── App.tsx                 # BrowserRouter + QueryClientProvider + AuthProvider
│   │   ├── index.css               # Semantic CSS variables, Light/Dark, 3D tilt, @media print
│   │   ├── types/service.ts        # Strict TS interfaces for bilingual service JSON
│   │   ├── i18n/                   # index.ts, en.json, te.json
│   │   ├── lib/
│   │   │   ├── api.ts              # Typed fetch client (credentials: 'include', timeout)
│   │   │   ├── fallbackData.ts     # Bundled 5 bilingual services for instant offline mode
│   │   │   ├── ruleEngine.ts       # Pure condition evaluator for docs, fees, steps
│   │   │   └── whatsappFormatter.ts# Formats remaining missing docs in EN/TE
│   │   ├── hooks/
│   │   │   ├── useTheme.ts
│   │   │   ├── useOnlineStatus.ts
│   │   │   ├── useSpeech.ts
│   │   │   ├── useAuth.ts
│   │   │   └── useProgressSync.ts
│   │   ├── components/
│   │   │   ├── ui/                 # TactileButton, TiltCard, ThemeToggle, LangToggle, Modal, Badge
│   │   │   ├── layout/             # Navbar, Footer, OfflineBanner, AuthModal
│   │   │   └── service/            # DecisionWizard, DocumentChecklist, FeeBox, RejectionTraps, StepsList, UtilityBar, ReportModal
│   │   └── pages/
│   │       ├── Home.tsx
│   │       ├── ServiceWorkspace.tsx
│   │       ├── AdminDashboard.tsx
│   │       └── NotFound.tsx
└── server/                         # Node.js + Express + TS + Prisma
    ├── prisma/
    │   ├── schema.prisma           # PostgreSQL models
    │   ├── seed.ts                 # Idempotent upsert seed for 5 services + demo admin
    │   └── seedData.ts             # Verified bilingual JSON payloads
    └── src/
        ├── index.ts                # Server entrypoint
        ├── app.ts                  # Exported Express app (cleanly testable with Supertest)
        ├── config/env.ts           # Zod-validated environment variables
        ├── lib/prisma.ts           # Prisma singleton
        ├── middleware/
        │   ├── auth.ts             # requireAuth, requireAdmin, optionalAuth (HTTP-only JWT)
        │   ├── validate.ts         # Generic Zod body/query/params middleware
        │   ├── rateLimiter.ts      # Express rate limits (global, auth, reports)
        │   └── errorHandler.ts     # Structured JSON error handler
        ├── routes/                 # health, services, reports, auth, progress, admin
        ├── controllers/            # Thin HTTP request/response handlers
        └── services/               # Business logic & Prisma queries
```

---

## 3. Database Schema (`server/prisma/schema.prisma`)

```prisma
enum ServiceCategory {
  IDENTITY
  TRANSPORT
  CERTIFICATES
  SCHOLARSHIPS
}

enum UserRole {
  CITIZEN
  ADMIN
}

enum ReportIssueType {
  FEE_CHANGED
  DOC_CHANGED
  BROKEN_LINK
  OTHER
}

enum ReportStatus {
  OPEN
  REVIEWED
  RESOLVED
}

model Service {
  id                 String          @id @default(cuid())
  slug               String          @unique
  category           ServiceCategory
  titleEn            String
  titleTe            String
  summaryEn          String
  summaryTe          String
  officialPortalUrl  String
  estimatedTimeEn    String
  estimatedTimeTe    String
  feesJson           Json
  decisionTreeJson   Json
  stepsJson          Json
  documentsJson      Json
  rejectionTrapsJson Json
  lastVerifiedAt     DateTime
  isActive           Boolean         @default(true)
  updatedAt          DateTime        @updatedAt

  progressRecords    UserProgress[]
  reports            OutdatedReport[]
}

model User {
  id            String         @id @default(cuid())
  email         String         @unique
  passwordHash  String
  name          String
  role          UserRole       @default(CITIZEN)
  preferredLang String         @default("en")
  createdAt     DateTime       @default(now())

  progress      UserProgress[]
}

model UserProgress {
  id            String   @id @default(cuid())
  userId        String
  serviceSlug   String
  answersJson   Json     @default("{}")
  checkedDocIds String[] @default([])
  updatedAt     DateTime @updatedAt

  user          User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  service       Service  @relation(fields: [serviceSlug], references: [slug], onDelete: Cascade)

  @@unique([userId, serviceSlug])
}

model OutdatedReport {
  id            String          @id @default(cuid())
  serviceSlug   String
  issueType     ReportIssueType
  description   String
  reporterEmail String?
  status        ReportStatus    @default(OPEN)
  createdAt     DateTime        @default(now())

  service       Service         @relation(fields: [serviceSlug], references: [slug], onDelete: Cascade)
}
```

### Conditional Rule Engine Schema (Shared Contract)
Every conditional document, fee tier, or step carries an optional `when?: Record<string, string[]>` map (e.g., `{ ageGroup: ["minor"], speed: ["tatkaal"] }`).
- A rule matches when **every key** in `when` has the user's selected answer included in its array.
- If `when` is omitted or empty, the item always applies.
- One pure 10-line function (`matchesCondition(when, answers)`) powers documents, fee tiers, and steps identically—zero complex AST or expression parsers needed (Ponytail principle).

---

## 4. REST API Contract (`/api/v1`)

| Method & Endpoint | Auth | Validation / Limits | Purpose |
|---|---|---|---|
| `GET /api/v1/health` | Public | None | Returns `{ status: "ok", db: "connected" \| "degraded", timestamp }` |
| `GET /api/v1/services` | Public | Query `?search=&category=` | Active service summaries sorted cleanly |
| `GET /api/v1/services/:slug` | Public | Slug param | Full bilingual service blueprint (404 if not found/inactive) |
| `POST /api/v1/reports` | Public | Zod + 10 req / 15 min | Creates `OutdatedReport` for a valid `serviceSlug` |
| `POST /api/v1/auth/register` | Public | Zod + 15 req / 15 min | Hashes password (`bcryptjs`), sets HTTP-only JWT cookie |
| `POST /api/v1/auth/login` | Public | Zod + 15 req / 15 min | Verifies credentials, sets HTTP-only JWT cookie |
| `POST /api/v1/auth/logout` | Public | None | Clears auth cookie |
| `GET /api/v1/auth/me` | Optional | Cookie JWT | Returns current user profile or `{ user: null }` |
| `GET /api/v1/progress` | Citizen/Admin | Cookie JWT | Returns all saved `UserProgress` rows for user |
| `PUT /api/v1/progress/:slug` | Citizen/Admin | Zod | Upserts `answersJson` & `checkedDocIds` for `[userId, slug]` |
| `POST /api/v1/admin/services` | Admin | Cookie JWT (`ADMIN`) + Zod | Creates a new bilingual service |
| `PATCH /api/v1/admin/services/:slug` | Admin | Cookie JWT (`ADMIN`) + Zod | Updates fees, docs, traps, `lastVerifiedAt`, `isActive` |
| `GET /api/v1/admin/reports` | Admin | Cookie JWT (`ADMIN`) | Lists citizen reports filterable by `?status=` |
| `PATCH /api/v1/admin/reports/:id` | Admin | Cookie JWT (`ADMIN`) + Zod | Updates report `status` (`OPEN` / `REVIEWED` / `RESOLVED`) |

---

## 5. Security, Auth & Deployment Decisions

- **JWT Cookie Policy:** `httpOnly: true`, `sameSite: isProd ? 'none' : 'lax'` (to support cross-origin Cloudflare Pages → Render API in production while remaining effortless on `localhost`), `secure: isProd`, `maxAge: 7 days`.
- **Input Safety:** All mutations validated via `zod`; Prisma parameterized queries prevent SQL injection; `helmet()` secures headers; CORS allowlist driven by `CLIENT_ORIGIN` env var.
- **PWA Caching (`vite-plugin-pwa`):**
  - Precache static JS/CSS/HTML/SVG shell.
  - Runtime caching: `StaleWhileRevalidate` for `/api/v1/services*` (max 30 entries, 7 days) and `CacheFirst` for Google Fonts stylesheets/woff2.
- **Free-Tier Deployment Configs (Phase 4):**
  - `render.yaml` for Render Free Web Service (`/server`: build `npm ci && npx prisma generate && npm run build`, start `npx prisma migrate deploy && npm start`).
  - `client/public/_redirects` (`/* /index.html 200`) for Cloudflare Pages & `client/vercel.json` SPA rewrite for Vercel Hobby.
  - `docker-compose.yml` for 1-command local PostgreSQL 16 + `.env.example` files for Neon PostgreSQL.

---

## 6. Verification & Testing Plan

1. **Backend Automated Tests (`server/` — Vitest + Supertest):**
   - Health, list/filter services, fetch single service + 404 handling.
   - Report validation (reject invalid payloads, accept valid report, rate limit headers present).
   - Auth register/login/logout/me, protected progress upsert/fetch, admin role guard (403 for `CITIZEN`, 200 for `ADMIN`).
2. **Frontend Automated Tests (`client/` — Vitest + Testing Library):**
   - `ruleEngine.ts` unit tests across all 5 services' conditional branches (e.g., Minor + Tatkaal Passport, 40+ Permanent DL 2W+4W, EWS Caste prerequisite, Renewal ePASS).
   - `whatsappFormatter.ts` unit tests in English and Telugu.
   - Component tests for Decision Tree filtering, Checklist persistence, Theme toggle, and Language switch.
3. **Live Browser Visual & Functional Verification:**
   - Verify both Light and Dark themes, English and Telugu (`te`) layouts, desktop (`1440px`) and mobile (`390px`) viewports, interactive 3D hero card, service workspace flow, print preview CSS, and zero console/build errors.
