import { LayoutTemplate } from "lucide-react";

import { SectionPlaceholder } from "@/components/admin/section-placeholder";

export const metadata = { title: "Templates" };

export default function TemplatesPage() {
  return (
    <SectionPlaceholder
      title="Templates"
      description="Reusable proposals, follow-ups, and reminder messages."
      icon={LayoutTemplate}
    />
  );
}
