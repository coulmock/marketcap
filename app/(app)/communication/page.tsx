import { MessageSquareText } from "lucide-react";
import { ComingSoon } from "@/components/layout/ComingSoon";

export default function CommunicationPage() {
  return (
    <ComingSoon
      icon={MessageSquareText}
      title="Communication"
      description="Messages, notifications et alertes de prix personnalisées arriveront prochainement."
    />
  );
}
