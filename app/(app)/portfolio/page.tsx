import { PortfolioValueCard } from "@/components/dashboard/PortfolioValueCard";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";
import { ProGate } from "@/components/layout/ProGate";
import { StockLogo } from "@/components/ui/StockLogo";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/format";
import { summaryStocks } from "@/lib/mock-data";
import { hasProAccess } from "@/lib/subscription";

export default async function PortfolioPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!(await hasProAccess(user))) {
    return (
      <ProGate
        feature="Portfolio"
        description="Suis l'allocation, la performance et la valeur détaillée de ton portefeuille avec MarketCap Pro."
      />
    );
  }

  // Allocation is derived from each position's current value (StockSummary.value).
  const total = summaryStocks.reduce((sum, s) => sum + s.value, 0);
  const allocation = summaryStocks
    .map((s) => ({ ...s, weight: total > 0 ? s.value / total : 0 }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <PortfolioValueCard />
        <StatisticsCard />
      </div>

      <section className="rounded-card bg-surface p-6 shadow-card">
        <div className="mb-5">
          <h2 className="text-base font-bold tracking-tight">Allocation</h2>
          <p className="text-xs text-ink-muted">
            By position value · {formatCurrency(total)} invested across{" "}
            {allocation.length} positions
          </p>
        </div>

        <ul className="flex flex-col gap-4">
          {allocation.map((s) => (
            <li key={s.symbol} className="flex items-center gap-4">
              <StockLogo
                symbol={s.symbol}
                accent={s.accent}
                lightChip={s.lightChip}
                size={40}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{s.symbol}</p>
                    <p className="truncate text-xs text-ink-muted">{s.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold tabular-nums">
                      {formatCurrency(s.value)}
                    </p>
                    <p className="text-xs tabular-nums text-ink-muted">
                      {(s.weight * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-canvas">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(s.weight * 100).toFixed(1)}%`,
                      backgroundColor: s.accent,
                    }}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
