import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
import type { StockSummary } from "@/lib/mock-data";

/**
 * Public home for signed-out and free (non-Pro) visitors: live market prices
 * and search, all usable without an account. Personal portfolio tracking lives
 * behind Pro, softly promoted at the bottom rather than gating the page.
 *
 * Must render inside a LiveQuotesProvider — StockSummaryCard reads live quotes
 * from that context.
 */
export function MarketOverview({
  stocks,
  signedIn,
}: {
  stocks: StockSummary[];
  signedIn: boolean;
}) {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <section className="rounded-card bg-surface p-6 shadow-card">
        <h2 className="text-lg font-bold tracking-tight">Marché aujourd&apos;hui</h2>
        <p className="mt-1 max-w-2xl text-sm text-ink-muted">
          Cours en direct et fiches détaillées, en accès libre — sans compte.
          Utilise la recherche en haut pour trouver n&apos;importe quelle action.
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stocks.map((stock) => (
          <StockSummaryCard key={stock.symbol} stock={stock} />
        ))}
      </div>

      <section className="overflow-hidden rounded-card bg-gradient-to-br from-[#6d5dfb] to-[#5842d6] p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="max-w-md">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/20">
              <Sparkles size={20} />
            </span>
            <h3 className="mt-3 text-lg font-bold tracking-tight">
              Suis ton portefeuille avec Pro
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-white/80">
              Portfolio détaillé, analytics de performance et alertes de prix.
              {signedIn ? "" : " La création de compte prend une minute."}
            </p>
          </div>
          <Link
            href="/upgrade"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
          >
            Découvrir Pro
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
