import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { PriceAreaChart } from "@/components/charts/PriceAreaChart";
import { ChangeBadge } from "@/components/ui/ChangeBadge";
import { CompanyLogo } from "@/components/ui/CompanyLogo";
import { getViewer } from "@/lib/auth";
import { formatCompact, formatCurrency } from "@/lib/format";
import { getPriceHistory, getProfile, getQuote } from "@/lib/market";

export default async function StockPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  const { symbol: raw } = await params;
  const symbol = decodeURIComponent(raw).trim().toUpperCase();

  // Fetch viewer + price, profile and history in parallel. Quote/profile throw
  // on unknown symbols (caught → null); history is best-effort and never throws.
  const [viewer, quote, profile, history] = await Promise.all([
    getViewer(),
    getQuote(symbol).catch(() => null),
    getProfile(symbol).catch(() => null),
    getPriceHistory(symbol),
  ]);

  // If neither price nor profile resolved, treat it as an unknown ticker.
  if (!symbol || (!quote && !profile)) {
    return (
      <AppShell viewer={viewer}>
        <UnknownSymbol symbol={symbol || "—"} />
      </AppShell>
    );
  }

  const name = profile?.name ?? symbol;
  const candles = history.candles;
  const price =
    quote?.price ?? (candles.length ? candles[candles.length - 1].close : 0);
  const changePercent = quote?.changePercent ?? 0;

  return (
    <AppShell viewer={viewer}>
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={16} /> Back to dashboard
        </Link>

        {/* Header + price chart */}
        <section className="rounded-card bg-surface p-6 shadow-card">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <CompanyLogo
                symbol={symbol}
                name={name}
                logo={profile?.logo}
                size={56}
              />
              <div className="min-w-0">
                <h1 className="text-xl font-bold tracking-tight">{name}</h1>
                <p className="text-sm text-ink-muted">
                  {symbol}
                  {profile?.exchange ? ` · ${profile.exchange}` : ""}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-extrabold tabular-nums tracking-tight">
                {quote ? formatCurrency(price) : "—"}
              </p>
              {quote ? (
                <div className="mt-1 flex items-center justify-end gap-1.5 text-sm text-ink-muted">
                  <ChangeBadge value={changePercent} variant="pill" size="md" />
                  <span>today</span>
                </div>
              ) : null}
            </div>
          </div>

          <div className="mt-6">
            {candles.length > 1 ? (
              <PriceAreaChart data={candles} symbol={symbol} />
            ) : (
              <p className="py-12 text-center text-sm text-ink-muted">
                Price history is unavailable for this symbol right now.
              </p>
            )}
          </div>
        </section>

        {/* Key statistics */}
        <section className="rounded-card bg-surface p-6 shadow-card">
          <h2 className="mb-4 text-base font-bold tracking-tight">
            Key statistics
          </h2>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-4">
            <Stat label="Open" value={quote ? formatCurrency(quote.open) : "—"} />
            <Stat
              label="Day High"
              value={quote ? formatCurrency(quote.high) : "—"}
            />
            <Stat
              label="Day Low"
              value={quote ? formatCurrency(quote.low) : "—"}
            />
            <Stat
              label="Prev Close"
              value={quote ? formatCurrency(quote.previousClose) : "—"}
            />
            <Stat
              label="52-wk High"
              value={
                history.fiftyTwoWeekHigh
                  ? formatCurrency(history.fiftyTwoWeekHigh)
                  : "—"
              }
            />
            <Stat
              label="52-wk Low"
              value={
                history.fiftyTwoWeekLow
                  ? formatCurrency(history.fiftyTwoWeekLow)
                  : "—"
              }
            />
            <Stat
              label="Volume"
              value={history.volume ? formatCompact(history.volume) : "—"}
            />
            <Stat
              label="Market Cap"
              value={
                profile?.marketCap
                  ? formatCurrency(profile.marketCap, { compact: true })
                  : "—"
              }
            />
          </dl>
          <p className="mt-5 text-xs text-ink-muted">
            Price &amp; fundamentals via Finnhub · history via Yahoo Finance.
            Delayed data, for information only.
          </p>
        </section>
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium text-ink-muted">{label}</dt>
      <dd className="mt-0.5 text-base font-bold tabular-nums">{value}</dd>
    </div>
  );
}

function UnknownSymbol({ symbol }: { symbol: string }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-down-soft text-down">
        <SearchX size={26} />
      </div>
      <div>
        <h1 className="text-lg font-bold tracking-tight">
          No data for “{symbol}”
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          We couldn&apos;t find a stock with that ticker. Check the symbol and
          try again — e.g. AAPL, MSFT, TSLA.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
      >
        <ArrowLeft size={16} /> Back to dashboard
      </Link>
    </div>
  );
}
