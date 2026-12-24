import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { StatCard } from "@/components/ui/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TicketRow } from "@/components/tickets/ticket-row";
import { BarTrendChart, DonutChart } from "@/components/charts/chart-card";
import { tickets, incidents, ticketVolumeTrend, categoryBreakdown, currentUser } from "@/lib/mock-data";
import { AlertTriangle, Inbox, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";
import { timeAgo } from "@/lib/utils";

export default function StaffDashboard() {
  const mine = tickets.filter((t) => t.assigneeId === currentUser.staff.id && t.status !== "closed");
  const unassigned = tickets.filter((t) => !t.assigneeId && t.status !== "closed" && t.status !== "resolved");
  const critical = tickets.filter((t) => t.priority === "critical" && t.status !== "resolved" && t.status !== "closed");
  const activeIncidents = incidents.filter((i) => i.status !== "resolved");

  return (
    <div>
      <PageHeader
        title="Support overview"
        description="Your assigned work, what's unclaimed, and anything burning."
        actions={
          <Button asChild>
            <Link href="/staff/tickets">Open queue</Link>
          </Button>
        }
      />

      {critical.length > 0 && (
        <div className="mb-6 flex flex-col gap-3 rounded-lg border border-status-critical/20 bg-status-critical-bg px-4 py-3.5 sm:flex-row sm:items-center">
          <AlertTriangle className="size-4 shrink-0 text-status-critical" />
          <p className="flex-1 text-[13.5px] text-ink-800">
            <span className="font-semibold text-status-critical">{critical.length} critical ticket</span>{" "}
            {critical[0].subject} is a simulated demo scenario.{" "}
            {activeIncidents.length > 0 && <span>Linked to {activeIncidents[0].id}.</span>}
          </p>
          <Button size="sm" variant="outline" asChild>
            <Link href={`/staff/tickets/${critical[0].id}`}>Review</Link>
          </Button>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Assigned to you" value={mine.length} hint="Active tickets" icon={Inbox} tone="brand" />
        <StatCard label="Unassigned" value={unassigned.length} hint="Waiting for an owner" icon={Clock} tone="warning" />
        <StatCard label="Critical" value={critical.length} hint="Needs attention now" icon={AlertTriangle} tone="critical" />
        <StatCard label="Resolved this week" value={21} hint="+4 vs last week" icon={CheckCircle2} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <BarTrendChart
            title="Tickets opened vs resolved"
            description="Last 7 days"
            data={ticketVolumeTrend}
            xKey="day"
            series={[
              { key: "opened", label: "Opened", color: "#e8832a" },
              { key: "resolved", label: "Resolved", color: "#3b46e0" },
            ]}
          />
          <Card>
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <CardTitle className="text-[14px]">Your active tickets</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/staff/tickets">All tickets <ArrowUpRight className="size-3.5" /></Link>
              </Button>
            </CardHeader>
            <CardContent className="pt-0">
              {mine.map((t) => (
                <TicketRow key={t.id} ticket={t} href={`/staff/tickets/${t.id}`} />
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <DonutChart title="Where tickets come from" description="By category, last 30 days" data={categoryBreakdown} />
          <Card>
            <CardHeader>
              <CardTitle className="text-[14px]">Active incidents</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              {activeIncidents.map((i) => (
                <Link key={i.id} href="/staff/incidents" className="block rounded-md border border-border p-3.5 hover:bg-muted/50">
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="font-mono text-[11.5px] text-muted-foreground">{i.id}</span>
                    <Badge variant={i.severity === "sev1" ? "critical" : "warning"}>{i.severity.toUpperCase()}</Badge>
                  </div>
                  <p className="text-[13.5px] font-medium text-foreground">{i.title}</p>
                  <p className="mt-1 text-[12px] text-muted-foreground">
                    {i.linkedTickets.length} linked · updated {timeAgo(i.createdAt)}
                  </p>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
