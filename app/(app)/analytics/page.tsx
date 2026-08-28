import { BarChart3 } from "lucide-react";
import { ComingSoon } from "@/components/layout/ComingSoon";
import { ProGate } from "@/components/layout/ProGate";
import { createClient } from "@/lib/supabase/server";
import { hasProAccess } from "@/lib/subscription";

export default async function AnalyticsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!(await hasProAccess(user))) {
    return (
      <ProGate
        feature="Analytics"
        description="Analyse de performance, répartition sectorielle et métriques de risque de ton portefeuille — disponibles avec MarketCap Pro."
      />
    );
  }

  return (
    <ComingSoon
      icon={BarChart3}
      title="Analytics"
      description="Analyse de performance, répartition sectorielle et métriques de risque de ton portefeuille — bientôt ici."
    />
  );
}
