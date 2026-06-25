import { Receipt } from "lucide-react";

import { SectionPlaceholder } from "@/components/admin/section-placeholder";

export const metadata = { title: "Invoices" };

export default function InvoicesPage() {
  return (
    <SectionPlaceholder
      title="Invoices"
      description="Create invoices and track payment status."
      icon={Receipt}
    />
  );
}
