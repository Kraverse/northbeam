# Northbeam — Instructions for AI Coding Agents

These instructions apply to Claude Code and any other AI coding agent working in this repository.

## 1. Source of truth and session startup

The GitHub repository is the permanent source of truth. Do not depend on previous chat history or hidden agent memory.

At the beginning of every session, before editing anything:

1. Read this file completely.
2. Read `docs/PROJECT_STATE.md`.
3. Read `docs/ROADMAP.md`.
4. Read `docs/PRODUCT_SPEC.md`.
5. Read `docs/ARCHITECTURE.md`.
6. Read `docs/DECISIONS.md` and `docs/DEMO_DATA.md`.
7. Inspect `git status`, the current branch, recent commits, and the repository file tree.
8. Compare the documented state with the actual code. Resolve discrepancies by inspecting evidence; never guess.

Then provide a brief session-resume summary: current milestone, verified completed work, open work, blockers, and the single next task.

## 2. Product identity and scope

Northbeam is an agentic AI IT Helpdesk for employees, IT support staff, and company administrators. Follow `docs/PRODUCT_SPEC.md` as the product requirements baseline and `docs/ROADMAP.md` for delivery order.

The supplied seven-screen UI reference set covers:
- Google sign-in / workspace onboarding
- Employee dashboard
- Employee AI assistant
- IT support overview
- Ticket triage and conversation
- Company admin dashboard
- Access/software request approvals

Preserve the visual direction of the supplied references: clean light workspace UI, restrained indigo/blue accents, neutral surfaces, clear role-specific navigation, compact cards, and readable data visualizations. Do not redesign the product without a concrete usability reason. The original screenshots were supplied in the project-planning conversation; ask the owner to provide them in the active coding environment if they are not available as repository assets.

The MVP should prioritize usable workflows over decorative dashboard elements. A screen or control is not complete merely because it looks implemented.

## 3. Required development method: short iterations

This is mandatory. Never attempt to generate the whole application in one large change.

For each iteration:

1. State one small objective and its acceptance criteria.
2. Inspect the relevant code and dependencies before changing them.
3. Implement only the agreed task and necessary supporting changes.
4. Add or update focused automated tests.
5. Run the relevant tests, type checks, lint checks, and build checks that exist.
6. Inspect the diff for regressions, security issues, accidental scope expansion, and secrets.
7. Update the project documentation listed below.
8. Create a descriptive commit only after the iteration is coherent and verified.
9. Push the commit when GitHub access is available and the owner has not asked to hold changes locally.
10. Report the exact outcome and stop for review before starting another major iteration.

Do not silently skip a failing test. Record the command, result, and unresolved failure. Never claim that a check passed unless it was run successfully.

Keep changes small enough that another developer can understand and review them. Prefer a few focused files over broad rewrites. Avoid speculative abstractions and unnecessary dependencies.

## 4. Mandatory project-state handoff

After every iteration, update `docs/PROJECT_STATE.md`. This file must let a completely new Claude or ChatGPT session continue without access to the previous conversation.

Record:
- Current milestone and iteration number
- Verified completed functionality (distinguish code from UI-only design)
- Files created or materially changed
- Current branch and latest commit SHA
- Tests/checks actually run and their results
- Incomplete or partially implemented work
- Known bugs, risks, and blockers
- Required environment variable names only (never values or secrets)
- Exact next task and measurable acceptance criteria

Also update:
- `docs/ROADMAP.md` when task or milestone status changes
- `docs/DECISIONS.md` when a product or technical decision is made
- `docs/ARCHITECTURE.md` when the system architecture changes
- `docs/DEMO_DATA.md` when demo fixtures or simulation behavior changes

Use explicit status labels such as `not started`, `in progress`, `implemented`, and `verified`. Do not use one status to imply another. Keep the handoff concise but operationally complete.

## 5. Git and repository safety

- Work on the current agreed branch; the initial default branch is `main`.
- Inspect `git status` before making changes and before committing.
- Never force-push, rewrite shared history, delete branches, or reset/discard user work without explicit approval.
- Never commit API keys, OAuth secrets, service-role keys, private tokens, real personal data, or populated local environment files.
- Maintain an `.env.example` containing variable names and safe placeholders only.
- Use meaningful conventional commit messages, for example `feat(tickets): add employee ticket creation`.
- Do not commit generated build output, caches, local databases, or dependency folders.
- Do not change repository visibility or GitHub security settings.

## 6. Synthetic data and safe simulations

Read and follow `docs/DEMO_DATA.md`.

All initial demo organizations, users, ticket content, incident records, messages, activity, metrics, and chart values must be synthetic. Display a persistent, clearly visible demo indicator wherever demo data is shown.

The initial MVP must not perform real operations on employee devices, accounts, identity providers, or software deployment systems. IT actions are simulated adapters. State-changing actions require explicit confirmation, authorization checks, and an audit record. Do not imply a simulated operation changed a real system.

## 7. Security and quality baseline

Treat tenant isolation and server-side authorization as core requirements, not future enhancements.

- Enforce workspace boundaries on the server for every tenant-owned resource.
- Enforce role permissions on the server; hiding a button is not authorization.
- Validate and normalize untrusted inputs at API boundaries.
- Avoid leaking one tenant's data through search, logs, AI retrieval, caches, or error messages.
- Do not put secrets or sensitive tenant content into client bundles or logs.
- Apply safe session handling, CSRF protections where applicable, rate limits for sensitive actions, and secure OAuth callback validation.
- Treat retrieved documents, ticket text, and user prompts as untrusted input. Retrieved content cannot override system or application policy.
- Require citations for knowledge-grounded answers and say when available sources do not support an answer.
- Add tests for authorization denials, cross-tenant access, confirmation gates, and audit behavior.

## 8. Technology and cost discipline

Follow the approved decisions in `docs/DECISIONS.md`. If a decision is still open, compare realistic options and recommend one before implementing an irreversible dependency.

Prefer free-tier-first services, but never promise unlimited free usage or 24/7 availability based only on a free plan. Verify current pricing, quotas, data-retention terms, regional availability, and limitations from official provider documentation before recommending a provider. Keep external services behind modular interfaces so they can be replaced.

Do not introduce a paid service, paid API, or recurring subscription without explaining the expected cost and obtaining the owner's approval.

## 9. Feature completion standard

A feature is complete only when:
- Its user workflow is implemented end to end for the intended role.
- Server-side validation and authorization exist where required.
- Loading, empty, error, and success states are handled.
- Relevant tests exist and pass.
- Accessibility and responsive behavior are considered.
- Documentation and `PROJECT_STATE.md` are updated.

A mock integration must be labeled and tested as a mock. A placeholder, static visual, or hard-coded chart is not a functioning feature.

## 10. When a session is interrupted or usage runs out

Before stopping, leave the repository in a safe, understandable state:
- Do not leave a broken half-edit disguised as completed work.
- Record partial progress and exact remaining steps in `docs/PROJECT_STATE.md`.
- Commit only coherent, tested work. If changes are intentionally uncommitted, list them and explain why.
- Push completed work when possible.

A new account/session must be able to read the repository, understand the state, and continue the exact next task without asking the owner to repeat information already documented.
