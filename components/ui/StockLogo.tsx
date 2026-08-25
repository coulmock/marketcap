import type { CSSProperties } from "react";

interface StockLogoProps {
  symbol: string;
  accent: string;
  lightChip?: boolean;
  size?: number;
  className?: string;
}

/** A coloured chip showing the ticker's initial — a trademark-safe stand-in for real brand logos. */
export function StockLogo({
  symbol,
  accent,
  lightChip = false,
  size = 40,
  className = "",
}: StockLogoProps) {
  const style: CSSProperties = {
    width: size,
    height: size,
    fontSize: size * 0.4,
    backgroundColor: lightChip ? "#ffffff" : accent,
    color: lightChip ? accent : "#ffffff",
    border: lightChip ? "1px solid var(--color-border)" : "none",
  };
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-bold leading-none ${className}`}
      style={style}
    >
      {symbol.charAt(0)}
    </span>
  );
}
