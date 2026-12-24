"use client";

import { Suspense } from "react";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import {
  tickets,
  statusLabel,
  statusVariant,
  priorityVariant,
} from "@/lib/mock-data";
import { timeAgo, initials, cn } from "@/lib/utils";
import { ArrowLeft, Sparkles, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

function EmployeeTicketDetailContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const ticket = tickets.find((t) => t.id === params.id) ?? tickets[0];
  const [reply, setReply] = useState("");
  const [comments, setComments] = useState(ticket.comments.filter((c) => !c.internal));

  function handleReply(e: React.FormEvent) {
    e.preventDefault();
    if (!reply.trim()) return;
    setComments((c) => [
      ...c,
      {
        id: crypto.randomUUID(),
        author: "You",
        authorRole: "employee",
        body: reply,
        createdAt: new Date().toISOString(),
      },
    ]);
    setReply("");
    toast.success("Reply sent to IT support.");
  }

  const isOpen = ticket.status !== "resolved" && ticket.status !== "closed";

  return (
    <div className="mx-auto max-w-4xl">
      <button
        onClick={() => router.push("/employee/tickets")}
        className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <ArrowLeft className="size-3.5" /> All tickets
      </button>

      <div className="mb-1 flex items-center gap-2">
        <span className="font-mono text-[12.5px] text-muted-foreground">{ticket.id}</span>
        <Badge variant={statusVariant(ticket.status)} dot>
          {statusLabel(ticket.status)}
        </Badge>
        <Badge variant={priorityVariant(ticket.priority)}>
          {ticket.priority[0].toUpperCase() + ticket.priority.slice(1)} priority
        </Badge>
      </div>
      <h1 className="mb-6 text-[21px] font-semibold tracking-[-0.02em] text-foreground">
        {ticket.subject}
      </h1>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardContent className="p-5">
              <p className="text-[13.5px] leading-relaxed text-foreground">{ticket.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-[14px]">Conversation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 pt-0">
              {comments.length === 0 && (
                <p className="text-[13px] text-muted-foreground">
                  No replies yet — IT support has been notified.
                </p>
              )}
              {comments.map((c) => (
                <div key={c.id} className="flex gap-3">
                  <Avatar className="size-7 shrink-0">
                    <AvatarFallback
                      className={cn(
                        "text-[10px]",
                        c.authorRole === "ai" && "bg-brand-100 text-brand-700"
                      )}
                    >
                      {c.authorRole === "ai" ? (
                        <Sparkles className="size-3.5" />
                      ) : (
                        initials(c.author)
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <p className="text-[13px] font-medium text-foreground">{c.author}</p>
                      <p className="text-[11.5px] text-muted-foreground">{timeAgo(c.createdAt)}</p>
                    </div>
                    <p className="mt-0.5 text-[13.5px] leading-relaxed text-foreground">{c.body}</p>
                  </div>
                </div>
              ))}

              {isOpen && (
                <form onSubmit={handleReply} className="flex gap-2 border-t border-border pt-4">
                  <Textarea
                    placeholder="Add a reply…"
                    rows={2}
                    className="resize-none"
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                  />
                  <Button type="submit" size="icon" disabled={!reply.trim()} className="shrink-0 self-end">
                    <Send className="size-4" />
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-[13px] text-muted-foreground">Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0 text-[13px]">
              <DetailRow label="Category" value={ticket.category} />
              <DetailRow label="Assigned to" value={ticket.assignee ?? "Unassigned"} />
              <DetailRow label="Created" value={timeAgo(ticket.createdAt)} />
              <DetailRow label="Last updated" value={timeAgo(ticket.updatedAt)} />
            </CardContent>
          </Card>

          {ticket.status === "resolved" && (
            <Card className="border-status-resolved/30 bg-status-resolved-bg/40">
              <CardContent className="flex items-start gap-3 p-4">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-resolved" />
                <div>
                  <p className="text-[13px] font-medium text-foreground">Marked resolved</p>
                  <p className="text-[12px] text-muted-foreground">
                    If this isn&apos;t fixed, reply above to reopen it.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="p-4">
              <p className="mb-2 text-[12.5px] font-medium text-foreground">Need something else?</p>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <Link href="/employee/assistant">
                  <Sparkles className="size-3.5" /> Ask Northbeam
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}

export default function EmployeeTicketDetail() {
  return (
    <Suspense fallback={null}>
      <EmployeeTicketDetailContent />
    </Suspense>
  );
}
