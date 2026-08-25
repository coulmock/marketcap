import { Users } from "lucide-react";
import { ComingSoon } from "@/components/layout/ComingSoon";

export default function CommunityPage() {
  return (
    <ComingSoon
      icon={Users}
      title="Community"
      description="Partage tes idées d'investissement et suis les meilleurs investisseurs de la communauté MarketCap."
    />
  );
}
