import { Bell } from "lucide-react";

import { SectionPlaceholder } from "@/components/admin/section-placeholder";

export const metadata = { title: "Reminders" };

export default function RemindersPage() {
  return (
    <SectionPlaceholder
      title="Reminders"
      description="Stay on top of follow-ups and overdue invoices."
      icon={Bell}
    />
  );
}
