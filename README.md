# Northbeam

**Agentic AI IT Helpdesk** — an employee-facing support assistant and an IT operations workspace for ticket triage, approvals, incidents, and auditable IT actions.

> **Project status:** Foundation / documentation setup. The product UI exists as design references; application functionality has not yet been verified or implemented.

## Product direction

Northbeam aims to help employees resolve common IT questions before creating tickets, while helping IT teams classify, prioritize, investigate, and resolve issues faster.

The initial MVP is designed around three roles:

- **Employee** — ask the IT assistant, create and track tickets, and submit access/software requests.
- **IT Support Staff** — manage the queue, triage tickets, investigate incidents, and communicate with employees.
- **Company Admin** — manage the workspace, people, approvals, policies, audit history, and operational analytics.

## Important demo rule

All company names, people, tickets, incidents, messages, chart values, and operational metrics used in the initial product must be synthetic demo data. No screen may imply that mock data is live production monitoring. Clearly label the demo workspace and simulated actions.

## Project documentation

Start here before coding:

1. [Development rules for AI coding agents](./CLAUDE.md)
2. [Product specification](./docs/PRODUCT_SPEC.md)
3. [Architecture and technology evaluation](./docs/ARCHITECTURE.md)
4. [Development roadmap](./docs/ROADMAP.md)
5. [Current project state and next task](./docs/PROJECT_STATE.md)
6. [Architecture and product decisions](./docs/DECISIONS.md)
7. [Synthetic data and simulation policy](./docs/DEMO_DATA.md)

## Development principles

- Work in small, reviewable iterations with explicit acceptance criteria.
- Treat the GitHub repository—not any single AI conversation—as the source of truth.
- Update `docs/PROJECT_STATE.md` at the end of every iteration.
- Do not claim a feature exists until it is implemented and verified.
- Prefer free-tier services, but evaluate limits, reliability, security, and exit paths before choosing providers.
- Never commit secrets, credentials, private data, or real employee records.

## Status

The repository is being initialized with product and development documentation. No application stack or production integrations should be assumed until the architecture evaluation is completed and the owner approves the recommendation.
