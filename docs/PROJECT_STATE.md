# Northbeam — Current Project State

> This file is the cross-account handoff source of truth. Update it at the end of every development iteration. A new AI session must be able to continue from this file and the repository without prior chat history.

## Current status

- **Overall phase:** Foundation / architecture review
- **Current milestone:** Milestone 0 — Repository and architecture foundation
- **Current iteration:** 0 — Documentation setup
- **Application implementation:** Not started
- **UI implementation status:** Seven screens exist as visual design references from the planning conversation; they are not verified application functionality.
- **Repository:** `Kraverse/northbeam`
- **Default branch:** `main`
- **Latest known commit:** `ae58050c1fd34a8a0fe7aebb243b7304fcc5b092` — `docs: initialize Northbeam repository` (README bootstrap; the documentation foundation commit follows this commit).

## Verified completed work

- [x] Public GitHub repository exists.
- [x] Default branch is `main`.
- [x] Initial README was committed.
- [ ] Full project documentation foundation (in progress until all linked files are committed and verified).
- [ ] Approved technology architecture.
- [ ] Application scaffold.
- [ ] Authentication, database, AI, and UI implementation.

## Product decisions already established

- Product name: **Northbeam**.
- Product: agentic AI IT Helpdesk.
- Primary roles: Employee, IT Support Staff, Company Admin.
- Initial MVP includes tickets, AI assistance with citations, AI triage/reply suggestions, duplicate/incident detection, simulated IT actions, approvals, audit trail, notifications, and admin/staff dashboards.
- Initial knowledge should be seeded. Full document upload and document-management UI are deferred.
- All initial company, user, ticket, incident, message, activity, and metric data is synthetic.
- State-changing IT operations are mock-only and require explicit confirmation plus authorization/approval checks.
- Favor free-tier-first tools, but verify current quotas and limitations; do not assume unlimited availability.
- Work in short iterations. GitHub documentation—not chat history—is the handoff mechanism.

## Current iteration files

- `README.md`
- `CLAUDE.md`
- `docs/PRODUCT_SPEC.md`
- `docs/ARCHITECTURE.md`
- `docs/ROADMAP.md`
- `docs/PROJECT_STATE.md`
- `docs/DECISIONS.md`
- `docs/DEMO_DATA.md`

## Verification record

- Repository metadata inspected through GitHub.
- No application code or test suite exists yet.
- No application tests, type checks, lint checks, or build checks have been run.
- The repository was empty before the README bootstrap commit.

## Blockers / pending owner decisions

- Owner review of the product specification and scope.
- Owner approval of the proposed technology architecture.
- Confirm the Google OAuth onboarding/domain policy and the initial workspace creation experience.
- The original seven UI screenshots are in the planning conversation, not yet committed as repository assets.

## Exact next task

**Complete Milestone 0, Iteration 1: Architecture review.**

Ask the coding agent to:
1. Read `CLAUDE.md` and every file in `docs/`.
2. Inspect the repository and confirm no application implementation exists.
3. Compare realistic free-tier-first stack options using current official vendor documentation.
4. Recommend the web framework, database, auth/OAuth approach, LLM adapter/model, embeddings/retrieval, hosting, and testing stack.
5. Describe tenant boundaries, core schema, AI retrieval flow, and mock action/approval flow.
6. Identify quotas, security/privacy trade-offs, and possible paid upgrade triggers.
7. Update `docs/ARCHITECTURE.md` and `docs/DECISIONS.md` with a clearly marked recommendation, but do not mark decisions approved.
8. Present the recommendation and stop for owner review.

**Do not scaffold the application or implement product features in this next task.**

## Handoff instructions for the next AI session

Read `CLAUDE.md`, this file, `docs/ROADMAP.md`, `docs/PRODUCT_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, and `docs/DEMO_DATA.md`. Inspect the actual branch, Git status, tree, and latest commit. Then summarize the state and continue only with the exact next task above. Do not ask the owner to repeat information already documented.
