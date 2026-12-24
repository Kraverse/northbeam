"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Plus, ArrowRight, ShieldAlert, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Rule {
  id: string;
  name: string;
  appliesTo: string;
  steps: string[];
  enabled: boolean;
  selfApprovalBlocked: boolean;
}

const seed: Rule[] = [
  { id: "r1", name: "Standard software", appliesTo: "Design & collaboration tools", steps: ["Line manager", "IT Staff review"], enabled: true, selfApprovalBlocked: true },
  { id: "r2", name: "Elevated access", appliesTo: "AWS, Salesforce admin, production data", steps: ["Line manager", "IT Operations Manager", "Company Admin"], enabled: true, selfApprovalBlocked: true },
  { id: "r3", name: "Incident fast-track", appliesTo: "Requests tagged to an active sev1 or sev2 incident", steps: ["IT Operations Manager"], enabled: false, selfApprovalBlocked: true },
];

export default function WorkflowsPage() {
  const [rules, setRules] = useState<Rule[]>(seed);
  const [deleting, setDeleting] = useState<Rule | null>(null);

  function toggle(id: string, enabled: boolean) {
    setRules((rs) => rs.map((r) => (r.id === id ? { ...r, enabled } : r)));
    toast.success(enabled ? "Rule enabled." : "Rule paused. New requests will skip it.");
  }

  return (
    <div>
      <PageHeader
        title="Approval workflows"
        description="Decide who signs off on what. Rules run in order, and nobody can approve their own request."
        actions={
          <Button onClick={() => toast("Rule builder opens here in the full build.")}>
            <Plus className="size-4" /> New rule
          </Button>
        }
      />

      <Card className="mb-6 border-status-waiting/20 bg-status-waiting-bg/40">
        <CardContent className="flex items-start gap-3 p-4">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-status-waiting" />
          <p className="text-[13px] leading-relaxed text-ink-700">
            Self-approval is blocked for every rule. Rules are enforced by the server, so the AI assistant can recommend a route but cannot skip a step.
          </p>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {rules.map((r) => (
          <Card key={r.id} className={cn(!r.enabled && "opacity-70")}>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-[14.5px]">{r.name}</CardTitle>
                  {!r.enabled && <Badge variant="secondary">Paused</Badge>}
                </div>
                <CardDescription>{r.appliesTo}</CardDescription>
              </div>
              <Switch checked={r.enabled} onCheckedChange={(v) => toggle(r.id, v)} aria-label={`Enable ${r.name}`} />
            </CardHeader>
            <CardContent className="space-y-4 pt-2">
              <ol className="flex flex-wrap items-center gap-2">
                {r.steps.map((s, i) => (
                  <li key={s} className="flex items-center gap-2">
                    <span className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-[12.5px] font-medium">{s}</span>
                    {i < r.steps.length - 1 && <ArrowRight className="size-3.5 text-ink-300" />}
                  </li>
                ))}
              </ol>
              <div className="flex items-center justify-between border-t border-border pt-4">
                <Badge variant="success">Self-approval blocked</Badge>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="sm" onClick={() => toast("Step editor opens here.")}>Edit steps</Button>
                  <Button variant="ghost" size="icon" aria-label="Delete rule" onClick={() => setDeleting(r)} className="hover:text-status-critical">
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(o) => !o && setDeleting(null)}
        title={`Delete "${deleting?.name}"?`}
        description="Requests already in review keep their current route. New requests in this category will fall back to the default rule."
        confirmLabel="Delete rule"
        destructive
        onConfirm={() => {
          if (deleting) setRules((rs) => rs.filter((r) => r.id !== deleting.id));
          toast.success("Rule deleted.");
        }}
      />
    </div>
  );
}
