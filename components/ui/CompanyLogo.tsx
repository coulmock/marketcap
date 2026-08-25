"use client";

import { useState } from "react";
import { StockLogo } from "./StockLogo";

/**
 * Real company logo with a graceful fallback. Uses the provider's logo URL when
 * present; if it's missing or fails to load, falls back to the initial-in-chip
 * StockLogo so the header never shows a broken image.
 */
export function CompanyLogo({
  symbol,
  name,
  logo,
  accent = "#111827",
  size = 56,
}: {
  symbol: string;
  name?: string;
  logo?: string;
  accent?: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) {
    return <StockLogo symbol={symbol} accent={accent} size={size} />;
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- remote provider logo; next/image would need per-host config
    <img
      src={logo}
      alt={name ? `${name} logo` : `${symbol} logo`}
      width={size}
      height={size}
      onError={() => setFailed(true)}
      className="shrink-0 rounded-full bg-white object-contain ring-1 ring-border"
      style={{ width: size, height: size }}
    />
  );
}
