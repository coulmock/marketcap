import type { Candle, PriceHistory } from "./types";

/**
 * Yahoo Finance price history (server-only, keyless).
 *
 * Uses the public chart endpoint that Yahoo's own site calls. It needs no API
 * key, but it is UNOFFICIAL: it can rate-limit or change without notice. Callers
 * must treat failure as non-fatal — on any error this resolves to an empty
 * series so the UI can degrade gracefully (show price + stats, hide the chart).
 *
 * Server-only: relies on a browser-like User-Agent and outbound fetch.
 */

const CHART_URL = "https://query1.finance.yahoo.com/v8/finance/chart";

/** 30 minutes is plenty of freshness for a daily series and keeps requests low. */
const REVALIDATE_SECONDS = 60 * 30;

/** Raw shape returned by Yahoo's chart endpoint (subset we use). */
interface YahooChartResponse {
  chart: {
    result?: Array<{
      meta?: {
        currency?: string;
        regularMarketVolume?: number;
        fiftyTwoWeekHigh?: number;
        fiftyTwoWeekLow?: number;
      };
      timestamp?: number[];
      indicators?: {
        quote?: Array<{
          open?: (number | null)[];
          high?: (number | null)[];
          low?: (number | null)[];
          close?: (number | null)[];
          volume?: (number | null)[];
        }>;
      };
    }>;
    error?: unknown;
  };
}

const EMPTY: PriceHistory = { candles: [] };

export async function getPriceHistory(
  symbol: string,
  range = "6mo",
  interval = "1d",
): Promise<PriceHistory> {
  try {
    const url = `${CHART_URL}/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}`;
    const res = await fetch(url, {
      // Yahoo rejects requests without a browser-like User-Agent.
      headers: { "User-Agent": "Mozilla/5.0" },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return EMPTY;

    const data = (await res.json()) as YahooChartResponse;
    const result = data.chart?.result?.[0];
    const t = result?.timestamp;
    const q = result?.indicators?.quote?.[0];
    if (!result || !t || !q) return EMPTY;

    const candles: Candle[] = [];
    for (let i = 0; i < t.length; i++) {
      const close = q.close?.[i];
      if (close == null) continue; // skip gaps (holidays / trading halts)
      candles.push({
        time: t[i],
        open: q.open?.[i] ?? close,
        high: q.high?.[i] ?? close,
        low: q.low?.[i] ?? close,
        close,
        volume: q.volume?.[i] ?? 0,
      });
    }

    return {
      candles,
      currency: result.meta?.currency,
      volume: result.meta?.regularMarketVolume,
      fiftyTwoWeekHigh: result.meta?.fiftyTwoWeekHigh,
      fiftyTwoWeekLow: result.meta?.fiftyTwoWeekLow,
    };
  } catch {
    return EMPTY;
  }
}
