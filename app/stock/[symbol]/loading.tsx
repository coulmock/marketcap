import { AppShell } from "@/components/layout/AppShell";

/** Skeleton shown while a stock page's data is fetched (enables instant navigation). */
export default function Loading() {
  return (
    <AppShell>
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="h-4 w-32 animate-pulse rounded bg-border" />

        <div className="rounded-card bg-surface p-6 shadow-card">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 animate-pulse rounded-full bg-border" />
            <div className="space-y-2">
              <div className="h-5 w-40 animate-pulse rounded bg-border" />
              <div className="h-3 w-24 animate-pulse rounded bg-border" />
            </div>
          </div>
          <div className="mt-6 h-[260px] animate-pulse rounded-xl bg-border/60" />
        </div>

        <div className="rounded-card bg-surface p-6 shadow-card">
          <div className="h-4 w-32 animate-pulse rounded bg-border" />
          <div className="mt-4 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <div className="h-3 w-16 animate-pulse rounded bg-border" />
                <div className="h-4 w-20 animate-pulse rounded bg-border" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
