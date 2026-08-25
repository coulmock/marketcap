/**
 * Static mock data for the front-end dashboard milestone.
 * Values are hard-coded (not randomized) so server and client renders match.
 * This module is replaced by the live market-data adapter in a later milestone.
 */

export type Trend = "up" | "down";

export interface StockSummary {
  symbol: string;
  name: string;
  /** Current value of the user's position in this stock (USD). */
  value: number;
  /** Change vs. last month, signed percentage. */
  changePct: number;
  /** Logo background colour. */
  accent: string;
  /** Whether the logo mark reads better as dark text on a light chip. */
  lightChip?: boolean;
}

export interface Holding {
  symbol: string;
  name: string;
  investDate: string;
  /** Traded volume, pre-formatted for display. */
  volume: string;
  changePct: number;
  pricePerShare: number;
  accent: string;
  lightChip?: boolean;
}

export interface PortfolioPoint {
  /** X-axis label (a date). */
  label: string;
  /** Portfolio value on that day (USD). */
  value: number;
}

export const summaryStocks: StockSummary[] = [
  { symbol: "AAPL", name: "Apple Inc.", value: 15238.0, changePct: 5.9, accent: "#111827" },
  { symbol: "GOOGL", name: "Alphabet Inc.", value: 6842.0, changePct: 2.14, accent: "#4285F4", lightChip: true },
  { symbol: "SPOT", name: "Spotify Technology", value: 12238.0, changePct: -1.83, accent: "#1DB954" },
  { symbol: "TSLA", name: "Tesla, Inc.", value: 8420.0, changePct: 4.12, accent: "#E82127" },
  { symbol: "MSFT", name: "Microsoft Corp.", value: 9310.0, changePct: 0.92, accent: "#0F7DC2" },
  { symbol: "NVDA", name: "NVIDIA Corp.", value: 11460.0, changePct: 7.34, accent: "#76B900" },
];

export const holdings: Holding[] = [
  { symbol: "AAPL", name: "Apple Inc.", investDate: "Feb 22, 2024", volume: "54.2M", changePct: 5.9, pricePerShare: 228.52, accent: "#111827" },
  { symbol: "TSLA", name: "Tesla, Inc.", investDate: "Jan 09, 2024", volume: "98.7M", changePct: 4.12, pricePerShare: 244.1, accent: "#E82127" },
  { symbol: "GOOGL", name: "Alphabet Inc.", investDate: "Mar 14, 2024", volume: "23.1M", changePct: -1.24, pricePerShare: 168.3, accent: "#4285F4", lightChip: true },
  { symbol: "SPOT", name: "Spotify Technology", investDate: "Nov 30, 2023", volume: "3.4M", changePct: -1.83, pricePerShare: 412.9, accent: "#1DB954" },
  { symbol: "MSFT", name: "Microsoft Corp.", investDate: "Apr 02, 2024", volume: "18.9M", changePct: 0.92, pricePerShare: 429.8, accent: "#0F7DC2" },
  { symbol: "NVDA", name: "NVIDIA Corp.", investDate: "May 18, 2024", volume: "212.5M", changePct: 7.34, pricePerShare: 121.44, accent: "#76B900" },
];

export const portfolio = {
  total: 17580.0,
  changePct: 5.9,
  profitThisMonth: 4790.0,
};

/** ~2 weeks of daily portfolio value, trending up to `portfolio.total`. */
export const portfolioSeries: PortfolioPoint[] = [
  { label: "Aug 12", value: 11200 },
  { label: "Aug 13", value: 11800 },
  { label: "Aug 14", value: 11500 },
  { label: "Aug 15", value: 12400 },
  { label: "Aug 16", value: 12950 },
  { label: "Aug 17", value: 12600 },
  { label: "Aug 18", value: 13500 },
  { label: "Aug 19", value: 14200 },
  { label: "Aug 20", value: 13850 },
  { label: "Aug 21", value: 15100 },
  { label: "Aug 22", value: 16050 },
  { label: "Aug 23", value: 15700 },
  { label: "Aug 24", value: 16900 },
  { label: "Aug 25", value: 17580 },
];
