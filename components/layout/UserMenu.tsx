"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Sparkles, UserRound } from "lucide-react";
import { signOut } from "@/app/actions/auth";
import type { Viewer } from "@/lib/auth";

/**
 * Signed-in user chip with a dropdown menu (account, upgrade, sign out).
 * Sign-out posts to the `signOut` server action, which clears the Supabase
 * session cookie and redirects to /login.
 */
export function UserMenu({ viewer }: { viewer: Viewer }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const initials = (viewer.email.slice(0, 2) || "?").toUpperCase();

  // Close the menu on any click outside of it.
  useEffect(() => {
    function onDocMouseDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, []);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-xl border border-border bg-surface py-1.5 pl-1.5 pr-2 transition-colors hover:bg-canvas sm:pr-3"
      >
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary-soft text-sm font-bold text-primary">
          {initials}
        </span>
        <span className="hidden max-w-[10rem] text-left sm:block">
          <span className="block truncate text-sm font-semibold leading-tight">
            {viewer.email}
          </span>
          <span className="block text-xs leading-tight text-ink-muted">
            {viewer.isPro ? "Membre Pro" : "Compte gratuit"}
          </span>
        </span>
        <ChevronDown size={15} className="hidden text-ink-muted sm:block" />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-30 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-surface shadow-pop"
        >
          <div className="border-b border-border px-3 py-2.5">
            <p className="truncate text-sm font-semibold">{viewer.email}</p>
            <p className="text-xs text-ink-muted">
              {viewer.isPro ? "Abonnement Pro" : "Compte gratuit"}
            </p>
          </div>

          <Link
            href="/account"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 px-3 py-2.5 text-sm transition-colors hover:bg-canvas"
          >
            <UserRound size={16} className="text-ink-muted" />
            Mon compte
          </Link>

          {!viewer.isPro && (
            <Link
              href="/upgrade"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary-soft"
            >
              <Sparkles size={16} />
              Passer à Pro
            </Link>
          )}

          <form action={signOut} className="border-t border-border">
            <button
              type="submit"
              role="menuitem"
              className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm font-medium text-down transition-colors hover:bg-down-soft"
            >
              <LogOut size={16} />
              Se déconnecter
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
