# Northbeam — Product Specification

**Status:** Initial product baseline; details should be refined during foundation review.  
**Product type:** Agentic AI IT Helpdesk SaaS  
**Initial roles:** Employee, IT Support Staff, Company Admin

## 1. Product vision

Northbeam helps employees resolve common IT questions before opening a ticket and helps IT teams process incidents and requests with AI-assisted triage, grounded knowledge, safe simulated actions, approvals, and an auditable workflow.

The experience should feel like a focused, trustworthy internal IT product—not a generic chatbot and not an unbounded autonomous agent.

## 2. Users and roles

### Employee
Can:
- Sign in through the approved company Google identity flow.
- Access only their own workspace and permitted resources.
- Ask the Northbeam assistant questions about IT policies and procedures.
- Receive answers with visible source citations, or an honest statement that the knowledge base lacks sufficient information.
- Create tickets, view their own tickets, and follow status and conversation updates.
- Submit software/access requests and see request status.
- Confirm or cancel proposed actions before execution.

### IT Support Staff
Can:
- View the support queue and tickets they are authorized to handle.
- Inspect ticket details, status, priority, category, requester, and conversation.
- Add internal notes and public replies.
- Review AI-suggested categories, priority, similar tickets, and suggested replies.
- Assign and update tickets.
- Link related or duplicate tickets to an incident where appropriate.
- View incident details and progress.
- Resolve or escalate tickets according to permissions.

### Company Admin
Can:
- Create and manage a company workspace and permitted members.
- Manage role assignments and workspace-level settings.
- View organization-level support and request summaries.
- Review and decide on access/software requests.
- Inspect approval history and audit events.
- View analytics derived from the workspace's permitted data.
- Manage seeded knowledge content in the initial MVP only through a controlled developer/admin seed process; a full document-management interface is deferred.

Role permissions must be enforced server-side. The UI is not a security boundary.

## 3. Main product areas

### 3.1 Authentication and workspace onboarding
- Google sign-in is the intended initial sign-in method.
- Workspace creation is a separate onboarding path for a first-time company admin.
- Define and validate how a user's email domain maps to a workspace; do not assume every Google account is authorized.
- Workspace membership and role assignment must be explicit and auditable.
- OAuth provider, callback URLs, account linking, invite flow, and domain verification require an architecture decision before implementation.

### 3.2 Employee dashboard
- Summary of the employee's open tickets, pending requests, and recently resolved items.
- Recent ticket list with identifier, concise title, category, status, and last update.
- Entry point to ask the assistant.
- Clear action to create a ticket or report an issue.
- Empty, loading, and error states.
- No organization-wide private information should be exposed to an employee.

### 3.3 AI support assistant
- Conversational IT support interface with suggested prompts.
- Use only knowledge records authorized for the active workspace.
- Return concise, useful answers and attach source citations with document/record title and relevant section or snippet.
- Clearly state when the knowledge base does not support an answer; do not fabricate policy or technical steps.
- Preserve conversation context only within the authorized user and workspace scope.
- Offer ticket creation when self-service is insufficient.
- Distinguish informational answers from proposed operations.
- Do not execute a state-changing operation until the user sees its effect and explicitly confirms it.

### 3.4 Ticket creation and management
- Employee can create a ticket with subject, description, and relevant category/context.
- Server assigns a unique human-readable ticket identifier.
- New ticket appears in the employee's ticket list.
- IT staff can view and triage tickets.
- Track status, priority, category, assignee, requester, timestamps, and conversation.
- Support public replies and internal notes with clear visual separation and permission checks.
- Show related tickets and possible duplicates with evidence; do not automatically merge or close tickets.
- Ticket status transitions must be validated.

### 3.5 AI triage and staff assistance
- Suggest category and priority with a confidence or rationale indicator.
- Suggest a reply grounded in ticket context and authorized knowledge records.
- Allow staff to edit suggestions before sending.
- Similar-ticket suggestions must link to actual records in the current workspace.
- Duplicate detection should identify likely duplicates and explain matching signals.
- Suggestions are advisory; staff retain control over assignment, public replies, priority, and resolution.
- Do not use arbitrary hard-coded confidence scores in a way that implies validated model performance.

### 3.6 Incidents and duplicate detection
- Compare incoming tickets with relevant existing tickets and active incidents in the same workspace.
- Surface potential duplicates or related issues to staff.
- Provide a review action to link a ticket to an incident or mark a false positive.
- Preserve original ticket history.
- Incident status, impact, related tickets, owner, timeline, and resolution should be auditable.
- Initial detection may use a simple baseline (text similarity/embeddings plus metadata) and must be evaluated against a labeled synthetic test set before claiming effectiveness.

### 3.7 Mock agentic IT actions
Initial simulated tools should demonstrate:
- Check device status.
- Check VPN/network status.
- Simulate a password-reset request or workflow.
- Check whether software is available/assigned.
- Submit a software installation request.
- Check access to a named resource.

Rules:
- No real password changes, device commands, account mutations, installations, or external production actions.
- Show the proposed action, target, expected effect, and whether approval is required.
- Require explicit user confirmation before a state-changing simulation.
- Check permission and approval policy before proceeding.
- Record the request, confirmation, outcome, actor, and timestamp in an audit trail.
- Clearly display a simulated result.

### 3.8 Requests and approval workflows
- Employees submit access/software requests with business reason and requested resource.
- AI may perform an advisory pre-check (risk, role fit, scope); it cannot approve requests.
- Authorized approver can approve or reject with a reason.
- Track pending, approved, rejected, and simulated execution states separately.
- Record each transition and decision in the audit trail.
- An approved request may trigger only the corresponding mock execution in the initial MVP.
- Prevent requester self-approval unless a future explicit policy permits it.

### 3.9 IT staff overview
- Ticket queue summary, assignment counts, critical items, and recent activity.
- Category and opened/resolved charts based on synthetic seed data initially.
- Incident overview and filters.
- Queue filtering, sorting, assignment, and status updates.
- All metrics must be derived from the underlying demo records rather than unrelated constants.

### 3.10 Admin dashboard, audit logs, notifications, and analytics
- Admin overview for people, pending approvals, open tickets, and answer-quality evaluation.
- The meaning and computation of every metric must be documented; do not label an unvalidated heuristic as factual accuracy.
- Audit log should support filtering by actor, event, resource, and time.
- Notifications should show approval decisions, ticket changes, and relevant assignment events.
- Analytics must use authorized tenant data and clearly state the time window and calculation.
- Every simulated IT action and approval decision must be auditable.

## 4. Initial UI reference inventory

Seven supplied design references exist in the project-planning conversation:

1. Split dark/light sign-in and workspace onboarding.
2. Employee dashboard.
3. Employee AI assistant empty state.
4. IT support overview dashboard.
5. Ticket detail, triage, conversation, and suggested reply.
6. Company admin dashboard.
7. Requests list with approval/rejection controls.

The visual references are a starting point, not proof of implemented functionality. Additional screens needed for complete flows include ticket creation, AI answer with citations, action confirmation/result, incident detail, request detail/history, audit log, notification center, and relevant empty/error states.

## 5. MVP boundary

### Include in the first end-to-end MVP
- Authentication and workspace membership.
- Role-specific employee, staff, and admin experiences.
- Employee ticket creation and tracking.
- Employee assistant with seeded knowledge and citations.
- AI-assisted category/priority and reply suggestions.
- Similar-ticket/duplicate candidate detection.
- Simulated IT operations with confirmation.
- Access/software request and approval lifecycle.
- Incident linking and an auditable activity trail.
- Demo analytics derived from synthetic records.
- Tests for tenant isolation, role permissions, confirmations, approval transitions, and audit events.

### Explicitly defer
- Full document upload and document-management UI.
- Real integrations that mutate employee devices or identity systems.
- Production-grade enterprise integrations and complex workflow builders.
- Billing, subscriptions, and multi-plan monetization.
- Advanced model fine-tuning or custom model hosting.
- Native mobile applications.
- Any feature not required to demonstrate the MVP's core user journeys.

The AI may use seeded knowledge records in the initial MVP. Deferring document upload does not mean deferring grounded answers or citations.

## 6. Core end-to-end acceptance journeys

1. **Employee self-service:** employee signs in, asks a question, receives a grounded response with citations, and can create a ticket when needed.
2. **Ticket lifecycle:** employee creates a ticket; staff sees it, reviews triage suggestions, assigns it, replies, and resolves it; employee sees updates.
3. **Duplicate/incident workflow:** new ticket is compared with relevant records; staff reviews a possible duplicate and links it to an incident; original history remains intact.
4. **Safe IT action:** employee asks for a supported operation; assistant explains the proposed action; employee confirms; mock tool runs; result and audit record are visible.
5. **Approval workflow:** employee requests software/access; authorized admin reviews advisory context, approves or rejects with a reason; only mock execution follows approval; audit history records each step.
6. **Cross-role governance:** admin sees organization-level summaries while employees cannot access other users' private tickets or requests.

## 7. Product quality requirements

- Clear, consistent UI matching the approved references.
- Responsive desktop-first layouts with usable smaller-screen behavior.
- Accessible labels, keyboard navigation, focus states, and sufficient contrast.
- Predictable loading, empty, error, and success states.
- Secure workspace isolation and role-based authorization.
- Honest AI behavior, citations, and clear uncertainty.
- Traceable state transitions and audit records.
- Automated tests for critical workflows.
