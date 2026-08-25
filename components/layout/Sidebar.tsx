"use client";

import { useState } from "react";
import { Logo } from "./Logo";
import {
  ArrowRight,
  BarChart3,
  CandlestickChart,
  LayoutDashboard,
  Megaphone,
  MessageSquareText,
  Plus,
  Share2,
  Sparkles,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

const mainNav: { label: string; icon: LucideIcon }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "My Stock", icon: CandlestickChart },
  { label: "Portfolio", icon: Wallet },
  { label: "Analytics", icon: BarChart3 },
  { label: "Community", icon: Users },
  { label: "Account", icon: UserRound },
];

const fileNav: { label: string; icon: LucideIcon }[] = [
  { label: "Communication", icon: MessageSquareText },
  { label: "Affiliates", icon: Share2 },
  { label: "Marketing", icon: Megaphone },
];

function NavItem({
  label,
  icon: Icon,
  active,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
        active
          ? "bg-primary-soft text-primary"
          : "text-ink-muted hover:bg-canvas hover:text-ink"
      }`}
    >
      <Icon size={19} strokeWidth={2} />
      {label}
    </button>
  );
}

export function Sidebar() {
  const [active, setActive] = useState("Overview");

  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-7 border-r border-border bg-sidebar px-5 py-6 lg:flex">
      <Logo />

      <nav className="flex flex-col gap-1">
        {mainNav.map((item) => (
          <NavItem
            key={item.label}
            {...item}
            active={active === item.label}
            onClick={() => setActive(item.label)}
          />
        ))}
      </nav>

      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between px-3 pb-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Files
          </span>
          <button
            type="button"
            aria-label="Add file"
            className="text-ink-muted transition-colors hover:text-ink"
          >
            <Plus size={16} strokeWidth={2.5} />
          </button>
        </div>
        {fileNav.map((item) => (
          <NavItem
            key={item.label}
            {...item}
            active={active === item.label}
            onClick={() => setActive(item.label)}
          />
        ))}
      </div>

      <div className="mt-auto rounded-2xl bg-gradient-to-br from-[#6d5dfb] to-[#5842d6] p-4 text-white">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/20">
          <Sparkles size={16} />
        </span>
        <p className="mt-3 text-sm font-semibold leading-snug">Unlock MarketCap Pro</p>
        <p className="mt-1 text-xs leading-relaxed text-white/70">
          Real-time quotes, price alerts &amp; unlimited watchlists.
        </p>
        <button
          type="button"
          className="mt-3 inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-primary"
        >
          Upgrade <ArrowRight size={13} />
        </button>
      </div>
    </aside>
  );
}
