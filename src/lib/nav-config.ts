import {
  LayoutDashboard,
  Sparkles,
  Ticket,
  PackagePlus,
  Bell,
  Users,
  FileStack,
  Workflow,
  ShieldCheck,
  BarChart3,
  ScrollText,
  Settings,
  LifeBuoy,
  BookOpen,
  AlertTriangle,
} from "lucide-react";
import type { Role } from "./mock-data";

export interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  badge?: number;
}

export const navConfig: Record<Role, NavItem[]> = {
  employee: [
    { label: "Dashboard", href: "/employee/dashboard", icon: LayoutDashboard },
    { label: "Ask Northbeam", href: "/employee/assistant", icon: Sparkles },
    { label: "My tickets", href: "/employee/tickets", icon: Ticket },
    { label: "Requests", href: "/employee/requests", icon: PackagePlus },
    { label: "Notifications", href: "/employee/notifications", icon: Bell, badge: 2 },
  ],
  staff: [
    { label: "Dashboard", href: "/staff/dashboard", icon: LayoutDashboard },
    { label: "Ticket queue", href: "/staff/tickets", icon: Ticket, badge: 5 },
    { label: "Incidents", href: "/staff/incidents", icon: AlertTriangle },
    { label: "Knowledge base", href: "/staff/knowledge-base", icon: BookOpen },
  ],
  admin: [
    { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "People", href: "/admin/people", icon: Users },
    { label: "Documents", href: "/admin/documents", icon: FileStack },
    { label: "Approval workflows", href: "/admin/workflows", icon: Workflow },
    { label: "Requests", href: "/admin/requests", icon: ShieldCheck },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { label: "Audit logs", href: "/admin/audit-logs", icon: ScrollText },
    { label: "Settings", href: "/admin/settings", icon: Settings },
  ],
};

export const roleLabels: Record<Role, string> = {
  employee: "Employee",
  staff: "IT Staff",
  admin: "Company Admin",
};

export const roleHelp: Record<Role, { label: string; href: string }> = {
  employee: { label: "Contact IT", href: "/employee/assistant" },
  staff: { label: "Escalation guide", href: "/staff/knowledge-base" },
  admin: { label: "Admin guide", href: "/admin/settings" },
};

export const LifeBuoyIcon = LifeBuoy;
