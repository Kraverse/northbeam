import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const migration = await readFile(
  new URL("../../supabase/migrations/202612260001_identity_and_tenant_foundation.sql", import.meta.url),
  "utf8",
);

describe("identity migration security invariants", () => {
  it("enables RLS on every tenant and identity table", () => {
    for (const table of ["workspaces", "profiles", "memberships", "workspace_invites"]) {
      assert.ok(migration.includes("alter table public." + table + " enable row level security;"));
    }
  });

  it("creates workspaces only through the authenticated RPC", () => {
    assert.ok(migration.includes("create or replace function public.create_workspace"));
    assert.ok(!migration.includes("create policy workspaces_insert"));
    assert.ok(!migration.includes("grant insert on public.workspaces"));
  });

  it("requires active membership for tenant reads and role checks", () => {
    assert.ok(migration.includes("m.status = 'active'"));
    assert.ok(migration.includes("public.is_workspace_member(id)"));
    assert.ok(migration.includes("public.has_workspace_role(workspace_id"));
  });

  it("binds invite acceptance to the authenticated user's email and a live token", () => {
    assert.ok(migration.includes("i.email = actor_email"));
    assert.ok(migration.includes("i.expires_at > now()"));
    assert.ok(migration.includes("i.accepted_at is null"));
  });

  it("defines each table, policy and helper exactly once", () => {
    assert.equal((migration.match(/create table public\\./g) || []).length, 4);
    assert.equal((migration.match(/create policy /g) || []).length, 9);
    assert.equal((migration.match(/create or replace function public\\./g) || []).length, 7);
    assert.equal((migration.match(/as \\$\\$/g) || []).length, 7);
    assert.ok(migration.includes("token_hash ~ '^[a-f0-9]{64}
    for (const fn of ["create_workspace", "accept_workspace_invite"]) {
      assert.ok(migration.includes("revoke all on function public." + fn + "("));
      assert.ok(migration.includes("grant execute on function public." + fn + "("));
    }
  });
});
"));
  });

  it("revokes public execution and grants authenticated execution for privileged RPCs", () => {
    for (const fn of ["create_workspace", "accept_workspace_invite"]) {
      assert.ok(migration.includes("revoke all on function public." + fn + "("));
      assert.ok(migration.includes("grant execute on function public." + fn + "("));
    }
  });
});
