"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";

export default function InvitePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handleAccept() {
    setLoading(true);
    setTimeout(() => router.push("/employee/dashboard"), 900);
  }

  return (
    <AuthLayout>
      <div className="space-y-1.5">
        <Badge variant="secondary" className="mb-2">
          Invitation
        </Badge>
        <h2 className="text-xl font-semibold tracking-[-0.01em] text-foreground">
          Join Acme Corporation on Northbeam
        </h2>
        <p className="text-[13.5px] text-muted-foreground">
          Maria Gonzalez invited you as an <span className="font-medium text-foreground">Employee</span>.
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-lg border border-border bg-muted/60 px-4 py-3">
        <Avatar className="size-9">
          <AvatarFallback>MG</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-[13px] font-medium text-foreground">Maria Gonzalez</p>
          <p className="text-[12px] text-muted-foreground">Head of IT · Acme Corporation</p>
        </div>
      </div>

      <div className="mt-7 space-y-3">
        <Button size="lg" className="w-full" onClick={handleAccept} disabled={loading}>
          {loading && <Loader2 className="size-4 animate-spin" />}
          {loading ? "Joining…" : "Accept & continue with Google"}
        </Button>
        <Button variant="ghost" size="lg" className="w-full text-muted-foreground">
          Decline invitation
        </Button>
      </div>

      <p className="mt-8 text-center text-[12px] text-ink-300">
        This invitation was sent to jordan.lee@acme.com and expires in 6 days.
      </p>
    </AuthLayout>
  );
}
