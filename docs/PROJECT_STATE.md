# Northbeam — Current Project State

> This is the cross-account handoff source of truth. Update it at the end of every development iteration. A new AI session must be able to continue without previous chat history.

## Current status

- **Overall phase:** Milestones 0–1 in progress. Architecture T-001 through T-007 was approved by the owner on 2026-12-24. CI and local OpenNext Worker runtime smoke tests pass with Cache Components disabled; Supabase provisioning and OAuth credentials remain gated.
- **Current milestone:** Milestone 0 test foundation and Milestone 1 identity groundwork (see `docs/ROADMAP.md`).
- **Current iteration:** PRs #3–#6 are merged. PR #7 adds Node-native unit tests, CI execution, a Supabase identity/RLS migration (not applied), initial database types and setup notes. CI passes; OpenNext local Worker smoke test passes with the tested runtime-compatible config.
- **Application implementation:** A frontend UI prototype exists with **mock data only**. It has no backend, no authentication, no database, no real AI, and no working simulated-action adapters. It is UI-only and is not verified against any milestone's acceptance criteria.
- **Repository:** `Kraverse/northbeam` (public). Default branch `main`.
- **Owner directive that governs this state:** GitHub is the single source of truth. Use small reviewed PRs. Never force-push, reset, or delete. Do not provision paid services or deploy without separate approval.

## Git state (verified 2026-12-24)

| Ref | Commit | Notes |
|---|---|---|
| `origin/main` (GitHub) | `f45ae2f` | Docs only. Ancestors: `e146625` (foundation docs), `ae58050`. No application code. No `.gitignore`. |
| `integration/m0-foundation` (local worktree `/home/claude/northbeam-integration`) | `c400951` | Latest code commit: knowledge base read-only + demo labelling. Previous: `573da91` (prototype transfer). Based on `f45ae2f`. |
| `integration/m0-foundation` on GitHub | **not pushed** | `git ls-remote` shows only `main` at `f45ae2f`. |
| `iter/m0-foundation` (local repo `/home/claude/app`) | `8339430` | Original local prototype history. Unrelated to GitHub `main` (no merge base). Preserved, not modified in this integration. |
| `main` (local repo) | `9b3768d` | Create Next App scaffold. Unrelated to GitHub `main`. |

- **Local vs remote sync:** Not synced. The GitHub branch does not exist yet. The local integration branch is one commit of prototype plus one commit of changes ahead of `origin/main`, and the docs commit that contains this file is on top of `c400951`. Run `git log -1` for the handoff commit hash; this file cannot contain its own commit hash.
- **History relationship:** The local prototype history and GitHub history are unrelated. No merge or rebase between them was performed. Local docs were ported selectively (see below), not replaced wholesale.

## Verified completed work

Code (in `integration/m0-foundation`, implemented, UI-only, mock data):

- [x] Next.js App Router prototype for three roles: Employee, IT Support Staff, Company Admin. Routes under `src/app/` (`employee/`, `staff/`, `admin/`, `login/`, `onboarding/`).
- [x] Seven-screen design direction preserved: shell, sidebar navigation per role, dashboards, ticket list and detail, requests, analytics charts, admin approvals.
- [x] Persistent demo indicator `DEMO WORKSPACE · SYNTHETIC DATA · SIMULATED ACTIONS` rendered by `AppShell` on every role area, with tooltip explaining it is a demonstration (`src/components/shell/demo-banner.tsx`). Implemented as UI only; there is no workspace-level flag in data.
- [x] Knowledge base and admin documents screens are **read-only**. Upload, re-index and delete dialogs were removed (`src/components/knowledge/documents-panel.tsx`, export `KnowledgeRecordsList`). Records shown are seeded demo records.
- [x] Alarming or measured-sounding copy relabelled as demo or simulated: TCK-2181 subject and description, INC-048 title and summary, staff critical banner, admin approval toast ("Approved (simulated)…"), analytics and dashboard eval values labelled as sample values, not measured results.
- [x] Synthetic data only: `src/lib/mock-data.ts` (fictional people, tickets, incidents, requests, documents, metrics, audit logs). Relative times pinned to `DEMO_NOW` in `src/lib/utils.ts`.

UI-only or not functional (do not treat as complete):

- Ticket creation, request creation, approvals, the AI assistant, and the staff reply/draft flow are **visual and local-state only**. They do not persist and do not call any backend. The assistant (`src/lib/assistant-data.ts`) is scripted keyword matching, **not retrieval**, and its citations are not verified against any source.
- Confirm and approve actions update local component state only. No audit record is written. No real or simulated adapter is executed.
- Analytics charts are driven by hard-coded mock series, not derived from records.
- Notifications, people management, workflows, and audit logs are display-only.
- Sign-in and onboarding screens are visual. There is no Google OAuth, no session, no membership check, and no tenant isolation.

Remaining / not yet complete:

- [ ] Create a dedicated Northbeam Supabase project in Mumbai; the only connected project is Dhobixpert and must not be reused.
- [ ] Apply and verify the identity/RLS migration against the dedicated project, including cross-tenant positive and negative tests.
- [ ] Configure Google OAuth credentials and connect Supabase Auth to Next.js with secure callbacks, sessions, workspace membership checks and server-side role guards.
- [ ] Add React Testing Library and Playwright with a committed, reproducible lockfile; add auth and cross-tenant integration tests.
- [ ] Implement persistent application data, ticket/request authorization and the remaining backend modules.
- [ ] Resolve the ESLint peer dependency warning (ESLint 10 is outside the declared peer range of several eslint-config-next plugins).

## Files created or materially changed in this integration

Prototype transfer (`573da91`): the prototype `src/`, `public/`, `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore` (with `!.env.example`), `AGENTS.md`, `.env.example`. 86 files, roughly 14,900 insertions.

Product fixes (`c400951`): `src/components/knowledge/documents-panel.tsx`, `src/components/shell/demo-banner.tsx` (new), `src/components/shell/app-shell.tsx`, `src/app/staff/knowledge-base/page.tsx`, `src/app/admin/documents/page.tsx`, `src/lib/mock-data.ts`, `src/app/admin/analytics/page.tsx`, `src/app/admin/dashboard/page.tsx`, `src/app/admin/requests/page.tsx`, `src/app/staff/dashboard/page.tsx`.

Documentation (this handoff commit): `docs/PROJECT_STATE.md`, `docs/ROADMAP.md`, `docs/DECISIONS.md`, `docs/DEMO_DATA.md`, `docs/ARCHITECTURE.md`.

Unchanged GitHub documents: `README.md`, `CLAUDE.md`, `docs/PRODUCT_SPEC.md`. Not overwritten.

## Verification record

Commands run in `/home/claude/northbeam-integration`, Node dependencies installed with `npm ci` (456 packages, exit 0):

| Check | Command | Result |
|---|---|---|
| Install | `npm ci` | Exit 0. `ERESOLVE` peer-dependency warning from `eslint-plugin-import` expecting an older ESLint than the installed 10.17.0. Accepted by npm override; not resolved. |
| Build (after prototype transfer) | `npm run build` | Exit 0. Compiled in 6.9 s; TypeScript 4.9 s; 29 of 29 static pages. |
| Lint (after prototype transfer) | `npx eslint src` | Exit 0. 0 errors, 25 warnings. |
| Build (after `c400951`) | `npm run build` | Exit 0. Same routes; 0 build errors. |
| Lint (after `c400951`) | `npx eslint src` | Exit 0. 0 errors, **25 warnings** (unchanged count, none in new code). |
| Secret scan (staged diff) | pattern search for `AIza`, `sk-`, `gsk_`, `eyJhbGciOi`, `PRIVATE KEY`, `service_role` | No matches (for both commits). |
| Env ignore check | `git add --dry-run` on `.env.example`; `.env`, `.env.local` ignored | Passed. `.env.example` stageable; real env files ignored. |
| Tests | none exist | Not run. No test framework installed. |
| Type check | run as part of `npm run build` | Passed (see build). No separate `tsc --noEmit` run. |

Lint warnings (25, all `@typescript-eslint/no-unused-vars`, all unused imports or variables, no logic):

- `src/app/admin/requests/page.tsx` — `cn`
- `src/app/admin/workflows/page.tsx` — `Label`, `Select`, `SelectContent`, `SelectItem`, `SelectTrigger`, `SelectValue`
- `src/app/employee/assistant/page.tsx` — `Badge`
- `src/app/employee/requests/[id]/page.tsx` — `PageHeader`
- `src/app/employee/tickets/[id]/page.tsx` — `PageHeader`, `Separator`
- `src/app/staff/incidents/page.tsx` — `Select`, `SelectContent`, `SelectItem`, `SelectTrigger`, `SelectValue`
- `src/app/staff/tickets/page.tsx` — `Link`, `Badge`, `statusLabel`, `statusVariant`, `priorityVariant`, `timeAgo`
- `src/components/shell/app-shell.tsx` — `navConfig`
- `src/components/tickets/ticket-row.tsx` — `priorityVariant`, `cn`

Not run: browser or visual screenshot checks on the final commit (the earlier screenshot run was before `c400951`). No responsive or accessibility audit.

## Known bugs, risks, and workarounds

- **`export const instant = false` in `src/app/layout.tsx`.** Workaround for a Next.js 16 prerender issue with client hooks (`usePathname`, `useParams`). `instant` is a real route-segment config that requires `cacheComponents`. `false` opts out of validation, so it hides the underlying problem rather than fixing it. Remove only after the Suspense boundaries are verified.
- **Suspense wrappers.** Detail pages wrap their content in `Suspense` because of the prerender issue above.
- **Fonts.** `next/font/google` was removed because Google Fonts is blocked in the build sandbox. The UI uses a system font stack. Re-add a font only with a decision recorded.
- **Time pinning.** Relative times use `DEMO_NOW` (2026-12-22T12:00:00Z), not the wall clock, so prerender is stable. Demo data will look stale against the real current date. This is intentional for the demo.
- **Mobile layout.** Grid and flex children use `min-width: 0` globally to prevent overflow. Verified by screenshot at phone width before `c400951` only.
- **Unused code.** 25 lint warnings (listed above). `zustand`, `date-fns`, and `tw-animate-css` are listed in `package.json` but are unused or removed from CSS.
- **Analytics.** Not a measured evaluation. Labelled as sample values. Do not describe them as accuracy or faithfulness.
- **Assistant.** Scripted, not retrieval. Do not present its citations as grounded.
- **Approvals and actions.** Local state only. Do not describe as provisioning, executed or changed. Simulated labelling is copy only; there is no audit record.
- **`.env.example` names are planned, not in use.** The file lists planned names (see below) with placeholder values. No code reads them yet.
- **Unresolved peer dependency warning** (`eslint-plugin-import` vs ESLint 10). Needs resolution before CI.
- **Local docs not fully ported.** The local draft's FastAPI API outline was not ported because it assumes a stack that has not been approved. The local draft's stack assertions were not treated as decisions.
- **Demo IDs.** Records such as `INC-048` and `TCK-2184` are internal demo IDs. They reference no real system.

## Blockers

1. **GitHub push access (current blocker, verified 2026-12-24).** Attaching `Kraverse/northbeam` to the session returned `push_check: refused`: this session has no GitHub write access to the repository. An organisation admin must install the Claude GitHub App (https://github.com/apps/claude/installations/select_target), or the owner must reconnect GitHub at https://claude.ai/customize/connectors?auth_start=github&auth_start_force=1. Browser device sign-in with `gh` is refused from this session (HTTP 403, sessions bound to configured repositories). `GH_TOKEN` and `GITHUB_TOKEN` in the environment are rejected as invalid. Anonymous read works. Until write access is granted, `integration/m0-foundation` exists only locally. No token may be pasted into chat or written to a file.
2. **Owner review of the prototype.** Merge to `main` is not approved and must not happen without review.
3. **Owner approval of the architecture recommendation** (see `docs/ARCHITECTURE.md` §9). This gates backend, auth, database, AI, and simulated adapters.
4. **Confirm Google OAuth onboarding and domain policy** (T-004).
5. **Original seven UI screenshots** are in the planning conversation, not in the repository. Add approved reference images if visual regression checks are needed.

## Environment variable names (planned; no values; none are read by code yet)

- `NEXT_PUBLIC_SUPABASE_URL` — planned, browser-safe.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — planned, browser-safe, rate limited by RLS.
- `SUPABASE_SERVICE_ROLE_KEY` — planned, **server only**. Never expose via `NEXT_PUBLIC_*` or to the browser.
- `GEMINI_API_KEY` — planned, server only.
- `GROQ_API_KEY` — planned, server only.
- `DEMO_MODE` — planned flag, value `true`.

The provider names above are candidates from the prototype's planning notes. They are **not approved** (T-002, T-005 are Open).

## Exact next task

Two steps, in this order. Stop after step 2 for review. **Do not start M2-a.**

**Step 1 — Complete GitHub publication (owner action, then verification).**
1. Restore GitHub write access for this repository (Blockers, item 1). An organisation admin installs the Claude GitHub App, or the owner reconnects GitHub. Do not use a pasted token.
2. Push: `git push -u origin integration/m0-foundation` from `/home/claude/northbeam-integration` (no force, no merge into `main`). If `gh` is used, unset `GH_TOKEN` and `GITHUB_TOKEN` for that command.
3. Verify: `git ls-remote origin integration/m0-foundation` returns the same SHA as `git rev-parse HEAD`.
4. Fallback if write access is not granted: the owner pushes from a machine they control, using a git bundle of the branch (`git bundle create integration-m0-foundation.bundle integration/m0-foundation`, then `git bundle verify`).

Acceptance criteria:
- The GitHub branch `integration/m0-foundation` exists and its head matches local HEAD.
- `main` on GitHub is still `f45ae2f`.
- No force push, no reset, no merge.

**Step 2 — Owner review of the prototype, then Milestone 0, Iteration 1: Architecture review.**
Do this as the earlier next task directed, using the prototype's current state as input:
1. Read `CLAUDE.md`, `docs/PRODUCT_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `docs/DEMO_DATA.md`.
2. Compare realistic free-tier stack options using current official vendor documentation (quotas, data policies, regions, limitations).
3. Recommend framework, database, OAuth approach, LLM adapter/model, embeddings/retrieval, hosting, testing stack. Do not mark anything approved.
4. Describe tenant boundaries, core schema, AI retrieval flow, and mock action/approval flow.
5. Identify quotas, security/privacy trade-offs, and possible paid upgrade triggers.
6. Update `docs/ARCHITECTURE.md` and `docs/DECISIONS.md` with a clearly marked recommendation.
7. Present to the owner and stop.

Acceptance criteria:
- Every recommendation cites an official vendor page checked on the date it was checked.
- `docs/DECISIONS.md` marks each choice Proposed, not Accepted, unless the owner has approved it in writing.
- No application feature code, no backend scaffold, no auth or database code.
- `docs/PROJECT_STATE.md` and `docs/ROADMAP.md` updated in the same commit.

## Handoff instructions for the next AI session

Read `CLAUDE.md`, this file, `docs/ROADMAP.md`, `docs/PRODUCT_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, and `docs/DEMO_DATA.md`. Inspect `git status`, `git log -1`, and `git ls-remote origin` before any action. Note that P-008 records an owner-directed exception that allowed the prototype onto this branch before architecture approval; it does not approve the architecture. Continue only with the exact next task above. Do not ask the owner to repeat information already documented here.

---

## Latest verified GitHub publication update — 24 December 2026

This section supersedes any earlier local-only / push-blocked status recorded below.

- **Published branch:** `integration/m0-foundation`
- **Published branch commit:** `76e959579d918d51722d9a3df197d50e2d508999`
- **Published branch base:** GitHub `main` at `f45ae2f1461d808823adc206333c1a82b049db49`
- **GitHub repository:** https://github.com/Kraverse/northbeam
- **Branch URL:** https://github.com/Kraverse/northbeam/tree/integration/m0-foundation
- **Main branch:** not modified or merged. All application work remains isolated on the integration branch.
- **Temporary transfer branch:** `transfer/import-m0-foundation` was used only to stage the verified archive for GitHub Actions; the import workflow removes it after successful publication.
- **Transfer method:** The verified local Git bundle snapshot was reconstructed in GitHub Actions, checked against its archive SHA-256, copied onto a checkout of the exact `main` base, committed, pushed, and remotely verified. This publishes the complete file snapshot; it does not preserve Claude's four local feature commits as separate commits in the remote history.
- **Application state:** Frontend prototype and demo-scope corrections are present in the published integration snapshot. There is no backend, production authentication, real AI integration, or live IT-system integration yet.
- **Build/lint evidence:** Claude reported `npm run build` passed with 29 static pages and `npx eslint src` passed with 0 errors and 25 unused-import/variable warnings after the UI changes. These results were not independently rerun in this GitHub publication session.
- **Tests:** No automated test suite exists yet; no test results are claimed.
- **Remaining quality work:** Review the 25 lint warnings, resolve the ESLint peer-dependency warning, assess the `export const instant = false` workaround and replace it with correct Suspense boundaries if appropriate, and perform a fresh visual/accessibility review.

### Next task

Review the published branch and complete the architecture recommendation before adding backend features. Keep the technology stack marked **proposed** until the owner approves it. Do not merge to `main` or begin M2-a automatically. The next development session must read `CLAUDE.md` and this file first.


---

## Latest verified GitHub status — 25 December 2026

This update supersedes the older local-only, unpublished-branch, and no-CI status statements above where they conflict.

- **Repository:** `Kraverse/northbeam`; work is being delivered through reviewed pull requests to `main`.
- **PR #3:** merged — baseline GitHub Actions CI now runs clean install, TypeScript, ESLint, and production build. The PR check completed successfully.
- **PR #4:** merged — Cloudflare adapter compatibility spike. Both jobs completed successfully:
  - OpenNext Cloudflare build: Next.js 16.5.3 app compiled, TypeScript passed, all 29 routes generated, and Worker bundle `.open-next/worker.js` was produced.
  - vinext scan: 90% compatible (8 supported, 2 partial, 0 issues). Partial areas: Turbopack loader rules ignored and incomplete Cache Components support.
- **Important Cloudflare limitation:** OpenNext build emitted a warning that Cache Components are not fully supported on Cloudflare yet. Build success does not establish runtime correctness.
- **Temporary dependency audit:** the isolated OpenNext install reported 4 moderate advisories in its temporary combined dependency tree; the normal repository `npm ci` reported 0 vulnerabilities. Adapter packages were not added to the repository manifest or lockfile.
- **No deployment/provisioning:** no Cloudflare account, secrets, Worker resource, database, auth provider, or production deployment was created. No app migration was performed.
- **Architecture status:** still awaiting owner approval. T-006 in `docs/DECISIONS.md` records OpenNext as a **proposed** leading Cloudflare candidate only.
- **Application status:** frontend remains a mock-data prototype. There is no backend, real authentication, persistent database, real AI retrieval, or live IT-system integration.
- **Tests:** no unit, component, integration, or browser test framework has been added yet. CI currently verifies typecheck, lint, and production build only.

### Exact next task

Complete the architecture recommendation and owner review before backend or provider-specific feature work. In particular, decide whether Cloudflare Workers is still the hosting target after considering the Cache Components warning and whether a runtime proof-of-concept is acceptable. Keep all technology choices Proposed/Open until explicitly approved. Do not add Cloudflare adapter dependencies, configure secrets, provision services, or deploy without approval.


---

## Latest verified status — 25 December 2026 (supersedes conflicting legacy sections above)

- **Main branch latest documentation commit:** `439eecb6d6e52b944804741b2f62a013e6cc97df` (PR #5).
- **Architecture approval:** the owner explicitly approved T-001 through T-007 on 2026-12-24 in response to the architecture proposal ("ok lets continue with these"). The approval authorizes implementation planning and compatibility work, not paid upgrades, provider provisioning, secrets or production deployment. See the owner approval record in `docs/DECISIONS.md`.
- **PR #3:** merged; CI typecheck, ESLint and production build passed.
- **PR #4:** merged; OpenNext 1.21.2 produced a Worker bundle for Next.js 16.5.3 and 29 routes; it warned Cache Components are not fully supported on Cloudflare. vinext scan reported 90% compatible (8 supported, 2 partial) with Turbopack loader rules and Cache Components flagged partial.
- **PR #5:** merged; this document and roadmap record the compatibility findings. CI typecheck, ESLint and production build passed on the PR and on the merge commit.
- **Cloudflare adapter:** OpenNext is the leading candidate for a non-production runtime proof-of-concept, not a final production selection. No adapter package, Wrangler config, Cloudflare resource, secret or deployment exists in the app.
- **Database/auth/AI:** Supabase Postgres in Mumbai, Supabase Auth/Google OAuth, Groq GPT-OSS 120B and Cloudflare BGE-small are accepted initial architecture choices/candidates under T-003/T-004/T-005, but no provider project, OAuth app, key or migration has been provisioned.
- **App status:** still a mock-data frontend prototype. No backend, real auth, persistent database, real retrieval, or live IT integration.
- **Tests:** GitHub Actions verifies typecheck, lint and build. Vitest, React Testing Library and Playwright are accepted but not yet installed; there are no unit/component/e2e tests yet.
- **Temporary dependency audit:** isolated adapter installation reported 4 moderate advisories in its temporary combined dependency tree. Normal repository `npm ci` reported 0 vulnerabilities. Inspect advisories before adding adapter packages.
- **Known cleanup:** 25 existing ESLint warnings were reported in the earlier handoff; CI succeeds because warnings are not errors. The root-layout `export const instant = false` workaround still requires investigation.

### Exact next task

Continue Milestone 0, compatibility and quality baseline:
1. Add Vitest and React Testing Library with a minimal, working test setup and focused tests for pure utilities/domain behavior; do not introduce backend or provider SDKs.
2. Add Playwright configuration and one smoke test for the existing demo routes only if it can run reliably in GitHub Actions without external services.
3. Keep OpenNext runtime verification as a separate preview gate; do not add Cloudflare deployment configuration or provision resources.
4. Resolve or explicitly track the 25 lint warnings and investigate the ESLint peer-dependency compatibility.
5. Update this handoff and stop for review before starting Supabase provisioning or identity implementation.


## Latest iteration — 2026-12-26 (branch: feat/m0-m1-foundation)

- Added `npm test` using Node 22's built-in test runner and TypeScript type stripping. Tests cover shared initials/time formatting and static security invariants in the identity migration. No new package dependency was added, so the existing npm lockfile remains unchanged.
- CI now runs the unit tests before typecheck, lint and production build.
- Added a versioned Supabase migration for workspaces, profiles, workspace memberships, email-bound single-use invites, role helpers, workspace creation/invite acceptance RPCs, updated-at triggers, explicit grants/revokes and RLS policies.
- Added initial TypeScript database declarations and Supabase setup notes.
- **Not yet verified:** SQL has not been applied to a live Northbeam database; PostgreSQL policy behavior and cross-tenant isolation tests have not run. Do not treat the schema as production-ready until those checks pass.
- **Provider account status:** the connected Supabase account has a Dhobixpert project only. It is unrelated and must not be reused. No Northbeam project was provisioned.
- **Still blocked on external setup:** dedicated Northbeam Supabase project in Mumbai, Google OAuth client credentials/provider configuration, `@supabase/ssr` and `@supabase/supabase-js` dependencies with a committed lockfile update, app callback/session/membership wiring, and browser/component tests.


## Latest verified runtime update — 2026-12-26

- The original OpenNext Worker smoke test failed with Cache Components enabled: the Workers runtime cancelled `/login` because the request handler hung while Next.js warned about `setTimeout()` support.
- A diagnostic build with `cacheComponents: false`, `partialPrefetching: false`, and no root-layout `instant` export successfully served `/login`, `/employee/dashboard`, `/staff/dashboard`, and `/admin/dashboard` with HTTP 200.
- The actual app config now uses those tested settings. The `instant` workaround was removed. The compatibility workflow now tests the actual app configuration, without deploying.
- Latest CI: 10 unit assertions pass; TypeScript, ESLint and Next.js production build pass. ESLint unused-import warnings are cleared. `npm ci` still reports peer dependency warnings because the project uses ESLint 10 while Next.js plugins declare ESLint 9 as their maximum supported major.
- Milestone 0 is not fully complete: React Testing Library and Playwright coverage remain outstanding. Milestone 1 is not complete: the migration is not applied and authentication is not connected.
