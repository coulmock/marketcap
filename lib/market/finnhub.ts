import type {
  CompanyProfile,
  MarketDataProvider,
  Quote,
  SymbolMatch,
} from "./types";

/**
 * Finnhub market-data provider (https://finnhub.io).
 * Uses the free-tier `/quote` and `/stock/profile2` endpoints for US equities.
 *
 * Server-only: reads FINNHUB_API_KEY from the environment. Must never be imported
 * into a Client Component — that would leak the key into the browser bundle.
 */

const BASE_URL = "https://finnhub.io/api/v1";

/**
 * Seconds to cache each symbol's quote in Next's data cache. Finnhub's free tier
 * allows ~60 requests/min; a short TTL keeps prices fresh while staying well under it.
 */
const REVALIDATE_SECONDS = 15;

/** Company profiles change rarely, so cache them for a day. */
const PROFILE_REVALIDATE_SECONDS = 60 * 60 * 24;

/** Search results are stable enough to cache for an hour (per query string). */
const SEARCH_REVALIDATE_SECONDS = 60 * 60;

/** Raw shape returned by Finnhub's /quote endpoint. */
interface FinnhubQuote {
  c: number; // current price
  d: number | null; // change
  dp: number | null; // percent change
  h: number; // high
  l: number; // low
  o: number; // open
  pc: number; // previous close
  t: number; // unix timestamp (seconds)
}

/** Raw shape returned by Finnhub's /stock/profile2 endpoint (subset we use). */
interface FinnhubProfile {
  ticker?: string;
  name?: string;
  logo?: string;
  exchange?: string;
  finnhubIndustry?: string;
  marketCapitalization?: number; // in millions USD
  weburl?: string;
}

/** Raw shapes returned by Finnhub's /search endpoint. */
interface FinnhubSearchResult {
  description?: string;
  displaySymbol?: string;
  symbol?: string;
  type?: string;
}
interface FinnhubSearchResponse {
  count?: number;
  result?: FinnhubSearchResult[];
}

function requireApiKey(): string {
  const key = process.env.FINNHUB_API_KEY;
  if (!key) {
    throw new Error(
      "FINNHUB_API_KEY is not set. Add it to .env.local and restart the dev server.",
    );
  }
  return key;
}

function normalize(symbol: string, q: FinnhubQuote): Quote {
  return {
    symbol,
    price: q.c ?? 0,
    change: q.d ?? 0,
    changePercent: q.dp ?? 0,
    high: q.h ?? 0,
    low: q.l ?? 0,
    open: q.o ?? 0,
    previousClose: q.pc ?? 0,
    timestamp: q.t ?? 0,
  };
}

async function getQuote(symbol: string): Promise<Quote> {
  const token = requireApiKey();

  const res = await fetch(
    `${BASE_URL}/quote?symbol=${encodeURIComponent(symbol)}`,
    {
      // Token in a header, not the URL, so it never shows up in request logs.
      headers: { "X-Finnhub-Token": token },
      // Cache each symbol briefly so repeated dashboard loads don't exhaust the rate limit.
      next: { revalidate: REVALIDATE_SECONDS },
    },
  );

  if (!res.ok) {
    throw new Error(`Finnhub returned ${res.status} for ${symbol}`);
  }

  const data = (await res.json()) as FinnhubQuote;

  // Finnhub returns c === 0 for unknown/unsupported symbols rather than an HTTP error.
  if (!data || data.c === 0) {
    throw new Error(`No quote data for ${symbol}`);
  }

  return normalize(symbol, data);
}

async function getQuotes(symbols: string[]): Promise<Quote[]> {
  const results = await Promise.all(
    symbols.map((symbol) =>
      getQuote(symbol).catch((err) => {
        console.error(`[finnhub] ${symbol}:`, (err as Error).message);
        return null;
      }),
    ),
  );
  return results.filter((q): q is Quote => q !== null);
}

/** Fetch company reference data (name, logo, market cap). Throws on unknown symbols. */
export async function getProfile(symbol: string): Promise<CompanyProfile> {
  const token = requireApiKey();

  const res = await fetch(
    `${BASE_URL}/stock/profile2?symbol=${encodeURIComponent(symbol)}`,
    {
      headers: { "X-Finnhub-Token": token },
      next: { revalidate: PROFILE_REVALIDATE_SECONDS },
    },
  );

  if (!res.ok) {
    throw new Error(`Finnhub profile returned ${res.status} for ${symbol}`);
  }

  const data = (await res.json()) as FinnhubProfile;

  // Finnhub returns an empty object for unknown symbols.
  if (!data || !data.name) {
    throw new Error(`No profile data for ${symbol}`);
  }

  return {
    symbol: (data.ticker ?? symbol).toUpperCase(),
    name: data.name,
    logo: data.logo ?? "",
    exchange: data.exchange ?? "",
    industry: data.finnhubIndustry ?? "",
    // Finnhub reports market cap in millions; store it as an absolute USD figure.
    marketCap: (data.marketCapitalization ?? 0) * 1_000_000,
    weburl: data.weburl ?? "",
  };
}

export const finnhubProvider: MarketDataProvider = {
  name: "finnhub",
  getQuote,
  getQuotes,
};

/**
 * Search symbols/companies by free-text query (ticker or name), for the search
 * autocomplete. Returns up to 8 matches, preferring primary US listings.
 * Throws on transport/auth errors.
 */
export async function getSymbolSearch(query: string): Promise<SymbolMatch[]> {
  const token = requireApiKey();

  const res = await fetch(
    `${BASE_URL}/search?q=${encodeURIComponent(query)}`,
    {
      headers: { "X-Finnhub-Token": token },
      next: { revalidate: SEARCH_REVALIDATE_SECONDS },
    },
  );

  if (!res.ok) {
    throw new Error(`Finnhub search returned ${res.status} for "${query}"`);
  }

  const data = (await res.json()) as FinnhubSearchResponse;

  const all: SymbolMatch[] = (data.result ?? [])
    .filter((r) => Boolean(r.symbol))
    .map((r) => ({
      symbol: (r.symbol as string).toUpperCase(),
      displaySymbol: (r.displaySymbol ?? r.symbol) as string,
      description: r.description ?? "",
      type: r.type ?? "",
    }));

  // Prefer plain US tickers; dotted symbols are usually foreign/class-share
  // listings that add noise. Fall back to the raw list if filtering empties it,
  // so a valid query never shows an empty dropdown.
  const usListings = all.filter((r) => !r.symbol.includes("."));
  const preferred = usListings.length > 0 ? usListings : all;

  return preferred.slice(0, 8);
}
