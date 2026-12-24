"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, ArrowLeft, Paperclip } from "lucide-react";
import { toast } from "sonner";

const categories = [
  "Network & VPN",
  "Access & Permissions",
  "Hardware",
  "Software Access",
  "Infrastructure",
  "Other",
];

export default function NewTicketPage() {
  const router = useRouter();
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [priority, setPriority] = useState("medium");
  const [submitting, setSubmitting] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<string | null>(null);

  function handleDescriptionBlur() {
    if (description.trim().length > 20 && !category) {
      const lower = description.toLowerCase();
      let guess = "Other";
      if (lower.includes("vpn") || lower.includes("wifi")) guess = "Network & VPN";
      else if (lower.includes("access") || lower.includes("permission") || lower.includes("drive"))
        guess = "Access & Permissions";
      else if (lower.includes("monitor") || lower.includes("laptop") || lower.includes("keyboard"))
        guess = "Hardware";
      else if (lower.includes("install") || lower.includes("software") || lower.includes("license"))
        guess = "Software Access";
      setAiSuggestion(guess);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) {
      toast.error("Add a subject and description before submitting.");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Ticket TCK-2185 created. IT has been notified.");
      router.push("/employee/tickets/TCK-2184");
    }, 900);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <button
        onClick={() => router.back()}
        className="mb-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground cursor-pointer"
      >
        <ArrowLeft className="size-3.5" /> Back
      </button>
      <PageHeader title="New ticket" description="Tell us what's going on — be as specific as you can." />

      <Card>
        <CardHeader>
          <CardTitle className="text-[14px]">Ticket details</CardTitle>
          <CardDescription>IT support typically responds within a few hours.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                placeholder="A short summary, e.g. VPN disconnects on new laptop"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={5}
                placeholder="What happened, what you expected, and any steps you've already tried…"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={handleDescriptionBlur}
              />
              {aiSuggestion && !category && (
                <button
                  type="button"
                  onClick={() => {
                    setCategory(aiSuggestion);
                    setAiSuggestion(null);
                  }}
                  className="flex w-full items-center justify-between gap-2 rounded-md border border-brand-200 bg-brand-50/60 px-3 py-2 text-left text-[12.5px] text-brand-800 hover:bg-brand-50 cursor-pointer"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="size-3.5 text-brand-600" />
                    This sounds like <strong className="font-semibold">{aiSuggestion}</strong> — use this category?
                  </span>
                  <span className="shrink-0 text-[11.5px] font-medium underline">Apply</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Priority</Label>
                <Select value={priority} onValueChange={setPriority}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical — blocking my work</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Attachments</Label>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-border py-4 text-[13px] text-muted-foreground hover:border-brand-300 hover:text-brand-700 cursor-pointer"
                onClick={() => toast("Attach a screenshot or log file")}
              >
                <Paperclip className="size-4" /> Attach a file (screenshot, log, etc.)
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-border pt-5">
              <Badge variant="secondary">Visible to IT Staff only</Badge>
              <Button type="submit" disabled={submitting}>
                {submitting && <Loader2 className="size-4 animate-spin" />}
                {submitting ? "Submitting…" : "Submit ticket"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
