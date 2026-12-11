# Kasu

Kasu is a bookkeeping and business-insight web app for small business owners. It
brings sales, expenses, cash flow, inventory, customers, and reports into one
dashboard, with an assistant (`Ask Kasu`) and flexible data ingestion (files,
photos, voice notes, WhatsApp, bank/POS connections).

This repository is the **frontend only**. It currently ships with a complete UI,
and every data-driven screen renders an empty state by default. Demo data is
kept aside as reference contracts so the backend can be wired in without
reshaping the UI.

---

## Tech stack

| Area       | Choice                                                              |
| ---------- | ------------------------------------------------------------------- |
| Framework  | Next.js `16.4.6` (App Router, Turbopack, Cache Components)          |
| UI runtime | React `19.3`, TypeScript `5`                                        |
| Styling    | Tailwind CSS `4` + `tailwind-merge`, design tokens in `app/globals.css` |
| Components | shadcn-style primitives + Base UI (`@base-ui/react`), Lucide icons  |
| Charts     | Recharts `3`                                                        |
| Animation  | Motion (`motion/react`)                                             |
| Forms      | React Hook Form + Zod                                               |
| Dates      | date-fns, react-day-picker                                          |

---

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm run start    # production server
```

Copy `.env.example` to `.env.local` and fill in values as the backend is added.

> `/` redirects to `/login`. There is no real authentication yet — the auth
> screens and the logout flow are UI-only.

---

## Routes

| Route                        | Group             | Notes                                            |
| ---------------------------- | ----------------- | ------------------------------------------------ |
| `/`                          | —                 | Redirects to `/login`                            |
| `/login`                     | `(AUTH_SCREENS)`  | Sign in (placeholder, no session)                |
| `/signup`                    | `(AUTH_SCREENS)`  | Create account                                   |
| `/forgot-password`           | `(AUTH_SCREENS)`  | Request reset                                    |
| `/reset-password`            | `(AUTH_SCREENS)`  | Set new password                                 |
| `/onboarding`                | `(ONBOARDING)`    | Multi-step setup; full-bleed below `lg`          |
| `/dashboard`                 | `(USER_DASHBOARD)`| Summary, revenue/profit, business health, actions|
| `/sales`                     | `(USER_DASHBOARD)`| Sales list + add sale modal (UI only)            |
| `/expenses`                  | `(USER_DASHBOARD)`| Expenses + add expense modal (UI only)           |
| `/inventory`                 | `(USER_DASHBOARD)`| Stock and product activity                       |
| `/customers`                 | `(USER_DASHBOARD)`| Customer overview                                |
| `/cash-flow`                 | `(USER_DASHBOARD)`| Inflows/outflows over time                       |
| `/reports`                   | `(USER_DASHBOARD)`| Generated reports                                |
| `/data-sources`              | `(USER_DASHBOARD)`| Imports + connector actions                      |
| `/ask-kasu`                  | `(USER_DASHBOARD)`| Assistant composer                               |
| `/settings`                  | `(USER_DASHBOARD)`| Redirects to `/settings/profile`                 |
| `/settings/profile`          | `(USER_DASHBOARD)`| Business profile                                 |
| `/settings/general`          | `(USER_DASHBOARD)`| General preferences                              |
| `/settings/alert`            | `(USER_DASHBOARD)`| Notification preferences                         |
| `/settings/products`         | `(USER_DASHBOARD)`| Product catalogue + add product modal (UI only)  |
| `/settings/categories`       | `(USER_DASHBOARD)`| Categories                                       |
| `/settings/data-and-privacy` | `(USER_DASHBOARD)`| Data controls                                    |

---

## Project structure

```text
app/
├─ layout.tsx                  Root layout
├─ globals.css                 Tailwind + design tokens
├─ page.tsx                    Redirects to /login
├─ (AUTH_SCREENS)/             Login, signup, password flows
│  └─ components/
├─ (ONBOARDING)/               Onboarding flow
├─ (USER_DASHBOARD)/
│  ├─ layout.tsx               Shell: sidebar state, header, nav
│  ├─ components/              Shell-level pieces
│  │  ├─ BoardHeader.tsx
│  │  ├─ notifications/        Bell, dropdown, sheet, mobile drawer, data
│  │  └─ profile/              Profile dropdown/sheet, logout modal, menu data
│  ├─ dashboard/               Dashboard page + section components
│  ├─ sales/ expenses/         Module pages + their components
│  ├─ inventory/ customers/
│  ├─ cash-flow/ reports/
│  ├─ data-sources/            Import cards + connector actions
│  ├─ ask-kasu/                Assistant composer
│  └─ settings/                Settings routes + shared components
├─ components/
│  ├─ svgs/                    Shared icon components
│  └─ ui/                      StatCard, Modal, Button, StatePanel, hooks, etc.
├─ lib/
│  ├─ api/                     Backend client boundary (to be implemented)
│  ├─ hooks/
│  └─ utils/                   Shared formatters and Zod schemas
components/
├─ ui/                         shadcn/Base UI primitives (Sheet, Sidebar, …)
config/
└─ navigation.ts               Sidebar navigation config
lib/
├─ formatters.ts
├─ sidebar-state.ts            Sidebar cookie name/max-age/parser
└─ utils.ts                    `cn` helper
```

Each module keeps its page (`page.tsx`), a client content wrapper
(`*Content.tsx`), and a `components/` folder for section-level UI. Data files use
the `*.data.ts` / `*.data.tsx` suffix and hold the shapes the UI expects.

---

## Data states — the convention

Every data-driven section renders one of four states:

```ts
type DataState = "default" | "empty" | "error" | "loading";
```

- `empty` is the **default for live routes** (no backend yet).
- `default` means "real data present" (used with demo data during review).
- `error` / `loading` are shown while failing or fetching.

Shared UI lives in `app/components/ui/StatePanel.tsx`:

- `EmptyState({ icon, title, description })`
- `ErrorState({ description })`

and skeleton loaders come from `components/ui/skeleton.tsx`.

### Previewing states

`usePreviewState()` (`app/components/ui/usePreviewState.ts`) resolves the state
for a page. Keep the preview query params while integrating:

| URL                    | Result                                        |
| ---------------------- | --------------------------------------------- |
| `/sales`               | Empty state (default)                         |
| `?preview=default`     | Demo/default data view                        |
| `?preview=loading`     | Loading skeletons                             |
| `?preview=empty`       | Empty state                                   |
| `?preview=error`       | Error state                                   |
| `?preview=states`      | Cycles through all states every 1.5s          |

Pages cycle through their states automatically when passed `previewStates`, or
when `?preview=states` is present.

### Demo data

Demo records live in the per-module `*.data.ts(x)` files (for example
`sales/components/sales.data.ts`, `dashboard/components/recommendationTable/
recommendations.data.ts`). They are **not rendered by default**; they document
the exact shapes the UI expects and are handy for `?preview=default` review.
When the API lands, keep the types and replace the exported values with fetched
data (or map API responses into these shapes).

---

## Backend integration notes

What is UI-only today:

- **Auth** — no session, no route protection. `/login` is a placeholder; logout
  navigates to `/login`.
- **Mutations** — Add Sale, Add Expense, Add Product, and Add Customer modals
  validate and show success but do not persist anything.
- **Notifications** — `components/notifications/notifications.data.ts` exports an
  empty `initialNotifications`; no fetch, no mark-as-read API.
- **Data sources** — connector cards (Excel/CSV, sample records, photo/receipt,
  voice/text, WhatsApp, bank/POS) are UI actions; uploads are not processed.
- **Settings** — profile form starts blank; workspace counts show `—`.
- **Ask Kasu** — composer only; no message transport.

Suggested integration boundary:

1. Put API clients in `app/lib/api/` (server and client helpers) and read config
   from `process.env` — see `.env.example`.
2. Replace `initialNotifications`, profile values, and module data exports with
   fetched data. Keep the `*.data.ts(x)` **types** as the contract.
3. Feed real data into sections through their existing `state` props; leave
   `usePreviewState()` intact for design review.
4. Wire modal submits to mutation endpoints and refresh the relevant module.
5. Replace the login placeholder with a real session and protect
   `(USER_DASHBOARD)` at the layout level.
6. Persist sidebar state server-side is already handled via the `sidebar_state`
   cookie (read in `(USER_DASHBOARD)/layout.tsx`); no work needed.

### Integration checklist

- [ ] Add API base URL + auth env vars (`.env.example`)
- [ ] Implement auth/session and route protection
- [ ] Replace demo/empty data with API calls per module
- [ ] Wire Add Sale / Expense / Product / Customer form submits
- [ ] Wire notification fetch + mark-read
- [ ] Connect data-source uploads and import history
- [ ] Persist settings (profile, alerts, products, categories)
- [ ] Connect Ask Kasu message transport
- [ ] Remove or gate `?preview=...` before production launch

---

## Notes for contributors

- The app uses Next.js Cache Components (`cacheComponents: true`). Server
  components that read cookies/headers are dynamic; the dashboard layout sets
  `export const instant = false` because it reads the `sidebar_state` cookie.
- Read the versioned Next.js docs in `node_modules/next/dist/docs/` before using
  framework APIs — this version differs from older App Router docs.
- Keep new section states aligned with `DataState` rather than inventing new
  variants, so preview and empty/error handling stay consistent.
