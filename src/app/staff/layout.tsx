import { AppShell } from "@/components/shell/app-shell";
import { requireRole } from "@/lib/auth";

export default async function StaffLayout({ children }: { children: React.ReactNode }) {
  const context = await requireRole("staff");
  return (
    <AppShell
      role="staff"
      user={{ name: context.name, title: "IT Support" }}
      workspaceName={context.workspaceName ?? "Workspace"}
      notificationCount={3}
      notificationHref="/staff/tickets"
    >
      {children}
    </AppShell>
  );
}
