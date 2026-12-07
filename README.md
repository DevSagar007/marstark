# Huurbaken

Website for **Huurbaken**, a fictional company that buys rented homes and
buildings directly from their owners in the Netherlands and Germany.

The site has one main goal: **a property owner leaves their details so
Huurbaken can contact them.** Every page leads to the two-step offer form.

- Live site: https://huurbaken-azure.vercel.app
- Repository: https://github.com/DevSagar007/marstark
- Languages: Dutch (`/nl`, default) and English (`/en`), with a language switch
  in the header and footer
- All content and data are **test data**. Huurbaken is not a real company.

---

## Brand identity

### Logo

| File | Use |
| --- | --- |
| [`client/public/brand/huurbaken-logo.svg`](client/public/brand/huurbaken-logo.svg) | Main logo, for light backgrounds |
| [`client/public/brand/huurbaken-logo-light.svg`](client/public/brand/huurbaken-logo-light.svg) | Logo for dark backgrounds |
| [`client/public/brand/huurbaken-mark.svg`](client/public/brand/huurbaken-mark.svg) | Symbol only (square) |
| [`client/public/brand/favicon.ico`](client/public/brand/favicon.ico) | Favicon, 16/32/48 px |
| [`client/app/icon.svg`](client/app/icon.svg) | SVG favicon (served as `/icon.svg`) |
| [`client/app/apple-icon.png`](client/app/apple-icon.png) | Apple touch icon, 180 px |
| [`client/public/brand/huurbaken-mark-512.png`](client/public/brand/huurbaken-mark-512.png) | 512 px PNG, used for sharing and the web manifest |

**The idea.** *Huur* means rent and *baken* means beacon or landmark. The
symbol is a Dutch stepped gable, the facade of a typical rented town house,
with a lit door and window in brass: a beacon for owners who want to sell.
The wordmark is set in Newsreader and converted to outlines, so the SVG
looks the same without the font installed.

### Colours

| Name | Hex | Use |
| --- | --- | --- |
| Ink | `#12241D` | Text, primary buttons, dark sections, logo |
| Polder green | `#1E4636` | Secondary dark surfaces, icons |
| Brass | `#C9A15B` | Accent: logo light, highlights on dark backgrounds, CTA band button |
| Brass deep | `#9A7433` | Accent on light backgrounds (labels, numbers, focus ring) |
| Linen | `#F5F1EA` | Page background |
| Sand | `#EBE4D7` | Alternate section background |
| Stone | `#5B6A62` | Secondary text |
| Line | `#DDD4C4` | Borders and dividers |

Deep green and brass suggest stability and long-term ownership; the warm
linen background keeps it personal rather than corporate.

### Fonts

| Font | Role | Source |
| --- | --- | --- |
| **Newsreader** (400–600) | Headings and logo wordmark | Google Fonts, SIL Open Font License |
| **Instrument Sans** | Body text and interface | Google Fonts, SIL Open Font License |

---

## Tech stack

| Part | Choice |
| --- | --- |
| Website (`client/`) | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| API (`server/`) | Node.js, Express 5, zod, helmet, express-rate-limit |
| Tests | `node:test` (API) |
| Hosting | Vercel (two projects: website and API), HTTPS by default |
| Photos | [Unsplash](https://unsplash.com) (free Unsplash License) |

## Pages

| Path | Page |
| --- | --- |
| `/nl`, `/en` | Home: hero, numbers, process, why us, situations, recent purchases, testimonials, FAQ, offer form |
| `/how-it-works` | The four steps, costs and timeline |
| `/situations` | Situations we buy in and property types |
| `/about` | Company story, principles and team |
| `/faq` | All questions (with FAQ structured data) |
| `/contact` | Offer form with direct contact details |
| `/privacy` | Privacy statement |

`/` and any path without a language redirect to the visitor's language
(saved choice → browser language → Dutch). Unknown paths show a translated
404 page.

## Project structure

```
client/                      Next.js website
  app/[locale]/              All pages, one folder per route
  actions/submit-lead.ts     Server action: validates the form, calls the API
  components/
    forms/lead-form.tsx      Two-step offer form
    layout/                  Header, footer, language switcher
    sections/                Page sections (hero, process, FAQ, …)
    ui/                      Button, logo, section heading
  dictionaries/en.ts, nl.ts  All copy; nl.ts must match the shape of en.ts
  lib/                       i18n helpers, API client, metadata, site config
  schemas/lead.ts            Form validation (same rules as the API)
  proxy.ts                   Locale redirect

server/                      Express API
  src/app.js                 App setup (security headers, CORS, JSON, routes)
  src/modules/
    leads/                   routes → controller → service → repository (+ schema)
    acquisitions/            Recent purchases shown on the home page
  src/middleware/            Validation, API key, rate limit, error handler
  src/data/*.json            Seed data (test data)
  api/index.js               Vercel serverless entry
  test/                      API tests
```

Each API module keeps the same layers: **routes** wire middleware,
**controllers** map HTTP to service calls, **services** hold business rules
(reference numbers, duplicate detection, lead priority) and **repositories**
hold storage. Storage is in memory and seeded with test data; a database
version only needs a new repository with the same methods.

## API

Base path: `/api/v1`

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/leads` | Public, rate limited (10 per 15 min per IP) | Create an owner enquiry. Returns a reference such as `HB-2026-7QK2M`. A repeat from the same email within 24 h returns the existing reference. |
| `GET` | `/leads?status=&page=&limit=` | `x-api-key` header | List enquiries |
| `GET` | `/leads/:id` | `x-api-key` header | One enquiry |
| `GET` | `/acquisitions?limit=` | Public | Recent purchases |
| `GET` | `/acquisitions/stats` | Public | Totals derived from purchases |
| `GET` | `/health` | Public | Health check |

Errors always look like `{ "error": { "code", "message", "details?" } }`.

Spam protection: hidden honeypot field, server-side validation on both the
website and the API, and rate limiting.

## Run locally

Requirements: Node.js 20 or newer.

```bash
# API on http://localhost:4000
cd server
cp .env.example .env
npm install
npm run dev

# Website on http://localhost:3000 (second terminal)
cd client
cp .env.example .env.local
npm install
npm run dev
```

Checks:

```bash
cd server && npm test                  # API tests
cd client && npm run lint && npm run typecheck && npm run build
```

## Deploy (Vercel)

The repository deploys as **one Vercel project** with two services, defined in
the root `vercel.json`:

- `web`: the Next.js site in `client/`, public on every route.
- `api`: the Express API in `server/`, internal only. A service binding
  injects its URL into `web` as `API_URL`, so the browser never reaches it.

Steps:

1. Import the repository in Vercel (root directory: repository root).
2. Optional: add `ADMIN_API_KEY` (at least 24 characters) to enable the
   admin lead routes; without it they stay locked.
3. Deploy. Every push to `main` redeploys automatically.

Because the API stores enquiries in memory, they reset when the serverless
function restarts; that is fine for test data.
