/**
 * Market-data entry point. UI and route handlers import from here — never from a
 * specific provider — so vendors can be swapped in exactly one place.
 *
 * Pricing + fundamentals come from Finnhub; historical candles come from Yahoo
 * Finance (keyless, best-effort). See the sibling files for the specifics.
 */
import { finnhubProvider, getProfile as finnhubGetProfile, getSymbolSearch as finnhubGetSymbolSearch } from "./finnhub";
import { getPriceHistory as yahooGetPriceHistory } from "./yahoo";
import type { MarketDataProvider } from "./types";

export type {
  Quote,
  Candle,
  PriceHistory,
  CompanyProfile,
  SymbolMatch,
  MarketDataProvider,
} from "./types";

/** The active quote provider. Swap this line to change vendors. */
export const marketProvider: MarketDataProvider = finnhubProvider;

/** Fetch a single symbol via the active provider. */
export function getQuote(symbol: string) {
  return marketProvider.getQuote(symbol);
}

/** Fetch many symbols via the active provider; failed symbols are omitted. */
export function getQuotes(symbols: string[]) {
  return marketProvider.getQuotes(symbols);
}

/** Company reference data (name, logo, market cap) — from Finnhub. */
export function getProfile(symbol: string) {
  return finnhubGetProfile(symbol);
}

/** Daily price history + summary stats — from Yahoo Finance (keyless, best-effort). */
export function getPriceHistory(symbol: string, range?: string, interval?: string) {
  return yahooGetPriceHistory(symbol, range, interval);
}

/** Symbol/company search for the autocomplete — from Finnhub. */
export function getSymbolSearch(query: string) {
  return finnhubGetSymbolSearch(query);
}
