# Northbeam — Development Roadmap

**Overall status (2026-12-26):** Milestones 0 and 1 remain in progress. PRs #3–#6 are merged; PR #7 adds unit tests and the unapplied identity/RLS migration. CI passes. OpenNext local Worker smoke tests now pass for login and all three role dashboards with Cache Components and Partial Prefetching disabled. React Testing Library, Playwright, live Supabase, Google OAuth and app session wiring remain incomplete.
**Delivery style:** Short, reviewable iterations. Complete one iteration, verify it, update project state, and stop for owner review before the next major task.

Status labels used below: `[x]` verified, `[~]` implemented in the prototype UI only (mock data, not verified against the milestone's acceptance criteria), `[ ]` not started.

## Milestone 0 — Repository and architecture foundation

- [x] Create public GitHub repository with `main` default branch.
- [x] Add initial project documentation (`e146625`, `f45ae2f` on `origin/main`).
- [x] Publish the frontend prototype to the GitHub default branch through the repository's owner-directed integration work; the UI remains a mock-data prototype, not a completed product.
- [x] Add GitHub Actions baseline CI (PR #3): clean install, TypeScript, ESLint, and production build all passed.
- [x] Run Cloudflare adapter compatibility spike (PR #4): OpenNext Worker bundle build passed with a Cache Components support warning; vinext scan reported 90% compatibility with two partial areas. Findings and a Proposed recommendation are recorded in `docs/ARCHITECTURE.md` and `docs/DECISIONS.md`.
- [x] Complete architecture recommendation and owner approval: T-001 through T-007 accepted on 2026-12-24; see `docs/DECISIONS.md`.
- [x] Establish baseline GitHub Actions CI for typecheck, lint and production build (PR #3).
- [x] Run adapter compatibility spike (PR #4): OpenNext build passed with Cache Components warning; vinext scan 90% compatible with two partial areas. OpenNext is the leading runtime-test candidate, not yet approved for production deployment.
- [~] Add initial Node-native unit tests for shared formatting utilities and identity-migration security invariants; CI runs them. Vitest/React Testing Library component coverage and Playwright browser smoke tests remain pending.
- [x] Remove the obsolete root-layout `instant` workaround. Disable Cache Components and Partial Prefetching for the verified Worker baseline. Remove the 25 unused-import/variable lint warnings. Track the remaining ESLint 10 vs plugin peer-range warning.
- [x] Run a non-production local OpenNext Worker smoke test: `/login`, `/employee/dashboard`, `/staff/dashboard` and `/admin/dashboard` returned HTTP 200. This is a local runtime check, not a production deployment or uptime proof.

**Exit criteria:** An approved architecture and a verified empty application scaffold with reproducible local setup.

## Milestone 1 — Application foundation and identity

- [~] Create the app scaffold and shared design tokens matching the approved Northbeam references. (Prototype scaffold and tokens exist; not yet approved as the foundation.)
- [~] Define workspace, profile, membership, invite and role schema in a versioned Supabase migration with RLS policies and security-definer onboarding RPCs. Migration is reviewed in code but not applied to a live project.
- [ ] Implement Google sign-in and secure callback/session handling. Supabase Auth is not connected to the Next.js app; Google OAuth credentials are not configured.
- [~] Define invite-first workspace creation and membership authorization in SQL. Next.js onboarding screens remain visual only; no domain-based auto-join is allowed.
- [~] Add initial RLS policies and role helper functions in the unapplied migration. Server-side route authorization and live cross-tenant policy tests remain pending.
- [~] Add synthetic seed data and a persistent demo indicator. Indicator implemented in the UI (`DEMO WORKSPACE · SYNTHETIC DATA · SIMULATED ACTIONS`). Seed data is hard-coded in `src/lib/mock-data.ts`, not a seed pipeline.
- [ ] Add tests for auth, membership, role denial, and cross-tenant isolation.

**Exit criteria:** A user can sign in, enter only an authorized workspace, and see the correct role-specific shell.

## Milestone 2 — Employee support journeys

- [~] Employee dashboard with real data from synthetic seed records. (Renders mock data; not derived from a store.)
- [~] Ticket creation with validation and unique ticket IDs. (Form exists; no persistence.)
- [~] Employee ticket list and ticket detail/status. (Mock data only.)
- [~] Request submission and status display. (Local state only.)
- [~] Assistant conversation UI and seeded knowledge retrieval. (Scripted keyword answers; no retrieval.)
- [ ] Answers with verifiable citations and no-answer fallback.
- [ ] Tests for ticket and request permissions and end-to-end employee flow.

**Exit criteria:** Employee can ask a grounded question, create/track a ticket, and submit a request.

## Milestone 3 — AI triage and support intelligence

- [ ] Ticket category and priority suggestions.
- [ ] Confidence/rationale display with calibrated language. (Mock confidence values are displayed; not calibrated.)
- [ ] Similar ticket retrieval limited to the current workspace.
- [ ] Duplicate candidate detection with evidence.
- [ ] Staff reply suggestions grounded in ticket context/knowledge.
- [ ] Evaluation dataset and repeatable tests for retrieval/triage behavior.

**Exit criteria:** Staff can review helpful AI suggestions while retaining final control.

## Milestone 4 — Safe agentic IT operations

- [ ] Define strict tool schemas and authorization boundary.
- [ ] Implement mock device status and VPN status checks.
- [ ] Implement mock password-reset workflow.
- [ ] Implement mock software access/installation request.
- [ ] Add explicit confirmation and cancellation UI. (Confirm dialogs exist visually; no server action.)
- [ ] Add approval gating for restricted actions.
- [ ] Record action lifecycle in audit events.
- [ ] Test unauthorized, unconfirmed, duplicate, approved, rejected, and failed actions.

**Exit criteria:** A user can complete a demonstrable simulated IT action with confirmation and full auditability; no real system is mutated.

## Milestone 5 — IT support operations

- [~] Staff queue, filters, sorting, assignment, and status changes. (Filters render; assignment and status are local state.)
- [~] Ticket detail with conversation and internal notes. (Display and local state.)
- [~] Public reply workflow and suggested reply editor. (Visual; no send.)
- [~] Incident detail, lifecycle, and related-ticket links. (Mock incidents labelled as demo incidents.)
- [ ] Duplicate review, false-positive handling, and ticket-to-incident linking.
- [~] Staff dashboard metrics. (Counts are computed from mock records; not persisted.)
- [ ] Tests for staff permissions, ticket state transitions, and incident links.

**Exit criteria:** IT staff can process a ticket from intake through resolution and manage related incidents.

## Milestone 6 — Admin, governance, and notifications

- [~] Admin dashboard and workspace people/roles management. (Display only.)
- [~] Access/software approval queue and request detail. (Approve and reject change local state only.)
- [~] Approval/rejection with reason and simulated execution state. (Copy says "simulated"; no execution or audit record.)
- [~] Audit log with filters and resource/actor drill-down. (Mock entries; not written by actions.)
- [~] Notification center and notification read states. (Display only.)
- [~] Analytics based on documented calculations and date windows. (Charts use hard-coded sample series, labelled as sample values.)
- [ ] Tests for approvals, audit immutability/coverage, and admin access.

**Exit criteria:** Admin can govern requests and workspace activity with a traceable record.

## Milestone 7 — MVP hardening and demo

- [ ] Complete responsive and accessibility review of all core journeys.
- [ ] Run full unit, integration, browser, type, lint, and production build checks.
- [ ] Security review: tenant isolation, permissions, OAuth, input validation, prompt/tool injection, rate limits, and secret handling.
- [ ] Seed a coherent synthetic demo workspace and repeatable scenario.
- [ ] Document setup, environment configuration, deployment, limitations, and demo script.
- [~] Verify no UI or copy falsely implies live production monitoring or real IT actions. (Alarming mock copy relabelled in the prototype; review still required.)

**Exit criteria:** A reproducible, testable demo of the core end-to-end MVP.

## Deferred / post-MVP

- Full document upload and document management UI. (Removed from the prototype's MVP screens in `c400951`; knowledge records are read-only.)
- Real enterprise directory/device/MDM/identity integrations.
- Advanced workflow builder and custom policy engine.
- Billing and subscription management.
- Native mobile apps.
- Advanced analytics, model fine-tuning, and multi-provider enterprise controls.

## Iteration protocol

Every iteration must have a bounded objective, acceptance criteria, focused tests, a reviewed diff, a commit, and an updated `docs/PROJECT_STATE.md`. Do not start the next milestone automatically.
