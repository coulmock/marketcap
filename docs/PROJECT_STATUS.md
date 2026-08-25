# MarketCap — Project Status & Handoff

_Last updated: 2026-08-25. This file seeds a fresh conversation — read it first._

## What we're building

**MarketCap** — a Google-Finance-style stock investing web app: search stocks, live/delayed
pricing, interactive charts, news, watchlist, and a portfolio tracker behind a user login.

### Locked decisions

- **Platform:** Web app (Next.js + React).
- **Market data:** Free-tier, ~15-min delayed is fine for MVP. **Pricing provider = Finnhub** (`/quote`),
  behind a provider-agnostic adapter (`lib/market/`) so it can be swapped/extended later.
- **DB + Auth:** **Full Supabase stack** — Supabase Auth (email/password + OAuth) + Postgres +
  Row-Level Security via `@supabase/ssr`. **No Prisma, no Auth.js.** (User will create the Supabase project.)
- **Build order (revised by user):** **Front-end dashboard first** (with mock data), matching the
  reference image — then wire real data, then auth/portfolio persistence.
- **Design:** Follow `docs/referenceimage.png` — the "Investa"-style dashboard, rebranded to MarketCap.

## Current status

✅ Node upgraded 16 → **24.19.0 LTS** (via winget), npm 11.17.0.
✅ Next.js app scaffolded: **Next 16.3.2, React 19.2.8, Tailwind v4, TypeScript, App Router** (git auto-initialized).
✅ **Front-end dashboard built with mock data** — all components written.
✅ **Dashboard run & verified** in the preview browser — layout matches the reference (sidebar shows at ≥ `lg`).
✅ **Finnhub live pricing wired** — summary rail + holdings table show real quotes, seeded server-side and auto-refreshing every 20s. Verified end-to-end (typecheck clean, live `200`s).
✅ **Stock detail page `/stock/[symbol]` built & verified** — search box + summary cards + holdings rows all link here. Shows live price/change (Finnhub `/quote`), company name/logo/exchange/market-cap (Finnhub `/stock/profile2`), a price chart + 52-wk range + volume (Yahoo Finance, keyless), and a key-stats grid. Unknown tickers show a friendly "No data" state. Verified: `AAPL`/`NVDA` render real data; invalid symbol falls back; search submit navigates.
❌ No Supabase, no news/symbol-autocomplete yet. Portfolio total + Statistics chart are still mock (need real holdings → Supabase).

## Design system (in `app/globals.css` via Tailwind v4 `@theme`)

- Canvas `#f4f5fb`, surface `#fff`, ink `#16172e`, ink-muted `#8a90a8`, border `#edeef5`
- **Primary (violet) `#6d5dfb`**, primary-soft `#efecff`
- Up (green) `#17b26a` / up-soft `#e7f7ef`; Down (red) `#f04438` / down-soft `#fdeceb`
- Font: **Plus Jakarta Sans** (via next/font). Radius `rounded-card` = 1.5rem. Shadows: `shadow-card/soft/pop`.
- Utility classes generated: `bg-primary`, `text-ink-muted`, `bg-up-soft`, `rounded-card`, `shadow-card`, etc.

## Files built (all under repo root)

- `app/layout.tsx` — Plus Jakarta font, metadata
- `app/page.tsx` — dashboard composition (summary rail → portfolio+statistics grid → holdings table); fetches live quotes server-side and wraps the UI in `LiveQuotesProvider`
- `app/globals.css` — design tokens, focus-visible, reduced-motion, `.no-scrollbar`, `.tabular-nums`
- `lib/format.ts` — `formatCurrency`, `formatCompact`, `formatPercent`
- `lib/mock-data.ts` — `summaryStocks`, `holdings`, `portfolio`, `portfolioSeries` (deterministic; avoids hydration mismatch)
- `components/layout/` — `Logo.tsx`, `Sidebar.tsx` (client, active-state nav + Pro card), `Topbar.tsx` (client, search box **submits → `/stock/[symbol]`** / bell / user), `AppShell.tsx`
- `components/ui/` — `StockLogo.tsx` (initial-in-chip, trademark-safe), `ChangeBadge.tsx` (arrow+% , pill/inline), `CompanyLogo.tsx` (client, real logo `<img>` with `onError` → `StockLogo` fallback)
- `components/dashboard/` — `StockSummaryCard.tsx` (client, live ticker, **links to detail**), `PortfolioValueCard.tsx` (client, segmented toggle), `StatisticsCard.tsx`, `HoldingsTable.tsx` (client, live price/change, **rows link to detail**), `LiveQuotesProvider.tsx` (client context: single poller, seeded server-side, refresh every 20s + on focus)
- `app/stock/[symbol]/` — `page.tsx` (async Server Component; parallel `getQuote`+`getProfile`+`getPriceHistory`; header + chart + key-stats + `UnknownSymbol` fallback), `loading.tsx` (skeleton for instant nav)
- `lib/market/` — provider-agnostic data layer: `types.ts` (`Quote`, `Candle`, `PriceHistory`, `CompanyProfile`, `MarketDataProvider`), `finnhub.ts` (server-only Finnhub provider, key via header — `getQuote`/`getQuotes` `revalidate: 15`, `getProfile` `revalidate: 24h`), `yahoo.ts` (server-only, **keyless** Yahoo chart endpoint for candles/52-wk/volume, best-effort → returns empty on any error), `index.ts` (re-exports `getQuote`/`getQuotes`/`getProfile`/`getPriceHistory`)
- `components/charts/PriceAreaChart.tsx` — client, price-tuned area chart (up/down color by first-vs-last close; UTC-fixed date labels to avoid hydration mismatch)
- `app/api/quote/route.ts` — `GET /api/quote?symbols=AAPL,GOOGL` → `{ quotes }`; 400/500/502 on bad input / missing key / upstream error
- `components/charts/PortfolioAreaChart.tsx` — client, **hand-rolled SVG** area chart: Catmull-Rom smoothing, gradient fill, quiet gridlines, hover crosshair + tooltip, ResizeObserver-based responsive width, `role="img"` + aria-label
- `.claude/launch.json` — preview config (`dev` → `npm run dev`, port 3000)
- `.env.local` (gitignored) holds `FINNHUB_API_KEY`; `.env.example` is the tracked template
- `docs/referenceimage.png` — the design reference

Deps added beyond scaffold: **lucide-react** (icons).

## How to run

```bash
cd /c/Projects/marketcap-app && npm run dev
```

Then open http://localhost:3000 . (User preferred not to use the in-app preview browser — they'll run/view it themselves.)

## Next steps (in order)

1. **Verify the dashboard**: `npm run dev`, view at :3000; then `npm run build` to confirm typecheck/lint clean. Fix any issues. Notable risks to check: Tailwind v4 custom-token utility names resolve; area-chart tooltip positioning; responsive layout < lg (sidebar hidden by design).
2. **Responsive/mobile polish** + optional mobile sidebar drawer (currently sidebar is `hidden lg:flex`; Topbar shows logo mark on mobile).
3. ✅ **Market-data adapter** (`lib/market/`) — live quotes via **Finnhub**, wired into the dashboard summary rail + holdings table. _Remaining data work:_ candles (for charts), symbol search, and news. Note: Finnhub `/quote` returns no volume, so the table's **Volume** column stays mock until a volume source is added.
4. ✅ **Stock detail page** `/stock/[symbol]` — search → price → chart → stats done (Finnhub quote/profile + Yahoo history). _Remaining:_ **news** feed and symbol **autocomplete** in search.
5. **Supabase**: create tables `watchlist_items`, `holdings` keyed to `auth.users`; enable RLS; wire Supabase Auth signup/login + `@supabase/ssr` middleware; protected routes. Needs Supabase URL + anon + service_role keys.
6. **Watchlist** → **Portfolio** (real holdings) → **live dashboard/indices/movers** → **deploy** (Vercel + Supabase).

## Prerequisites still needed from user

- ✅ **Finnhub** API key — provided, stored in `.env.local`.
- ✅ **Chart/candle + 52-wk + volume** source — Yahoo Finance (keyless, unofficial endpoint), wired into the detail page. No key needed; degrades gracefully if it fails.
- **Supabase** project URL + anon key + service_role key (for auth step).

## Reference

Full approved plan: `C:\Users\coulm\.claude\plans\parsed-painting-widget.md`
