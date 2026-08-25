import { login } from "@/app/actions/auth";
import { AuthForm } from "@/components/auth/AuthForm";
import { Logo } from "@/components/layout/Logo";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ checkEmail?: string; error?: string }>;
}) {
  const sp = await searchParams;

  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-pop sm:p-8">
          <h1 className="text-xl font-bold tracking-tight">Bon retour 👋</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Connecte-toi pour accéder à ton portefeuille.
          </p>

          {sp.checkEmail && (
            <p className="mt-4 rounded-lg bg-primary-soft px-3 py-2 text-sm text-primary">
              Compte créé ! Vérifie tes emails pour confirmer ton adresse, puis
              connecte-toi.
            </p>
          )}
          {sp.error === "confirm" && (
            <p className="mt-4 rounded-lg bg-down/10 px-3 py-2 text-sm text-down">
              Lien de confirmation invalide ou expiré. Réessaie de te connecter.
            </p>
          )}

          <div className="mt-6">
            <AuthForm mode="login" action={login} />
          </div>
        </div>
      </div>
    </main>
  );
}
