import { AppShell } from "@/components/shell/app-shell";
import { requireRole } from "@/lib/auth";
import { notifications } from "@/lib/mock-data";

export default async function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const context = await requireRole("employee");
  const unread = notifications.filter((notification) => !notification.read).length;
  return (
    <AppShell
      role="employee"
      user={{ name: context.name, title: "Employee" }}
      workspaceName={context.workspaceName ?? "Workspace"}
      notificationCount={unread}
      notificationHref="/employee/notifications"
    >
      {children}
    </AppShell>
  );
}
