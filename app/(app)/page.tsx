import { HoldingsTable } from "@/components/dashboard/HoldingsTable";
import { LiveQuotesProvider } from "@/components/dashboard/LiveQuotesProvider";
import { PortfolioValueCard } from "@/components/dashboard/PortfolioValueCard";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";
import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
import { MarketOverview } from "@/components/home/MarketOverview";
import { getViewer } from "@/lib/auth";
import { getQuotes } from "@/lib/market";
import { holdings, summaryStocks } from "@/lib/mock-data";

// Personal dashboard needs quotes for the rail + holdings; the public overview
// only needs the market rail symbols.
const PERSONAL_SYMBOLS = Array.from(
  new Set([...summaryStocks, ...holdings].map((s) => s.symbol)),
);
const MARKET_SYMBOLS = summaryStocks.map((s) => s.symbol);

export default async function Home() {
  const viewer = await getViewer();

  // Pro members get their personal portfolio dashboard. Everyone else (signed
  // out or free) gets the public market overview — no fake personal figures.
  if (viewer?.isPro) {
    const initialQuotes = await getQuotes(PERSONAL_SYMBOLS);
    return (
      <LiveQuotesProvider symbols={PERSONAL_SYMBOLS} initialQuotes={initialQuotes}>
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
    );
  }

  const initialQuotes = await getQuotes(MARKET_SYMBOLS);
  return (
    <LiveQuotesProvider symbols={MARKET_SYMBOLS} initialQuotes={initialQuotes}>
      <MarketOverview stocks={summaryStocks} signedIn={Boolean(viewer)} />
    </LiveQuotesProvider>
  );
}
