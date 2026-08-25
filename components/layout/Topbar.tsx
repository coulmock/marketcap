"use client";

import { Bell, ChevronDown, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";

export function Topbar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const symbol = query.trim().toUpperCase();
    if (!symbol) return;
    router.push(`/stock/${encodeURIComponent(symbol)}`);
    setQuery("");
  }

  return (
    <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-border bg-canvas/80 px-4 py-3.5 backdrop-blur sm:gap-4 sm:px-6">
      {/* Brand on mobile (sidebar is hidden below lg) */}
      <div className="lg:hidden">
        <Logo showWordmark={false} />
      </div>

      {/* Page heading on larger screens */}
      <div className="hidden md:block">
        <h1 className="text-lg font-bold tracking-tight">Overview</h1>
        <p className="text-xs text-ink-muted">Welcome back — here&apos;s your portfolio today.</p>
      </div>

      {/* Search — submit to jump to a stock's detail page */}
      <form onSubmit={handleSubmit} role="search" className="relative ml-auto w-full max-w-xs">
        <Search
          size={17}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search stocks, e.g. AAPL"
          aria-label="Search stocks"
          className="w-full rounded-xl border border-border bg-surface py-2.5 pl-9 pr-3 text-sm placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </form>

      <button
        type="button"
        aria-label="Notifications"
        className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-surface text-ink-muted transition-colors hover:text-ink"
      >
        <Bell size={18} />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-down ring-2 ring-surface" />
      </button>

      <button
        type="button"
        className="flex shrink-0 items-center gap-2 rounded-xl border border-border bg-surface py-1.5 pl-1.5 pr-2 sm:pr-3"
      >
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary-soft text-sm font-bold text-primary">
          JD
        </span>
        <span className="hidden text-left sm:block">
          <span className="block text-sm font-semibold leading-tight">Jordan Diaz</span>
          <span className="block text-xs leading-tight text-ink-muted">Investor</span>
        </span>
        <ChevronDown size={15} className="hidden text-ink-muted sm:block" />
      </button>
    </header>
  );
}
