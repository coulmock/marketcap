/**
 * Provider-agnostic market-data types.
 *
 * The dashboard and route handlers talk to this interface, never to a specific
 * vendor, so the underlying provider (currently Finnhub) can be swapped without
 * touching any UI code.
 */

/** A normalized, real-time-ish quote for a single symbol. */
export interface Quote {
  symbol: string;
  /** Current price per share (USD). */
  price: number;
  /** Absolute price change on the day (USD). */
  change: number;
  /** Percentage change on the day, signed. */
  changePercent: number;
  /** Intraday high (USD). */
  high: number;
  /** Intraday low (USD). */
  low: number;
  /** Opening price (USD). */
  open: number;
  /** Previous close (USD). */
  previousClose: number;
  /** Provider timestamp (Unix seconds); 0 when unknown. */
  timestamp: number;
}

/** A single OHLC bar in a price-history series. */
export interface Candle {
  /** Bar timestamp (Unix seconds). */
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

/** A daily price-history series plus summary metadata for a symbol. */
export interface PriceHistory {
  candles: Candle[];
  /** 52-week high, when the source reports it. */
  fiftyTwoWeekHigh?: number;
  /** 52-week low, when the source reports it. */
  fiftyTwoWeekLow?: number;
  /** Latest regular-session volume, when available. */
  volume?: number;
  /** ISO currency code (e.g. "USD"), when reported. */
  currency?: string;
}

/** Company reference data (name, logo, classification). */
export interface CompanyProfile {
  symbol: string;
  name: string;
  /** Remote logo URL, or "" when unavailable. */
  logo: string;
  exchange: string;
  industry: string;
  /** Market capitalization in USD (absolute, not millions). */
  marketCap: number;
  /** Company website URL, or "" when unavailable. */
  weburl: string;
}

/** A single autocomplete match from a symbol search. */
export interface SymbolMatch {
  /** Canonical symbol used for lookups and routing, e.g. "AAPL". */
  symbol: string;
  /** Symbol as the provider displays it (usually the same as `symbol`). */
  displaySymbol: string;
  /** Company/instrument description, e.g. "APPLE INC". */
  description: string;
  /** Instrument type, e.g. "Common Stock", "ETP". */
  type: string;
}

/** A market-data source. Implementations live in sibling files (e.g. finnhub.ts). */
export interface MarketDataProvider {
  /** Human-readable provider id, e.g. "finnhub". */
  readonly name: string;
  /** Fetch a single symbol. Throws on transport/auth errors or unknown symbols. */
  getQuote(symbol: string): Promise<Quote>;
  /** Fetch many symbols concurrently; symbols that fail are omitted from the result. */
  getQuotes(symbols: string[]): Promise<Quote[]>;
}
