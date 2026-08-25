import { AppShell } from "@/components/layout/AppShell";
import { HoldingsTable } from "@/components/dashboard/HoldingsTable";
import { LiveQuotesProvider } from "@/components/dashboard/LiveQuotesProvider";
import { PortfolioValueCard } from "@/components/dashboard/PortfolioValueCard";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";
import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
import { getQuotes } from "@/lib/market";
import { holdings, summaryStocks } from "@/lib/mock-data";

// Every symbol shown on the dashboard, de-duplicated (rail + holdings table).
const SYMBOLS = Array.from(
  new Set([...summaryStocks, ...holdings].map((s) => s.symbol)),
);

export default async function Home() {
  // Fetch live quotes on the server so the first paint shows real prices.
  // Missing/failed symbols are simply omitted; the UI falls back gracefully.
  const initialQuotes = await getQuotes(SYMBOLS);

  return (
    <AppShell>
      <LiveQuotesProvider symbols={SYMBOLS} initialQuotes={initialQuotes}>
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          {/* Stock summary rail */}
          <div className="flex gap-4 overflow-x-auto pb-1 no-scrollbar">
            {summaryStocks.map((stock) => (
              <StockSummaryCard key={stock.symbol} stock={stock} />
            ))}
          </div>

          {/* Portfolio value + statistics */}
          <div className="grid gap-6 lg:grid-cols-2">
            <PortfolioValueCard />
            <StatisticsCard />
          </div>

          {/* Holdings */}
          <HoldingsTable />
        </div>
      </LiveQuotesProvider>
    </AppShell>
  );
}
