"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { EmptyState } from "@/components/ui/empty-state";
import { accessRequests as seed, requestStatusLabel, requestStatusVariant, type AccessRequest, type RequestStatus } from "@/lib/mock-data";
import { timeAgo, cn } from "@/lib/utils";
import { ShieldCheck, Sparkles, Check, X } from "lucide-react";
import { toast } from "sonner";

type Decision = { id: string; action: "approve" | "reject" } | null;

export default function AdminRequestsPage() {
  const [items, setItems] = useState<AccessRequest[]>(seed);
  const [tab, setTab] = useState("pending");
  const [decision, setDecision] = useState<Decision>(null);
  const [reason, setReason] = useState("");

  const visible = items.filter((r) => {
    if (tab === "pending") return r.status === "pending_approval";
    if (tab === "decided") return ["approved", "rejected", "executed", "failed"].includes(r.status);
    return true;
  });

  const active = decision ? items.find((r) => r.id === decision.id) : undefined;

  function apply(id: string, status: RequestStatus) {
    setItems((list) => list.map((r) => (r.id === id ? { ...r, status, updatedAt: new Date().toISOString() } : r)));
    if (status === "approved") toast.success("Approved (simulated). No real access is provisioned in this demo.");
    else toast("Request rejected. The employee has been notified.");
    setReason("");
  }

  return (
    <div>
      <PageHeader
        title="Requests"
        description="Approve or reject software and access requests. AI pre-checks are advisory; the decision is yours."
      />
      <div className="mb-4">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="pending">Awaiting decision</TabsTrigger>
            <TabsTrigger value="decided">Decided</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <Card>
        <CardContent className="p-2 sm:p-3">
          {visible.length === 0 ? (
            <EmptyState icon={ShieldCheck} title="Nothing waiting on you" description="New requests appear here when they reach your approval step." />
          ) : (
            visible.map((r) => (
              <div key={r.id} className="-mx-1 flex flex-col gap-3 border-b border-border px-5 py-4 last:border-0 lg:flex-row lg:items-center">
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11.5px] text-muted-foreground">{r.id}</span>
                    <Badge variant={requestStatusVariant(r.status)} dot>{requestStatusLabel(r.status)}</Badge>
                    {r.aiPrepared && (
                      <Badge variant={r.aiPrepared.risk === "low" ? "success" : r.aiPrepared.risk === "medium" ? "warning" : "critical"}>
                        {r.aiPrepared.risk} risk
                      </Badge>
                    )}
                  </div>
                  <p className="text-[14px] font-medium">{r.item}</p>
                  <p className="text-[12.5px] text-muted-foreground">
                    {r.requester} · {timeAgo(r.createdAt)} · &ldquo;{r.justification}&rdquo;
                  </p>
                  {r.aiPrepared && (
                    <p className="flex items-start gap-1.5 text-[12px] text-brand-800">
                      <Sparkles className="mt-0.5 size-3 shrink-0 text-brand-600" /> {r.aiPrepared.note}
                    </p>
                  )}
                </div>
                {r.status === "pending_approval" && (
                  <div className="flex shrink-0 gap-2">
                    <Button variant="outline" size="sm" onClick={() => setDecision({ id: r.id, action: "reject" })}>
                      <X className="size-3.5" /> Reject
                    </Button>
                    <Button size="sm" onClick={() => setDecision({ id: r.id, action: "approve" })}>
                      <Check className="size-3.5" /> Approve
                    </Button>
                  </div>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>

      <ConfirmDialog
        open={!!decision}
        onOpenChange={(o) => !o && setDecision(null)}
        title={decision?.action === "approve" ? `Approve ${active?.item}?` : `Reject ${active?.item}?`}
        description={
          decision?.action === "approve"
            ? `${active?.requester} will get access once this is provisioned. This is recorded in the audit log.`
            : `${active?.requester} will be notified. Add a reason so they know what to change.`
        }
        confirmLabel={decision?.action === "approve" ? "Approve request" : "Reject request"}
        destructive={decision?.action === "reject"}
        onConfirm={() => decision && apply(decision.id, decision.action === "approve" ? "approved" : "rejected")}
      >
        {decision?.action === "reject" && (
          <div className="space-y-2">
            <Label htmlFor="reason">Reason (shared with the requester)</Label>
            <Textarea id="reason" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Use the existing team license instead." />
          </div>
        )}
      </ConfirmDialog>
    </div>
  );
}
