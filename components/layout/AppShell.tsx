import type { ReactNode } from "react";
import type { Viewer } from "@/lib/auth";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

/**
 * `viewer` is threaded in from the server (layout / stock page) so the Topbar
 * can render the real signed-in user. When omitted (e.g. a Suspense loading
 * fallback) it stays `undefined` and the Topbar shows a neutral placeholder
 * instead of flashing signed-out controls.
 */
export function AppShell({
  children,
  viewer,
}: {
  children: ReactNode;
  viewer?: Viewer | null;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar viewer={viewer} />
        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>
    </div>
  );
}
