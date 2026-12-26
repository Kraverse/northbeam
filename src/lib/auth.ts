import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { WorkspaceRole } from "@/lib/supabase/database.types";

const roleHome: Record<WorkspaceRole, string> = {
  employee: "/employee/dashboard",
  staff: "/staff/dashboard",
  admin: "/admin/dashboard",
};

export async function getAuthContext() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) return null;

  const userId = String(data.claims.sub);
  const { data: membership, error: membershipError } = await supabase
    .from("memberships")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .eq("status", "active")
    .limit(1)
    .maybeSingle();

  if (membershipError) {
    throw new Error("Unable to verify workspace membership.");
  }

  if (!membership) {
    return {
      userId,
      email: typeof data.claims.email === "string" ? data.claims.email : "",
      name: typeof data.claims.user_metadata?.full_name === "string"
        ? data.claims.user_metadata.full_name
        : typeof data.claims.user_metadata?.name === "string"
          ? data.claims.user_metadata.name
          : "Northbeam user",
      role: null,
      workspaceName: null,
    };
  }

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces")
    .select("name")
    .eq("id", membership.workspace_id)
    .maybeSingle();

  if (workspaceError || !workspace) {
    throw new Error("Unable to load the active workspace.");
  }

  return {
    userId,
    email: typeof data.claims.email === "string" ? data.claims.email : "",
    name: typeof data.claims.user_metadata?.full_name === "string"
      ? data.claims.user_metadata.full_name
      : typeof data.claims.user_metadata?.name === "string"
        ? data.claims.user_metadata.name
        : "Northbeam user",
    role: membership.role,
    workspaceName: workspace.name,
  };
}

export async function requireRole(requiredRole: WorkspaceRole) {
  const context = await getAuthContext();

  if (!context) redirect("/login");
  if (!context.role) redirect("/onboarding/create-workspace");
  if (context.role !== requiredRole) redirect(roleHome[context.role]);

  return context;
}

export async function getPostLoginPath() {
  const context = await getAuthContext();
  if (!context) return "/login";
  if (!context.role) return "/onboarding/create-workspace";
  return roleHome[context.role];
}
