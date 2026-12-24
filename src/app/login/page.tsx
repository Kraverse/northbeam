"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Loader2 } from "lucide-react";

function GoogleGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.6 15.1 18.9 12 24 12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 16.3 4 9.6 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.5 0 10.4-1.9 14.1-5.1l-6.5-5.5C29.6 35.3 26.9 36 24 36c-5.3 0-9.7-3.1-11.3-7.6l-6.5 5C9.4 39.6 16.1 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.4-2.4 4.4-4.5 5.8l6.5 5.5C40.5 36.6 44 31 44 24c0-1.3-.1-2.7-.4-3.5z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handleGoogleSignIn() {
    setLoading(true);
    setTimeout(() => {
      router.push("/employee/dashboard");
    }, 900);
  }

  return (
    <AuthLayout>
      <div className="space-y-1.5">
        <h2 className="text-xl font-semibold tracking-[-0.01em] text-foreground">
          Sign in to Northbeam
        </h2>
        <p className="text-[13.5px] text-muted-foreground">
          Use your company Google account. Your workspace is detected automatically.
        </p>
      </div>

      <div className="mt-7 space-y-3">
        <Button
          variant="outline"
          size="lg"
          className="w-full justify-center gap-3 text-[14px] font-medium"
          onClick={handleGoogleSignIn}
          disabled={loading}
        >
          {loading ? <Loader2 className="size-4 animate-spin" /> : <GoogleGlyph />}
          {loading ? "Signing in…" : "Continue with Google"}
        </Button>
      </div>

      <div className="my-6 flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-[11px] uppercase tracking-wide text-ink-300">or</span>
        <Separator className="flex-1" />
      </div>

      <div className="space-y-3 text-center">
        <p className="text-[13px] text-muted-foreground">
          Setting up IT support for your company for the first time?
        </p>
        <Button variant="link" asChild className="h-auto p-0 text-[13px]">
          <a href="/onboarding/create-workspace">Create a company workspace</a>
        </Button>
      </div>

      <p className="mt-10 text-center text-[12px] text-ink-300">
        By continuing you agree to Northbeam&apos;s Terms and acknowledge the Privacy Policy.
      </p>
    </AuthLayout>
  );
}
