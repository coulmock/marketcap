import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

/**
 * Full-page lock shown when a free user opens a Pro-only feature. The upgrade
 * CTA points at /upgrade, which is where Stripe checkout will live.
 */
export function ProGate({
  feature,
  description,
}: {
  feature: string;
  description: string;
}) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-6 py-16 text-center sm:py-24">
      <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#6d5dfb] to-[#5842d6] text-white shadow-[0_12px_30px_rgba(109,93,251,0.35)]">
        <Lock size={26} />
      </span>

      <div className="flex flex-col items-center gap-3">
        <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
          Réservé à Pro
        </span>
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">{feature}</h1>
        <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
          {description}
        </p>
      </div>

      <Link
        href="/upgrade"
        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        Passer à Pro
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
