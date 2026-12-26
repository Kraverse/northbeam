import { AppShell } from "@/components/shell/app-shell";
import { requireRole } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const context = await requireRole("admin");
  return (
    <AppShell
      role="admin"
      user={{ name: context.name, title: "Company Admin" }}
      workspaceName={context.workspaceName ?? "Workspace"}
      notificationCount={1}
      notificationHref="/admin/requests"
    >
      {children}
    </AppShell>
  );
}
