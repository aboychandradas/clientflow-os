import { Badge } from "@/components/ui/badge";
import { Logo } from "@/components/site/logo";
import { SidebarNav } from "@/components/admin/sidebar-nav";

export function AdminSidebar() {
  return (
    <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
      <div className="flex h-16 items-center border-b border-sidebar-border px-5">
        <Logo href="/dashboard" />
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <SidebarNav />
      </div>
      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center justify-between rounded-lg bg-sidebar-accent/50 px-3 py-2">
          <span className="text-xs text-sidebar-foreground/70">Workspace</span>
          <Badge variant="secondary">Demo</Badge>
        </div>
      </div>
    </aside>
  );
}
