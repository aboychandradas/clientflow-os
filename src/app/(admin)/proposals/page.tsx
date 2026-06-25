import { FileText } from "lucide-react";

import { SectionPlaceholder } from "@/components/admin/section-placeholder";

export const metadata = { title: "Proposals" };

export default function ProposalsPage() {
  return (
    <SectionPlaceholder
      title="Proposals"
      description="Draft and send proposals from reusable templates."
      icon={FileText}
    />
  );
}
