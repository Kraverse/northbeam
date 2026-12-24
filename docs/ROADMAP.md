# Northbeam — Development Roadmap

**Last reviewed:** 2026-12-24  
**Overall status:** Milestone 0 — architecture approved; compatibility and engineering baseline are next. The frontend prototype is in GitHub `main`. No backend milestone exit criteria have been met.

Status labels:
- `[x]` completed and verified.
- `[~]` implemented in UI/prototype only, or partially implemented; not complete against end-to-end acceptance criteria.
- `[ ]` not started or still pending.

Delivery style: short, reviewable iterations. Complete one bounded iteration, verify it, update project state, and stop for owner review at each major gate.

## Milestone 0 — Repository and architecture foundation

- [x] Create public GitHub repository with `main` as default branch.
- [x] Add product specification, development instructions, architecture baseline, demo-data policy and roadmap.
- [x] Integrate the frontend prototype into GitHub and merge PR #1 into `main` (2026-12-24; merge commit `26276cf`).
- [x] Record the current prototype state and distinguish UI-only screens from working features.
- [x] Complete architecture review recommendation and record owner approval of T-001–T-007 in `docs/DECISIONS.md` (2026-12-24).
- [ ] Verify Cloudflare deployment compatibility against the existing Next.js routes and configuration; select vinext or OpenNext based on a reproducible spike.
- [ ] Establish formatting, lint, type-check, test and CI configuration. (25 lint warnings were previously recorded; no test suite or CI workflow is present.)
- [ ] Establish reproducible local setup and a safe environment-variable workflow.

**Exit criteria:** Compatibility path selected; reproducible local setup; quality checks/CI in place; no backend implementation starts before the baseline is ready.

## Milestone 1 — Application foundation and identity

- [~] Next.js App Router scaffold and role-aware UI shell exist.
- [~] Shared visual tokens and core UI primitives exist.
- [~] Google login and workspace onboarding screens exist visually only.
- [ ] Provision Supabase project in Mumbai only after owner confirms readiness; create migrations for workspaces, profiles, memberships and invitations.
- [ ] Implement Google OAuth and secure callback/session handling.
- [ ] Implement workspace owner bootstrap, invitation acceptance and membership lifecycle.
- [ ] Enforce role permissions and tenant isolation on the server and in database RLS.
- [~] Synthetic demo fixture data and a persistent demo indicator exist in the prototype; no seed pipeline or persisted store exists.
- [ ] Add tests for auth, membership, role denial and cross-tenant access.

**Exit criteria:** A signed-in user can enter only an authorized workspace and sees the correct role-specific application shell.

## Milestone 2 — Employee support journeys

- [~] Employee dashboard, ticket list/detail, ticket-create form, request list/detail and request-create form exist with mock data or local state.
- [~] Assistant conversation UI and scripted keyword responses exist.
- [ ] Persist ticket creation, updates, comments and request submission in Postgres.
- [ ] Implement validated ticket IDs and server-side state transitions.
- [ ] Seed curated knowledge records and chunks through a controlled seed process.
- [ ] Implement workspace-filtered hybrid retrieval using pgvector and full-text search.
- [ ] Generate verifiable source citations and an honest no-answer fallback.
- [ ] Implement employee ticket/request permission checks and end-to-end tests.

**Exit criteria:** Employee can ask a grounded question, create/track a ticket and submit a request with persisted data.

## Milestone 3 — AI triage and support intelligence

- [ ] Suggest ticket category and priority with rationale and calibrated confidence language.
- [ ] Retrieve similar tickets only from the active workspace.
- [ ] Surface potential duplicate tickets and incidents with explainable signals.
- [ ] Generate staff reply suggestions grounded in ticket context and permitted knowledge.
- [ ] Let staff edit/reject suggestions before sending.
- [ ] Create labelled synthetic evaluation datasets and repeatable evaluation tests.
- [ ] Record model, prompt version, latency and usage metadata.

**Exit criteria:** Staff can review useful AI suggestions while retaining final control; effectiveness claims are backed by evaluation.

## Milestone 4 — Safe agentic IT operations

- [ ] Define strict schemas and an allow-list for each tool/action.
- [ ] Implement mock device-status and VPN-status checks.
- [ ] Implement mock password-reset request workflow.
- [ ] Implement mock software access/installation request.
- [~] Confirmation and approval dialogs exist visually; no backend gate or execution exists.
- [ ] Enforce permissions and approval policy on the server.
- [ ] Record proposal, confirmation/cancellation, approval/rejection and execution outcome as audit events.
- [ ] Add idempotency and tests for unconfirmed, unauthorized, duplicate, approved, rejected and failed actions.

**Exit criteria:** A user can complete a fully simulated IT action with confirmation and complete audit history; no real system is mutated.

## Milestone 5 — IT support operations

- [~] Staff queue, filters, sorting, dashboard, incident views, ticket detail, reply editor and knowledge-list UI exist.
- [ ] Persist assignments, internal notes, public replies and valid ticket transitions.
- [ ] Implement duplicate review, false-positive handling and ticket-to-incident linking.
- [ ] Implement incident ownership, timeline, status and resolution history.
- [ ] Derive staff metrics from persisted records.
- [ ] Add tests for staff permissions, state transitions and incident relationships.

**Exit criteria:** IT staff can process a ticket from intake through resolution and manage related incidents with an auditable record.

## Milestone 6 — Admin, governance and notifications

- [~] Admin dashboard, people/settings, request/approval views, audit-log view, notifications and analytics screens exist as display/local-state prototype UI.
- [ ] Implement workspace member and role management.
- [ ] Persist approval decisions with reasons and enforce separation of requester/approver.
- [ ] Persist append-only audit events and expose authorized audit queries.
- [ ] Implement in-app notification records and read state.
- [ ] Derive analytics from persisted tenant-scoped records with documented calculations and time windows.
- [ ] Add tests for admin access, approval policy and audit coverage/immutability.

**Exit criteria:** Admin can govern workspace access and requests with a traceable audit history and trustworthy metrics.

## Milestone 7 — MVP hardening and demo

- [ ] Complete responsive and accessibility review of all core journeys.
- [ ] Pass unit, integration, browser, type, lint and production build checks.
- [ ] Complete security review: tenant isolation, permissions, OAuth, input validation, prompt/tool injection, rate limits, logging and secrets.
- [ ] Seed a coherent synthetic demo workspace and repeatable demonstration scenario.
- [ ] Document setup, environment, migration, deployment, limitations and demo script.
- [~] Demo labels and sample-data copy are present, but a final end-to-end review remains.
- [ ] Deploy the full-stack app to the approved host; do not use GitHub Pages as the application runtime.

**Exit criteria:** A reproducible, secure, tested end-to-end MVP demo with documented limitations.

## Deferred / post-MVP

- Full upload/document-management UI and broad document ingestion workflow.
- Real enterprise directory, endpoint, MDM, identity-provider and software deployment integrations.
- Advanced workflow builder and custom policy engine.
- Billing and subscription management.
- Native mobile applications.
- Advanced analytics, fine-tuning and enterprise multi-provider controls.

## Current next task

**Milestone 0, Iteration 1 — deployment compatibility and engineering baseline.**
1. Inspect the actual Next.js configuration, root layout, route handlers and package scripts.
2. Reproduce a clean install/build/lint in an isolated environment.
3. Run a bounded Cloudflare compatibility spike; choose vinext or OpenNext based on the actual blockers and generated output.
4. Add only the required quality tooling and CI after confirming compatibility; keep the current app working.
5. Do not provision paid infrastructure, create the Supabase project, add secrets, or deploy until the relevant owner gate is confirmed.
