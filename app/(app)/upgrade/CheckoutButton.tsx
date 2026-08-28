"use client";
import { useState } from "react";

export function CheckoutButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function startCheckout() {
    setLoading(true); setError(null);
    try {
      const response = await fetch("/api/stripe/checkout", { method: "POST" });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) throw new Error(data.error ?? "Impossible de démarrer le paiement.");
      window.location.assign(data.url);
    } catch (err) { setError(err instanceof Error ? err.message : "Impossible de démarrer le paiement."); setLoading(false); }
  }
  return <div className="mt-8">
    <button type="button" onClick={startCheckout} disabled={loading} className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60">{loading ? "Redirection vers le paiement…" : "Passer à Pro — paiement sécurisé"}</button>
    {error && <p className="mt-3 text-center text-xs text-down">{error}</p>}
    <p className="mt-3 text-center text-xs text-ink-muted">Paiement sécurisé par Stripe. Résiliable à tout moment.</p>
  </div>;
}
