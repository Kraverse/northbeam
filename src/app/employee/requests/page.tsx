"use client";

import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import {
  accessRequests,
  currentUser,
  requestStatusLabel,
  requestStatusVariant,
} from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import { PackagePlus, Plus, ChevronRight } from "lucide-react";

export default function EmployeeRequestsPage() {
  const myRequests = accessRequests.filter((r) => r.requesterId === currentUser.employee.id);

  return (
    <div>
      <PageHeader
        title="Requests"
        description="Software installs and access requests you've submitted."
        actions={
          <Button asChild>
            <Link href="/employee/requests/new">
              <Plus /> New request
            </Link>
          </Button>
        }
      />

      <Card>
        <CardContent className="p-2 sm:p-3">
          {myRequests.length === 0 ? (
            <EmptyState
              icon={PackagePlus}
              title="No requests yet"
              description="Request software installs or access and track their approval here."
              action={
                <Button variant="outline" size="sm" asChild>
                  <Link href="/employee/requests/new">
                    <Plus /> New request
                  </Link>
                </Button>
              }
            />
          ) : (
            myRequests.map((r) => (
              <Link
                key={r.id}
                href={`/employee/requests/${r.id}`}
                className="group -mx-1 flex items-center gap-4 rounded-md border-b border-border px-5 py-3.5 last:border-0 hover:bg-muted/50"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11.5px] text-muted-foreground">{r.id}</span>
                  </div>
                  <p className="mt-0.5 truncate text-[14px] font-medium text-foreground group-hover:text-brand-700">
                    {r.item}
                  </p>
                  <p className="mt-0.5 text-[12px] text-muted-foreground">
                    Submitted {timeAgo(r.createdAt)}
                  </p>
                </div>
                <Badge variant={requestStatusVariant(r.status)} dot className="hidden sm:inline-flex">
                  {requestStatusLabel(r.status)}
                </Badge>
                <ChevronRight className="size-4 shrink-0 text-ink-300 group-hover:text-ink-500" />
              </Link>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
