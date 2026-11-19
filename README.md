# Loop Retail

Marketing website and content platform for **Loop Retail** — a UK retail growth operator helping foreign brands enter and scale in the UK across marketplaces, brand protection, retail expansion, and DTC.

The project is a single‑page React app (the public marketing site + a built‑in blog and admin CMS) backed by a small Express API that persists content and enforces admin authentication server‑side.

- **Theme:** red / black / white · Inter + Space Grotesk
- **Stack:** React 19 · TypeScript · Vite 6 · Tailwind CSS v4 · Framer Motion · React Router · Express

---

## Features

**Marketing site**
- Animated home page and four service pages — Marketplace Control, Brand Protection, Retail Expansion, DTC Growth — sharing a common navbar/footer and a cohesive premium hero system.
- Detail pages: `/services` (all services, fulfilment, comparison of operating models), `/tools` plus `/tools/brand-dashboard`, `/tools/loop-protect`, `/tools/competitor-analysis`, `/uk-market-entry` (overseas brands) and `/how-it-works` (partnership models, onboarding, reporting, FAQ). Built from shared components in `src/components/site/Page.tsx`.
- Every home and service section ends in a CTA (`src/components/CTA.tsx`); contact links carry `?topic=` so the enquiry category is pre-filled.

**Blog**
- Public journal with a featured post, category filters and search (`/blog`)
- Individual article pages with markdown rendering and related posts (`/blog/:slug`)

**Contact**
- Contact form (`/contact`) that submits enquiries straight into the admin inbox, tagged by category.

**Admin CMS** (`/admin`)
- Dashboard with content/enquiry stats
- Post manager + editor (markdown, live preview, cover image, tags, SEO fields, draft/publish, featured)
- Filterable enquiry inbox (by status + category + search) with reply / mark‑replied / archive / delete

**Authentication** (server‑enforced)
- Google Sign‑In → Google ID token **verified on the server**
- Email **allowlist** + **passcode** (two factors)
- httpOnly, signed session cookie

---

## Architecture

```
Browser (React SPA)                Express API (server/)
┌────────────────────┐  /api/*    ┌─────────────────────────┐
│ pages, blog, admin │ ─────────▶ │ auth · posts · queries  │
│ src/lib/store.ts   │  fetch     │ Google token verify     │
│  (reactive cache)  │ ◀───────── │ allowlist + passcode    │
└────────────────────┘            │ JSON store (data.json)  │
                                   └─────────────────────────┘
```

- **Frontend** reads through a reactive in‑memory cache (`src/lib/store.ts`) hydrated from the API; mutations call the API and update the cache.
- **Backend** owns all data (`server/storage.ts`, a JSON file) and all authorization (`server/auth.ts`). No security decision is made in the browser.
- In dev, Vite proxies `/api` to the API server. In production the API server serves the built frontend from `dist/`.

---

## Quick start

**Prerequisites:** Node.js 18+

```bash
# 1. Install
npm install

# 2. Configure (see Environment variables below)
cp .env.example .env        # then fill in the values

# 3. Run frontend + API together
npm run dev:full
```

- Site: http://localhost:3000
- API:  http://localhost:8787

> The public site and blog work without any configuration. **Admin login requires the auth env vars below.**

---

## Environment variables

Create a `.env` file in the project root (it is git‑ignored). Both Vite and the API server read it.

| Variable | Required | Scope | Description |
|---|---|---|---|
| `VITE_GOOGLE_CLIENT_ID` | for admin | client | Google OAuth Client ID — renders the Sign‑In button. Public by design. |
| `GOOGLE_CLIENT_ID` | for admin | server | Same value as above — used to verify ID tokens. |
| `ADMIN_EMAILS` | for admin | server | Comma‑separated allowlist of admin emails, e.g. `you@gmail.com,team@brand.com`. |
| `ADMIN_PASSCODE` | for admin | server | Second‑factor passcode. **Never** prefix with `VITE_`. |
| `JWT_SECRET` | in production | server | Long random string used to sign session cookies. Required in prod; random per‑boot in dev. |
| `PORT` | no | server | API port (default `8787`). |

> Admin login is **fail‑closed**: without `ADMIN_EMAILS` + `ADMIN_PASSCODE`, no one can sign in. There are no built‑in defaults.

### Setting up Google Sign‑In

1. In [Google Cloud Console](https://console.cloud.google.com/) → **APIs & Services → Credentials → Create credentials → OAuth client ID**, choose **Web application**.
2. Under **Authorised JavaScript origins**, add your origin(s) — e.g. `http://localhost:3000` for dev and your production URL.
3. Copy the Client ID into `.env` as both `VITE_GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_ID`.
4. Set `ADMIN_EMAILS`, `ADMIN_PASSCODE`, and (for production) a strong `JWT_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```

---

## Scripts

| Script | Description |
|---|---|
| `npm run dev:full` | Run Vite **and** the API server together (recommended for development). |
| `npm run dev` | Vite dev server only (port 3000). |
| `npm run server` | API server only with watch/reload (port 8787). |
| `npm run build` | Build the frontend to `dist/`. |
| `npm run start` | Run the API server, serving the built `dist/` (production). |
| `npm run preview` | Preview the production build via Vite. |
| `npm run lint` | Type‑check the whole project (`tsc --noEmit`). |

---

## Routes

**Public**

| Path | Page |
|---|---|
| `/` | Home |
| `/marketplace-control` · `/brand-protection` · `/retail-expansion` · `/dtc-growth` | Service pages |
| `/blog` · `/blog/:slug` | Blog index · article |
| `/contact` | Contact form |

**Admin** (gated)

| Path | View |
|---|---|
| `/admin` | Dashboard |
| `/admin/posts` · `/admin/posts/new` · `/admin/posts/:id` | Post list · create · edit |
| `/admin/inbox` | Enquiry inbox |

**API**

| Method | Endpoint | Auth | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/google` | — | Verify Google token + passcode, set session |
| `GET` | `/api/auth/me` | cookie | Current admin session |
| `POST` | `/api/auth/logout` | — | Clear session |
| `GET` | `/api/posts` | optional | Published posts (all posts if authed) |
| `POST` / `PUT` / `DELETE` | `/api/posts[/:id]` | required | Create / update / delete posts |
| `POST` | `/api/queries` | — | Submit a contact enquiry |
| `GET` / `PATCH` / `DELETE` | `/api/queries[/:id]` | required | List / update / delete enquiries |

---

## Project structure

```
server/                 Express API
  index.ts                routes + static serving
  auth.ts                 Google verify · allowlist · passcode · sessions
  storage.ts              JSON-file data store (data.json — git-ignored)
src/
  main.tsx                router
  pages/                  home + service pages, blog, contact
  admin/                  AdminLayout (auth gate) + dashboard, posts, editor, inbox
  components/             shared UI (NavBar, Footer, Hero, …)
  lib/
    api.ts                frontend API client
    store.ts              reactive cache + hooks (usePosts/useQueries/useReady)
    auth.ts               client auth helpers (Google button + relay)
    markdown.ts           minimal markdown → HTML renderer
```

---

## Security

- **No secrets in the repository or git history** — all credentials come from environment variables only.
- Admin **authorization is enforced server‑side**: Google ID tokens are verified with `google-auth-library`; the email allowlist and passcode are checked in `server/auth.ts`, never in the browser.
- Session cookies are **httpOnly**, `SameSite=Lax`, and `Secure` in production; the passcode is compared in constant time.
- Server‑only secrets are never exposed with a `VITE_` prefix (those get bundled into public client JS). Only the (public) Google Client ID is available client‑side.

If you ever commit a real secret by accident, **rotate it** — git history is public.

---

## Data persistence & deployment

The backend stores content in `server/data.json` (created automatically, git‑ignored). This is ideal for local use and single‑instance hosting.

For serverless/multi‑instance hosts (e.g. Cloud Run) the filesystem is ephemeral — swap `server/storage.ts` for a database (its functions are the only seam you need to change; the HTTP layer and frontend stay the same).

**Production:** `npm run build` then `npm run start` (the API server serves `dist/` and the API on the same origin). Set all required env vars on the host, including a strong `JWT_SECRET`.

---

© Loop Retail. All rights reserved.


---

## Brand portal (`/portal`)

A dashboard per brand with six tabs: **Overview, Channels, Protection, Brand Analysis, Ads, Logistics & Distribution**, plus **Data** for uploads.

- **Demo:** `/portal/demo` works with no setup (illustrative data, read only).
- **Real brands:** sign in at `/admin`, then add a brand from the brand menu. Staff sessions see every brand.

**Data sources (phase 1)**
- **Manual sheet** (CSV upload under Data): Products, Sales, Ads, Authorised sellers, Competitors. Templates download from the Data tab. Bad rows are rejected with a reason.
- **Keepa** (Amazon UK): BSR, average prices, Buy Box, sellers, reviews and competitor search. Set `KEEPA_API_KEY`.
- **Grey market checks**: the daily check also reads each own ASIN on Amazon DE, FR, IT and ES (1 Keepa token per ASIN per marketplace). `KEEPA_EU_MARKETS` picks the marketplaces (default `DE,FR,IT,ES`, `none` turns it off) and `EUR_GBP` sets the conversion rate (default `0.86`).
- **Loop Protect case types**: an unauthorised seller (UK stock bought from the brand or its resellers, not on the authorised list) and grey market stock (brought in from Europe or elsewhere) are separate case types. Grey market is decided by weighted signals (seller country, EU price gap, deep undercut, new FBA stock, price near cost; 3 or more) or by a logged test buy, which always wins and moves the seller to the right case type straight away.

**Loop Protect rules** (`server/portal/protection.ts`): unauthorised seller, price below minimum (unauthorised sellers only), Buy Box lost, seller count spike, listing changed, grey market signal score. Cases resolve automatically when the seller leaves the listing.

**Setup**
1. Run `supabase/portal.sql` once in the Supabase SQL editor.
2. Add `KEEPA_API_KEY` and `CRON_SECRET` to the environment (see `.env.example`).
3. Daily job: `npm run job:keepa` from cron on the server, or Vercel Cron calling `/api/portal/cron/keepa` (configured in `vercel.json`).
4. Alert emails: set `RESEND_API_KEY` (resend.com) or `POSTMARK_TOKEN` (postmarkapp.com), plus `EMAIL_FROM` (for example `Loopretail <alerts@loopretail.io>`) and optionally `EMAIL_REPLY_TO`. Instant alerts go out after the Keepa job; the daily digest, weekly report (Mondays) and monthly review (1st) go out from `/api/portal/cron/digest` at 07:00 UTC. Without a provider nothing is sent and nothing is marked as sent.

**Alert emails** (`server/portal/alerts.ts`): staff choose off, instant or daily digest per alert type for each brand (admin → brand → Emails). Each brand login can pick their own choice for every type staff left on (portal → Home → Your email alerts). Each item is emailed once per person; the first run for a brand only records what is already open.

**Case studies** (`/case-studies`, admin → Case studies): the outline is public; the numbers and full text are only sent after a valid access code. Codes are made per prospect, open one study or all, expire, and can be revoked.

**Code:** `server/portal/*` (types, metrics, rules, Keepa client, storage, router) and `src/portal/*` (UI). The same router serves Express (`server/app.ts`) and Vercel (`api/index.ts`).


### Client logins
- Staff (signed in at `/admin`) open a brand → **Data → Brand logins**, enter the client's email and role, and send them the invite link (one use, 7 days).
- **Manager**: view, upload sheets, edit product costs and minimum prices, import ASINs, find competitors, work cases. **Viewer**: view and ask AI.
- Clients sign in at `/portal/login` and only ever see their own brands. A new invite link resets a forgotten password. Removing a login cuts access immediately.

### Data: Keepa first, sheet only for what Keepa cannot see
- **Keepa:** product import from ASINs (name, EAN, RRP), daily BSR / prices / averages / Buy Box / sellers (names, rating, country via the seller endpoint, cached 30 days), reviews, competitor tracking and search. No scrapers.
- **Weekly sheet:** own sales by channel, ad spend, product cost and minimum price, authorised sellers. Seller alerts stay off until the authorised list exists.

### Built-in AI (Gemini free tier)
- Set `ANTHROPIC_API_KEY` (Claude; the monthly API credit included with Claude Max works) and/or `GEMINI_API_KEY` (Google AI Studio). Claude is used first and Gemini takes over if Claude fails, for example when the monthly credit is used up. Optional `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`, used for Ask), `ANTHROPIC_FAST_MODEL` (default `claude-haiku-5-5`, used for keyword ideas and sorting search results) and `GEMINI_MODEL` (default `gemini-2.5-flash-lite`).
- Used for the **Ask** box on every tab (answers only from that brand's data), and for **Find competitors** (picks Keepa search phrases, sorts results into competitor / compatible / not relevant).
- Limits: 40 questions per user per hour, 15 competitor searches per hour.

### Testing
`npm run test:portal` runs about 36 checks against the configured database: uploads, every dashboard tab, invites, logins and access rules. Add `KEEPA_API_KEY`, `GEMINI_API_KEY` and `SMOKE_ASIN=<real UK ASIN>` to include Keepa and AI. The test brand and user are deleted afterwards.

### D2C metrics and weekly report
- **D2C sheet** (Data tab): weekly sessions, orders, revenue, new and returning customers, refunded orders. Shows in Channels as conversion, AOV, repeat rate, cost per new customer (from Google/Meta spend in the Ads sheet) and refund rate.
- **Weekly report:** `/portal/<brand>/report` (button in the portal header) renders an A4 summary; use "Save as PDF" in the print dialog.

### Brand Home and staff brand management
- **Client Home** (`/portal/<brand>/home`, the landing page after login): setup checklist, needs attention (high alerts, low stock, overspending campaigns, price undercuts), headline numbers, data freshness, recent activity and a button to email the account manager.
- **Staff admin → Brands** (`/admin/brands`): every onboarded brand with status (onboarding, active, paused, churned), account manager, setup progress, logins, alerts, last Keepa check, last sales sheet, GMV and a health label. Add a brand (optionally inviting the first client login), edit details and staff only notes, manage logins, run a Keepa check, open the portal or report, delete with confirmation.
- Run `supabase/portal.sql` again after updating: it adds the brand status, account manager, contact and notes columns.
