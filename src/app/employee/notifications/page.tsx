"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { notifications as initialNotifications } from "@/lib/mock-data";
import { timeAgo, cn } from "@/lib/utils";
import { Bell, Ticket, PackagePlus, Megaphone, CheckCheck } from "lucide-react";

const iconMap = {
  ticket: Ticket,
  request: PackagePlus,
  system: Megaphone,
};

export default function NotificationsPage() {
  const [items, setItems] = useState(initialNotifications);
  const unreadCount = items.filter((n) => !n.read).length;

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        title="Notifications"
        description={unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up."}
        actions={
          unreadCount > 0 ? (
            <Button variant="outline" size="sm" onClick={markAllRead}>
              <CheckCheck className="size-3.5" /> Mark all read
            </Button>
          ) : undefined
        }
      />

      <Card>
        <CardContent className="p-2 sm:p-3">
          {items.length === 0 ? (
            <EmptyState icon={Bell} title="No notifications" description="You'll see updates about your tickets and requests here." />
          ) : (
            items.map((n) => {
              const Icon = iconMap[n.kind];
              return (
                <Link
                  key={n.id}
                  href={n.href}
                  onClick={() =>
                    setItems((prev) =>
                      prev.map((p) => (p.id === n.id ? { ...p, read: true } : p))
                    )
                  }
                  className={cn(
                    "-mx-1 flex gap-3 rounded-md border-b border-border px-5 py-3.5 last:border-0 hover:bg-muted/50",
                    !n.read && "bg-brand-50/30"
                  )}
                >
                  <div
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full",
                      n.read ? "bg-muted text-ink-400" : "bg-brand-100 text-brand-600"
                    )}
                  >
                    <Icon className="size-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p
                        className={cn(
                          "truncate text-[13.5px]",
                          !n.read ? "font-semibold text-foreground" : "font-medium text-foreground"
                        )}
                      >
                        {n.title}
                      </p>
                      {!n.read && <span className="size-1.5 shrink-0 rounded-full bg-brand-500" />}
                    </div>
                    <p className="mt-0.5 text-[12.5px] text-muted-foreground">{n.body}</p>
                    <p className="mt-1 text-[11.5px] text-ink-300">{timeAgo(n.createdAt)}</p>
                  </div>
                </Link>
              );
            })
          )}
        </CardContent>
      </Card>
    </div>
  );
}
