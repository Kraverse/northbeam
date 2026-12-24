import { AppShell } from "@/components/shell/app-shell";
import { currentUser } from "@/lib/mock-data";

export default function StaffLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell role="staff" user={currentUser.staff} notificationCount={3} notificationHref="/staff/tickets">
      {children}
    </AppShell>
  );
}
