import { UserPlus } from "lucide-react";

import { SectionPlaceholder } from "@/components/admin/section-placeholder";

export const metadata = { title: "Leads" };

export default function LeadsPage() {
  return (
    <SectionPlaceholder
      title="Leads"
      description="Capture, score, and qualify inbound leads."
      icon={UserPlus}
    />
  );
}
