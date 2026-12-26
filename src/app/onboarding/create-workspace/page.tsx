"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Building2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { createClient } from "@/lib/supabase/client";

export default function CreateWorkspacePage() {
  const [name, setName] = useState("");
  const [domain, setDomain] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Enter a company name to continue.");
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push(`/login?next=${encodeURIComponent("/onboarding/create-workspace")}`);
        return;
      }
      const response = await fetch("/api/workspaces", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, emailDomain: domain }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Workspace creation failed.");
      router.replace(result.redirectTo ?? "/admin/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Workspace creation failed.");
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <a href="/login" className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-3.5" /> Back to sign in
      </a>
      <div className="space-y-1.5">
        <h2 className="text-xl font-semibold tracking-[-0.01em] text-foreground">Create your company workspace</h2>
        <p className="text-[13.5px] text-muted-foreground">You&apos;ll become the first Company Admin. You can invite your IT team and employees next.</p>
      </div>
      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="company">Company name</Label>
          <div className="relative">
            <Building2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input id="company" placeholder="Acme Corporation" className="pl-9" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} maxLength={120} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="domain">Company email domain (optional)</Label>
          <Input id="domain" placeholder="acme.com" value={domain} onChange={(e) => setDomain(e.target.value)} />
          <p className="text-[12px] text-muted-foreground">Workspace creation does not automatically add employees. They must be invited and approved.</p>
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading && <Loader2 className="size-4 animate-spin" />}
          {loading ? "Creating workspace…" : "Create workspace"}
        </Button>
      </form>
    </AuthLayout>
  );
}
