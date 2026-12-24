"use client";

import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  tickets,
  people,
  statusLabel,
  statusVariant,
  priorityVariant,
  type TicketStatus,
} from "@/lib/mock-data";
import { timeAgo, initials, cn } from "@/lib/utils";
import { ArrowLeft, Sparkles, Send, RefreshCw, Lock, Link2 } from "lucide-react";
import { toast } from "sonner";

export default function StaffTicketPageWrapper() {
  return (
    <Suspense fallback={null}>
      <StaffTicketWorkspace />
    </Suspense>
  );
}

function draftReply(subject: string, requester: string) {
  const first = requester.split(" ")[0];
  return `Hi ${first},\n\nThanks for flagging this. Based on similar cases, the fix is to update your client and confirm the setting below. I've queued the update on your device and will keep this ticket open until you confirm it works.\n\nRegarding "${subject.slice(0, 48)}…": let me know if it recurs after the update and I'll pull the logs.\n\nThanks,`;
}

function StaffTicketWorkspace() {
  const params = useParams<{ id: string }>();
  const ticket = tickets.find((t) => t.id === params.id) ?? tickets[0];
  const [status, setStatus] = useState<TicketStatus>(ticket.status);
  const [assignee, setAssignee] = useState(ticket.assigneeId ?? "unassigned");
  const [mode, setMode] = useState<"public" | "internal">("public");
  const [draft, setDraft] = useState(() => draftReply(ticket.subject, ticket.requester));
  const [drafting, setDrafting] = useState(false);
  const [comments, setComments] = useState(ticket.comments);
  const [sent, setSent] = useState(false);
  const similar = tickets.filter((t) => ticket.similarTicketIds?.includes(t.id));

  function regenerate() {
    setDrafting(true);
    setTimeout(() => {
      setDraft(draftReply(ticket.subject, ticket.requester) + "\n\n(Regenerated: added a note on rollback if the update fails.)");
      setDrafting(false);
      toast("New suggestion ready. Review before sending.");
    }, 900);
  }

  function send() {
    if (!draft.trim()) return;
    setComments((c) => [
      ...c,
      {
        id: crypto.randomUUID(),
        author: "Daniel Osei",
        authorRole: "staff",
        body: draft,
        createdAt: new Date().toISOString(),
        internal: mode === "internal",
      },
    ]);
    setSent(true);
    setDraft("");
    toast.success(mode === "internal" ? "Internal note added." : "Reply sent to " + ticket.requester + ".");
    setTimeout(() => setSent(false), 1500);
  }

  return (
    <div>
      <Link href="/staff/tickets" className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3.5" /> Queue
      </Link>

      <div className="mb-1 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[12.5px] text-muted-foreground">{ticket.id}</span>
        <Badge variant={statusVariant(status)} dot>{statusLabel(status)}</Badge>
        <Badge variant={priorityVariant(ticket.priority)}>{ticket.priority} priority</Badge>
        <Badge variant="outline">{ticket.category}</Badge>
      </div>
      <h1 className="mb-6 text-[21px] font-semibold tracking-[-0.02em]">{ticket.subject}</h1>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <Card>
            <CardContent className="p-5">
              <div className="mb-3 flex items-center gap-2.5">
                <Avatar className="size-7"><AvatarFallback className="text-[10px]">{initials(ticket.requester)}</AvatarFallback></Avatar>
                <p className="text-[13px] font-medium">{ticket.requester}</p>
                <span className="text-[12px] text-muted-foreground">· opened {timeAgo(ticket.createdAt)}</span>
              </div>
              <p className="text-[13.5px] leading-relaxed">{ticket.description}</p>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <CardHeader className="flex-row items-center justify-between space-y-0 border-b border-border">
              <CardTitle className="text-[14px]">Conversation</CardTitle>
              {comments.some((c) => c.internal) && <Badge variant="secondary">Includes internal notes</Badge>}
            </CardHeader>
            <CardContent className="space-y-4 p-5">
              {comments.map((c) => (
                <div
                  key={c.id}
                  className={cn("rounded-lg px-4 py-3", c.internal ? "border border-dashed border-status-waiting/40 bg-status-waiting-bg/50" : "bg-muted/60")}
                >
                  <div className="mb-1 flex items-center gap-2">
                    <p className="text-[12.5px] font-medium">{c.author}</p>
                    {c.internal && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-status-waiting">
                        <Lock className="size-3" /> Internal
                      </span>
                    )}
                    {c.authorRole === "ai" && <Badge variant="info">AI</Badge>}
                    <span className="text-[11.5px] text-muted-foreground">{timeAgo(c.createdAt)}</span>
                  </div>
                  <p className="whitespace-pre-line text-[13.5px] leading-relaxed">{c.body}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-brand-200">
            <CardHeader className="flex-row items-center justify-between space-y-0">
              <div className="flex items-center gap-2">
                <Sparkles className="size-4 text-brand-600" />
                <CardTitle className="text-[14px]">Suggested reply</CardTitle>
                <Badge variant="info">Confidence {Math.round((ticket.aiConfidence ?? 0.7) * 100)}%</Badge>
              </div>
              <Button variant="ghost" size="sm" onClick={regenerate} disabled={drafting}>
                <RefreshCw className={cn("size-3.5", drafting && "animate-spin")} /> Regenerate
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs value={mode} onValueChange={(v) => setMode(v as "public" | "internal")}>
                <TabsList>
                  <TabsTrigger value="public">Reply to requester</TabsTrigger>
                  <TabsTrigger value="internal">Internal note</TabsTrigger>
                </TabsList>
              </Tabs>
              <Textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                rows={7}
                className={cn(drafting && "opacity-50")}
                placeholder="Write a reply, or accept the suggestion and edit it."
              />
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] text-muted-foreground">
                  AI drafts are never sent automatically. You review and send every reply.
                </p>
                <Button onClick={send} disabled={!draft.trim() || sent}>
                  <Send className="size-3.5" /> {sent ? "Sent" : mode === "internal" ? "Add note" : "Send reply"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-[13px] text-muted-foreground">Triage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-0">
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={status} onValueChange={(v) => { setStatus(v as TicketStatus); toast.success(`Status set to ${statusLabel(v as TicketStatus)}.`); }}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {(["open", "in_progress", "waiting", "resolved", "closed"] as TicketStatus[]).map((s) => (
                      <SelectItem key={s} value={s}>{statusLabel(s)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Assignee</Label>
                <Select value={assignee} onValueChange={(v) => { setAssignee(v); toast.success("Assignee updated."); }}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    {people.filter((p) => p.role !== "employee").map((p) => (
                      <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="rounded-md bg-muted/70 p-3">
                <div className="mb-2 flex items-center justify-between text-[12px]">
                  <span className="font-medium">AI category suggestion</span>
                  <span className="text-muted-foreground">{Math.round((ticket.aiConfidence ?? 0) * 100)}%</span>
                </div>
                <Progress value={(ticket.aiConfidence ?? 0) * 100} />
                <p className="mt-2 text-[12.5px]">{ticket.aiSuggestedCategory ?? "—"}</p>
              </div>
            </CardContent>
          </Card>

          {similar.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-[13px]"><Link2 className="size-3.5" /> Similar tickets</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                {similar.map((s) => (
                  <Link key={s.id} href={`/staff/tickets/${s.id}`} className="block rounded-md border border-border p-3 hover:bg-muted/50">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11.5px] text-muted-foreground">{s.id}</span>
                      <Badge variant={statusVariant(s.status)}>{statusLabel(s.status)}</Badge>
                    </div>
                    <p className="mt-1 text-[13px] font-medium">{s.subject}</p>
                  </Link>
                ))}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardContent className="flex items-center justify-between p-4">
              <div>
                <p className="text-[13px] font-medium">Notify requester</p>
                <p className="text-[12px] text-muted-foreground">Email on every public reply</p>
              </div>
              <Switch defaultChecked aria-label="Notify requester" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
