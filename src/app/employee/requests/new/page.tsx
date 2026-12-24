"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { catalog } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Check,
  Loader2,
  Palette,
  Code2,
  Image as ImageIcon,
  Shield,
  Cloud,
  MessageSquare,
  Video,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";

const iconMap: Record<string, typeof Palette> = {
  palette: Palette,
  code: Code2,
  image: ImageIcon,
  shield: Shield,
  cloud: Cloud,
  "message-square": MessageSquare,
  video: Video,
};

export default function NewRequestPage() {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [justification, setJustification] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const selected = catalog.find((c) => c.id === selectedId);

  function handleSubmit() {
    if (!selected) {
      toast.error("Choose an item from the catalogue.");
      return;
    }
    if (!justification.trim()) {
      toast.error("Add a short justification for this request.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Request submitted for approval.");
      router.push("/employee/requests/REQ-5021");
    }, 900);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button
        onClick={() => router.back()}
        className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <ArrowLeft className="size-3.5" /> Back
      </button>
      <PageHeader
        title="New request"
        description="Choose what you need from the approved software catalogue."
      />

      <div className="mb-6 grid gap-3 sm:grid-cols-2">
        {catalog.map((item) => {
          const Icon = iconMap[item.icon] ?? Palette;
          const active = item.id === selectedId;
          return (
            <button
              key={item.id}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "flex items-start gap-3 rounded-lg border px-4 py-3.5 text-left transition-colors cursor-pointer",
                active
                  ? "border-brand-400 bg-brand-50/50 ring-1 ring-brand-300"
                  : "border-border bg-surface hover:border-ink-200"
              )}
            >
              <div
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-md",
                  active ? "bg-brand-100 text-brand-700" : "bg-muted text-ink-500"
                )}
              >
                <Icon className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[13.5px] font-medium text-foreground">{item.name}</p>
                  {active && <Check className="size-4 shrink-0 text-brand-600" />}
                </div>
                <p className="mt-0.5 text-[12px] text-muted-foreground">{item.vendor} · {item.cost}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {selected && (
        <Card>
          <CardContent className="space-y-5 p-5">
            <div className="flex items-center justify-between">
              <p className="text-[13.5px] font-medium text-foreground">
                Requesting: <span className="text-brand-700">{selected.name}</span>
              </p>
              {selected.requiresApproval && (
                <Badge variant="warning">Needs manager approval</Badge>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="justification">Why do you need this?</Label>
              <Textarea
                id="justification"
                rows={3}
                placeholder="A short reason helps your manager approve this faster."
                value={justification}
                onChange={(e) => setJustification(e.target.value)}
              />
            </div>

            {justification.trim().length > 15 && (
              <div className="flex items-start gap-2.5 rounded-md border border-brand-200 bg-brand-50/50 px-3.5 py-3">
                <Sparkles className="mt-0.5 size-4 shrink-0 text-brand-600" />
                <p className="text-[12.5px] leading-relaxed text-brand-900">
                  This looks like a standard request matching your role — AI will flag it{" "}
                  <strong className="font-semibold">low risk</strong> for your approver, which usually
                  means faster turnaround.
                </p>
              </div>
            )}

            <div className="flex justify-end border-t border-border pt-4">
              <Button onClick={handleSubmit} disabled={submitting}>
                {submitting && <Loader2 className="size-4 animate-spin" />}
                {submitting ? "Submitting…" : "Submit request"}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
