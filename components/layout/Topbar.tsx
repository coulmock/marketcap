"use client";

import { Bell, Loader2, Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Viewer } from "@/lib/auth";
import { Logo } from "./Logo";
import { UserMenu } from "./UserMenu";
import { StockLogo } from "@/components/ui/StockLogo";

interface SymbolMatch {
  symbol: string;
  displaySymbol: string;
  description: string;
  type: string;
}

/** Neutral chip colour for search results (we don't have brand colours here). */
const RESULT_ACCENT = "#8a90a8";

/** Heading shown per route, mirroring the sidebar destinations. */
const PAGE_META: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Overview", subtitle: "Live markets at a glance." },
  "/my-stock": { title: "My Stock", subtitle: "Your positions and watchlist." },
  "/portfolio": { title: "Portfolio", subtitle: "Allocation and performance." },
  "/analytics": { title: "Analytics", subtitle: "Deeper insight into your portfolio." },
  "/community": { title: "Community", subtitle: "Ideas and discussion from investors." },
  "/account": { title: "Account", subtitle: "Your profile and settings." },
  "/upgrade": { title: "MarketCap Pro", subtitle: "Unlock every feature." },
  "/communication": { title: "Communication", subtitle: "Messages and alerts." },
  "/affiliates": { title: "Affiliates", subtitle: "Refer friends and earn." },
  "/marketing": { title: "Marketing", subtitle: "Campaigns and growth." },
};

function getPageMeta(pathname: string) {
  if (PAGE_META[pathname]) return PAGE_META[pathname];
  if (pathname.startsWith("/stock/"))
    return { title: "Stock detail", subtitle: "Live quote & fundamentals." };
  return null;
}

export function Topbar({ viewer }: { viewer?: Viewer | null }) {
  const router = useRouter();
  const pathname = usePathname();
  const pageMeta = getPageMeta(pathname);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SymbolMatch[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounced symbol search. A fresh keystroke aborts the previous request so
  // slow responses can't land out of order over newer ones.
  useEffect(() => {
    const q = query.trim();
    if (q.length < 1) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Search failed (${res.status})`);
        const data = (await res.json()) as { results?: SymbolMatch[] };
        setResults(data.results ?? []);
        setActiveIndex(-1);
      } catch {
        if (!controller.signal.aborted) setResults([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  // Close the dropdown on any click outside the search box.
  useEffect(() => {
    function onDocMouseDown(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, []);

  function goToSymbol(symbol: string) {
    const s = symbol.trim().toUpperCase();
    if (!s) return;
    router.push(`/stock/${encodeURIComponent(s)}`);
    setQuery("");
    setResults([]);
    setOpen(false);
    setActiveIndex(-1);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Enter picks the highlighted match, else the top match, else the raw text.
    if (open && activeIndex >= 0 && results[activeIndex]) {
      goToSymbol(results[activeIndex].symbol);
    } else if (open && results.length > 0) {
      goToSymbol(results[0].symbol);
    } else {
      goToSymbol(query);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const showDropdown = open && query.trim().length > 0;

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-canvas/80 px-4 py-3.5 backdrop-blur sm:gap-4 sm:px-6">
      {/* Brand on mobile (sidebar is hidden below lg) */}
      <div className="lg:hidden">
        <Logo showWordmark={false} />
      </div>

      {/* Page heading on larger screens (derived from the current route) */}
      {pageMeta && (
        <div className="hidden md:block">
          <h1 className="text-lg font-bold tracking-tight">{pageMeta.title}</h1>
          <p className="text-xs text-ink-muted">{pageMeta.subtitle}</p>
        </div>
      )}

      {/* Search with live autocomplete */}
      <div ref={containerRef} className="relative ml-auto w-full max-w-xs">
        <form onSubmit={handleSubmit} role="search">
          {loading ? (
            <Loader2
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 animate-spin text-ink-muted"
            />
          ) : (
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
            />
          )}
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search stocks, e.g. AAPL"
            aria-label="Search stocks"
            role="combobox"
            aria-expanded={showDropdown}
            aria-controls="stock-search-listbox"
            aria-autocomplete="list"
            autoComplete="off"
            className="w-full rounded-xl border border-border bg-surface py-2.5 pl-9 pr-3 text-sm placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </form>

        {showDropdown && (
          <div
            id="stock-search-listbox"
            role="listbox"
            className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-border bg-surface shadow-pop"
          >
            {results.length > 0 ? (
              <ul className="max-h-80 overflow-y-auto py-1">
                {results.map((r, i) => (
                  <li key={r.symbol} role="option" aria-selected={i === activeIndex}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(i)}
                      onClick={() => goToSymbol(r.symbol)}
                      className={`flex w-full items-center gap-3 px-3 py-2 text-left transition-colors ${
                        i === activeIndex ? "bg-primary-soft" : "hover:bg-canvas"
                      }`}
                    >
                      <StockLogo symbol={r.symbol} accent={RESULT_ACCENT} size={28} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold">
                          {r.displaySymbol}
                        </span>
                        <span className="block truncate text-xs text-ink-muted">
                          {r.description}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-3 py-3 text-sm text-ink-muted">
                {loading ? "Searching…" : `No matches for “${query.trim()}”`}
              </p>
            )}
          </div>
        )}
      </div>

      <button
        type="button"
        aria-label="Notifications"
        className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-surface text-ink-muted transition-colors hover:text-ink"
      >
        <Bell size={18} />
        <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-down ring-2 ring-surface" />
      </button>

      {/* Auth-aware account area:
          undefined → unknown (loading fallback), show a neutral placeholder;
          null      → signed out, offer login / signup;
          Viewer    → signed in, show the account menu with sign-out. */}
      {viewer === undefined ? (
        <div className="h-11 w-11 shrink-0 animate-pulse rounded-xl bg-border" />
      ) : viewer ? (
        <UserMenu viewer={viewer} />
      ) : (
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/signup"
            className="hidden text-sm font-medium text-ink-muted transition-colors hover:text-ink sm:inline"
          >
            S&apos;inscrire
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold transition-colors hover:bg-canvas"
          >
            Connexion
          </Link>
        </div>
      )}
    </header>
  );
}
