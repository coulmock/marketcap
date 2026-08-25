import { HoldingsTable } from "@/components/dashboard/HoldingsTable";
import { LiveQuotesProvider } from "@/components/dashboard/LiveQuotesProvider";
import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
import { getQuotes } from "@/lib/market";
import { holdings, summaryStocks } from "@/lib/mock-data";

const SYMBOLS = Array.from(
  new Set([...summaryStocks, ...holdings].map((s) => s.symbol)),
);

export default async function MyStockPage() {
  const initialQuotes = await getQuotes(SYMBOLS);

  return (
    <LiveQuotesProvider symbols={SYMBOLS} initialQuotes={initialQuotes}>
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section>
          <h2 className="mb-3 text-base font-bold tracking-tight">Watchlist</h2>
          <div className="flex gap-4 overflow-x-auto pb-1 no-scrollbar">
            {summaryStocks.map((stock) => (
              <StockSummaryCard key={stock.symbol} stock={stock} />
            ))}
          </div>
        </section>

        <HoldingsTable />
      </div>
    </LiveQuotesProvider>
  );
}
