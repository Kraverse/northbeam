# Northbeam — Decision Log

This file records accepted and proposed product/technical decisions. Update it when a decision is made. Never silently turn a proposal into an approved choice.

## Status legend

- **Accepted:** Owner-approved and binding unless explicitly revisited.
- **Proposed:** Recommended but awaiting owner approval.
- **Open:** Not yet decided.
- **Superseded:** Replaced by a later decision; retain the history.

## Product decisions

### P-001 — Product name
- **Status:** Accepted
- **Decision:** The product is named Northbeam.
- **Context:** The initial Helpdesk AI project was renamed to Northbeam.

### P-002 — Initial user roles
- **Status:** Accepted
- **Decision:** The initial product has three primary roles: Employee, IT Support Staff, and Company Admin.
- **Context:** The seven supplied UI references show these role-specific experiences.

### P-003 — Seeded knowledge; defer document-management UI
- **Status:** Accepted
- **Decision:** The initial MVP includes knowledge-grounded AI answers and citations using seeded knowledge records. Full document upload and document-management screens are deferred.
- **Context:** Keep the first product scope focused on the employee support and IT operations workflows.
- **Consequences:** See P-009 for how the prototype applies this.

### P-004 — Synthetic demo workspace
- **Status:** Accepted
- **Decision:** All initial demo companies, people, tickets, incidents, conversations, activity, charts, and metrics are fictional synthetic data. The product must clearly label the demo workspace.
- **Context:** The values shown in the visual references are design/sample content, not real business records.
- **Consequences:** The prototype shows a persistent `DEMO WORKSPACE · SYNTHETIC DATA · SIMULATED ACTIONS` indicator on every role area. Alarming mock copy (a simulated incident and simulated banner text) and analytics values are labelled as demo or sample values (`c400951`).

### P-005 — Mock-only IT actions for the initial MVP
- **Status:** Accepted
- **Decision:** Device/VPN checks, password-reset flows, software install/access actions are simulated. No real employee systems are changed. State-changing simulations require explicit confirmation and applicable approval.
- **Context:** Demonstrate agentic workflows safely without production integrations.

### P-006 — Short development iterations and repository handoff
- **Status:** Accepted
- **Decision:** Work in small, testable iterations. The GitHub repository, especially `docs/PROJECT_STATE.md`, is the continuity source of truth across Claude/ChatGPT accounts.
- **Context:** Usage limits may require switching accounts or sessions; no previous conversation should be required to continue.

### P-007 — Free-tier-first infrastructure
- **Status:** Accepted
- **Decision:** Prefer free-tier services for the MVP, but verify current quotas, restrictions, terms, and upgrade triggers. No paid dependency without owner approval.
- **Context:** Cost discipline is important, but free tiers must not be described as unlimited or guaranteed 24/7.

### P-008 — Owner-directed prototype integration before architecture approval
- **Status:** Accepted (owner-directed exception to the architecture-approval gate in `docs/ARCHITECTURE.md` §9)
- **Decision:** The frontend UI prototype (Next.js App Router, mock data, no backend) is committed to branch `integration/m0-foundation`, created from GitHub `main`, so that GitHub holds the prototype. It is **not merged to `main`**. This decision does not approve any technology choice. T-001 through T-005 keep their status.
- **Context:** The prototype existed only in a local repository whose history is unrelated to GitHub `main` (no common ancestor). The owner required GitHub to be the single source of truth. Because histories are unrelated, no automatic merge was performed. The prototype was instead transferred into a separate worktree based on GitHub `main`, and the GitHub documentation was preserved.
- **Consequences:**
  - Framework and library choices visible in the prototype (Next.js 16, React 19, Tailwind 4, Radix-based primitives, Recharts) are implementation facts, not architecture decisions, and may be revisited in the architecture review.
  - Owner review is required before merging to `main`.
  - Architecture approval still gates any backend, authentication, database, AI, or simulated-adapter work.
  - No feature beyond the prototype is authorised by this decision.

### P-009 — Knowledge base is read-only in the MVP prototype
- **Status:** Accepted
- **Decision:** The knowledge base (staff) and documents (admin) screens are read-only lists of seeded demo records. Upload, re-index, and delete controls are removed from the MVP screens.
- **Context:** Applies P-003. Document management is deferred. Seeded records are the only knowledge source for the MVP.
- **Consequences:** Staff and admin cannot add knowledge in the MVP. Records are added by the developer seed process. The `DocumentsPanel` export was renamed `KnowledgeRecordsList` to reflect this.

## Technical decisions

### T-001 — Modular monolith for the MVP
- **Status:** Proposed
- **Decision:** Prefer a modular monolith with clear domain/application/infrastructure boundaries rather than microservices.
- **Reason:** Simpler deployment and operations for an initial solo-developer MVP while preserving replaceable service adapters.
- **Approval needed:** Owner review with the full stack recommendation.

### T-002 — Technology provider selection
- **Status:** Open
- **Decision:** Not yet selected. Evaluate the app framework, database, Google OAuth provider, LLM, embeddings/retrieval, hosting, and test stack in `docs/ARCHITECTURE.md`.
- **Rule:** Use current official vendor documentation for plan limits and data policies before final recommendation.
- **Note:** The prototype uses Next.js. This is not a selection under T-002 (see P-008).

### T-003 — Database and tenant enforcement
- **Status:** Open
- **Decision:** Select a managed relational database approach with explicit workspace ownership, server-side authorization, and a tested tenant-isolation strategy.
- **Rule:** Do not rely exclusively on frontend filtering or client-supplied workspace IDs.

### T-004 — Google identity and workspace onboarding
- **Status:** Open
- **Decision:** Google sign-in is the intended first authentication path, but provider choice, domain verification, invitation rules, account linking, and admin bootstrap need design.
- **Rule:** Do not assume any Google account can automatically create or join a company workspace.

### T-005 — AI provider, embedding model, and retrieval store
- **Status:** Open
- **Decision:** Use provider/model adapters and workspace-filtered retrieval. Select the first provider only after verifying current quotas, structured-output support, latency, privacy terms, and availability.

### T-006 — Cloudflare deployment adapter
- **Status:** Proposed
- **Decision:** Keep Next.js 16 unchanged and evaluate OpenNext for Cloudflare Workers as the leading adapter candidate. Do not migrate to vinext at this stage.
- **Evidence:** PR #4 compatibility workflow (2026-12-25): OpenNext 1.21.2 completed a Worker bundle build; its build warned that Cache Components are not fully supported on Cloudflare. vinext reported 90% compatibility with partial support for Turbopack loader rules and Cache Components.
- **Reason:** OpenNext successfully builds the current app without replacing its framework, while vinext's reported partial areas overlap with current configuration. Neither static scan nor bundle build proves production runtime compatibility.
- **Consequences:** No adapter packages or Cloudflare resources are adopted yet. A non-production runtime proof-of-concept must test Cache Components, Partial Prefetching, request-time rendering, middleware, assets, and the existing Suspense workaround. Owner approval is required before deployment configuration or provisioning.

## Change record

Add future decisions with an ID, status, date, decision, context, consequences, and owner approval when applicable.

| Date | ID | Change |
|---|---|---|
| 2026-12-24 | P-008 | Recorded owner-directed prototype integration onto `integration/m0-foundation` (unmerged). |
| 2026-12-24 | P-009 | Knowledge base and documents made read-only in the prototype. |
| 2026-12-24 | P-004 | Consequences extended with demo labelling of alarming copy and sample analytics. |
| 2026-12-25 | T-006 | Recorded OpenNext as the proposed Cloudflare adapter candidate after PR #4 compatibility checks; no production decision or migration. |
