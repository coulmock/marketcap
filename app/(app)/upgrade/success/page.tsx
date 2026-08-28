import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
export default function UpgradeSuccessPage() {
  return <div className="mx-auto max-w-xl"><section className="rounded-card bg-surface p-8 text-center shadow-card"><CheckCircle2 className="mx-auto text-up" size={48} /><h1 className="mt-4 text-2xl font-extrabold tracking-tight">Bienvenue dans MarketCap Pro</h1><p className="mt-2 text-sm text-ink-muted">Ton paiement est confirmé. L’accès Pro s’active automatiquement dans quelques instants.</p><Link href="/portfolio" className="mt-7 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90">Ouvrir mon portfolio</Link></section></div>;
}
