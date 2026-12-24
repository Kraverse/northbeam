import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarTrendChart } from "@/components/charts/chart-card";
import { accessRequests, auditLogs, aiMetrics, ticketVolumeTrend, workspace, requestStatusLabel, requestStatusVariant } from "@/lib/mock-data";
import { Users, ShieldCheck, Ticket, Sparkles, ArrowUpRight } from "lucide-react";
import { timeAgo } from "@/lib/utils";

export default function AdminDashboard() {
  const pending = accessRequests.filter((r) => r.status === "pending_approval");

  return (
    <div>
      <PageHeader
        title={`${workspace.name}`}
        eyebrow="Company admin"
        description="Workspace health, what needs your sign-off, and the AI's quality at a glance."
        actions={
          <Button asChild>
            <Link href="/admin/requests">Review {pending.length} request{pending.length === 1 ? "" : "s"}</Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Employees" value={workspace.employeeCount} hint="+12 this month" icon={Users} />
        <StatCard label="Awaiting approval" value={pending.length} hint="Needs your decision" icon={ShieldCheck} tone="brand" />
        <StatCard label="Open tickets" value={14} hint="3 critical" icon={Ticket} tone="warning" />
        <StatCard label="Answer faithfulness" value={`${Math.round(aiMetrics.faithfulness * 100)}%`} hint="Sample value, not measured" icon={Sparkles} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <BarTrendChart
            title="Support volume"
            description="Opened vs resolved, last 7 days"
            data={ticketVolumeTrend}
            xKey="day"
            series={[
              { key: "opened", label: "Opened", color: "#e8832a" },
              { key: "resolved", label: "Resolved", color: "#3b46e0" },
            ]}
          />
        </div>
        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="text-[14px]">Waiting on you</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/requests">All <ArrowUpRight className="size-3.5" /></Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-1 pt-0">
            {pending.map((r) => (
              <Link key={r.id} href="/admin/requests" className="-mx-1 flex items-center justify-between gap-3 rounded-md px-5 py-3 hover:bg-muted/50">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-medium">{r.item}</p>
                  <p className="text-[12px] text-muted-foreground">{r.requester} · {timeAgo(r.createdAt)}</p>
                </div>
                <Badge variant={requestStatusVariant(r.status)}>{requestStatusLabel(r.status)}</Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <CardTitle className="text-[14px]">Recent activity</CardTitle>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/admin/audit-logs">Audit log <ArrowUpRight className="size-3.5" /></Link>
          </Button>
        </CardHeader>
        <CardContent className="pt-0">
          <ul>
            {auditLogs.slice(0, 5).map((l) => (
              <li key={l.id} className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-0">
                <p className="min-w-0 truncate text-[13px]">
                  <span className="font-medium">{l.actor}</span> <span className="text-ink-600">{l.action.toLowerCase()}</span>
                  <span className="text-muted-foreground"> · {l.target}</span>
                </p>
                <span className="shrink-0 text-[12px] text-muted-foreground">{timeAgo(l.timestamp)}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
