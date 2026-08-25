import { signup } from "@/app/actions/auth";
import { AuthForm } from "@/components/auth/AuthForm";
import { Logo } from "@/components/layout/Logo";

export default function SignupPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-canvas px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-pop sm:p-8">
          <h1 className="text-xl font-bold tracking-tight">Crée ton compte</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Suis tes actions et ton portefeuille en temps réel.
          </p>

          <div className="mt-6">
            <AuthForm mode="signup" action={signup} />
          </div>
        </div>
      </div>
    </main>
  );
}
