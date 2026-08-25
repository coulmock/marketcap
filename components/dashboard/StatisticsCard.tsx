import { ChevronDown } from "lucide-react";
import { PortfolioAreaChart } from "@/components/charts/PortfolioAreaChart";
import { portfolioSeries } from "@/lib/mock-data";

export function StatisticsCard() {
  return (
    <section className="rounded-card bg-surface p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold tracking-tight">Statistics</h2>
          <p className="text-xs text-ink-muted">Portfolio value over time</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-ink-muted transition-colors hover:text-ink"
        >
          This week
          <ChevronDown size={14} />
        </button>
      </div>
      <div className="mt-4">
        <PortfolioAreaChart data={portfolioSeries} />
      </div>
    </section>
  );
}
