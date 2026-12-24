"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { TicketRow } from "@/components/tickets/ticket-row";
import { tickets, currentUser, statusLabel, statusVariant, priorityVariant } from "@/lib/mock-data";
import { Search, Inbox } from "lucide-react";
import { timeAgo } from "@/lib/utils";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";

export default function StaffTicketQueue() {
  const [view, setView] = useState("mine");
  const [priority, setPriority] = useState("all");
  const [query, setQuery] = useState("");
  const [claimed, setClaimed] = useState<string[]>([]);

  const open = tickets.filter((t) => t.status !== "closed");

  const filtered = useMemo(() => {
    return open.filter((t) => {
      const isMine = t.assigneeId === currentUser.staff.id || claimed.includes(t.id);
      if (view === "mine" && !isMine) return false;
      if (view === "unassigned" && (t.assigneeId || claimed.includes(t.id))) return false;
      if (priority !== "all" && t.priority !== priority) return false;
      const q = query.toLowerCase();
      return t.subject.toLowerCase().includes(q) || t.id.toLowerCase().includes(q) || t.requester.toLowerCase().includes(q);
    });
  }, [view, priority, query, claimed, open]);

  function claim(id: string) {
    setClaimed((c) => [...c, id]);
    toast.success(`${id} assigned to you.`);
  }

  return (
    <div>
      <PageHeader title="Ticket queue" description="Claim unassigned work, then reply with a suggested draft." />

      <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <Tabs value={view} onValueChange={setView}>
          <TabsList>
            <TabsTrigger value="mine">Assigned to me</TabsTrigger>
            <TabsTrigger value="unassigned">Unassigned</TabsTrigger>
            <TabsTrigger value="all">All open</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex gap-2">
          <div className="relative flex-1 xl:w-64">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search ticket or requester…" className="pl-8" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Select value={priority} onValueChange={setPriority}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All priorities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardContent className="p-2 sm:p-3">
          {filtered.length === 0 ? (
            <EmptyState icon={Inbox} title="Queue is clear" description="No tickets match this view. Nice work." />
          ) : (
            filtered.map((t) => (
              <div key={t.id} className="flex items-center gap-2">
                <div className="min-w-0 flex-1">
                  <TicketRow ticket={t} href={`/staff/tickets/${t.id}`} />
                </div>
                {!t.assigneeId && !claimed.includes(t.id) && (
                  <Button variant="outline" size="sm" className="hidden shrink-0 sm:inline-flex" onClick={() => claim(t.id)}>
                    <UserPlus className="size-3.5" /> Claim
                  </Button>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
