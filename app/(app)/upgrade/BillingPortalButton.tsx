"use client";
import { useState } from "react";

export function BillingPortalButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function openPortal() {
    setLoading(true); setError(null);
    try {
      const response = await fetch("/api/stripe/portal", { method: "POST" });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) throw new Error(data.error ?? "Impossible d’ouvrir la gestion de l’abonnement.");
      window.location.assign(data.url);
    } catch (err) { setError(err instanceof Error ? err.message : "Impossible d’ouvrir la gestion de l’abonnement."); setLoading(false); }
  }
  return <div className="mt-8"><button type="button" onClick={openPortal} disabled={loading} className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60">{loading ? "Ouverture de la gestion…" : "Gérer mon abonnement"}</button>{error && <p className="mt-3 text-center text-xs text-down">{error}</p>}</div>;
}
