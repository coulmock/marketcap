import { Megaphone } from "lucide-react";
import { ComingSoon } from "@/components/layout/ComingSoon";

export default function MarketingPage() {
  return (
    <ComingSoon
      icon={Megaphone}
      title="Marketing"
      description="Campagnes, offres et outils de croissance pour développer ton activité d'investisseur."
    />
  );
}
