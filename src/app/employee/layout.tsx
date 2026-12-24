import { AppShell } from "@/components/shell/app-shell";
import { currentUser, notifications } from "@/lib/mock-data";

export default function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const unread = notifications.filter((n) => !n.read).length;
  return (
    <AppShell
      role="employee"
      user={currentUser.employee}
      notificationCount={unread}
      notificationHref="/employee/notifications"
    >
      {children}
    </AppShell>
  );
}
