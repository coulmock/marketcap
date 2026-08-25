import type { LucideIcon } from "lucide-react";

/** Placeholder for sidebar destinations that aren't built out yet. */
export function ComingSoon({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
}) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-5 py-24 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-soft text-primary">
        <Icon size={28} />
      </div>
      <div>
        <h1 className="text-xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
          {description}
        </p>
      </div>
      <span className="rounded-full bg-canvas px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
        Bientôt disponible
      </span>
    </div>
  );
}
