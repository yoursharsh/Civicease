# CivicEase — Visual & Interaction Design System (`DESIGN.md`)

**Aesthetic Direction:** Tactile 3D Neo-Brutalist Civic Utility (grounded in the Elevora reference system)  
**Modes:** Dual Theme — **Warm Cream Light Mode** (default) & **Obsidian Tactile Dark Mode**  
**Voice:** Friendly, plain-language, you-focused, zero bureaucratic jargon, Sentence-case headings.

---

## 1. Semantic Color Tokens & Contrast Matrix

All UI components consume CSS custom properties—never hardcoded hex values in JSX. Every foreground/background pair is verified for **WCAG AA/AAA**.

### Light Mode (`:root`, default)
| Token | Value | Role | Paired FG / BG | Contrast |
|---|---|---|---|---|
| `--bg-page` | `#faf7f0` | Warm Cream page canvas | `#111111` text | **17.65:1 AAA** |
| `--bg-surface` | `#ffffff` | Elevated card & input surface | `#111111` text | **18.88:1 AAA** |
| `--bg-subtle` | `#f2ede2` | Muted pill, track & table tint | `#111111` text | **16.41:1 AAA** |
| `--text-primary` | `#111111` | High-contrast ink | on `--bg-page` | **17.65:1 AAA** |
| `--text-secondary` | `#55555f` | Muted slate supporting copy | on `--bg-page` | **6.91:1 AA+** |
| `--brand-primary` | `#ffd84d` | Sunshine Yellow — Primary CTA & highlight | `#111111` text | **13.65:1 AAA** |
| `--brand-secondary` | `#6c4bff` | Electric Violet — Secondary CTA & focus | `#ffffff` text | **5.14:1 AA** |
| `--brand-accent` | `#7be0b6` | Soft Mint — Ready / Success surface | `#111111` text | **11.85:1 AAA** |
| `--brand-pink` | `#ff94d4` | Highlight pill / badge accent (sparingly) | `#111111` text | **9.62:1 AAA** |
| `--brand-sky` | `#8cc5ff` | Informational / Transport badge accent | `#111111` text | **10.94:1 AAA** |
| `--status-warn-bg` | `#fff1c2` | Rejection-trap callout surface | `#111111` text | **16.20:1 AAA** |
| `--status-danger` | `#d92d20` | Error & urgent warning accent | `#ffffff` text | **5.24:1 AA** |
| `--border-strong` | `#111111` | Crisp `1.5px–2px` structural border | — | — |
| `--shadow-color` | `#111111` | Hard-offset tactile shadow | — | — |

### Dark Mode (`html[data-theme="dark"]` — Obsidian Tactile Mode)
| Token | Value | Role | Paired FG / BG | Contrast |
|---|---|---|---|---|
| `--bg-page` | `#0f0f12` | Deep Obsidian canvas | `#faf7f0` text | **17.92:1 AAA** |
| `--bg-surface` | `#18181d` | Elevated Charcoal card | `#faf7f0` text | **16.50:1 AAA** |
| `--bg-subtle` | `#22222a` | Muted surface & progress track | `#faf7f0` text | **14.31:1 AAA** |
| `--text-primary` | `#faf7f0` | Warm Off-White ink | on `--bg-page` | **17.92:1 AAA** |
| `--text-secondary` | `#a8a8b3` | Readable Cool Grey | on `--bg-surface` | **7.74:1 AAA** |
| `--brand-primary` | `#ffd84d` | Sunshine Yellow — Primary CTA | `#111111` text | **13.65:1 AAA** |
| `--brand-secondary` | `#7d63ff` | Luminous Violet — Secondary CTA | `#ffffff` text | **4.68:1 AA** |
| `--brand-accent` | `#5ad4a4` | Vibrant Mint — Ready / Success | `#0f0f12` text | **10.65:1 AAA** |
| `--brand-pink` | `#ff94d4` | Highlight pill accent | `#0f0f12` text | **9.84:1 AAA** |
| `--brand-sky` | `#7ebdff` | Informational badge accent | `#0f0f12` text | **10.12:1 AAA** |
| `--status-warn-bg` | `#2b2412` | Rejection-trap dark surface | `#fde68a` text | **12.40:1 AAA** |
| `--status-danger` | `#f97066` | Error & urgent warning accent | `#0f0f12` text | **7.18:1 AAA** |
| `--border-strong` | `#343440` | Crisp card border (`#ffd84d`/`#7d63ff` on active) | — | — |
| `--shadow-color` | `#000000` | Deep crisp offset shadow | — | — |

### Theme Persistence & Zero-FOUC Strategy
- Inline `<script>` inside `client/index.html` `<head>` runs synchronously before first paint: reads `localStorage.getItem('civicease-theme')`, falls back to `window.matchMedia('(prefers-color-scheme: dark)').matches`, and sets `document.documentElement.dataset.theme = 'light' | 'dark'`.
- Navbar provides an accessible toggle button (`aria-pressed`, `aria-label`) that updates `data-theme`, `localStorage`, and `meta[name="theme-color"]`.

---

## 2. Typography & Bilingual Script Rules

### Font Families
- **Display / Headings:** `'Unbounded', 'Noto Sans Telugu', sans-serif` (weights `600`, `700`; Sentence case).
- **Body / UI Controls:** `'Instrument Sans', 'Noto Sans Telugu', system-ui, sans-serif` (weights `400`, `500`, `600`, `700`).
- **Telugu Script Override (`html[lang="te"]`):** Prioritize `'Noto Sans Telugu', 'Instrument Sans', sans-serif` with slightly increased line-height (`1.72` body, `1.25` headings) so tall Telugu diacritics (*ottulu* / *gunintalu*) never clip. All web fonts load with `display=swap`.

### Tight Type Scale (Fluid `clamp`)
| Role | Size | Weight | Line-Height | Tracking |
|---|---|---|---|---|
| Footer Wordmark | `clamp(3.25rem, 11vw, 9rem)` | `700` | `0.9` | `-0.04em` |
| `h1` (Hero) | `clamp(2.25rem, 5vw, 4.25rem)` | `700` | `1.06` | `-0.03em` |
| `h2` (Section) | `clamp(1.75rem, 3.2vw, 2.75rem)` | `700` | `1.12` | `-0.02em` |
| `h3` (Card Title) | `clamp(1.15rem, 1.5vw, 1.45rem)` | `700` | `1.22` | `-0.01em` |
| Body | `1rem` (`16px`) | `400/500` | `1.65` | `0` |
| Small / Meta | `0.875rem` (`14px`) | `500/600` | `1.45` | `0.01em` |
| Badge / Eyebrow | `0.75rem` (`12px`) | `700` | `1.2` | `0.04em` |

*Tabular Numerals:* Apply `font-variant-numeric: tabular-nums` to fee amounts (`₹1,500`), checklist counters (`4 / 6`), and SLA days so numbers never jitter when answers change.

---

## 3. Elevation, Borders, Radii & Physical Motion

### Hard-Offset Elevation Ladder
Every elevated card and primary button uses `border: 2px solid var(--border-strong)` paired with a hard-offset shadow:
- `--shadow-sm`: `3px 3px 0px 0px var(--shadow-color)` (buttons, pills, inputs)
- `--shadow-md`: `5px 5px 0px 0px var(--shadow-color)` (service cards, accordions, callouts)
- `--shadow-lg`: `8px 8px 0px 0px var(--shadow-color)` (hero 3D widget, CTA banner, modals)

### Concentric Border Radius Scale
- `--radius-sm`: `8px` (badges, small pills)
- `--radius-md`: `12px` (buttons, inputs, inner checklist rows)
- `--radius-lg`: `18px` (standard cards, wizard options)
- `--radius-xl`: `24px` (bento hero containers, pre-footer banner)
- `--radius-pill`: `9999px` (pill tags, circular step badges)
- *Concentric rule:* Nested inner cards with `12px` padding inside an `18px` container use `8px–10px` radius so edges stay optically parallel.

### Tactile Press Physics & CSS 3D Tilt
- **Hover (strictly inside `@media (hover: hover)` so mobile taps never stick):**
  - `transform: translate(-2px, -2px)` + shadow expands by `+2px` (`5px 5px` → `7px 7px`).
- **Active Press (instant on pointer-down, `-webkit-tap-highlight-color: transparent`):**
  - `transform: translate(3px, 3px)` + shadow collapses to `0px 0px 0px 0px var(--shadow-color)`.
  - Fast response: `transition: transform 90ms ease-out, box-shadow 90ms ease-out`.
- **CSS 3D Perspective Tilt (Hero Preview Widget & Service Cards):**
  - GPU-composited `perspective(1000px) rotateX(...) rotateY(...)` driven by lightweight `pointermove` (clamped to `±6deg` on Hero widget, `±3.5deg` on Service Cards) with smooth reset on `pointerleave`.
  - Floating badge layer (`translateZ(24px)`) on Hero preview widget for crisp depth.
  - **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):** Tilt disabled (`transform: none`), marquee paused with accessible static layout, press transitions replaced with instant opacity/border feedback.

---

## 4. Layout Grid & Core Component Signatures

- **Container:** `max-width: 1180px`, `padding-inline: 16px` (mobile) / `24px` (desktop), warm cream subtle dot-grid background (`radial-gradient` at 4% opacity).
- **Sticky Navbar (`72px` height):** Translucent cream/obsidian backdrop (`backdrop-filter: blur(12px)`), `2px` bottom border, CivicEase logo mark, 3 anchor links (Services, How It Works, FAQ), tactile `EN / తె` pill switch, Sun/Moon theme button, and compact Sign In / User chip. Collapses cleanly into a mobile drawer below `768px`.
- **Split Hero Section:**
  - Left column: Pill eyebrow (`100% Free • Telangana & India`), bold `h1` with tilted highlighted pill word (`Government services, made [simple].`), 2-line plain-language subcopy, embedded search input bar with Violet CTA button, and 3 checkmark trust items (`No login needed`, `English & తెలుగు`, `Works offline`).
  - Right column: Interactive 3D-tilted **Document Readiness Preview Card** styled after the Elevora Kanban hero—mint window top bar with 3 dots, floating tilted pink badge (`Official Fees 2026`), clickable live checkboxes updating a live readiness meter (`2/4 Ready` → `4/4 Ready`), floating violet tag (`Works Offline`), and yellow starburst sticker (`₹0 Free`).
- **Dual-Band Counter-Tilted Trust Marquee:** Two crisp overlapping ribbons (Ink-black bar with yellow text + Sunshine Yellow bar with ink-black text, `±1.2deg` counter-tilt, CSS-only infinite scroll, pause on hover & `prefers-reduced-motion`).
- **Bento Service Directory Grid:** Category filter pills (`All`, `Identity`, `Transport`, `Certificates`, `Scholarships`) + responsive 1→2→3 column tactile cards with tinted pastel header strip (`--brand-primary`, `--brand-sky`, `--brand-accent`, `--brand-pink`, `--brand-secondary`), `Last Verified` badge, official fee pill, estimated timeline, and `Start Checklist →` action.
- **3-Step "How CivicEase Works":** 3 equal white/charcoal cards with overlapping top-left yellow circular number badges (`1`, `2`, `3`).
- **Service Workspace (`/service/:slug`):**
  - Top breadcrumb + Service Header + `Last Verified` + Offline status badge.
  - Sticky/accessible **Utility Action Bar** (`Copy for WhatsApp`, `Print A4`, `Read Aloud`, `Report Outdated`).
  - **2-Column Desktop / Stacked Mobile Layout:**
    - Main column: Step 1 Decision Tree Wizard cards → Step 2 Interactive Document Checklist (progress bar + expandable alternatives/attestation drawer) → Step 4 Numbered Application Steps + Verified `.gov.in` CTA.
    - Side rail (sticky on desktop): Step 3 Official Fee Breakdown Box (yellow accent) + Rejection Traps Callout Card (high-visibility warning surface).
- **FAQ Split Section & Dark Footer:**
  - Left intro (`Questions? [Answers.]` with mint pill highlight) + right tactile accordion (open item gets yellow header + circular `×` button; closed items get surface header + `+` button).
  - Pre-footer Sunshine Yellow banner card + Deep Ink (`#0f0f12`) footer featuring independent-guide disclaimer, quick links, floating yellow Back-to-Top button, and huge oversized violet `civicease*` display wordmark.

---

## 5. Accessibility, Print & Mobile Craft Checklist

- **Focus Ring:** `:focus-visible { outline: 3px solid var(--brand-secondary); outline-offset: 3px; }` everywhere.
- **Tap Targets:** Minimum `44px × 44px` on all buttons, checkboxes, toggles, and mobile nav links.
- **Scroll Containment:** Modals and drawers use `overscroll-behavior: contain` and trap Escape key close.
- **Print Stylesheet (`@media print`):** Hides navbar, marquee, utility bar, footer, decorative badges, and hard shadows; renders clean black-on-white A4 1-page checklist with service title, selected decision-tree profile, checkboxes (`[ ]` / `[x]`), official fee total, rejection warnings, and official `.gov.in` URL.
