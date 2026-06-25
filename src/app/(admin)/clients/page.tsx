import { Users } from "lucide-react";

import { SectionPlaceholder } from "@/components/admin/section-placeholder";

export const metadata = { title: "Clients" };

export default function ClientsPage() {
  return (
    <SectionPlaceholder
      title="Clients"
      description="Manage the people and companies you work with."
      icon={Users}
    />
  );
}
