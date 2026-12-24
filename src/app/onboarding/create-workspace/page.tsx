"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, ArrowLeft, Building2 } from "lucide-react";
import { toast } from "sonner";

export default function CreateWorkspacePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Enter a company name to continue.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      toast.success("Workspace created. Welcome to Northbeam.");
      router.push("/admin/dashboard");
    }, 1000);
  }

  return (
    <AuthLayout>
      <a
        href="/login"
        className="mb-6 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" /> Back to sign in
      </a>

      <div className="space-y-1.5">
        <h2 className="text-xl font-semibold tracking-[-0.01em] text-foreground">
          Create your company workspace
        </h2>
        <p className="text-[13.5px] text-muted-foreground">
          You&apos;ll be the first Company Admin. You can invite your IT team and employees next.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-7 space-y-5">
        <div className="space-y-2">
          <Label htmlFor="company">Company name</Label>
          <div className="relative">
            <Building2 className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="company"
              placeholder="Acme Corporation"
              className="pl-9"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="domain">Company email domain</Label>
          <Input id="domain" placeholder="acme.com" defaultValue="acme.com" />
          <p className="text-[12px] text-muted-foreground">
            Employees signing in with this domain join your workspace automatically after you approve their invite.
          </p>
        </div>

        <Button type="submit" size="lg" className="w-full" disabled={loading}>
          {loading && <Loader2 className="size-4 animate-spin" />}
          {loading ? "Setting up…" : "Create workspace"}
        </Button>
      </form>
    </AuthLayout>
  );
}
