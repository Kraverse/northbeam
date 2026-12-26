import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getPostLoginPath } from "@/lib/auth";

function sha256Hex(value: string) {
  return crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)).then((digest) =>
    Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("")
  );
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: claims, error: authError } = await supabase.auth.getClaims();
  if (authError || !claims?.claims?.sub) {
    return NextResponse.json({ error: "Sign in with the invited Google account first." }, { status: 401 });
  }

  let body: { token?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const token = typeof body.token === "string" ? body.token.trim() : "";
  if (!/^[A-Za-z0-9_-]{32,256}$/.test(token)) {
    return NextResponse.json({ error: "Invitation token is invalid." }, { status: 400 });
  }

  const tokenHash = await sha256Hex(token);
  const { error } = await supabase.rpc("accept_workspace_invite", { p_token_hash: tokenHash });
  if (error) {
    return NextResponse.json({ error: "This invitation is invalid, expired, already used, or belongs to a different email." }, { status: 400 });
  }

  return NextResponse.json({ ok: true, redirectTo: await getPostLoginPath() });
}
