import { Topbar } from "@/components/shell/topbar";
import { DemoBanner } from "@/components/shell/demo-banner";
import { SidebarNav } from "@/components/shell/sidebar-nav";
import { navConfig, roleHelp } from "@/lib/nav-config";
import type { Role } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { workspace } from "@/lib/mock-data";
import Link from "next/link";
import { LifeBuoy } from "lucide-react";

export function AppShell({
  role,
  user,
  notificationCount,
  notificationHref,
  children,
}: {
  role: Role;
  user: { name: string; title: string };
  notificationCount?: number;
  notificationHref?: string;
  children: React.ReactNode;
}) {
  const help = roleHelp[role];

  return (
    <div className="flex h-full flex-col">
      <DemoBanner />
      <Topbar
        role={role}
        user={user}
        notificationCount={notificationCount}
        notificationHref={notificationHref}
      />
      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-surface lg:flex">
          <div className="flex items-center justify-between px-5 pt-4 pb-2">
            <div>
              <p className="text-[13px] font-semibold text-foreground">{workspace.name}</p>
              <p className="text-[11px] text-muted-foreground">{workspace.plan} plan</p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto py-2 scrollbar-thin">
            <SidebarNav role={role} />
          </div>
          <div className="border-t border-border p-3">
            <Link
              href={help.href}
              className="flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium text-ink-600 transition-colors hover:bg-muted hover:text-foreground"
            >
              <LifeBuoy className="size-[16px] text-ink-400" />
              {help.label}
            </Link>
          </div>
        </aside>
        <main className="min-w-0 flex-1 overflow-y-auto bg-background">
          <div className="mx-auto max-w-[1400px] px-4 py-6 lg:px-8 lg:py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  eyebrow?: string;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1">
        {eyebrow && (
          <Badge variant="secondary" className="mb-1">
            {eyebrow}
          </Badge>
        )}
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-foreground">
          {title}
        </h1>
        {description && (
          <p className="max-w-2xl text-[13.5px] text-muted-foreground">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
