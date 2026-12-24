"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState } from "@/components/ui/empty-state";
import { incidents as seed, tickets, statusLabel, statusVariant, type Incident } from "@/lib/mock-data";
import { AlertTriangle, Link2, Merge, Sparkles } from "lucide-react";
import { timeAgo } from "@/lib/utils";
import { toast } from "sonner";

const severityVariant = { sev1: "critical", sev2: "warning", sev3: "info" } as const;
const incidentStatus: Record<Incident["status"], string> = {
  investigating: "Investigating",
  identified: "Identified",
  monitoring: "Monitoring",
  resolved: "Resolved",
};

export default function IncidentsPage() {
  const [items, setItems] = useState(seed);
  const [filter, setFilter] = useState("active");
  const [selected, setSelected] = useState<Incident | null>(null);
  const [suggestions] = useState([
    { id: "sg-1", title: "VPN drops after GlobalProtect 6.2.0", tickets: ["TCK-2184", "TCK-2140", "TCK-2098"], confidence: 0.86 },
  ]);

  const visible = items.filter((i) => (filter === "active" ? i.status !== "resolved" : true));

  function updateStatus(id: string, status: Incident["status"]) {
    setItems((list) => list.map((i) => (i.id === id ? { ...i, status } : i)));
    setSelected((s) => (s && s.id === id ? { ...s, status } : s));
    toast.success(`${id} marked ${incidentStatus[status].toLowerCase()}.`);
  }

  return (
    <div>
      <PageHeader
        title="Incidents"
        description="Groups of related tickets that share one cause. Review AI suggestions before grouping."
        actions={
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
          </Tabs>
        }
      />

      {suggestions.map((s) => (
        <Card key={s.id} className="mb-6 border-brand-200 bg-brand-50/30">
          <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white">
              <Sparkles className="size-4 text-brand-600" />
            </div>
            <div className="flex-1">
              <p className="text-[13.5px] font-medium">Possible incident: {s.title}</p>
              <p className="mt-0.5 text-[12.5px] text-muted-foreground">
                {s.tickets.length} tickets share symptoms and a known fix. Confidence {Math.round(s.confidence * 100)}%. Nothing is grouped until you confirm.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => toast("Suggestion dismissed.")}>Dismiss</Button>
              <Button size="sm" onClick={() => toast.success("Tickets grouped into a new incident.")}>
                <Merge className="size-3.5" /> Group tickets
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {visible.length === 0 ? (
        <EmptyState icon={AlertTriangle} title="No active incidents" description="When several tickets share one cause, they'll be grouped here for review." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((i) => (
            <Card key={i.id} className="cursor-pointer transition-colors hover:border-ink-200" onClick={() => setSelected(i)}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11.5px] text-muted-foreground">{i.id}</span>
                    <Badge variant={severityVariant[i.severity]}>{i.severity.toUpperCase()}</Badge>
                  </div>
                  <Badge variant={i.status === "resolved" ? "success" : "info"} dot>{incidentStatus[i.status]}</Badge>
                </div>
                <CardTitle className="pt-1 text-[14.5px] leading-snug">{i.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                <p className="line-clamp-2 text-[13px] text-muted-foreground">{i.summary}</p>
                <div className="flex items-center justify-between text-[12px] text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Link2 className="size-3.5" /> {i.linkedTickets.length} linked tickets</span>
                  <span>{i.owner} · {timeAgo(i.createdAt)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="w-full overflow-y-auto sm:max-w-md">
          {selected && (
            <div className="space-y-6 pt-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[12px] text-muted-foreground">{selected.id}</span>
                  <Badge variant={severityVariant[selected.severity]}>{selected.severity.toUpperCase()}</Badge>
                </div>
                <h2 className="mt-2 pr-6 text-[17px] font-semibold tracking-[-0.01em]">{selected.title}</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{selected.summary}</p>
              </div>
              <div className="space-y-2">
                <p className="text-[12px] font-medium text-muted-foreground">Status</p>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(incidentStatus) as Incident["status"][]).map((s) => (
                    <Button key={s} variant={selected.status === s ? "default" : "outline"} size="sm" onClick={() => updateStatus(selected.id, s)}>
                      {incidentStatus[s]}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-[12px] font-medium text-muted-foreground">Linked tickets</p>
                {selected.linkedTickets.length === 0 && <p className="text-[13px] text-muted-foreground">None linked.</p>}
                {selected.linkedTickets.map((tid) => {
                  const t = tickets.find((x) => x.id === tid);
                  return (
                    <Link key={tid} href={`/staff/tickets/${tid}`} className="block rounded-md border border-border p-3 hover:bg-muted/50">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11.5px] text-muted-foreground">{tid}</span>
                        {t && <Badge variant={statusVariant(t.status)}>{statusLabel(t.status)}</Badge>}
                      </div>
                      <p className="mt-1 text-[13px] font-medium">{t?.subject ?? "Ticket"}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
