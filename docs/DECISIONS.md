# Northbeam — Decision Log

**Last reviewed:** 2026-12-24  
This file records accepted product decisions separately from proposed technical choices. A recommendation is not accepted until the owner explicitly approves it.

## Status legend

- **Accepted:** Owner-approved and binding unless explicitly revisited.
- **Proposed:** Recommended; waiting for owner approval.
- **Open:** No recommendation has been made or a material choice remains unresolved.
- **Superseded:** Replaced by a later decision; retain the history.

## Product decisions

### P-001 — Product name
- **Status:** Accepted
- **Decision:** The product is named Northbeam.
- **Context:** The initial Helpdesk AI project was renamed to Northbeam.

### P-002 — Initial user roles
- **Status:** Accepted
- **Decision:** The initial product has three primary roles: Employee, IT Support Staff, and Company Admin.
- **Context:** The product specification and role-based prototype reflect these three experiences.

### P-003 — Seeded knowledge; defer document-management UI
- **Status:** Accepted
- **Decision:** The initial MVP includes knowledge-grounded AI answers and citations using seeded knowledge records. Full document upload and document-management screens are deferred.
- **Context:** Keep the first product scope focused on employee support and IT operations workflows.
- **Consequences:** Knowledge records are developer-seeded for the MVP; staff/admin screens are read-only lists.

### P-004 — Synthetic demo workspace
- **Status:** Accepted
- **Decision:** All initial demo companies, people, tickets, incidents, conversations, activity, charts and metrics are fictional synthetic data. The product must clearly label the demo workspace.
- **Context:** Values shown in UI references are sample content, not live company records.
- **Consequences:** The prototype shows a persistent `DEMO WORKSPACE · SYNTHETIC DATA · SIMULATED ACTIONS` indicator. Sample analytics and alarming mock incident copy are labelled as demo/sample data.

### P-005 — Mock-only IT actions for the initial MVP
- **Status:** Accepted
- **Decision:** Device/VPN checks, password-reset flows and software install/access actions are simulated. No real employee systems are changed. State-changing simulations require explicit confirmation and applicable approval.
- **Context:** Demonstrate agentic workflows safely without production integrations.

### P-006 — Short development iterations and repository handoff
- **Status:** Accepted
- **Decision:** Work in small, testable iterations. GitHub, especially `docs/PROJECT_STATE.md`, is the continuity source of truth across sessions.
- **Context:** Each iteration must leave a verifiable handoff and stop for owner review at major gates.

### P-007 — Free-tier-first infrastructure
- **Status:** Accepted
- **Decision:** Prefer free-tier services for development and the MVP demonstration, but verify current quotas, restrictions, terms and upgrade triggers. No paid dependency without owner approval.
- **Context:** Cost discipline matters; free tiers must not be described as unlimited or guaranteed 24/7.

### P-008 — Owner-directed frontend prototype integration
- **Status:** Accepted
- **Decision:** The frontend prototype was integrated into GitHub and merged into `main` through PR #1 on 2026-12-24 (merge commit `26276cf8a38369f4aa6feab2844b8087f074200e`).
- **Context:** The prototype began in a local repository with unrelated history. It was transferred onto a branch based on GitHub `main`, then merged through a normal pull request.
- **Consequences:**
  - The current GitHub `main` contains the UI prototype and docs.
  - Next.js 16, React 19, Tailwind 4, Radix-based primitives and Recharts are implementation facts; retaining Next.js App Router is also accepted under T-002.
  - This integration did not approve a backend, database, authentication provider, AI provider or hosting provider.

### P-009 — Knowledge base is read-only in the MVP prototype
- **Status:** Accepted
- **Decision:** The staff knowledge-base and admin documents screens are read-only lists of seeded demo records. Upload, re-index and delete controls are removed from the MVP screens.
- **Context:** Applies P-003. Full document management is deferred.
- **Consequences:** Records are added through a controlled developer seed process.

## Technical decisions

### T-001 — Modular monolith
- **Status:** Accepted (owner approval: 2026-12-24)
- **Decision:** Use one TypeScript application with clear domain/application/infrastructure boundaries. Do not create separate microservices or a separate FastAPI service for the MVP.
- **Reason:** Smaller operating surface for a solo developer while keeping provider adapters replaceable.

### T-002 — Web framework and application hosting
- **Status:** Accepted (owner approval: 2026-12-24; compatibility gate remains)
- **Decision:** Retain the existing Next.js App Router + React + TypeScript application. Target Cloudflare Workers for server-side hosting.
- **Adapter gate:** PR #4 completed the compatibility spike. OpenNext 1.21.2 successfully built a Worker bundle for the current Next.js 16.5.3 app, but warned that Cache Components are not fully supported on Cloudflare. vinext reported 90% compatibility with partial support for ignored Turbopack loader rules and incomplete `cacheComponents`. Carry OpenNext as the leading candidate for a non-production runtime proof-of-concept; do not deploy until Cache Components, Partial Prefetching, request-time rendering, middleware, assets and the Suspense workaround are verified. Do not assume static export is suitable.
- **Reason:** GitHub Pages is static-only; Vercel Hobby terms limit use to personal/non-commercial projects; Render Free is not a production service and sleeps when idle.
- **Cost boundary:** Do not enable a paid Cloudflare plan or incur paid usage without a separate owner approval.

### T-003 — Database and tenant enforcement
- **Status:** Accepted (owner approval: 2026-12-24)
- **Decision:** Use Supabase-managed PostgreSQL in Mumbai (`ap-south-1`), with RLS on every tenant-owned table and pgvector for retrieval.
- **Reason:** Combines a relational database, Auth, RLS and vector search; Mumbai is an available region and suits the initial location context.
- **Trade-off:** Supabase Free currently has 500 MB database, 50k MAU, 5 GB egress and 1 GB file storage; low-activity Free projects can pause after a week and Free does not include automatic backups. Region cannot be changed in place.
- **Alternative considered:** Neon Free offers 1 GB storage and 100 compute-hours/project/month but requires a separately selected authentication service. Supabase is preferred for fewer moving parts.
- **Provisioning gate:** Do not create a project or select its region until the owner is ready to provision it; region choice is effectively permanent for that project.

### T-004 — Google identity and workspace onboarding
- **Status:** Accepted (owner approval: 2026-12-24)
- **Decision:** Use Supabase Auth with Google OAuth and the official Next.js SSR integration. Start with invitation-based workspace membership; authentication does not automatically grant workspace access. Store role in a membership table and enforce it server-side.
- **Reason:** Meets the Google sign-in requirement while keeping membership/role checks under application control.
- **Open implementation detail:** First-workspace owner bootstrap and verified-domain auto-join need an explicit design. Do not allow self-assigned admin roles or auto-join on an unverified email suffix.

### T-005 — Chat model, embeddings and retrieval
- **Status:** Accepted as initial evaluation candidates (owner approval: 2026-12-24)
- **Decision:** Evaluate Groq `openai/gpt-oss-120b` as the initial chat/tool-use model; use Cloudflare Workers AI `@cf/baai/bge-small-en-v1.5` for 384-dimensional English embeddings; store vectors in Supabase pgvector and combine them with Postgres full-text search.
- **Reason:** Groq documents tool use and structured JSON outputs for GPT-OSS; Cloudflare documents BGE-small as 384-dimensional, zero-data-retention and limited to 512 input tokens.
- **Trade-offs:** Groq free quotas are rate-limited and must be checked for the account. Groq says inference data is not retained by default but reliability/abuse logs may be retained up to 30 days unless ZDR is enabled; retained customer data is located in the US. Use synthetic data until data terms and cross-border requirements are reviewed.
- **Requirement:** Keep both chat and embedding providers behind interfaces; never let model output call tools without server-side validation, authorization and confirmation. Re-evaluate model quality, limits and data terms before any real customer data.

### T-006 — Testing and CI
- **Status:** Accepted (owner approval: 2026-12-24)
- **Decision:** Use Vitest for unit/domain tests, React Testing Library for component tests, Playwright for browser-level flows, and GitHub Actions for CI.
- **Required tests:** RLS/tenant isolation, role denial, ticket state transitions, AI citation grounding, approval policy, confirmation gates, idempotency and audit immutability.

### T-007 — Free-tier and production reliability boundary
- **Status:** Accepted (owner approval: 2026-12-24)
- **Decision:** Use Free tiers only for development and a synthetic-data demo. For a service that real customers rely on, budget at least Cloudflare Workers Paid (currently US$5/month minimum) plus Supabase Pro (currently from US$25/month), before model usage, taxes or add-ons.
- **Reason:** Cloudflare Workers Free has a 10 ms CPU limit per invocation; Supabase Free can pause after inactivity and does not include automatic backups.
- **Cost control:** No paid plan, paid usage, or recurring subscription is authorized by this architecture approval. Ask before upgrading or provisioning anything that incurs a charge.

## Change record

| Date | ID | Change |
|---|---|---|
| 2026-12-24 | P-008 | Corrected the prototype publication record after verifying PR #1 merged into `main`. |
| 2026-12-24 | T-001–T-007 | Architecture recommendations approved by owner to proceed, with compatibility, provisioning, data and cost gates recorded above. |
| 2026-12-25 | T-002 | Recorded PR #4 compatibility evidence: OpenNext Worker build passed with a Cache Components warning; vinext scan was 90% compatible with two partial areas. OpenNext is the leading runtime-test candidate, not a production-approved adapter. |

## Owner approval record

On 2026-12-24, the owner said: "ok lets continue with these" in direct response to the proposed architecture stack. This is recorded as approval of T-001 through T-007 as specified above. This approval authorizes implementation planning and compatibility work only. It does not authorize paid upgrades, external account provisioning, adding secrets, or production deployment. The Cloudflare adapter and first Supabase project provisioning remain explicit gates.
