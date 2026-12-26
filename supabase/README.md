# Supabase setup — Northbeam

This directory contains the versioned database foundation. The migration is prepared but **not applied** because no Northbeam Supabase project exists yet. The only Supabase project currently visible in the connected account is Dhobixpert; it must not be reused.

## Required project

- Name: Northbeam
- Region: Mumbai, India (ap-south-1)
- Plan: Free tier, subject to the provider's current limits and pause policy
- Database: PostgreSQL 17

Create the project in the intended Supabase organization only after confirming that the quoted cost is zero. Do not upgrade the plan or enable paid add-ons without separate approval.

## Apply the migration

After the dedicated project is created and healthy:

1. Link the Supabase CLI to the new Northbeam project.
2. Apply migrations/202612260001_identity_and_tenant_foundation.sql.
3. Inspect the resulting tables, grants, triggers, functions and RLS policies.
4. Run cross-tenant positive and negative tests with two synthetic workspaces and synthetic identities.
5. Generate Database types from the live schema and reconcile them with src/lib/supabase/database.types.ts.

Do not apply this migration to Dhobixpert or any other existing project.

## Google OAuth is a separate credential step

Enable Google as a provider in Supabase Auth and configure the Google OAuth client ID/secret in the Supabase dashboard. Set the authorized redirect URI to the callback URL shown by the Northbeam Supabase project, then allow only the required Northbeam application URLs. Never commit the OAuth client secret, Supabase service-role key, or user tokens.

## Onboarding and membership model

- Google authentication proves identity; it does not grant workspace access.
- Workspace creation is performed by the create_workspace RPC. The creator receives the initial admin membership atomically.
- Existing users join through a single-use, expiring invite. The invite token is stored as a SHA-256 hash; acceptance checks the signed-in user's email.
- Email-domain matching alone never grants access. Domain is metadata for workspace administration, not an authorization rule.
- employee, staff, and admin are workspace-scoped roles. All tenant-owned tables added later must carry workspace_id and enforce RLS.

No production users or real company data should be imported during this milestone.
