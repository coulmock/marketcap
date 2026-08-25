"use client";

import Link from "next/link";
import { ChevronsUpDown } from "lucide-react";
import { ChangeBadge } from "@/components/ui/ChangeBadge";
import { StockLogo } from "@/components/ui/StockLogo";
import { useLiveQuote } from "@/components/dashboard/LiveQuotesProvider";
import { formatCurrency } from "@/lib/format";
import { holdings, type Holding } from "@/lib/mock-data";

const columns: { label: string; align: "left" | "right" }[] = [
  { label: "Name Stock", align: "left" },
  { label: "Invest Date", align: "left" },
  { label: "Volume", align: "right" },
  { label: "Change", align: "right" },
  { label: "Price/stock", align: "right" },
];

export function HoldingsTable() {
  return (
    <section className="rounded-card bg-surface p-6 shadow-card">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-base font-bold tracking-tight">My Stock</h2>
        <button
          type="button"
          className="text-sm font-semibold text-primary transition-opacity hover:opacity-80"
        >
          See all
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.label}
                  className={`pb-3 pt-2 text-xs font-semibold text-ink-muted ${
                    col.align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1 ${
                      col.align === "right" ? "flex-row-reverse" : ""
                    }`}
                  >
                    {col.label}
                    <ChevronsUpDown size={13} className="text-ink-muted/70" />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {holdings.map((h) => (
              <HoldingRow key={h.symbol} holding={h} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/**
 * One holding row. Price and change come from the live quote when available,
 * falling back to the holding's stored values (e.g. before the quote resolves).
 * Invest date and volume stay as portfolio data until real holdings exist.
 */
function HoldingRow({ holding: h }: { holding: Holding }) {
  const quote = useLiveQuote(h.symbol);
  const price = quote?.price ?? h.pricePerShare;
  const changePct = quote?.changePercent ?? h.changePct;

  return (
    <tr className="border-t border-border">
      <td className="py-4 pr-4">
        <Link
          href={`/stock/${h.symbol}`}
          className="flex items-center gap-3 transition-opacity hover:opacity-80"
        >
          <StockLogo
            symbol={h.symbol}
            accent={h.accent}
            lightChip={h.lightChip}
            size={36}
          />
          <div>
            <p className="text-sm font-semibold">{h.symbol}</p>
            <p className="text-xs text-ink-muted">{h.name}</p>
          </div>
        </Link>
      </td>
      <td className="py-4 pr-4 text-sm text-ink-muted">{h.investDate}</td>
      <td className="py-4 pr-4 text-right text-sm tabular-nums">{h.volume}</td>
      <td className="py-4 pr-4 text-right">
        <ChangeBadge value={changePct} variant="inline" />
      </td>
      <td className="py-4 text-right text-sm font-semibold tabular-nums">
        {formatCurrency(price)}
      </td>
    </tr>
  );
}
