import { FolderKanban } from "lucide-react";

import { SectionPlaceholder } from "@/components/admin/section-placeholder";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <SectionPlaceholder
      title="Projects"
      description="Track active engagements and their status."
      icon={FolderKanban}
    />
  );
}
