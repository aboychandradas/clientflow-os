import { Settings } from "lucide-react";

import { SectionPlaceholder } from "@/components/admin/section-placeholder";

export const metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <SectionPlaceholder
      title="Settings"
      description="Manage your workspace and preferences."
      icon={Settings}
      showAction={false}
    />
  );
}
