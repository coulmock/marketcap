/** Formatting helpers shared across the dashboard. */

export function formatCurrency(
  value: number,
  opts: { compact?: boolean; decimals?: number } = {},
): string {
  const { compact = false, decimals = 2 } = opts;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: compact ? "compact" : "standard",
    minimumFractionDigits: compact ? 0 : decimals,
    maximumFractionDigits: compact ? 1 : decimals,
  }).format(value);
}

/** Compact number without a currency symbol, e.g. 54_200_000 -> "54.2M". */
export function formatCompact(value: number): string {
  return new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 2,
  }).format(value);
}

/** Absolute percentage with two decimals; the sign/arrow is rendered by the caller. */
export function formatPercent(value: number): string {
  return `${new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value))}%`;
}
