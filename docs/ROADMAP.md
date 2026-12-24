# Northbeam — Development Roadmap

**Overall status:** Not started (documentation foundation only).  
**Delivery style:** Short, reviewable iterations. Complete one iteration, verify it, update project state, and stop for owner review before the next major task.

## Milestone 0 — Repository and architecture foundation

- [x] Create public GitHub repository with `main` default branch.
- [x] Add initial project documentation.
- [ ] Review product scope and architecture recommendation with owner.
- [ ] Approve technology decisions and document trade-offs.
- [ ] Establish local development, environment template, formatting, linting, type checking, tests, and CI approach.

**Exit criteria:** An approved architecture and a verified empty application scaffold with reproducible local setup.

## Milestone 1 — Application foundation and identity

- [ ] Create the app scaffold and shared design tokens matching the approved Northbeam references.
- [ ] Implement workspace, user, and membership data model.
- [ ] Implement Google sign-in and secure callback/session handling.
- [ ] Implement workspace onboarding and membership/domain authorization.
- [ ] Enforce role-based server authorization and tenant isolation.
- [ ] Add synthetic seed data and a persistent demo indicator.
- [ ] Add tests for auth, membership, role denial, and cross-tenant isolation.

**Exit criteria:** A user can sign in, enter only an authorized workspace, and see the correct role-specific shell.

## Milestone 2 — Employee support journeys

- [ ] Employee dashboard with real data from synthetic seed records.
- [ ] Ticket creation with validation and unique ticket IDs.
- [ ] Employee ticket list and ticket detail/status.
- [ ] Request submission and status display.
- [ ] Assistant conversation UI and seeded knowledge retrieval.
- [ ] Answers with verifiable citations and no-answer fallback.
- [ ] Tests for ticket and request permissions and end-to-end employee flow.

**Exit criteria:** Employee can ask a grounded question, create/track a ticket, and submit a request.

## Milestone 3 — AI triage and support intelligence

- [ ] Ticket category and priority suggestions.
- [ ] Confidence/rationale display with calibrated language.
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
- [ ] Add explicit confirmation and cancellation UI.
- [ ] Add approval gating for restricted actions.
- [ ] Record action lifecycle in audit events.
- [ ] Test unauthorized, unconfirmed, duplicate, approved, rejected, and failed actions.

**Exit criteria:** A user can complete a demonstrable simulated IT action with confirmation and full auditability; no real system is mutated.

## Milestone 5 — IT support operations

- [ ] Staff queue, filters, sorting, assignment, and status changes.
- [ ] Ticket detail with conversation and internal notes.
- [ ] Public reply workflow and suggested reply editor.
- [ ] Incident detail, lifecycle, and related-ticket links.
- [ ] Duplicate review, false-positive handling, and ticket-to-incident linking.
- [ ] Staff dashboard metrics derived from underlying records.
- [ ] Tests for staff permissions, ticket state transitions, and incident links.

**Exit criteria:** IT staff can process a ticket from intake through resolution and manage related incidents.

## Milestone 6 — Admin, governance, and notifications

- [ ] Admin dashboard and workspace people/roles management.
- [ ] Access/software approval queue and request detail.
- [ ] Approval/rejection with reason and simulated execution state.
- [ ] Audit log with filters and resource/actor drill-down.
- [ ] Notification center and notification read states.
- [ ] Analytics based on documented calculations and date windows.
- [ ] Tests for approvals, audit immutability/coverage, and admin access.

**Exit criteria:** Admin can govern requests and workspace activity with a traceable record.

## Milestone 7 — MVP hardening and demo

- [ ] Complete responsive and accessibility review of all core journeys.
- [ ] Run full unit, integration, browser, type, lint, and production build checks.
- [ ] Security review: tenant isolation, permissions, OAuth, input validation, prompt/tool injection, rate limits, and secret handling.
- [ ] Seed a coherent synthetic demo workspace and repeatable scenario.
- [ ] Document setup, environment configuration, deployment, limitations, and demo script.
- [ ] Verify no UI or copy falsely implies live production monitoring or real IT actions.

**Exit criteria:** A reproducible, testable demo of the core end-to-end MVP.

## Deferred / post-MVP

- Full document upload and document management UI.
- Real enterprise directory/device/MDM/identity integrations.
- Advanced workflow builder and custom policy engine.
- Billing and subscription management.
- Native mobile apps.
- Advanced analytics, model fine-tuning, and multi-provider enterprise controls.

## Iteration protocol

Every iteration must have a bounded objective, acceptance criteria, focused tests, a reviewed diff, a commit, and an updated `docs/PROJECT_STATE.md`. Do not start the next milestone automatically.
