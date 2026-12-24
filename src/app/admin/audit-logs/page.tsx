"use client";

import { useMemo, useState } from "react";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { auditLogs } from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import { Search, ScrollText, Download, Sparkles, UserRound, Cog } from "lucide-react";
import { toast } from "sonner";

const actorIcon = { ai: Sparkles, admin: UserRound, staff: UserRound, system: Cog, employee: UserRound } as const;
const severityVariant = { info: "secondary", warning: "warning", critical: "critical" } as const;

export default function AuditLogsPage() {
  const [query, setQuery] = useState("");
  const [sev, setSev] = useState("all");

  const rows = useMemo(
    () =>
      auditLogs.filter(
        (l) =>
          (sev === "all" || l.severity === sev) &&
          (l.action.toLowerCase().includes(query.toLowerCase()) ||
            l.actor.toLowerCase().includes(query.toLowerCase()) ||
            l.target.toLowerCase().includes(query.toLowerCase()))
      ),
    [query, sev]
  );

  return (
    <div>
      <PageHeader
        title="Audit logs"
        description="A tamper-evident record of approvals, role changes, and every AI tool call. Entries cannot be edited."
        actions={
          <Button variant="outline" onClick={() => toast.success("Export started. You'll get a download link by email.")}>
            <Download className="size-4" /> Export CSV
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={sev} onValueChange={setSev}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="info">Info</TabsTrigger>
            <TabsTrigger value="warning">Warnings</TabsTrigger>
            <TabsTrigger value="critical">Critical</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Filter by actor, action or target…" className="pl-8" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          {rows.length === 0 ? (
            <div className="p-4"><EmptyState icon={ScrollText} title="No matching events" description="Try a different filter." /></div>
          ) : (
            <ul>
              {rows.map((l) => {
                const Icon = actorIcon[l.actorRole === "ai" ? "ai" : l.actorRole === "system" ? "system" : "admin"];
                return (
                  <li key={l.id} className="flex items-start gap-3.5 border-b border-border px-5 py-3.5 last:border-0">
                    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-ink-500">
                      <Icon className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px]">
                        <span className="font-medium">{l.actor}</span>{" "}
                        <span className="text-ink-600">{l.action.toLowerCase()}</span>
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[12px] text-muted-foreground">{l.target}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <Badge variant={severityVariant[l.severity]}>{l.severity}</Badge>
                      <span className="text-[11.5px] text-muted-foreground">{timeAgo(l.timestamp)}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
