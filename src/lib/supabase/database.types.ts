export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type WorkspaceRole = "employee" | "staff" | "admin";
export type MembershipStatus = "active" | "invited" | "suspended";

export interface Database {
  public: {
    Tables: {
      workspaces: {
        Row: { id: string; name: string; slug: string; email_domain: string | null; created_by: string; created_at: string; updated_at: string };
        Insert: { id?: string; name: string; slug: string; email_domain?: string | null; created_by: string; created_at?: string; updated_at?: string };
        Update: { name?: string; email_domain?: string | null; updated_at?: string };
        Relationships: [];
      };
      profiles: {
        Row: { id: string; full_name: string | null; avatar_url: string | null; created_at: string; updated_at: string };
        Insert: { id: string; full_name?: string | null; avatar_url?: string | null; created_at?: string; updated_at?: string };
        Update: { full_name?: string | null; avatar_url?: string | null; updated_at?: string };
        Relationships: [];
      };
      memberships: {
        Row: { id: string; workspace_id: string; user_id: string; role: WorkspaceRole; status: MembershipStatus; created_at: string; updated_at: string };
        Insert: { id?: string; workspace_id: string; user_id: string; role?: WorkspaceRole; status?: MembershipStatus; created_at?: string; updated_at?: string };
        Update: { role?: WorkspaceRole; status?: MembershipStatus; updated_at?: string };
        Relationships: [];
      };
      workspace_invites: {
        Row: { id: string; workspace_id: string; email: string; role: Exclude<WorkspaceRole, "admin">; token_hash: string; invited_by: string; expires_at: string; accepted_at: string | null; created_at: string };
        Insert: { id?: string; workspace_id: string; email: string; role?: Exclude<WorkspaceRole, "admin">; token_hash: string; invited_by: string; expires_at: string; accepted_at?: string | null; created_at?: string };
        Update: { role?: Exclude<WorkspaceRole, "admin">; expires_at?: string; accepted_at?: string | null };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      create_workspace: { Args: { p_name: string; p_slug: string; p_email_domain?: string | null }; Returns: string };
      accept_workspace_invite: { Args: { p_token_hash: string }; Returns: string };
      is_workspace_member: { Args: { target_workspace_id: string }; Returns: boolean };
      has_workspace_role: { Args: { target_workspace_id: string; allowed_roles: WorkspaceRole[] }; Returns: boolean };
      can_view_profile: { Args: { target_user_id: string }; Returns: boolean };
    };
    Enums: { workspace_role: WorkspaceRole; membership_status: MembershipStatus };
    CompositeTypes: Record<string, never>;
  };
}
