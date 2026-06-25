import type { ComponentType } from "react";
import {
  Bell,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LayoutTemplate,
  Receipt,
  Settings,
  UserPlus,
  Users,
} from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

export const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Leads", href: "/leads", icon: UserPlus },
  { title: "Clients", href: "/clients", icon: Users },
  { title: "Projects", href: "/projects", icon: FolderKanban },
  { title: "Proposals", href: "/proposals", icon: FileText },
  { title: "Invoices", href: "/invoices", icon: Receipt },
  { title: "Reminders", href: "/reminders", icon: Bell },
  { title: "Templates", href: "/templates", icon: LayoutTemplate },
  { title: "Settings", href: "/settings", icon: Settings },
];
