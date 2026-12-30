```
 ██████╗██╗██╗   ██╗██╗ ██████╗███████╗ █████╗ ███████╗███████╗
██╔════╝██║██║   ██║██║██╔════╝██╔════╝██╔══██╗██╔════╝██╔════╝
██║     ██║██║   ██║██║██║     █████╗  ███████║███████╗█████╗
██║     ██║╚██╗ ██╔╝██║██║     ██╔══╝  ██╔══██║╚════██║██╔══╝
╚██████╗██║ ╚████╔╝ ██║╚██████╗███████╗██║  ██║███████║███████╗
 ╚═════╝╚═╝  ╚═══╝  ╚═╝ ╚═════╝╚══════╝╚═╝  ╚═╝╚══════╝╚══════╝
```

# 🕹️ CivicEase: Government Services, Made Simple

> **50 government service guides. Zero queue surprises.**
> Free • No login • English & తెలుగు • Works offline

🔗 **Play it live:** [civicease.pages.dev](https://civicease.pages.dev)

---

## 📼 INSERT COIN: THE STORY

I went to the RTO office for my driving test. I didn't just see long queues.
I saw everyday people getting taken advantage of in ways that were completely avoidable.

---

## 👾 LEVEL 1: THE PROBLEM

| What I saw | What it caused |
|---|---|
| Forms and instructions only in English | Older uncles and aunties struggled to fill in basic paperwork |
| Printing shops and unfamiliar offices near the RTO | People were overcharged or misled on simple documents |
| Agents and driving schools | People paid many times the official fee, because nobody told them the real checklist, process or cost beforehand |

Nobody was doing anything illegal at the counter. People simply didn't have the right information at the right time.

---

## 🏆 LEVEL 2: THE SOLUTION

**CivicEase gives you the checklist, the real fee and the steps *before* you leave home.**

Pick a service. Answer 2-4 quick questions. Get exactly what you need:

- ✅ **The exact documents to carry**, with "original + copy" labels and a tick-off tracker
- 💰 **The official fee**, so you know when someone is overcharging you
- ⚠️ **Rejection traps**, the common mistakes that get applications sent back
- 🪜 **Step-by-step instructions** with direct links to the official `.gov.in` portals
- 🌐 **Full English and తెలుగు**, with one tap to switch and no lost progress

### 🎮 Power-ups

| Button | What it does |
|---|---|
| 📲 Copy for WhatsApp | Sends yourself or family a list of the documents still missing |
| 🖨️ Print A4 | A clean one-page checklist to take along |
| 🔊 Read Aloud | Reads the guide out loud in English or Telugu |
| 📴 Offline pack | Save all guides once, then use them with zero signal inside the office |
| 🚩 Report outdated info | Spot a wrong fee? Tell us and we'll fix it for everyone |

---

## 🗂️ SELECT YOUR GUIDE

50 guides across 8 categories:

`Identity` • `MeeSeva` • `Telangana Welfare` • `Central Welfare` • `Students` • `Transport` • `Health` • `Utilities & MSME`

Some popular ones:

1. 🛂 **Indian Passport** (fresh, renewal, Tatkaal)
2. 🚗 **Driving Licence, Telangana RTA** (Learner's and Permanent)
3. 📄 **Income Certificate, MeeSeva**
4. 🏷️ **Caste / Community & EWS Certificate, MeeSeva**
5. 🎓 **ePASS Post-Matric Scholarship**
6. ...and 45 more in the in-app directory

---

## 🛡️ HIGH SCORE RULES: HONESTY FIRST

- CivicEase is an **independent citizen guide**. It is **not affiliated with, endorsed by, or operated by any Indian or Telangana government authority.**
- Fees and rules change often. Every guide shows a **"last verified" date** and links to the official source.
- **Always confirm on the official portal** before paying or submitting anything.
- Found something outdated? Use the **Report** button on any guide.

---

<details>
<summary>🔧 <b>UNDER THE HOOD</b> (for the curious)</summary>

<br>

- **Frontend:** React, TypeScript, Vite and Tailwind, installable as a PWA with offline caching
- **Backend (optional):** Node.js, Express, Prisma and PostgreSQL, used for outdated-info reports and the admin page
- **Hosting:** Cloudflare Pages (frontend), Render (API) and Neon (database), all on free tiers
- **Quality:** Automated tests for both frontend and backend
- **Design:** A tactile, retro-flavoured look with light and dark modes

More detail lives in [PRD.md](./PRD.md), [DESIGN.md](./DESIGN.md) and [ARCHITECTURE.md](./ARCHITECTURE.md).

</details>

<details>
<summary>💾 <b>RUN IT YOURSELF & DEPLOYMENT</b></summary>

<br>

You'll need **Node.js 20+** (Node 24 LTS recommended) and Docker (or a free Neon PostgreSQL URL).

```bash
# 1. Start the local database
docker compose up -d --wait

# 2. Start the backend (rootDir: server)
cd server
cp .env.example .env
npm install
npx prisma migrate dev
npm run prisma:seed
npm run dev

# 3. Start the frontend (rootDir: client, in a second terminal)
cd client
npm install
npm run dev
```

Open **http://localhost:5173** and you're in. Run tests with `npm test` and linting with `npm run lint` inside `client` or `server`.

#### Production Deployment Notes

- **Frontend (`client/` — Vercel or Cloudflare Pages):** Set root directory to `client`. Leave `VITE_API_BASE_URL` unset for 100% standalone/offline mode, or set it to your deployed backend origin for connected mode. SPA deep links are preserved via `client/vercel.json` and `client/public/_redirects`, alongside the Workbox PWA navigation fallback.
- **Backend (`server/` — Render via `render.yaml`):** Set root directory to `server`. Build runs `npm ci --include=dev && npx prisma generate && npm run build`; start runs `npx prisma migrate deploy && npm start`.
- **Fresh Database Initialization:** `render.yaml` checks `GET /api/v1/health` (DB connectivity) so fresh deployments do not deadlock before catalog initialization. After the first deploy, run `npm run prisma:seed` once explicitly from `server/` (with `ADMIN_PASSWORD` configured) to populate the 50 canonical guides, then verify `GET /api/v1/health/ready` returns HTTP `200` (`catalog: "initialized"`).
- **Protecting Existing Databases:** `npm run prisma:seed` is non-destructive (`update: {}`)—it inserts only missing service slugs and never overwrites admin edits, verification timestamps, or intentionally inactive guides. To apply reviewed copy updates to an already-seeded guide, use the admin `PATCH /api/v1/admin/services/:slug` API or a deliberate one-time maintenance script rather than destructive reseeding.
- **Request Body Limits:** Public, citizen, and authentication endpoints enforce a strict `16 KB` JSON body limit (HTTP `413` above limit). Authenticated administrator service mutations (`POST /api/v1/admin/services` and `PATCH /api/v1/admin/services/:slug`) enforce `authRateLimiter` + `requireAdmin` first and then allow up to `32 KB` so all 50 full bilingual service blueprints can be created or updated safely.

</details>

---

## 🤝 CO-OP MODE: HELP US BUILD

- 🐛 **Found a wrong fee or outdated rule?** Use the in-app Report button, or open an issue.
- 💡 **Want a service added?** Tell us which one in the issues tab.
- 🌐 **Native Telugu speaker?** Help us make the wording even clearer.

---

```
╔════════════════════════════════════════╗
║   Built so nobody gets misled or       ║
║   overcharged at the counter.          ║
║                                        ║
║          THANKS FOR PLAYING ♥          ║
╚════════════════════════════════════════╝
```

Made with care in Hyderabad. [civicease.pages.dev](https://civicease.pages.dev)
