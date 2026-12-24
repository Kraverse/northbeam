# Northbeam — Current Project State

> Cross-session handoff source of truth. Update this file at the end of every development iteration. Distinguish implemented UI from working product functionality.

## Current status

- **Overall phase:** Milestone 0 — architecture approved; compatibility and engineering baseline are next.
- **Architecture:** Owner approved T-001 through T-007 on 2026-12-24 in response to the proposed stack. See `docs/DECISIONS.md`. Cloudflare adapter selection, Supabase project provisioning, paid plans, secrets and deployment remain gated.
- **Application:** Frontend prototype with synthetic/mock data. No backend, authentication, persisted database, real AI retrieval, real or simulated tool adapter, or production deployment.
- **Repository:** `Kraverse/northbeam`, public; default branch `main`.
- **Source of truth:** GitHub `main`; never force-push, reset or discard owner work.

## Git state

- **GitHub `main`:** `26276cf8a38369f4aa6feab2844b8087f074200e` (verified 2026-12-24).
- **PR #1:** `Integration/m0 foundation`; closed and merged into `main` on 2026-12-24.
- **Merge commit:** `26276cf8a38369f4aa6feab2844b8087f074200e`.
- **Architecture review branch:** `docs/m0-architecture-review`, created from the verified `main` commit. PR #2 contains the architecture recommendation and owner-approval updates.
- **PR #1 URL:** https://github.com/Kraverse/northbeam/pull/1
- **PR #2 URL:** https://github.com/Kraverse/northbeam/pull/2

The earlier status in this file that described the prototype as local-only, unpushed or unmerged is superseded by the verified PR #1 merge.

## Verified repository contents

Current `main` tree inspection found:

- 26 `page.tsx` route files across employee, staff, admin, login and onboarding paths.
- 37 React component files under `src/components`.
- Four current utility/data modules under `src/lib`: mock data, assistant data, navigation config and utilities.
- Next.js 16.5.3, React 19.3.1 and TypeScript.
- `npm run dev`, `npm run build`, `npm start` and `npm run lint` scripts.
- No test/spec files or GitHub Actions workflow files were found in the current `main` tree.

### Implemented in the UI prototype

- Employee, IT Support Staff and Company Admin role areas.
- Login and workspace onboarding screens.
- Dashboards, ticket lists/details/forms, requests, staff incidents, knowledge list, admin approvals, people/settings, audit-log, notification and analytics views.
- Shared shell/navigation and UI primitives.
- Persistent demo banner: `DEMO WORKSPACE · SYNTHETIC DATA · SIMULATED ACTIONS`.
- Synthetic fixture data for employees, tickets, incidents, requests, knowledge records and sample analytics.
- Read-only knowledge/document lists; no upload, re-index or delete workflow.

### UI-only / not functional

- Login and onboarding do not authenticate or create workspaces.
- Ticket and request forms do not persist data.
- Assistant uses scripted keyword matching in `src/lib/assistant-data.ts`; it is not an LLM, RAG pipeline or source-grounded answer system. Displayed sample citations are not verified retrieval citations.
- Confirmation/approval controls update local state only; they do not enforce server-side approval or execute mock adapters.
- Staff assignment, ticket status and reply actions are not persisted.
- Duplicate detection and incident linking are not implemented.
- Analytics use sample/hard-coded series, not calculated reports over a persistent database.
- Notifications, people, workflows and audit history are display-only/local-state prototype screens.
- No role authorization, workspace membership or tenant-isolation enforcement exists.

## Verification history (not a fresh run for this architecture review)

The integration worktree was previously checked before the merge:

| Check | Recorded result |
|---|---|
| `npm ci` | Completed; an ESLint peer-dependency warning remained |
| `npm run build` | Passed after the prototype and product-copy updates; 29/29 pages were statically generated in that environment |
| `npx eslint src` | 0 errors, 25 unused-variable warnings |
| Tests | Not run; no test framework/test files existed |
| Browser visual review | Final post-fix screenshot review not run |
| Responsive/accessibility audit | Not completed |
| CI | No GitHub Actions workflow present |

Do not describe these as checks freshly executed on the current review branch. Re-run build and lint after the next code change. The architecture review itself changes documentation only.

## Architecture decisions now approved

- Modular monolith using the existing Next.js App Router and TypeScript.
- Cloudflare Workers is the target full-stack host; the adapter (vinext vs OpenNext) must be selected only after a reproducible compatibility spike.
- Supabase Postgres + Auth + RLS + pgvector, with Mumbai (`ap-south-1`) as the target region; create the project only when ready to provision.
- Google OAuth via Supabase Auth; invitation-first workspace onboarding; no automatic membership based only on an email suffix.
- Groq GPT-OSS 120B is the first chat/tool-use evaluation candidate; Cloudflare Workers AI BGE-small is the initial 384-dimensional embedding candidate; both remain behind provider interfaces and require synthetic-data evaluation.
- Vitest, React Testing Library, Playwright and GitHub Actions are the approved quality-tooling choices.
- Free tiers only for experiments/synthetic demos. No paid plan, subscription or paid usage is approved without a separate owner decision.

See `docs/ARCHITECTURE.md` for provider evidence, quotas, data handling, schema, request flow, risks and official source links.

## Proposed environment names (no values)

These are planning names only; current application code does not consume them yet. Reconcile exact runtime names after adapter/provider approval.

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` — server-only; avoid in ordinary user requests.
- `GROQ_API_KEY` — server-only.
- `NEXT_PUBLIC_APP_URL`
- `DEMO_MODE`
- Cloudflare Workers AI `AI` binding — configured in Wrangler, not exposed to the browser.

Google OAuth client credentials belong in Supabase Auth provider settings and Google Cloud Console. Never commit populated environment files or secrets.

## Blockers and risks

1. Cloudflare adapter compatibility with this Next.js 16 prototype is not verified.
2. The current prerender workaround `export const instant = false` in `src/app/layout.tsx` needs investigation.
3. Supabase Free can pause after low activity and has no automatic backups; do not promise 24/7.
4. Groq free-tier quotas are limited; model provider data terms and cross-border processing must be reviewed before any real tenant data is sent.
5. Existing lint warnings and the unresolved ESLint peer-dependency warning remain.
6. No automated tests, CI or final accessibility/security audit exist.

## Exact next task

**Milestone 0, Iteration 1 — deployment compatibility and engineering baseline.**

1. Inspect actual Next.js config, root layout, route handlers and package scripts.
2. Reproduce a clean install/build/lint in an isolated environment.
3. Run a bounded Cloudflare compatibility spike; choose vinext or OpenNext based on actual compatibility results.
4. Add the approved test and CI tooling without breaking the prototype.
5. Do not provision paid infrastructure, create the Supabase project, add secrets or deploy until the relevant owner gate is confirmed.
