"use client";

import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";
import type { AuthState } from "@/app/actions/auth";

const INPUT_CLASS =
  "rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20";

export function AuthForm({
  mode,
  action,
}: {
  mode: "login" | "signup";
  action: (state: AuthState, formData: FormData) => Promise<AuthState>;
}) {
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    action,
    {},
  );
  const isLogin = mode === "login";

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Email</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="toi@exemple.com"
          className={INPUT_CLASS}
        />
      </label>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium">Mot de passe</span>
        <input
          name="password"
          type="password"
          required
          minLength={6}
          autoComplete={isLogin ? "current-password" : "new-password"}
          placeholder="••••••••"
          className={INPUT_CLASS}
        />
      </label>

      {state?.error && (
        <p
          role="alert"
          className="rounded-lg bg-down/10 px-3 py-2 text-sm text-down"
        >
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending && <Loader2 size={16} className="animate-spin" />}
        {isLogin ? "Se connecter" : "Créer mon compte"}
      </button>

      <p className="text-center text-sm text-ink-muted">
        {isLogin ? (
          <>
            Pas encore de compte ?{" "}
            <Link href="/signup" className="font-semibold text-primary hover:underline">
              Inscription
            </Link>
          </>
        ) : (
          <>
            Déjà un compte ?{" "}
            <Link href="/login" className="font-semibold text-primary hover:underline">
              Connexion
            </Link>
          </>
        )}
      </p>
    </form>
  );
}
