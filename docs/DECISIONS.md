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

### P-004 — Synthetic demo workspace
- **Status:** Accepted
- **Decision:** All initial demo companies, people, tickets, incidents, conversations, activity, charts, and metrics are fictional synthetic data. The product must clearly label the demo workspace.
- **Context:** The values shown in the visual references are design/sample content, not real business records.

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

## Change record

Add future decisions with an ID, status, date, decision, context, consequences, and owner approval when applicable.
