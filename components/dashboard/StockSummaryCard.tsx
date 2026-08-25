"use client";

import Link from "next/link";
import { ChangeBadge } from "@/components/ui/ChangeBadge";
import { StockLogo } from "@/components/ui/StockLogo";
import { useLiveQuote } from "@/components/dashboard/LiveQuotesProvider";
import { formatCurrency } from "@/lib/format";
import type { StockSummary } from "@/lib/mock-data";

/**
 * A live ticker card: the ticker's real share price and today's change.
 * `stock` supplies the display metadata (name, logo colour); the price and
 * change come from the live quote provider, seeded server-side. The whole card
 * links to the stock's detail page.
 */
export function StockSummaryCard({ stock }: { stock: StockSummary }) {
  const quote = useLiveQuote(stock.symbol);

  return (
    <Link
      href={`/stock/${stock.symbol}`}
      aria-label={`View ${stock.name} (${stock.symbol})`}
      className="block min-w-[220px] flex-1 rounded-2xl bg-surface p-5 shadow-soft transition-shadow hover:shadow-card focus-visible:shadow-card"
    >
      <div className="flex items-center gap-3">
        <StockLogo
          symbol={stock.symbol}
          accent={stock.accent}
          lightChip={stock.lightChip}
          size={40}
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{stock.symbol}</p>
          <p className="truncate text-xs text-ink-muted">{stock.name}</p>
        </div>
      </div>
      <p className="mt-4 text-2xl font-extrabold tracking-tight tabular-nums">
        {quote ? formatCurrency(quote.price) : "—"}
      </p>
      <div className="mt-1.5 flex items-center gap-1.5 text-xs text-ink-muted">
        {quote ? (
          <>
            <ChangeBadge value={quote.changePercent} variant="inline" />
            <span>today</span>
          </>
        ) : (
          <span>Awaiting quote…</span>
        )}
      </div>
    </Link>
  );
}
