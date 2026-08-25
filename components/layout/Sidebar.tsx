"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
import { Logo } from "./Logo";

interface NavEntry {
  label: string;
  icon: LucideIcon;
  href: string;
  /** Gated behind MarketCap Pro (shows a badge; page renders an upgrade lock). */
  pro?: boolean;
}

const mainNav: NavEntry[] = [
  { label: "Overview", icon: LayoutDashboard, href: "/" },
  { label: "My Stock", icon: CandlestickChart, href: "/my-stock" },
  { label: "Portfolio", icon: Wallet, href: "/portfolio", pro: true },
  { label: "Analytics", icon: BarChart3, href: "/analytics", pro: true },
  { label: "Community", icon: Users, href: "/community" },
  { label: "Account", icon: UserRound, href: "/account" },
];

const fileNav: NavEntry[] = [
  { label: "Communication", icon: MessageSquareText, href: "/communication" },
  { label: "Affiliates", icon: Share2, href: "/affiliates" },
  { label: "Marketing", icon: Megaphone, href: "/marketing" },
];

function NavItem({
  label,
  icon: Icon,
  href,
  pro,
  active,
}: NavEntry & { active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
        active
          ? "bg-primary-soft text-primary"
          : "text-ink-muted hover:bg-canvas hover:text-ink"
      }`}
    >
      <Icon size={19} strokeWidth={2} />
      <span className="flex-1">{label}</span>
      {pro && (
        <span className="rounded-md bg-primary px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
          Pro
        </span>
      )}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  // "/" matches the dashboard exactly; other entries match their subtree so
  // nested routes keep the parent item highlighted.
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <aside className="hidden w-64 shrink-0 flex-col gap-7 border-r border-border bg-sidebar px-5 py-6 lg:flex">
      <Logo />

      <nav className="flex flex-col gap-1">
        {mainNav.map((item) => (
          <NavItem key={item.label} {...item} active={isActive(item.href)} />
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
          <NavItem key={item.label} {...item} active={isActive(item.href)} />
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
        <Link
          href="/upgrade"
          className="mt-3 inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-primary transition-opacity hover:opacity-90"
        >
          Upgrade <ArrowRight size={13} />
        </Link>
      </div>
    </aside>
  );
}
