"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/client";
import { Loader2, ShieldCheck } from "lucide-react";
import { toast } from "sonner";

export default function InvitePage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  async function handleAccept() {
    if (!token) {
      toast.error("This invitation link is incomplete or invalid.");
      return;
    }
    setLoading(true);
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push(`/login?next=${encodeURIComponent(`/onboarding/invite?token=${token}`)}`);
        return;
      }
      const response = await fetch("/api/invites/accept", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Unable to accept this invitation.");
      router.replace(result.redirectTo);
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to accept this invitation.");
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <Badge variant="secondary" className="mb-3">Workspace invitation</Badge>
      <div className="space-y-1.5">
        <h2 className="text-xl font-semibold tracking-[-0.01em] text-foreground">Join a Northbeam workspace</h2>
        <p className="text-[13.5px] text-muted-foreground">Accept your invitation using the Google account that received it. The invitation is verified against your signed-in email.</p>
      </div>
      {!token ? (
        <p role="alert" className="mt-6 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">This invitation link is missing its secure token. Ask your workspace admin for a new invitation.</p>
      ) : (
        <div className="mt-7 space-y-3">
          <Button size="lg" className="w-full" onClick={handleAccept} disabled={loading}>
            {loading ? <Loader2 className="size-4 animate-spin" /> : <ShieldCheck className="size-4" />}
            {loading ? "Verifying invitation…" : "Accept invitation"}
          </Button>
          <p className="text-center text-xs text-muted-foreground">If you are not signed in, you will be asked to continue with Google.</p>
        </div>
      )}
      <p className="mt-8 text-center text-[12px] text-ink-300"><a href="/login" className="underline">Back to sign in</a></p>
    </AuthLayout>
  );
}
