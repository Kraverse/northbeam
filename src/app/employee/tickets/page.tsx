"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TicketRow } from "@/components/tickets/ticket-row";
import { EmptyState } from "@/components/ui/empty-state";
import { tickets, currentUser } from "@/lib/mock-data";
import { Ticket as TicketIcon, Plus, Search } from "lucide-react";

export default function EmployeeTicketsPage() {
  const myTickets = tickets.filter((t) => t.requesterId === currentUser.employee.id);
  const [tab, setTab] = useState("open");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const base =
      tab === "open"
        ? myTickets.filter((t) => t.status !== "resolved" && t.status !== "closed")
        : tab === "resolved"
        ? myTickets.filter((t) => t.status === "resolved" || t.status === "closed")
        : myTickets;
    return base.filter(
      (t) =>
        t.subject.toLowerCase().includes(query.toLowerCase()) ||
        t.id.toLowerCase().includes(query.toLowerCase())
    );
  }, [tab, query, myTickets]);

  return (
    <div>
      <PageHeader
        title="My tickets"
        description="Everything you've reported to IT, and where it stands."
        actions={
          <Button asChild>
            <Link href="/employee/tickets/new">
              <Plus /> New ticket
            </Link>
          </Button>
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="open">Open</TabsTrigger>
            <TabsTrigger value="resolved">Resolved</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search your tickets…"
            className="pl-8"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-2 sm:p-3">
          {filtered.length === 0 ? (
            <EmptyState
              icon={TicketIcon}
              title="No tickets here"
              description="Nothing matches this filter yet. Try another tab, or create a new ticket."
              action={
                <Button variant="outline" size="sm" asChild>
                  <Link href="/employee/tickets/new">
                    <Plus /> New ticket
                  </Link>
                </Button>
              }
            />
          ) : (
            filtered.map((t) => (
              <TicketRow key={t.id} ticket={t} href={`/employee/tickets/${t.id}`} />
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
