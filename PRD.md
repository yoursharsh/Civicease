# CivicEase — Product Requirements Document (PRD)

**Version:** 1.0 (MVP)  
**Target Region:** India (Central) & Telangana State  
**Languages:** English (`en`) & Telugu (`te` — తెలుగు)  
**Independent Platform Disclaimer:** CivicEase is an independent citizen-preparation guide and is **not affiliated with, endorsed by, or operated by any Indian or Telangana government authority**.

---

## 1. Executive Summary & Problem Statement

Applying for essential government services in India and Telangana—such as an Indian Passport, a Telangana RTA Driving Licence, MeeSeva Income/Caste certificates, or the ePASS Post-Matric Scholarship—routinely results in wasted trips, broker fees, and preventable application rejections.

**Core Pain Points Solved:**
1. **Fragmented, Jargon-Heavy Rules:** Citizens cannot tell which documents apply to *their* exact situation (e.g., Fresh vs. Renewal, ECNR vs. ECR, Minor vs. Adult, SC/BC/EWS).
2. **Preventable Rejection Traps:** Minor mismatches (e.g., Aadhaar name vs. 10th SSC memo, unseeded NPCI bank account, missing EWS Income prerequisite) cause silent rejections weeks later.
3. **Fee Opacity:** Citizens often overpay agents because official statutory fees aren't transparently broken down.
4. **Connectivity & Language Barriers:** MeeSeva centers and RTA offices frequently have poor mobile signal, and many citizens prefer clear Telugu instructions or audio read-aloud.

**CivicEase Solution:** An **interactive preparation workspace**—not a static article directory—that works **with zero login required**, runs **offline via PWA**, dynamically tailors checklists/fees/steps via a 3–4 step decision tree, and links directly to verified `.gov.in` portals.

---

## 2. Product Principles

1. **Zero-Login First:** 100% of citizen features (decision tree, document readiness checklist, WhatsApp export, A4 print, Read-Aloud, outdated-info reporting) work immediately as a guest via `localStorage`. Login is strictly optional for cross-device sync and Admin curation.
2. **Offline-Capable by Default:** App shell, translations, and all 5 service blueprints are cached via Service Worker (`vite-plugin-pwa`) plus bundled static fallback data so citizens never hit a blank screen during Render cold starts or inside low-signal offices.
3. **True Bilingual Parity (EN + TE):** Every UI label, question, document tip, rejection trap, step, and WhatsApp checklist export exists in natural, idiomatic English and Telugu.
4. **Honest Fee Transparency:** Display verified statutory government fees and `Last Verified` dates prominently; never fabricate or obscure extra charges (e.g., MeeSeva extra scan page fee).
5. **Privacy & Minimalism (YAGNI):** Never collect Aadhaar numbers, upload citizen PDFs, process payments, or scrape government portals.

---

## 3. Target Personas

| Persona | Context | Primary Needs |
|---|---|---|
| **College Student (18–24)** | Applying for ePASS Scholarship, Income/Caste certificate, or first LLR/DL | Fast mobile decision tree, exact NPCI/Aadhaar mismatch warnings, WhatsApp checklist share to parents |
| **Working Adult / Parent (25–55)** | Applying for Fresh/Tatkaal Passport or child's Minor Passport | Exact ECNR/Tatkaal fee breakdown, printable 1-page A4 folder checklist before PSK visit |
| **Non-Technical / Telugu-First Citizen** | Visiting MeeSeva or RTA office on a mid-range Android phone | Large ≥44px tap targets, clean Telugu script (`Noto Sans Telugu`), Read-Aloud audio button, offline access |
| **CivicEase Maintainer (Admin)** | Updating revised government fees or resolving broken `.gov.in` links | Protected `/admin` panel to review `OutdatedReport` tickets and update service JSON / `lastVerifiedAt` without redeploying |

---

## 4. MVP v1 Core Services (5 Deep Bilingual Guides)

Every service includes: **Decision Tree (3–4 questions)** → **Conditional Document Checklist** → **Official Fee Breakdown** → **Rejection Traps** → **Step-by-Step Guide + Official `.gov.in` Link**.

### Service 1: Indian Passport (`indian-passport`)
- **Category:** `IDENTITY` | **Official Portal:** `https://www.passportindia.gov.in`
- **Decision Tree:**
  1. Application Type: `Fresh` | `Re-issue / Renewal`
  2. Age Group: `Adult (18+)` | `Minor (< 18)`
  3. Service Speed: `Normal` | `Tatkaal`
  4. Education / ECNR Status: `10th Pass or Higher (ECNR)` | `Below 10th (ECR)`
- **Verified Official Fees:**
  - Adult Normal (36 pages): **₹1,500** *(60 pages: ₹2,000)*
  - Adult Tatkaal (36 pages): **₹3,500** *(₹1,500 base + ₹2,000 Tatkaal)*
  - Minor (<18) Normal (36 pages): **₹1,000** | Minor Tatkaal: **₹3,000**
- **Timeline:** Normal: 15–30 days (post police verification) | Tatkaal: 1–3 working days.
- **Key Conditional Docs:** Aadhaar / Address Proof, DOB Proof (Birth Certificate / 10th Memo), 10th Certificate for ECNR, Old Original Passport (Renewal), Annexure D + Parents' Passports (Minor), 3 Verification Documents / Annexure E (Tatkaal).
- **Top Rejection Traps:** Name/DOB spelling mismatch between Aadhaar and 10th Memo; missing spouse name/marriage certificate when updating marital status; expired address proof or rental agreement under 1 year; minors arriving without both parents or Annexure D.

### Service 2: Driving Licence — Telangana RTA (`telangana-driving-licence`)
- **Category:** `TRANSPORT` | **Official Portal:** `https://transport.telangana.gov.in` *(integrated with `sarathi.parivahan.gov.in`)*
- **Decision Tree:**
  1. Licence Stage: `Learner's Licence (LLR)` | `Permanent Driving Licence (DL)`
  2. Vehicle Class: `2-Wheeler (MCWG)` | `4-Wheeler (LMV)` | `Both (2W + 4W)`
  3. Applicant Age: `18–39 Years` | `40+ Years (Medical Form 1A required)`
- **Verified Official Fees (Telangana Transport / CMV Rules):**
  - LLR (1 class): **₹200** *(₹150 issue + ₹50 LL test)* | Both (2W + 4W): **₹350** *(₹300 + ₹50)*
  - Permanent DL (1 class): **₹700** *(₹300 driving test + ₹200 issue + ₹200 Smart Card)* | Both (2W + 4W): **₹1,000** *(₹600 test + ₹200 issue + ₹200 Smart Card)*
- **Timeline:** LLR issued same day upon passing online/RTA test; Permanent DL eligible 30–180 days after LLR, Smart Card dispatched in 7–15 working days.
- **Key Conditional Docs:** Aadhaar (with Telangana address), Age Proof (10th Memo / PAN), Form 1 Self-Declaration, Medical Certificate Form 1A (40+ years), Valid LLR copy (30+ days old for DL), Vehicle RC + Valid Insurance + PUC (for DL track test).
- **Top Rejection Traps:** Booking DL slot before completing mandatory 30-day LLR cooling period (or after 180-day expiry); arriving at RTA track with expired vehicle insurance/PUC; missing Form 1A for age 40+; mismatched Telangana residential address on Aadhaar.

### Service 3: Income Certificate — Telangana MeeSeva (`telangana-income-certificate`)
- **Category:** `CERTIFICATES` | **Official Portal:** `https://tg.meeseva.gov.in`
- **Decision Tree:**
  1. Applicant Type: `Student (Scholarship / Fee Reimbursement)` | `Salaried Employee` | `Self-Employed / Agriculture`
  2. Purpose: `ePASS / Education` | `EWS / Welfare Scheme`
- **Verified Official Fees:** **₹80** (Revised Telangana MeeSeva Category B tariff, inclusive of service charge & GST; extra scanning ₹2.50/page if needed).
- **Timeline:** 7–10 working days (MRO/Tahsildar verification).
- **Key Conditional Docs:** Filled MeeSeva Application Form, Aadhaar Card, Ration Card / Food Security Card (or Self-Declaration), Electricity Bill / Residence Proof, Parent's Salary Slip / Form 16 (Salaried), Self-Declaration Affidavit on ₹10/₹20 stamp paper or plain declaration (Self-Employed), College Bonafide / Student ID (Student).
- **Top Rejection Traps:** Applying in student's own name instead of parent/guardian income declaration; outdated or missing Ration Card/House Tax address proof; income figure conflicting with IT returns/Form 16; not keeping the MeeSeva Application Number (`IC...`) required for ePASS.

### Service 4: Caste / Community Certificate — Telangana MeeSeva (`telangana-caste-certificate`)
- **Category:** `CERTIFICATES` | **Official Portal:** `https://tg.meeseva.gov.in`
- **Decision Tree:**
  1. Category: `SC / ST` | `BC (A/B/C/D/E)` | `EWS (Economically Weaker Section)`
  2. Existing Family Certificate: `Parent/Sibling already has Digital MeeSeva Certificate` | `First-time Family Application`
- **Verified Official Fees:** **₹80** (Telangana MeeSeva Category B service charge, inclusive of GST).
- **Timeline:** 7–15 working days (up to 30 days for first-time field enquiry).
- **Key Conditional Docs:** MeeSeva Application Form, Aadhaar Card, SSC Memo / Study Certificate (mentioning caste/DOB), Parent/Sibling's existing Community Certificate (fast-tracks verification), Ration Card / Voter ID, **Valid Income Certificate (< ₹8 Lakh/year) + Non-Creamy Layer / Asset Self-Declaration (mandatory prerequisite for EWS & BC creamy-layer checks)**.
- **Top Rejection Traps:** Applying for EWS without first obtaining a valid Telangana Income Certificate; spelling mismatch in sub-caste name vs. Telangana Gazette list; omitting 1st–10th study/TC records showing community for first-time applications.

### Service 5: Telangana ePASS Post-Matric Scholarship (`telangana-epass-scholarship`)
- **Category:** `SCHOLARSHIPS` | **Official Portal:** `https://telanganaepass.cgg.gov.in`
- **Decision Tree:**
  1. Application Type: `Fresh (1st Year / New Course)` | `Renewal (2nd Year+)`
  2. Admission Mode: `Convener Quota (EAMCET / ICET / ECET / DOST)` | `Non-CET / Intermediate / Degree`
  3. Category: `SC / ST` | `BC / EBC / Minority`
- **Verified Official Fees:** **₹0 (100% Free)** — No government application fee.
- **Timeline:** Annual portal window; college verification + district officer sanction + DBT disbursement.
- **Key Conditional Docs:** Aadhaar Card + Aadhaar-linked Mobile, **Aadhaar/NPCI-seeded Bank Passbook** (student's own account), SSC Hall Ticket Number & Pass Year, MeeSeva Caste Certificate Number, MeeSeva Income Certificate Number (Fresh), 7-Year Study/Bonafide Certificates (Fresh), CET Allotment Order (Convener Quota), Previous Year ePASS ID + Passed Marks Memo + 75% Attendance Proof (Renewal), Biometric e-KYC confirmation at MeeSeva (where applicable).
- **Top Rejection Traps:** Bank account not seeded with NPCI/Aadhaar DBT (causes payment failure); name mismatch between SSC Memo and Aadhaar; forgetting to submit printed application + photocopies to the College Nodal Officer; attendance below 75% on renewal.

---

## 5. Core Interactive Features

### 5.1 Home / Landing Page (`/`)
- Sticky tactile navbar (CivicEase brand, Services, How It Works, FAQ, `EN | తెలుగు` switch, Light/Dark toggle, optional Sign In / Account menu).
- Split Hero: Sentence-case headline with highlighted pill word, instant live service search bar, and a **3D-tilted interactive "Document Readiness" live preview card** where visitors can click real checkboxes immediately.
- Dual-band counter-tilted Trust Marquee (`100% FREE • NO LOGIN REQUIRED • ENGLISH & తెలుగు • WORKS OFFLINE • OFFICIAL GOV FEES`).
- Filterable Service Directory Bento Grid (All / Identity / Transport / Certificates / Scholarships) showing `Last Verified` badge, official fee preview, and estimated timeline.
- 3-Step "How CivicEase Works" section (`1. Answer 3 quick questions` → `2. Check off your documents` → `3. Apply with zero guesswork`).
- Interactive FAQ Accordion + Pre-footer CTA + High-Contrast Dark Footer with independent-guide disclaimer, back-to-top yellow button, and oversized `civicease*` display wordmark.

### 5.2 Interactive Service Workspace (`/service/:slug`)
- **Step 1 — Smart Decision Tree Wizard:** Tap cards for 3–4 questions. Changing any answer immediately recomputes required documents, exact official fee tier, and filtered steps.
- **Step 2 — Document Readiness Tracker:** Live progress bar (`"4 of 6 ready"`), instant `localStorage` persistence, optimistic backend sync when logged in, expandable cards with accepted alternatives, attestation rules, and sample tips.
- **Step 3 — Rejection Traps & Official Fee Box:** Distinct warning cards for common rejection causes + itemized statutory fee breakdown with `Last Verified` timestamp.
- **Step 4 — Guided Application Steps + Direct Official Portal CTA:** Numbered instructions + verified external `.gov.in` button (`rel="noopener noreferrer"`).
- **Utility Action Bar:**
  - **Copy for WhatsApp:** Formats *remaining/unchecked* documents (or full completion badge if 100% ready) in active language (`en`/`te`) with official fee & portal URL and copies via Clipboard API.
  - **Print A4 Checklist:** Clean 1-page `@media print` layout hiding navbar, footer, interactive buttons, and shadows.
  - **Read Aloud:** Uses `window.speechSynthesis` (selecting `te-IN` or `en-IN` voice when available, with play/pause/stop state and graceful fallback message if browser lacks TTS voices).
  - **Report Outdated Info Modal:** Submits structured report (`FEE_CHANGED`, `DOC_CHANGED`, `BROKEN_LINK`, `OTHER`) to `POST /api/v1/reports`.

### 5.3 Optional Citizen Sync & Admin Dashboard (`/admin`)
- Citizens can optionally register/sign in via modal/drawer to sync checklist progress across devices; guest `localStorage` progress merges seamlessly on login.
- Protected `/admin` route (role `ADMIN`) allows viewing/resolving `OutdatedReport` tickets and updating service fees, `lastVerifiedAt`, or document JSON live.

---

## 6. Non-Functional Requirements & Explicit Out-of-Scope (MVP v1)

- **Accessibility:** WCAG 2.2 AA/AAA text contrast in both Light and Dark themes, keyboard navigable controls, `3px` visible focus rings, `≥ 44px` mobile touch targets, `prefers-reduced-motion` support.
- **Performance & Offline:** First load fast with `font-display: swap`; PWA precaches static assets + runtime caches `/api/v1/services*`; offline indicator banner when disconnected.
- **Security:** Zod validation on all write routes, `helmet`, strict CORS, rate limiting on auth & report submission, HTTP-only JWT cookies, bcrypt password hashing (cost 10).
- **Explicitly Out of Scope (v1):** Online fee payments, government portal form auto-fill/scraping, document file uploads/cloud storage, SMS OTP login, push notifications.
