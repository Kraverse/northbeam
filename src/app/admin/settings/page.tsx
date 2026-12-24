"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { workspace } from "@/lib/mock-data";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

function SettingRow({ title, description, checked, defaultChecked, onChange }: { title: string; description: string; checked?: boolean; defaultChecked?: boolean; onChange?: (v: boolean) => void }) {
  return (
    <div className="flex items-start justify-between gap-6 py-4 first:pt-0 last:pb-0">
      <div>
        <p className="text-[13.5px] font-medium">{title}</p>
        <p className="mt-0.5 text-[12.5px] text-muted-foreground">{description}</p>
      </div>
      <Switch checked={checked} defaultChecked={defaultChecked} onCheckedChange={onChange} aria-label={title} className="mt-0.5" />
    </div>
  );
}

export default function SettingsPage() {
  const [name, setName] = useState(workspace.name);
  const [saving, setSaving] = useState(false);
  const [aiAnswers, setAiAnswers] = useState(true);

  function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Workspace settings saved.");
    }, 700);
  }

  return (
    <div>
      <PageHeader title="Settings" description="Workspace identity, AI behaviour and security policy." />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-[14px]">Workspace</CardTitle>
              <CardDescription>How your company appears to employees.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={save} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="ws-name">Company name</Label>
                    <Input id="ws-name" value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ws-domain">Sign-in domain</Label>
                    <Input id="ws-domain" defaultValue="acme.com" />
                  </div>
                </div>
                <div className="flex justify-end border-t border-border pt-4">
                  <Button type="submit" disabled={saving}>
                    {saving && <Loader2 className="size-4 animate-spin" />}
                    {saving ? "Saving…" : "Save changes"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-[14px]">Assistant behaviour</CardTitle>
              <CardDescription>Controls what the employee assistant may do.</CardDescription>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <SettingRow
                title="Answer from company documents"
                description="When off, the assistant only points employees to tickets."
                checked={aiAnswers}
                onChange={(v) => { setAiAnswers(v); toast(v ? "Assistant answers enabled." : "Assistant answers paused for all employees."); }}
              />
              <SettingRow title="Show source citations" description="Always display which documents an answer came from." defaultChecked />
              <SettingRow title="AI triage suggestions" description="Suggest category and priority on new tickets. Staff always confirm." defaultChecked />
            </CardContent>
          </Card>
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-[14px]">Security</CardTitle>
            <CardDescription>Applies to every member of the workspace.</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border">
            <SettingRow title="Require Google verified email" description="Only verified addresses can accept invites." defaultChecked />
            <SettingRow title="Two-step approval for admin roles" description="Granting Company Admin needs a second admin to confirm." defaultChecked />
            <SettingRow title="Audit every AI tool call" description="Record each read and write the assistant makes." defaultChecked />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
