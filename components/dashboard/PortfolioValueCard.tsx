"use client";

import { useState } from "react";
import { ArrowRight, MoreHorizontal, Sparkles } from "lucide-react";
import { ChangeBadge } from "@/components/ui/ChangeBadge";
import { formatCurrency } from "@/lib/format";
import { portfolio } from "@/lib/mock-data";

export function PortfolioValueCard() {
  const [tab, setTab] = useState<"worst" | "top">("top");

  return (
    <section className="flex flex-col rounded-card bg-surface p-6 shadow-card">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-ink-muted">Portfolio Values</h2>
        <button
          type="button"
          aria-label="More options"
          className="text-ink-muted transition-colors hover:text-ink"
        >
          <MoreHorizontal size={18} />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1">
        <p className="text-4xl font-extrabold tracking-tight tabular-nums">
          {formatCurrency(portfolio.total)}
        </p>
        <ChangeBadge value={portfolio.changePct} size="md" />
      </div>

      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        You made{" "}
        <span className="font-semibold text-ink">
          {formatCurrency(portfolio.profitThisMonth)}
        </span>{" "}
        in profits this month — your best result in the last three months.
      </p>

      <div className="mt-5 inline-flex self-start rounded-xl bg-canvas p-1">
        <button
          type="button"
          onClick={() => setTab("worst")}
          aria-pressed={tab === "worst"}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            tab === "worst" ? "bg-surface text-ink shadow-soft" : "text-ink-muted"
          }`}
        >
          Worst Performance
        </button>
        <button
          type="button"
          onClick={() => setTab("top")}
          aria-pressed={tab === "top"}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            tab === "top"
              ? "bg-primary text-primary-foreground shadow-[0_6px_16px_rgba(109,93,251,0.35)]"
              : "text-ink-muted"
          }`}
        >
          Top Performance
        </button>
      </div>

      <div className="mt-auto flex items-center gap-3 rounded-2xl bg-primary-soft p-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
          <Sparkles size={18} />
        </span>
        <p className="text-sm font-medium leading-snug text-ink">
          Here&apos;s how to improve your portfolio and understand how investing works.
        </p>
        <button
          type="button"
          aria-label="Learn more"
          className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface text-primary shadow-soft transition-transform hover:translate-x-0.5"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
