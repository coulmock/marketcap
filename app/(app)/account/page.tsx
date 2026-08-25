import Link from "next/link";
import {
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { signOut } from "@/app/actions/auth";
import { createClient } from "@/lib/supabase/server";

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Route protection isn't enabled yet, so this page can be reached signed-out.
  if (!user) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-5 py-24 text-center">
        <div className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-soft text-primary">
          <UserRound size={28} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Tu n&apos;es pas connecté
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
            Connecte-toi pour voir ton compte et gérer ton portefeuille.
          </p>
        </div>
        <Link
          href="/login"
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Se connecter
        </Link>
      </div>
    );
  }

  const createdAt = user.created_at
    ? new Date(user.created_at).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";
  const initials = (user.email ?? "?").slice(0, 2).toUpperCase();

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <section className="rounded-card bg-surface p-6 shadow-card">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 place-items-center rounded-2xl bg-primary-soft text-xl font-bold text-primary">
            {initials}
          </span>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold tracking-tight">
              {user.email}
            </h1>
            <p className="text-sm text-ink-muted">Investor</p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field icon={Mail} label="Email" value={user.email ?? "—"} />
          <Field icon={ShieldCheck} label="Membre depuis" value={createdAt} />
        </dl>
      </section>

      <section className="rounded-card bg-surface p-6 shadow-card">
        <h2 className="text-base font-bold tracking-tight">Session</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Déconnecte-toi de cet appareil.
        </p>
        <form action={signOut} className="mt-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-down transition-colors hover:bg-down/10"
          >
            <LogOut size={16} /> Se déconnecter
          </button>
        </form>
      </section>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-canvas/60 p-3.5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface text-ink-muted">
        <Icon size={16} />
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-ink-muted">{label}</dt>
        <dd className="truncate text-sm font-semibold">{value}</dd>
      </div>
    </div>
  );
}
