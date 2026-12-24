# Northbeam — Architecture and Technology Evaluation

**Status:** Architecture not yet approved. This document defines constraints and the evaluation process, not a final provider commitment.

## 1. Architecture goals

- Build a maintainable, testable SaaS MVP as a solo-developer project.
- Prefer TypeScript and a coherent full-stack architecture where practical.
- Keep costs at zero or near zero during development and the demo.
- Keep authentication, database, AI model, embeddings, and integrations replaceable.
- Enforce workspace isolation and role permissions server-side.
- Make mock IT operations safe, explicit, and auditable.
- Avoid premature microservices and unnecessary infrastructure.

## 2. Initial architectural shape

Prefer a modular monolith for the MVP:

- **Presentation layer:** role-aware employee, IT staff, and admin interfaces.
- **Application layer:** use cases for tickets, assistant conversations, requests, approvals, incidents, and audit events.
- **Domain layer:** explicit entities, state transitions, permissions, and validation rules.
- **Infrastructure adapters:** database, authentication provider, LLM provider, embedding provider, retrieval, notifications, and mock IT tools.
- **Testing layer:** domain tests, API/integration tests, tenant-isolation tests, and browser-level critical journeys.

Keep AI orchestration separate from UI components. Model output is untrusted; validate structured tool requests in application code before any tool adapter is called.

## 3. Candidate technology areas to evaluate

The implementation agent must compare current official documentation and recommend a coherent stack before application coding. Verify current free-tier limits and terms at decision time; quotas and product plans change.

| Area | Candidate direction | Evaluation criteria |
|---|---|---|
| Web app | Next.js + TypeScript | Hosting compatibility, routing, server-side authorization, developer productivity |
| UI styling | CSS or a small accessible component approach | Visual fidelity, low dependency count, maintainability |
| Database | Managed PostgreSQL | Free-tier limits, backups/export, migrations, row-level security, regional availability |
| Authentication | Google OAuth through an approved auth provider | Workspace onboarding, callback/security support, role and membership model |
| AI model | Provider adapter supporting an affordable/free development model | Quotas, rate limits, latency, structured output, data policy, replaceability |
| Embeddings | Hosted embedding adapter or local embedding model | Cost, latency, language quality, vector dimensions, licensing |
| Retrieval | PostgreSQL vector extension or a simple database-backed baseline | Tenant filtering, operational complexity, evaluation, portability |
| Hosting | Free-tier-compatible app hosting | Sleep/compute limits, build limits, logs, region, deployment restrictions |
| Testing | Unit, API, and browser tests | Reliability, speed, CI compatibility |

Possible providers are evaluation candidates only; do not assume a free plan offers unlimited or guaranteed 24-hour service.

## 4. Decisions that must be made before implementation

For each selected technology, record:
- Chosen product and plan.
- Why it fits the product and MVP.
- Free-tier quota and any relevant sleep/rate/build limits.
- Data processing and retention implications.
- Required environment variable names.
- Local development procedure.
- Migration/exit path if the provider becomes paid or unsuitable.

At minimum, decide:
1. Web framework and deployment target.
2. Database and migration tooling.
3. Google OAuth and workspace onboarding approach.
4. LLM provider abstraction and initial model.
5. Embedding approach and retrieval storage.
6. Testing and CI setup.

Update `docs/DECISIONS.md` with accepted choices before writing provider-specific application code.

## 5. Tenant isolation and data model expectations

Every tenant-owned record must include a workspace/tenant identifier and be protected by server-side authorization. Never trust a workspace ID supplied by the browser without verifying membership.

Likely domain entities (refine during schema design):

- Workspace
- User
- WorkspaceMembership / Role
- Ticket
- TicketMessage
- TicketAttachment (metadata only in the initial MVP if needed)
- Incident
- TicketIncidentLink
- KnowledgeRecord / KnowledgeChunk
- AssistantConversation / AssistantMessage
- AccessRequest
- ApprovalDecision
- SimulatedAction
- AuditEvent
- Notification

Define ownership, foreign keys, indexes, deletion/retention behavior, and state transitions. Use migrations; do not rely on ad hoc production schema edits.

## 6. AI and retrieval boundaries

- Retrieval must filter by workspace and authorization before context reaches the model.
- Citations must point to actual stored knowledge records/chunks.
- The model must not invent source names, URLs, or document sections.
- If no relevant source is found, the assistant must say so and offer a ticket path.
- Store prompts and model outputs with care; do not log secrets or unnecessary personal data.
- Tool calls must be parsed into a strict schema, authorized by the server, and dispatched only to registered adapters.
- Use idempotency or duplicate-submission protection for state-changing actions.

## 7. Mock integration design

Define an interface per action family (device status, VPN status, password-reset workflow, software access/install request). The initial adapter returns deterministic or controlled synthetic outcomes.

The UI must display that the action is simulated. Confirmation and approval policy belong in the application layer, not just inside the AI prompt. Every requested, confirmed, rejected, executed, or failed action should create appropriate audit events.

## 8. Observability and reliability

- Provide structured application logs without secrets.
- Include request IDs and safe error identifiers.
- Make AI calls resilient to rate limits and provider outages.
- Provide a graceful unavailable state and a ticket fallback.
- Do not claim 24/7 uptime based on free-tier infrastructure.
- Document backup/export options and known free-tier constraints.

## 9. Architecture review deliverable

Before feature development, the agent must present:
- A recommended stack and why it fits.
- A simple architecture diagram or written request/data flow.
- A proposed initial schema with tenant boundaries.
- Free-tier limitations and likely upgrade triggers.
- Security risks and mitigations.
- Environment variable names (no values).
- A short record of decisions requiring owner approval.

Do not begin application feature coding until the owner approves the architecture recommendation.
