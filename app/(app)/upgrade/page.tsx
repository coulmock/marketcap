import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { getViewer } from "@/lib/auth";

const BENEFITS = [
  "Cotations en temps réel, sans délai",
  "Analytics avancées : performance, secteurs, risque",
  "Vue Portfolio complète avec allocation détaillée",
  "Alertes de prix personnalisées",
  "Watchlists illimitées",
];

export default async function UpgradePage() {
  const viewer = await getViewer();

  return (
    <div className="mx-auto max-w-xl">
      <section className="overflow-hidden rounded-card bg-surface shadow-card">
        <div className="bg-gradient-to-br from-[#6d5dfb] to-[#5842d6] p-8 text-white">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/20">
            <Sparkles size={22} />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold tracking-tight">
            MarketCap Pro
          </h1>
          <p className="mt-1 text-sm text-white/80">
            Débloque toute la puissance de MarketCap.
          </p>
          <p className="mt-5 text-3xl font-extrabold tabular-nums">
            9,99&nbsp;$
            <span className="text-base font-medium text-white/70"> / mois</span>
          </p>
        </div>

        <div className="p-8">
          <ul className="flex flex-col gap-3">
            {BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 text-sm">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-up-soft text-up">
                  <Check size={13} strokeWidth={3} />
                </span>
                {benefit}
              </li>
            ))}
          </ul>

          {viewer ? (
            <>
              <button
                type="button"
                disabled
                className="mt-8 w-full cursor-not-allowed rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground opacity-60"
              >
                Paiement sécurisé — bientôt via Stripe
              </button>
              <p className="mt-3 text-center text-xs text-ink-muted">
                Le paiement par carte sera activé prochainement.
              </p>
            </>
          ) : (
            <>
              <Link
                href="/signup"
                className="mt-8 flex w-full items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Créer un compte pour passer à Pro
              </Link>
              <p className="mt-3 text-center text-xs text-ink-muted">
                Déjà un compte ?{" "}
                <Link href="/login" className="font-semibold text-primary hover:underline">
                  Connexion
                </Link>
              </p>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
