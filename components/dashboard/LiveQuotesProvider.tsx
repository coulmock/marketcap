"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Quote } from "@/lib/market";

/**
 * Shares live quotes with the whole dashboard from a single poller.
 *
 * Seeded with `initialQuotes` fetched on the server, so the first paint already
 * shows real prices (no loading flash, no hydration mismatch). After mount it
 * polls `/api/quote` on an interval and on window focus, merging fresh prices in.
 */

type QuotesMap = Record<string, Quote>;

const LiveQuotesContext = createContext<QuotesMap | null>(null);

function toMap(list: Quote[]): QuotesMap {
  const map: QuotesMap = {};
  for (const q of list) map[q.symbol] = q;
  return map;
}

export function LiveQuotesProvider({
  symbols,
  initialQuotes,
  intervalMs = 20_000,
  children,
}: {
  symbols: string[];
  initialQuotes: Quote[];
  intervalMs?: number;
  children: ReactNode;
}) {
  const [quotes, setQuotes] = useState<QuotesMap>(() => toMap(initialQuotes));
  const symbolsKey = symbols.join(",");

  useEffect(() => {
    if (!symbolsKey) return;

    let cancelled = false;
    const controller = new AbortController();

    async function refresh() {
      try {
        const res = await fetch(
          `/api/quote?symbols=${encodeURIComponent(symbolsKey)}`,
          { signal: controller.signal },
        );
        if (!res.ok) return;
        const data = (await res.json()) as { quotes?: Quote[] };
        if (cancelled || !data.quotes) return;
        setQuotes((prev) => ({ ...prev, ...toMap(data.quotes!) }));
      } catch {
        // Network/abort errors are non-fatal — keep showing the last known prices.
      }
    }

    const id = setInterval(refresh, intervalMs);
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    refresh(); // one immediate refresh so the ticker feels live on load

    return () => {
      cancelled = true;
      controller.abort();
      clearInterval(id);
      window.removeEventListener("focus", onFocus);
    };
  }, [symbolsKey, intervalMs]);

  return (
    <LiveQuotesContext.Provider value={quotes}>
      {children}
    </LiveQuotesContext.Provider>
  );
}

/** Read the latest quote for a symbol, or `undefined` if it hasn't resolved. */
export function useLiveQuote(symbol: string): Quote | undefined {
  const quotes = useContext(LiveQuotesContext);
  return quotes?.[symbol];
}
