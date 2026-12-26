import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: claims, error: authError } = await supabase.auth.getClaims();

  if (authError || !claims?.claims?.sub) {
    return NextResponse.json({ error: "Sign in before creating a workspace." }, { status: 401 });
  }

  const userId = String(claims.claims.sub);
  const { data: existingMembership, error: membershipError } = await supabase
    .from("memberships")
    .select("id")
    .eq("user_id", userId)
    .eq("status", "active")
    .limit(1)
    .maybeSingle();

  if (membershipError) {
    return NextResponse.json({ error: "Unable to verify your workspace membership." }, { status: 500 });
  }
  if (existingMembership) {
    return NextResponse.json({ error: "You already belong to a workspace." }, { status: 409 });
  }

  let body: { name?: string; emailDomain?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const emailDomain = typeof body.emailDomain === "string" ? body.emailDomain.trim().toLowerCase() : "";
  const baseSlug = slugify(name);

  if (name.length < 2 || name.length > 120 || !baseSlug) {
    return NextResponse.json({ error: "Enter a valid company name (2–120 characters)." }, { status: 400 });
  }
  if (emailDomain && !/^[a-z0-9.-]+\\.[a-z]{2,}$/.test(emailDomain)) {
    return NextResponse.json({ error: "Enter a valid company email domain." }, { status: 400 });
  }

  const slug = `${baseSlug}-${crypto.randomUUID().slice(0, 6)}`;
  const { error } = await supabase.rpc("create_workspace", {
    p_name: name,
    p_slug: slug,
    p_email_domain: emailDomain || null,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true, redirectTo: "/admin/dashboard" });
}
