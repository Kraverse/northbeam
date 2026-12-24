# Northbeam — Synthetic Demo Data and Simulation Policy

**Status:** Required for all MVP development.

## 1. Purpose

The seven supplied designs contain example organization names, users, ticket details, incidents, activity, metrics, and chart values. They are visual sample data only. They must never be presented as real Northbeam customers, actual employee records, or live infrastructure telemetry.

## 2. Synthetic data requirements

All initial demo data must be fictional and generated for the project. This includes:
- Organization and workspace names
- Employee, support-staff, and admin names, email addresses, and avatars
- Tickets, ticket messages, categories, priorities, statuses, and timestamps
- Incidents, affected services, impact descriptions, and links to tickets
- Access and software requests and approval decisions
- Knowledge articles and their cited sections
- Assistant prompts, answers, and conversation examples
- Notifications, audit events, and recent activity
- Dashboard metrics, charts, confidence values, and performance indicators

Do not copy the sample people or names from the visual design references into a live or production environment. Keep seeded fixtures obviously fictional and safe.

## 3. Visible demo labeling

Show a persistent, understandable label such as:

**DEMO WORKSPACE · SYNTHETIC DATA · SIMULATED ACTIONS**

The indicator should be visible in employee, staff, and admin contexts wherever demo data is displayed.

A short tooltip or help text should explain that the workspace is for demonstration and no live employee systems are connected.

## 4. Metric integrity

- Derive ticket counts, request counts, category distributions, and chart series from the seeded records wherever practical.
- Define each metric and its calculation in code or documentation.
- Do not display arbitrary hard-coded numbers as if they are computed.
- Do not call a sample model score "accuracy" or "faithfulness" unless a repeatable evaluation process and dataset support that claim.
- Clearly label evaluation results as demo/evaluation values and include the evaluation basis.
- Use consistent timestamps and time windows in fixtures and dashboard queries.

## 5. Simulated IT integrations

Initial integrations are mock adapters only:
- Device status
- VPN/network status
- Password-reset workflow
- Software availability/access
- Software installation request
- Access request for a resource

A simulated adapter may return controlled success, pending approval, denied, or failure scenarios. It must not call real employee identity, endpoint-management, network, or software-deployment systems.

## 6. Confirmation, authorization, approval, and audit

For every state-changing simulated action:
1. Identify the authenticated user and active workspace server-side.
2. Check role and action permissions.
3. Display the action, target, intended effect, and any risk or approval requirement.
4. Require explicit confirmation before proceeding.
5. If approval is required, create a request and wait for an authorized approver.
6. Execute only the mock adapter after confirmation and required approval.
7. Record actor, workspace, action, target, confirmation, approval reference (if applicable), result, and timestamp.
8. Show a clear simulated outcome.

Cancellation, rejection, permission denial, duplicate submission, and mock failure must also be handled and recorded appropriately.

## 7. AI safety

- Treat ticket content, knowledge records, and user prompts as untrusted input.
- Retrieved content must never override application policy or tool authorization.
- Never allow the model itself to decide that a user has permissions.
- Never accept an arbitrary tool name or arguments directly from model output; validate against a server-side allowlist and strict schemas.
- If knowledge sources do not support an answer, say so rather than inventing a policy or citation.
- Do not expose another user's ticket or another workspace's knowledge records.

## 8. Demo copy and alerts

Do not show alarming sample messages such as "production database connection timeouts are affecting production" without clearly marking the content as simulated. Prefer copy such as "DEMO INCIDENT — simulated service latency scenario."

All notification, incident, and audit details should make it possible to distinguish simulated events from real operations.
