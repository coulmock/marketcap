import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { formatPercent } from "@/lib/format";

interface ChangeBadgeProps {
  /** Signed percentage — the sign decides colour and arrow direction. */
  value: number;
  variant?: "pill" | "inline";
  size?: "sm" | "md";
}

/** Up/down percentage indicator. Identity is carried by an arrow + text, never colour alone. */
export function ChangeBadge({ value, variant = "pill", size = "sm" }: ChangeBadgeProps) {
  const up = value >= 0;
  const Arrow = up ? ArrowUpRight : ArrowDownRight;
  const iconSize = size === "md" ? 16 : 13;
  const textSize = size === "md" ? "text-sm" : "text-xs";

  if (variant === "inline") {
    return (
      <span
        className={`inline-flex items-center gap-0.5 font-semibold tabular-nums ${textSize} ${
          up ? "text-up" : "text-down"
        }`}
      >
        <Arrow size={iconSize} strokeWidth={2.6} />
        {formatPercent(value)}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-semibold tabular-nums ${textSize} ${
        up ? "bg-up-soft text-up" : "bg-down-soft text-down"
      }`}
    >
      <Arrow size={iconSize} strokeWidth={2.6} />
      {formatPercent(value)}
    </span>
  );
}
