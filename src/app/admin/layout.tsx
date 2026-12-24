import { AppShell } from "@/components/shell/app-shell";
import { currentUser } from "@/lib/mock-data";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell role="admin" user={currentUser.admin} notificationCount={1} notificationHref="/admin/requests">
      {children}
    </AppShell>
  );
}
