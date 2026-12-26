# Northbeam — Architecture Recommendation

**Review date:** 2026-12-25  
**Status:** T-001 through T-007 were approved by the owner on 2026-12-24, subject to the implementation, data, compatibility, provisioning and cost gates recorded below. The Cloudflare adapter is not yet runtime-verified.  
**Scope:** MVP architecture for one developer, synthetic-data demo first, with a safe path to a multi-tenant SaaS. This is an architecture review only; no application code or provider account has been configured.

## 1. Recommendation at a glance

| Area | Recommendation | Decision status |
|---|---|---|
| Application shape | TypeScript modular monolith; keep the existing Next.js App Router UI | Accepted (T-001/T-002) |
| Hosting | Cloudflare Workers; OpenNext local runtime smoke verified with Cache Components and Partial Prefetching disabled | Accepted target; production deployment gate remains open |
| Database | Supabase-managed PostgreSQL, primary region Mumbai (`ap-south-1`) | Accepted; provisioning gate remains (T-003) |
| Authentication | Supabase Auth with Google OAuth; invite-first workspace membership | Accepted (T-004) |
| Tenant security | PostgreSQL Row Level Security (RLS), server-side role checks, and tenant-isolation tests | Accepted (T-003/T-004) |
| Retrieval | Supabase Postgres + `pgvector` + PostgreSQL full-text search | Accepted approach (T-003/T-005) |
| Embeddings | Cloudflare Workers AI `@cf/baai/bge-small-en-v1.5` (384 dimensions) | Accepted evaluation candidate (T-005) |
| Chat / tool proposal model | Groq `openai/gpt-oss-120b` as the first evaluation candidate, behind a provider adapter | Accepted evaluation candidate (T-005) |
| IT actions | Allow-listed deterministic mock adapters only; no real account/device mutations | Accepted product constraint; implementation not started |
| Tests / CI | Vitest, React Testing Library, Playwright, GitHub Actions | Accepted (T-006) |
| File management | Seed knowledge records in MVP; defer upload/document-management UI | Accepted product constraint |

**Why this combination:** Supabase provides Postgres, Google social authentication, RLS and pgvector in one managed service. Cloudflare Workers can run server-side application code and offers a low entry cost. Groq already exposes a tool-capable GPT-OSS model with JSON-schema output. Cloudflare's BGE-small model is small, English-oriented, 384-dimensional and documented as zero-data-retention. Keeping each external service behind an adapter avoids hard-coding one AI vendor into the product.

This is a cost-conscious development stack, not a promise of free, unlimited or production-grade 24/7 service.

## 2. Proposed application architecture

Use a **modular monolith**, not microservices. Keep one application and one deployment, but separate domain logic from provider-specific code.

Suggested logical boundaries (not a mandate to reorganize the current UI immediately):

- `src/modules/tickets`: ticket creation, transitions, comments and assignment.
- `src/modules/requests`: access/software requests and approval state machine.
- `src/modules/incidents`: incident records, candidate matching and staff review.
- `src/modules/assistant`: conversation orchestration, retrieval, citations and tool proposals.
- `src/modules/identity`: workspace membership, roles and permissions.
- `src/modules/audit`: append-only event writing and audit queries.
- `src/server`: server-only use cases, authorization and validation.
- `src/lib/providers`: Supabase, LLM, embedding and notification adapters.
- `supabase/migrations`: versioned SQL migrations and policies.
- `supabase/seed`: synthetic demo workspace and knowledge fixtures.
- `tests`: unit, integration, tenant-isolation and browser journeys.

Keep model calls and privileged database operations out of client components. Use Next.js Route Handlers / Server Actions as thin transport boundaries. Put validation, permissions and business rules in server-side use cases. Avoid a separate FastAPI service in the MVP; it adds another deployment and another authentication boundary without a current need.

### Request and data flow

```mermaid
flowchart TD
  U[Employee / IT Staff / Admin browser] --> APP[Next.js App Router on Cloudflare Workers]
  APP --> AUTH[Supabase Auth - Google OAuth]
  APP --> DB[(Supabase Postgres + RLS)]
  DB --> VEC[pgvector + full-text search]
  APP --> EMB[Cloudflare Workers AI - BGE Small]
  APP --> LLM[Groq - GPT-OSS]
  APP --> TOOLS[Allow-listed mock IT adapters]
  TOOLS --> AUDIT[(Append-only audit events)]
  APP --> AUDIT
```

1. The request arrives with the signed-in Supabase session.
2. The server resolves the user's active workspace and membership; it does not trust a workspace ID supplied by the browser.
3. Supabase RLS is applied to all tenant-owned reads and writes.
4. For an assistant response, the application retrieves only knowledge chunks that the user is allowed to see, then sends the bounded context to the LLM.
5. The application verifies the response and any proposed tool call against a strict schema. The model never gets direct database credentials or arbitrary tool access.
6. A state-changing action requires a visible preview, explicit confirmation and, when policy requires it, an approval.
7. The mock adapter returns a deterministic simulated result. The application records the request, confirmation, decision and outcome in the audit log.

## 3. Hosting evaluation

### Preferred target: Cloudflare Workers

Cloudflare's Workers Free plan currently includes 100,000 requests/day but only **10 ms CPU time per invocation**. Static asset requests are free, but server-rendered requests execute Worker code. The Workers Paid plan starts at **US$5/month** and currently includes 10 million requests/month plus 30 million CPU milliseconds; additional usage is metered. [1]

Cloudflare's current Next.js documentation recommends **vinext** as the default path for new Next.js-on-Workers projects. Its OpenNext guide documents support for most Next.js features and is relevant when maintaining an existing Next.js application. [2]

**Compatibility evidence (2026-12-25–26):** PR #4 completed the OpenNext bundle build and vinext scan (90% compatible: 8 supported, 2 partial, 0 issues). The first local Worker smoke test failed with Cache Components enabled because the Workers runtime cancelled a hung request while Next.js warned about `setTimeout()` behavior. A diagnostic build with Cache Components and Partial Prefetching disabled, and the root-layout `instant` export removed, served `/login` and all three role dashboards with HTTP 200. The app now uses that verified configuration. The full results are recorded in §13 and the latest runtime update below.

**Updated recommendation:** retain Next.js 16 and OpenNext. The local Worker smoke test passes with Cache Components and Partial Prefetching disabled; keep both disabled until Cloudflare runtime support is verified. Do not migrate to vinext yet because its reported partial areas overlap with the current app configuration. The local smoke test is not production deployment approval or a production-scale test. Do not use `output: "export"` as a workaround for a full-stack app.

The root-layout `export const instant = false` workaround was removed after the local Worker diagnostic showed that the app builds and serves routes without it when Cache Components are disabled. The UI prototype has not been deployed to Workers.

### Hosting alternatives

| Option | Current constraint | Assessment |
|---|---|---|
| GitHub Pages | Static files only; no Next.js server runtime or application backend | Not suitable for the SaaS application |
| Vercel Hobby | Terms restrict Hobby use to personal or non-commercial projects | Do not use Hobby for a commercial SaaS [3] |
| Render Free | Free web services sleep after 15 minutes idle; Render says free instances are for testing/hobby and not production | Preview only, not the recommended 24/7 target [4] |
| Cloudflare Workers | Free tier has tight CPU limits; Paid starts at US$5/month | Best low-cost full-stack target, subject to compatibility tests [1][2] |

**Cost trigger:** expect at least the Workers Paid minimum when real server-rendered traffic needs more than the Free CPU allowance. A free plan is suitable for experiments and a synthetic demo, not an uptime commitment.

## 4. Database, authentication and region

### Preferred: Supabase

The current Supabase Free plan includes a 500 MB database, 50,000 monthly active users, 5 GB uncached egress, 5 GB cached egress and 1 GB file storage. Free projects may pause after one week of low activity, and Free does not include automatic backups. The Pro plan currently starts at US$25/month and includes daily backups retained for seven days. [5]

Choose the **Mumbai (`ap-south-1`)** region when creating the project because it is available and close to the initial development/user context. Supabase states that a project's region cannot be changed in place; moving later requires migration to a new project. Region selection controls primary data location but is not, by itself, a compliance certification. [6]

Use Supabase for:
- PostgreSQL transactional data.
- Supabase Auth and Google OAuth.
- RLS policies for workspace isolation.
- `pgvector` for embeddings and similarity search.
- Supabase Storage only if/when attachments are brought into scope.

Use the official `@supabase/ssr` integration for cookie-based Next.js sessions. Use Supabase's Google sign-in flow and configure the Google OAuth client, callback URL and allowed redirect URLs. [7][8]

### Database alternative: Neon

Neon's current Free plan provides 1 GB Postgres storage per project, 100 compute-hours per project/month, 5 GB public network transfer and automatic scale-to-zero after five minutes idle. It is a credible Postgres alternative, but it would require a separate authentication choice and more integration work. Supabase is preferred because database, Google Auth, RLS and pgvector are one coherent MVP platform. [9]

### Workspace onboarding recommendation

- A user authenticates through Google, but authentication alone does **not** grant access to a workspace.
- A workspace owner creates the workspace and invites members by email.
- The invite must be bound to the intended email, expire, and be single-use.
- Store the authoritative role in `workspace_memberships`; do not trust a role sent by the client.
- Do not automatically join users solely because their email suffix matches a typed domain. Add verified-domain auto-join only after domain ownership verification is designed and tested.
- Admin bootstrap must be explicit (first owner/invitation flow), not an open self-assigned admin role.

## 5. AI, embeddings and retrieval

### Chat model: Groq GPT-OSS candidate

Use Groq's `openai/gpt-oss-120b` as the first candidate for evaluation, not as an unconditional product dependency. Groq documents tool use and JSON Schema / JSON object mode for this model. Its model page currently lists US$0.33 per million input tokens and US$0.71 per million output tokens. The displayed Free-plan rate-limit row is 10 requests/minute, 100 requests/day, 8,000 tokens/minute and 200,000 tokens/day; the exact limits for this organization must be checked in the account dashboard and can vary. [10][11]

Groq says inference inputs and outputs are not retained by default, but may be temporarily logged for reliability or abuse monitoring for up to 30 days. Zero Data Retention is available in Data Controls. Its documentation identifies the United States as the location for retained customer data. [12]

**Data rule:** use synthetic data during the free-tier evaluation. Before sending real company tickets, identity data or internal documents to any model provider, review the provider's current data terms, DPA, retention settings and cross-border requirements. Never send passwords, access tokens, secrets or full sensitive attachments to the model.

### Embeddings: Cloudflare Workers AI BGE-small

Use `@cf/baai/bge-small-en-v1.5` as the initial embedding candidate. Cloudflare documents 384 output dimensions, a maximum input of 512 tokens, zero data retention and a listed price of US$0.0202 per million input tokens. Workers AI currently has a 10,000-Neuron daily free allocation; exceeding it requires Workers Paid and metered usage. [13][14]

Keep chunks comfortably below the 512-token model limit (for example, a target of roughly 400–450 tokens with a small overlap) and persist the embedding model ID and dimensions with each indexed chunk. Re-embedding is required if the model or dimensions change.

### Retrieval design

- Store curated MVP knowledge in `knowledge_documents` and `knowledge_chunks`.
- Store a 384-dimensional vector in each chunk, plus document title, section, source identifier, version, workspace ID and visibility.
- Use `pgvector` for vector similarity and PostgreSQL full-text search for keyword matching; combine/rerank results in a server-side retrieval function.
- Filter by authenticated workspace and document permissions **before** context reaches the model.
- Generate citations only from retrieved chunk records. Return the document title and section/snippet that actually support the answer.
- If the retrieved context is insufficient, say so and offer ticket creation; never invent policy or citations.
- Evaluate Recall@k / citation support on a small labelled synthetic knowledge set before making quality claims.

Supabase documents pgvector as its Postgres vector extension and documents vector search via SQL/RPC functions. [15]

### Provider abstraction

Define server-side interfaces such as `ChatModel.generate()` and `EmbeddingModel.embed()`. The rest of the app must not depend on Groq- or Cloudflare-specific SDK types. Record provider/model, prompt version, token usage, latency and estimated cost in `ai_usage` without storing secrets or unnecessary raw prompt content.

## 6. Data model proposal

All tenant-owned records must have a non-null `workspace_id`. Use foreign keys and indexes that prevent records from different workspaces being linked accidentally.

| Table | Purpose / key fields |
|---|---|
| `workspaces` | Tenant/workspace identity and settings |
| `profiles` | User profile keyed to Supabase Auth user |
| `workspace_memberships` | `workspace_id`, `user_id`, role, status; authorization source of truth |
| `workspace_invitations` | Bound email, token hash, role, expiry, accepted/revoked timestamps |
| `tickets` | Requester, assignee, category, priority, status and timestamps |
| `ticket_comments` | Public replies and internal notes with visibility |
| `ticket_events` | Append-only lifecycle and assignment changes |
| `incidents`, `incident_tickets` | Incident lifecycle and reviewed ticket links |
| `knowledge_documents`, `knowledge_chunks` | Seeded knowledge metadata, text, section and vector |
| `assistant_conversations`, `assistant_messages` | Workspace/user-scoped conversation history |
| `ai_suggestions` | Triage, similar-ticket and reply proposals; model/prompt version and review outcome |
| `catalogue_items` | Allow-listed software/resources and approval requirements |
| `access_requests`, `approvals` | Request state, approver, decision, reason and timestamps |
| `simulated_actions` | Action proposal, confirmation, mock execution result and idempotency key |
| `audit_events` | Append-only actor/action/target/outcome record |
| `notifications` | In-app notification delivery and read state |
| `ai_usage` | Model, tokens, latency, estimated cost and feature |

Use composite uniqueness/foreign-key patterns where needed so a ticket, request, incident or knowledge reference cannot point to a different tenant's row. Keep an immutable event history for important transitions; do not rely only on a mutable `status` column.

## 7. Authorization and AI safety

1. Every tenant table has RLS enabled and policies based on `auth.uid()` plus an active membership lookup. Supabase warns against permissive `auth.uid() IS NULL OR ...` policy branches because they can expose rows to anonymous requests. [16]
2. Use the cookie-bound user client for normal requests so database RLS sees the signed-in user's identity.
3. Do not put a Supabase service-role key in browser code. If a privileged server-only operation genuinely needs it, keep it isolated, apply explicit authorization first and test its access path.
4. Role checks happen server-side on every command; hiding a button is not authorization.
5. The LLM proposes structured intent; application code validates it against an allow-list, checks actor permissions and policy, and only then presents a confirmation.
6. Never let the model decide its own authorization, bypass an approval, or call arbitrary URLs/commands.
7. Require confirmation for state-changing mock actions; require a separate authorized approver when policy says so.
8. Write append-only audit events for proposal, confirmation/cancellation, approval/rejection, execution result and failure. Use idempotency to avoid duplicate execution.
9. Treat ticket text and retrieved knowledge as untrusted prompt input. Defend against prompt injection and data exfiltration; include only the minimum authorized context.
10. Add tests for anonymous denial, role denial, cross-tenant reads/writes, approval bypass, duplicate submissions, audit immutability and source-citation grounding.

## 8. MVP delivery sequence

1. **Architecture approval:** completed on 2026-12-24 for T-001 through T-007, with the gates in `docs/DECISIONS.md`.
2. **Compatibility and quality baseline:** baseline typecheck/lint/build CI is in place (PR #3); OpenNext bundle and vinext scan completed (PR #4). Remaining work: runtime proof-of-concept on Workers before deployment, investigate the Cache Components warning and root-layout prerender workaround, resolve lint warnings, and add Vitest/React Testing Library/Playwright coverage.
3. **Identity and tenant foundation:** Supabase migrations, Google OAuth, workspace/invite flow, membership and RLS tests.
4. **Real employee support:** persistent tickets/requests, seeded knowledge, RAG answer/citations and a no-answer fallback.
5. **Staff and AI assistance:** queue transitions, AI triage, similar/duplicate candidates and editable reply suggestions.
6. **Safe agentic workflows:** mock tool adapters, explicit confirmation, approvals, idempotency and audit trail.
7. **Admin and hardening:** admin actions, notifications, derived analytics, accessibility/responsive review, security review and repeatable demo.

Document upload UI, real device/account integrations, billing and advanced workflow builder remain deferred as specified by the product decisions.

## 9. Cost, reliability and upgrade triggers

| Component | Development / demo allowance | Upgrade trigger |
|---|---|---|
| Cloudflare Workers | Free: 100,000 requests/day; 10 ms CPU/invocation | SSR exceeds CPU allowance, traffic exceeds free quota or reliable production service is needed; Paid starts at US$5/month [1] |
| Supabase | Free: 500 MB DB, 50k MAU, 5 GB egress, 1 GB storage; pauses after one week of low activity | Real users rely on service, automatic backups/continuous availability needed, or quotas exceeded; Pro starts at US$25/month [5] |
| Groq | Free rate limits vary by model/account; GPT-OSS 120B currently shows 100 requests/day | Higher concurrency/volume or a paid data/contract requirement; usage billed by tokens [10][11] |
| Workers AI embeddings | 10,000 Neurons/day free allocation | More embedding volume; metered usage after moving to Workers Paid [14] |

For a dependable public production service, plan for at least the Cloudflare Workers Paid minimum and Supabase Pro (currently about **US$30/month combined before AI usage, taxes and any add-ons**). This is a planning floor, not a quote or a guarantee of a complete production bill. Supabase Free projects may pause and have no automatic backups; do not market a Free-tier deployment as 24/7. [5]

## 10. Environment variable and secret names

Names only; no values belong in Git. Final names must be aligned with the selected deployment adapter and Supabase key format during implementation.

- `NEXT_PUBLIC_SUPABASE_URL` — public project URL.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — public/publishable client key.
- `SUPABASE_SERVICE_ROLE_KEY` — highly privileged, server-only; avoid in normal user request flows.
- `GROQ_API_KEY` — server-only model credential.
- `NEXT_PUBLIC_APP_URL` — public canonical app URL / OAuth redirect construction.
- `DEMO_MODE` — explicit synthetic-demo mode flag.
- Cloudflare `AI` — Workers AI binding, configured in Wrangler rather than exposed as a client secret.

Google OAuth client credentials should be configured in the Supabase Auth provider settings and Google Cloud Console callback/redirect settings; never expose the OAuth client secret to the browser. Do not commit populated `.env` files.

## 11. Approved decisions and remaining gates

The owner approved T-001 through T-007 on 2026-12-24 (see the owner approval record in `docs/DECISIONS.md`). These decisions authorize implementation planning and work within the stated gates; they do not authorize paid upgrades, provider provisioning, secrets, or production deployment.

Remaining explicit gates:
- **Cloudflare adapter:** OpenNext is the leading candidate, but runtime behavior for Cache Components, Partial Prefetching, request-time rendering, middleware, static assets and the root-layout Suspense workaround must be verified in a non-production preview before deployment.
- **Supabase provisioning:** do not create the project or lock the Mumbai region until the owner is ready to provision it.
- **AI data policy:** use synthetic data only until provider data terms, retention settings and cross-border requirements are reviewed for any real company data.
- **Cost:** no paid plan, paid usage or recurring subscription without separate owner approval.

## 12. Official sources checked on 2026-12-24

1. [Cloudflare Workers pricing and usage allowances](https://developers.cloudflare.com/workers/platform/pricing/) and [Workers limits](https://developers.cloudflare.com/workers/platform/limits/).
2. [Cloudflare Next.js on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) and [OpenNext adapter compatibility](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/).
3. [Vercel Terms of Service — Hobby plan](https://vercel.com/legal/terms).
4. [Render free services and limitations](https://render.com/docs/free).
5. [Supabase pricing](https://supabase.com/pricing), [free project pausing](https://supabase.com/docs/guides/platform/free-project-pausing).
6. [Supabase regions and data residency](https://supabase.com/docs/guides/platform/regions).
7. [Supabase Google sign-in](https://supabase.com/docs/guides/auth/social-login/auth-google).
8. [Supabase SSR client for Next.js](https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs&queryGroups=framework&router=app).
9. [Neon plan limits](https://neon.com/docs/introduction/plans).
10. [Groq GPT-OSS 120B model and pricing](https://console.groq.com/docs/model/openai/gpt-oss-120b).
11. [Groq rate limits](https://console.groq.com/docs/rate-limits).
12. [Groq data retention and controls](https://console.groq.com/docs/your-data).
13. [Cloudflare BGE-small model](https://developers.cloudflare.com/workers-ai/models/bge-small-en-v1.5/).
14. [Cloudflare Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/).
15. [Supabase pgvector](https://supabase.com/docs/guides/database/extensions/pgvector).
16. [Supabase Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).

Provider plans, model availability and terms can change. Re-check official pages immediately before provisioning or launch.


## 13. Cloudflare adapter compatibility results (2026-12-25)

Source: merged PR #4 — https://github.com/Kraverse/northbeam/pull/4. These were isolated CI checks; no app dependencies, configuration, Cloudflare account or deployment were changed.

### OpenNext Cloudflare build

- `@opennextjs/cloudflare` 1.21.2 successfully built a Worker bundle for Next.js 16.5.3.
- Next.js compiled, TypeScript passed, and all 29 routes were generated.
- Cache Components and Partial Prefetching were enabled in the build; three dynamic routes were emitted as partial-prerendered routes.
- OpenNext emitted a warning: **Cache Components are not fully supported on Cloudflare yet.** Runtime cache/revalidation behavior is therefore not proven by this build.

### vinext compatibility scan

- Result: **90% compatible** (8 supported, 2 partial, 0 issues).
- Supported: `next/link`, `next/navigation`, Tailwind CSS, lucide-react, Radix Dialog, App Router, 26 pages and 4 layouts.
- Partial: Turbopack loader rules are ignored; `cacheComponents` support is experimental and incomplete.
- The scan is static analysis, not a migration or runtime test. `vinext init` was not run.

### Decision

Retain Next.js and use OpenNext as the leading candidate for a bounded runtime proof-of-concept. Do not adopt vinext or deploy until the runtime gates above pass. The isolated adapter install reported 4 moderate advisories in its temporary dependency tree; the normal repository `npm ci` reported 0 vulnerabilities. Review those advisories before adding adapter dependencies to the app manifest. No adapter package or lockfile change has been committed.


## 14. Local Worker runtime verification (2026-12-26)

- The compatibility workflow builds the current Next.js app with OpenNext and starts Wrangler locally; no Cloudflare account, secret, deployment or billable resource is used.
- With `cacheComponents: true`, the local Worker returned HTTP 500 for `/login`. Logs showed the Workers runtime cancelling the request as hung, alongside Next.js' warning about Cache Components and `setTimeout()` behavior.
- A diagnostic run with `cacheComponents: false`, `partialPrefetching: false`, and the root-layout `instant` export removed passed. The actual app configuration was updated to match this tested setup.
- The latest workflow then passed its local Worker smoke test for `/login`, `/employee/dashboard`, `/staff/dashboard`, and `/admin/dashboard` (all HTTP 200). This verifies basic request-time runtime behavior only; it does not verify production caching/revalidation, scale, secrets, or deployment.
- Keep Cache Components and Partial Prefetching disabled until a future adapter/runtime version passes the same smoke test with those features enabled.
