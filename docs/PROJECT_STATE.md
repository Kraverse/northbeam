# Northbeam — Current Project State

> This is the cross-account handoff source of truth. Update it at the end of every development iteration. A new AI session must be able to continue without previous chat history.

## Current status

- **Overall phase:** Foundation / architecture review
- **Current milestone:** Milestone 0 — Repository and architecture foundation
- **Current iteration:** 0 — Documentation foundation committed
- **Application implementation:** Not started
- **UI implementation status:** Seven screens exist as visual design references from the planning conversation; they are not verified application functionality.
- **Repository:** `Kraverse/northbeam`
- **Default branch:** `main`
- **Visibility:** Public
- **Foundation documentation commit:** `e146625dd19ffaf59856c23c507c23f9ebd9b3e7`
- **Current HEAD:** Always inspect `git log -1` / GitHub branch metadata at session start; do not assume this file's commit hash is the current HEAD.

## Verified completed work

- [x] Public GitHub repository exists.
- [x] Default branch is `main`.
- [x] `README.md` created.
- [x] `CLAUDE.md` created with short-iteration and account-handoff rules.
- [x] `docs/PRODUCT_SPEC.md` created.
- [x] `docs/ARCHITECTURE.md` created (evaluation baseline; stack not approved).
- [x] `docs/ROADMAP.md` created.
- [x] `docs/PROJECT_STATE.md` created.
- [x] `docs/DECISIONS.md` created.
- [x] `docs/DEMO_DATA.md` created.
- [x] GitHub tree and key handoff files verified after push.
- [ ] Owner review of product scope and architecture recommendation.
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

## Files currently in the repository

- `README.md`
- `CLAUDE.md`
- `docs/PRODUCT_SPEC.md`
- `docs/ARCHITECTURE.md`
- `docs/ROADMAP.md`
- `docs/PROJECT_STATE.md`
- `docs/DECISIONS.md`
- `docs/DEMO_DATA.md`

## Verification record

- Repository metadata inspected through GitHub: public repository, `main` default branch, write permission available.
- The initial repository was empty before documentation setup.
- The README bootstrap commit and documentation foundation commit were pushed to `main`.
- The root listing and all six files in `docs/` were verified on `main`; `CLAUDE.md`, `docs/PROJECT_STATE.md`, and `docs/PRODUCT_SPEC.md` were fetched successfully.
- No application code or test suite exists yet.
- No application tests, type checks, lint checks, or build checks have been run.

## Blockers / pending owner decisions

- Owner review of the product specification and scope.
- Owner approval of the recommended technology architecture.
- Confirm the Google OAuth onboarding/domain policy and initial workspace creation experience.
- Original seven UI screenshots are in the planning conversation, not committed as repository assets. Provide them to the coding agent or add approved reference images if it needs visual inspection.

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
