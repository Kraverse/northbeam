import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TicketRow } from "@/components/tickets/ticket-row";
import {
  tickets,
  accessRequests,
  currentUser,
  requestStatusLabel,
  requestStatusVariant,
} from "@/lib/mock-data";
import { Sparkles, Ticket, PackagePlus, ArrowUpRight } from "lucide-react";
import { timeAgo } from "@/lib/utils";

export default function EmployeeDashboard() {
  const myTickets = tickets.filter((t) => t.requesterId === currentUser.employee.id);
  const openTickets = myTickets.filter((t) => t.status !== "resolved" && t.status !== "closed");
  const myRequests = accessRequests.filter((r) => r.requesterId === currentUser.employee.id);

  const firstName = currentUser.employee.name.split(" ")[0];
  const greeting = "Welcome back";

  return (
    <div>
      <PageHeader
        title={`${greeting}, ${firstName}`}
        description="Ask Northbeam anything about IT, or jump straight to a ticket or request."
        actions={
          <Button asChild>
            <Link href="/employee/assistant">
              <Sparkles /> Ask Northbeam
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="border-brand-200 bg-brand-50/40">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-[13px] text-brand-700">Open tickets</p>
              <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-brand-900">
                {openTickets.length}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-full bg-white">
              <Ticket className="size-[18px] text-brand-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-[13px] text-muted-foreground">Pending requests</p>
              <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-foreground">
                {myRequests.filter((r) => !["executed", "rejected", "failed"].includes(r.status)).length}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-full bg-muted">
              <PackagePlus className="size-[18px] text-ink-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-[13px] text-muted-foreground">Resolved this month</p>
              <p className="mt-1 text-2xl font-semibold tracking-[-0.02em] text-foreground">
                {myTickets.filter((t) => t.status === "resolved" || t.status === "closed").length}
              </p>
            </div>
            <div className="flex size-10 items-center justify-center rounded-full bg-muted">
              <Sparkles className="size-[18px] text-ink-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Your recent tickets</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/employee/tickets">
                View all <ArrowUpRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="pt-0">
            {myTickets.slice(0, 4).map((t) => (
              <TicketRow key={t.id} ticket={t} href={`/employee/tickets/${t.id}`} />
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle>Request status</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/employee/requests">
                View all <ArrowUpRight className="size-3.5" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-1 pt-0">
            {myRequests.map((r) => (
              <Link
                key={r.id}
                href={`/employee/requests/${r.id}`}
                className="-mx-1 flex items-center justify-between gap-3 rounded-md px-5 py-3 hover:bg-muted/50"
              >
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-medium text-foreground">{r.item}</p>
                  <p className="text-[12px] text-muted-foreground">{timeAgo(r.updatedAt)}</p>
                </div>
                <Badge variant={requestStatusVariant(r.status)} className="shrink-0">
                  {requestStatusLabel(r.status)}
                </Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6 border-dashed">
        <CardContent className="flex flex-col items-center gap-3 p-8 text-center sm:flex-row sm:text-left">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-50">
            <Sparkles className="size-5 text-brand-600" />
          </div>
          <div className="flex-1">
            <p className="text-[14px] font-medium text-foreground">
              Most questions don&apos;t need a ticket
            </p>
            <p className="text-[13px] text-muted-foreground">
              Ask Northbeam first — it searches your company&apos;s IT docs and cites its sources.
            </p>
          </div>
          <Button asChild>
            <Link href="/employee/assistant">Ask a question</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
