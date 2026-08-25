import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { getViewer } from "@/lib/auth";

/**
 * Shared chrome for every authenticated app page. Rendering AppShell here (rather
 * than per-page) keeps the sidebar and topbar mounted across navigation, so
 * moving between Overview / My Stock / Portfolio etc. doesn't remount them.
 *
 * Auth pages (/login, /signup) live outside this group and get no shell.
 */
export default async function AppLayout({ children }: { children: ReactNode }) {
  const viewer = await getViewer();
  return <AppShell viewer={viewer}>{children}</AppShell>;
}
