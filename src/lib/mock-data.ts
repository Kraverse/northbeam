// Realistic mock data for the Northbeam IT helpdesk frontend.
// No backend is wired up yet — every screen reads from here.

export type Role = "employee" | "staff" | "admin";

export type TicketStatus = "open" | "in_progress" | "waiting" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "critical";
export type RequestStatus =
  | "proposed"
  | "confirmed"
  | "pending_approval"
  | "approved"
  | "executed"
  | "rejected"
  | "failed"
  | "rolled_back";

export interface Person {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
  department: string;
  avatarColor: string;
  status: "active" | "invited" | "suspended";
}

export const currentUser = {
  employee: {
    id: "u-1",
    name: "Priya Nair",
    email: "priya.nair@acme.com",
    role: "employee" as Role,
    title: "Senior Product Designer",
    department: "Design",
  },
  staff: {
    id: "u-9",
    name: "Daniel Osei",
    email: "daniel.osei@acme.com",
    role: "staff" as Role,
    title: "IT Support Engineer",
    department: "IT Operations",
  },
  admin: {
    id: "u-20",
    name: "Maria Gonzalez",
    email: "maria.gonzalez@acme.com",
    role: "admin" as Role,
    title: "Head of IT",
    department: "IT Operations",
  },
};

export const workspace = {
  name: "Acme Corporation",
  slug: "acme",
  plan: "Growth",
  employeeCount: 482,
  createdAt: "2025-02-11",
};

export const people: Person[] = [
  { id: "u-1", name: "Priya Nair", email: "priya.nair@acme.com", role: "employee", title: "Senior Product Designer", department: "Design", avatarColor: "bg-brand-100 text-brand-700", status: "active" },
  { id: "u-2", name: "Jordan Lee", email: "jordan.lee@acme.com", role: "employee", title: "Account Executive", department: "Sales", avatarColor: "bg-signal-50 text-signal-600", status: "active" },
  { id: "u-3", name: "Wei Zhang", email: "wei.zhang@acme.com", role: "employee", title: "Backend Engineer", department: "Engineering", avatarColor: "bg-status-progress-bg text-status-progress", status: "active" },
  { id: "u-4", name: "Amara Okafor", email: "amara.okafor@acme.com", role: "employee", title: "Marketing Manager", department: "Marketing", avatarColor: "bg-status-waiting-bg text-status-waiting", status: "active" },
  { id: "u-5", name: "Tom Fischer", email: "tom.fischer@acme.com", role: "employee", title: "Finance Analyst", department: "Finance", avatarColor: "bg-status-resolved-bg text-status-resolved", status: "invited" },
  { id: "u-9", name: "Daniel Osei", email: "daniel.osei@acme.com", role: "staff", title: "IT Support Engineer", department: "IT Operations", avatarColor: "bg-brand-100 text-brand-700", status: "active" },
  { id: "u-10", name: "Sana Malik", email: "sana.malik@acme.com", role: "staff", title: "IT Support Engineer", department: "IT Operations", avatarColor: "bg-signal-50 text-signal-600", status: "active" },
  { id: "u-11", name: "Chris Dunbar", email: "chris.dunbar@acme.com", role: "staff", title: "Senior IT Specialist", department: "IT Operations", avatarColor: "bg-status-progress-bg text-status-progress", status: "active" },
  { id: "u-20", name: "Maria Gonzalez", email: "maria.gonzalez@acme.com", role: "admin", title: "Head of IT", department: "IT Operations", avatarColor: "bg-brand-100 text-brand-700", status: "active" },
  { id: "u-21", name: "Owen Brooks", email: "owen.brooks@acme.com", role: "admin", title: "IT Operations Manager", department: "IT Operations", avatarColor: "bg-status-waiting-bg text-status-waiting", status: "active" },
];

export interface TicketComment {
  id: string;
  author: string;
  authorRole: Role | "ai";
  body: string;
  createdAt: string;
  internal?: boolean;
}

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  requester: string;
  requesterId: string;
  assignee?: string;
  assigneeId?: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: string;
  createdAt: string;
  updatedAt: string;
  aiConfidence?: number;
  aiSuggestedCategory?: string;
  comments: TicketComment[];
  similarTicketIds?: string[];
}

export const tickets: Ticket[] = [
  {
    id: "TCK-2184",
    subject: "VPN disconnects every 10 minutes on the new MacBook",
    description:
      "Since I got my replacement MacBook Pro on Monday, the GlobalProtect VPN drops roughly every 10 minutes while on home wifi. It reconnects on its own but it's interrupting calls.",
    requester: "Priya Nair",
    requesterId: "u-1",
    assignee: "Daniel Osei",
    assigneeId: "u-9",
    status: "in_progress",
    priority: "high",
    category: "Network & VPN",
    createdAt: "2026-12-20T09:14:00Z",
    updatedAt: "2026-12-22T07:40:00Z",
    aiConfidence: 0.91,
    aiSuggestedCategory: "Network & VPN",
    similarTicketIds: ["TCK-2140", "TCK-2098"],
    comments: [
      {
        id: "c1",
        author: "Priya Nair",
        authorRole: "employee",
        body: "Adding a screen recording of the drop — happens consistently around the 10 minute mark.",
        createdAt: "2026-12-20T09:20:00Z",
      },
      {
        id: "c2",
        author: "AI Assistant",
        authorRole: "ai",
        body: "This matches a known pattern with GlobalProtect 6.2 on macOS Sequoia and split-tunnel DNS. Two similar tickets (TCK-2140, TCK-2098) were resolved by updating the VPN client to 6.2.3 and disabling 'Auto reconnect on wifi change'.",
        createdAt: "2026-12-20T09:22:00Z",
      },
      {
        id: "c3",
        author: "Daniel Osei",
        authorRole: "staff",
        body: "Thanks — checking her client version now, will push the update remotely if she's on 6.2.0.",
        createdAt: "2026-12-20T10:05:00Z",
        internal: true,
      },
    ],
  },
  {
    id: "TCK-2183",
    subject: "Can't access shared Finance drive after laptop migration",
    description:
      "Moved to the new company laptop yesterday and I no longer see the Finance shared drive in Explorer. Tried remapping manually, get 'Access is denied'.",
    requester: "Tom Fischer",
    requesterId: "u-5",
    assignee: "Sana Malik",
    assigneeId: "u-10",
    status: "waiting",
    priority: "medium",
    category: "Access & Permissions",
    createdAt: "2026-12-19T14:02:00Z",
    updatedAt: "2026-12-21T11:12:00Z",
    aiConfidence: 0.78,
    aiSuggestedCategory: "Access & Permissions",
    comments: [
      {
        id: "c1",
        author: "Sana Malik",
        authorRole: "staff",
        body: "Your device object didn't rejoin the Finance security group automatically. I've submitted the group re-add — should sync within an hour. Could you confirm your new device's asset tag?",
        createdAt: "2026-12-19T15:30:00Z",
      },
      {
        id: "c2",
        author: "Tom Fischer",
        authorRole: "employee",
        body: "Asset tag is AC-10432. Thank you!",
        createdAt: "2026-12-19T15:41:00Z",
      },
    ],
  },
  {
    id: "TCK-2182",
    subject: "Figma seat request stuck in pending for a week",
    description: "I requested a Figma full seat 8 days ago for a new hire, Jordan's teammate, still showing pending.",
    requester: "Amara Okafor",
    requesterId: "u-4",
    status: "open",
    priority: "low",
    category: "Software Access",
    createdAt: "2026-12-18T10:00:00Z",
    updatedAt: "2026-12-18T10:00:00Z",
    aiConfidence: 0.65,
    aiSuggestedCategory: "Software Access",
    comments: [],
  },
  {
    id: "TCK-2181",
    subject: "DEMO INCIDENT: simulated database connection timeouts",
    description:
      "Simulated scenario: intermittent connection timeouts to a sample database from the checkout service. Synthetic data for demonstration only.",
    requester: "Wei Zhang",
    requesterId: "u-3",
    assignee: "Chris Dunbar",
    assigneeId: "u-11",
    status: "in_progress",
    priority: "critical",
    category: "Infrastructure",
    createdAt: "2026-12-22T08:14:00Z",
    updatedAt: "2026-12-22T08:55:00Z",
    aiConfidence: 0.88,
    aiSuggestedCategory: "Infrastructure",
    similarTicketIds: ["TCK-2101"],
    comments: [
      {
        id: "c1",
        author: "Chris Dunbar",
        authorRole: "staff",
        body: "Simulated update: sample connection pool usage is elevated. Synthetic scenario; no real system is involved. INC-048 tracks it.",
        createdAt: "2026-12-22T08:40:00Z",
        internal: true,
      },
    ],
  },
  {
    id: "TCK-2180",
    subject: "Monitor won't wake from sleep, have to unplug HDMI",
    description: "My second monitor (Dell U2723QE) stays black after the laptop sleeps. Unplugging and replugging HDMI fixes it temporarily.",
    requester: "Jordan Lee",
    requesterId: "u-2",
    assignee: "Daniel Osei",
    assigneeId: "u-9",
    status: "resolved",
    priority: "low",
    category: "Hardware",
    createdAt: "2026-12-15T13:20:00Z",
    updatedAt: "2026-12-16T09:00:00Z",
    aiConfidence: 0.72,
    aiSuggestedCategory: "Hardware",
    comments: [
      {
        id: "c1",
        author: "Daniel Osei",
        authorRole: "staff",
        body: "This is a known issue with that monitor's firmware v1.02 and USB-C sleep states. Updated the firmware remotely via the Dell Display Manager — please confirm it's resolved.",
        createdAt: "2026-12-16T08:40:00Z",
      },
      {
        id: "c2",
        author: "Jordan Lee",
        authorRole: "employee",
        body: "Confirmed, working all day today. Thanks!",
        createdAt: "2026-12-16T09:00:00Z",
      },
    ],
  },
  {
    id: "TCK-2179",
    subject: "Need a second monitor at my new desk",
    description: "Switched desks on the 4th floor, there's no monitor at this one.",
    requester: "Amara Okafor",
    requesterId: "u-4",
    assignee: "Sana Malik",
    assigneeId: "u-10",
    status: "closed",
    priority: "low",
    category: "Hardware",
    createdAt: "2026-12-10T09:00:00Z",
    updatedAt: "2026-12-11T16:00:00Z",
    comments: [],
  },
  {
    id: "TCK-2178",
    subject: "Outlook keeps crashing when opening calendar invites",
    description: "Outlook desktop crashes specifically when I open a calendar invite with a Teams link attached.",
    requester: "Priya Nair",
    requesterId: "u-1",
    assignee: "Daniel Osei",
    assigneeId: "u-9",
    status: "open",
    priority: "medium",
    category: "Software",
    createdAt: "2026-12-21T16:45:00Z",
    updatedAt: "2026-12-21T16:45:00Z",
    aiConfidence: 0.69,
    aiSuggestedCategory: "Software",
    comments: [],
  },
  {
    id: "TCK-2140",
    subject: "GlobalProtect VPN dropping on wifi networks",
    description: "Similar VPN drop issue, resolved by client update.",
    requester: "Wei Zhang",
    requesterId: "u-3",
    assignee: "Daniel Osei",
    assigneeId: "u-9",
    status: "resolved",
    priority: "medium",
    category: "Network & VPN",
    createdAt: "2026-11-28T10:00:00Z",
    updatedAt: "2026-11-29T12:00:00Z",
    comments: [],
  },
];

export interface SoftwareCatalogItem {
  id: string;
  name: string;
  vendor: string;
  category: string;
  description: string;
  requiresApproval: boolean;
  cost: string;
  icon: string;
}

export const catalog: SoftwareCatalogItem[] = [
  { id: "sw-figma", name: "Figma — Full seat", vendor: "Figma Inc.", category: "Design", description: "Edit access to design files, libraries and dev mode.", requiresApproval: true, cost: "$15/mo", icon: "palette" },
  { id: "sw-github-copilot", name: "GitHub Copilot", vendor: "GitHub", category: "Engineering", description: "AI pair-programming in supported IDEs.", requiresApproval: true, cost: "$19/mo", icon: "code" },
  { id: "sw-adobe-cc", name: "Adobe Creative Cloud", vendor: "Adobe", category: "Design", description: "Full Creative Cloud suite including Photoshop and Premiere.", requiresApproval: true, cost: "$55/mo", icon: "image" },
  { id: "sw-salesforce-admin", name: "Salesforce — Admin role", vendor: "Salesforce", category: "Sales", description: "Administrative access to the Salesforce org.", requiresApproval: true, cost: "Included", icon: "shield" },
  { id: "sw-aws-readonly", name: "AWS — ReadOnly access", vendor: "Amazon Web Services", category: "Engineering", description: "Read-only console and API access to the shared AWS account.", requiresApproval: true, cost: "Included", icon: "cloud" },
  { id: "sw-slack-guest", name: "Slack — External guest channel", vendor: "Slack", category: "Collaboration", description: "Guest access for an external contractor to one channel.", requiresApproval: true, cost: "Included", icon: "message-square" },
  { id: "sw-zoom-webinar", name: "Zoom — Webinar add-on", vendor: "Zoom", category: "Collaboration", description: "Host webinars for up to 500 attendees.", requiresApproval: false, cost: "$79/mo", icon: "video" },
];

export interface AccessRequest {
  id: string;
  item: string;
  requester: string;
  requesterId: string;
  justification: string;
  status: RequestStatus;
  createdAt: string;
  updatedAt: string;
  steps: { label: string; status: "done" | "current" | "upcoming" }[];
  approver?: string;
  aiPrepared?: {
    risk: "low" | "medium" | "high";
    note: string;
  };
}

export const accessRequests: AccessRequest[] = [
  {
    id: "REQ-5021",
    item: "Figma — Full seat",
    requester: "Priya Nair",
    requesterId: "u-1",
    justification: "Need edit access to collaborate on the Q1 design system refresh with the brand team.",
    status: "pending_approval",
    createdAt: "2026-12-21T09:00:00Z",
    updatedAt: "2026-12-21T09:05:00Z",
    approver: "Maria Gonzalez",
    aiPrepared: { risk: "low", note: "Standard design-tool request matching role and department. No unusual access scope." },
    steps: [
      { label: "Submitted", status: "done" },
      { label: "AI review", status: "done" },
      { label: "Manager approval", status: "current" },
      { label: "Provisioned", status: "upcoming" },
    ],
  },
  {
    id: "REQ-5020",
    item: "AWS — ReadOnly access",
    requester: "Wei Zhang",
    requesterId: "u-3",
    justification: "Debugging a production incident, need to inspect CloudWatch logs for the checkout service.",
    status: "approved",
    createdAt: "2026-12-22T08:20:00Z",
    updatedAt: "2026-12-22T08:50:00Z",
    approver: "Owen Brooks",
    aiPrepared: { risk: "medium", note: "Elevated access during a simulated incident (INC-048). Flagged for expedited review." },
    steps: [
      { label: "Submitted", status: "done" },
      { label: "AI review", status: "done" },
      { label: "Manager approval", status: "done" },
      { label: "Provisioned", status: "current" },
    ],
  },
  {
    id: "REQ-5019",
    item: "GitHub Copilot",
    requester: "Jordan Lee",
    requesterId: "u-2",
    justification: "Would like to use it for internal tooling scripts.",
    status: "rejected",
    createdAt: "2026-12-17T11:00:00Z",
    updatedAt: "2026-12-18T09:00:00Z",
    approver: "Maria Gonzalez",
    aiPrepared: { risk: "low", note: "Requester role (Account Executive) doesn't typically require IDE tooling. Flagged for manual review." },
    steps: [
      { label: "Submitted", status: "done" },
      { label: "AI review", status: "done" },
      { label: "Manager approval", status: "done" },
      { label: "Provisioned", status: "upcoming" },
    ],
  },
  {
    id: "REQ-5018",
    item: "Adobe Creative Cloud",
    requester: "Amara Okafor",
    requesterId: "u-4",
    justification: "Producing the Q1 campaign video assets in Premiere.",
    status: "executed",
    createdAt: "2026-12-12T09:00:00Z",
    updatedAt: "2026-12-13T14:00:00Z",
    approver: "Maria Gonzalez",
    steps: [
      { label: "Submitted", status: "done" },
      { label: "AI review", status: "done" },
      { label: "Manager approval", status: "done" },
      { label: "Provisioned", status: "done" },
    ],
  },
];

export interface KnowledgeDocument {
  id: string;
  title: string;
  type: "pdf" | "markdown" | "docx";
  category: string;
  status: "processed" | "processing" | "failed";
  chunkCount: number;
  uploadedBy: string;
  updatedAt: string;
  sizeKb: number;
}

export const documents: KnowledgeDocument[] = [
  { id: "doc-1", title: "VPN & Remote Access Policy", type: "pdf", category: "Network & VPN", status: "processed", chunkCount: 42, uploadedBy: "Maria Gonzalez", updatedAt: "2026-11-02T10:00:00Z", sizeKb: 884 },
  { id: "doc-2", title: "New Hire Laptop Setup Guide", type: "markdown", category: "Hardware", status: "processed", chunkCount: 28, uploadedBy: "Owen Brooks", updatedAt: "2026-10-18T10:00:00Z", sizeKb: 112 },
  { id: "doc-3", title: "Software Access Request Playbook", type: "docx", category: "Software Access", status: "processed", chunkCount: 36, uploadedBy: "Maria Gonzalez", updatedAt: "2026-12-01T10:00:00Z", sizeKb: 221 },
  { id: "doc-4", title: "Incident Response Runbook — Infra", type: "pdf", category: "Infrastructure", status: "processing", chunkCount: 0, uploadedBy: "Chris Dunbar", updatedAt: "2026-12-22T07:00:00Z", sizeKb: 1340 },
  { id: "doc-5", title: "Finance Drive Access Matrix", type: "markdown", category: "Access & Permissions", status: "processed", chunkCount: 19, uploadedBy: "Owen Brooks", updatedAt: "2026-09-29T10:00:00Z", sizeKb: 64 },
  { id: "doc-6", title: "Offboarding Checklist", type: "docx", category: "HR & Access", status: "failed", chunkCount: 0, uploadedBy: "Maria Gonzalez", updatedAt: "2026-12-19T10:00:00Z", sizeKb: 98 },
];

export interface Incident {
  id: string;
  title: string;
  status: "investigating" | "identified" | "monitoring" | "resolved";
  severity: "sev1" | "sev2" | "sev3";
  linkedTickets: string[];
  createdAt: string;
  owner: string;
  summary: string;
}

export const incidents: Incident[] = [
  {
    id: "INC-048",
    title: "DEMO INCIDENT: simulated latency on sample database",
    status: "investigating",
    severity: "sev1",
    linkedTickets: ["TCK-2181"],
    createdAt: "2026-12-22T08:30:00Z",
    owner: "Chris Dunbar",
    summary: "Simulated scenario: checkout timeouts against a sample database. Suspected connection pool exhaustion. Synthetic data only.",
  },
  {
    id: "INC-047",
    title: "GlobalProtect client regression on macOS Sequoia",
    status: "monitoring",
    severity: "sev3",
    linkedTickets: ["TCK-2184", "TCK-2140", "TCK-2098"],
    createdAt: "2026-12-18T10:00:00Z",
    owner: "Daniel Osei",
    summary: "Multiple reports of VPN drops after the 6.2.0 client update on macOS Sequoia. Fix identified (6.2.3 + setting change), rolling out via MDM.",
  },
  {
    id: "INC-046",
    title: "Okta SSO intermittent 500s",
    status: "resolved",
    severity: "sev2",
    linkedTickets: [],
    createdAt: "2026-12-05T14:00:00Z",
    owner: "Sana Malik",
    summary: "Okta reported a regional outage affecting SSO logins for ~40 minutes. No action required on our side; monitored to resolution.",
  },
];

export interface AuditLogEntry {
  id: string;
  actor: string;
  actorRole: Role | "ai" | "system";
  action: string;
  target: string;
  timestamp: string;
  severity: "info" | "warning" | "critical";
}

export const auditLogs: AuditLogEntry[] = [
  { id: "al-1", actor: "AI Assistant", actorRole: "ai", action: "Prepared access request", target: "REQ-5021 · Figma Full seat", timestamp: "2026-12-21T09:02:00Z", severity: "info" },
  { id: "al-2", actor: "Maria Gonzalez", actorRole: "admin", action: "Approved access request", target: "REQ-5020 · AWS ReadOnly", timestamp: "2026-12-22T08:50:00Z", severity: "info" },
  { id: "al-3", actor: "Owen Brooks", actorRole: "admin", action: "Changed role", target: "Tom Fischer: Employee → Employee (Finance)", timestamp: "2026-12-20T12:14:00Z", severity: "warning" },
  { id: "al-4", actor: "System", actorRole: "system", action: "Executed provisioning", target: "REQ-5018 · Adobe Creative Cloud", timestamp: "2026-12-13T14:00:00Z", severity: "info" },
  { id: "al-5", actor: "Maria Gonzalez", actorRole: "admin", action: "Rejected access request", target: "REQ-5019 · GitHub Copilot", timestamp: "2026-12-18T09:00:00Z", severity: "warning" },
  { id: "al-6", actor: "Daniel Osei", actorRole: "staff", action: "Resolved ticket", target: "TCK-2180", timestamp: "2026-12-16T09:00:00Z", severity: "info" },
  { id: "al-7", actor: "System", actorRole: "system", action: "Failed login attempt (blocked)", target: "unknown@external.com", timestamp: "2026-12-14T03:21:00Z", severity: "critical" },
  { id: "al-8", actor: "AI Assistant", actorRole: "ai", action: "Refused to answer (no matching source)", target: "\"What's the CEO's personal phone number?\"", timestamp: "2026-12-11T15:40:00Z", severity: "warning" },
];

export interface Notification {
  id: string;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  kind: "ticket" | "request" | "system";
  href: string;
}

export const notifications: Notification[] = [
  { id: "n1", title: "Daniel updated your ticket", body: "TCK-2184 — pushing a VPN client update to your device.", createdAt: "2026-12-22T07:40:00Z", read: false, kind: "ticket", href: "/employee/tickets/TCK-2184" },
  { id: "n2", title: "Your request needs attention", body: "REQ-5021 is awaiting Maria's approval.", createdAt: "2026-12-21T09:05:00Z", read: false, kind: "request", href: "/employee/requests/REQ-5021" },
  { id: "n3", title: "Ticket resolved", body: "TCK-2180 — monitor sleep issue marked resolved.", createdAt: "2026-12-16T09:00:00Z", read: true, kind: "ticket", href: "/employee/tickets/TCK-2180" },
  { id: "n4", title: "Scheduled maintenance tonight", body: "VPN gateway maintenance window 11pm–1am, brief disconnects expected.", createdAt: "2026-12-15T10:00:00Z", read: true, kind: "system", href: "#" },
];

export const aiMetrics = {
  recallAt5: 0.87,
  hitRate: 0.93,
  faithfulness: 0.91,
  refusalAccuracy: 0.96,
  toolCallAccuracy: 0.94,
  avgLlmLatencyMs: 1120,
  avgRetrievalLatencyMs: 180,
  monthlyTokenCost: 38.4,
  evalSetSize: 240,
  trend: [
    { week: "W1", faithfulness: 0.86, recall: 0.82 },
    { week: "W2", faithfulness: 0.88, recall: 0.84 },
    { week: "W3", faithfulness: 0.89, recall: 0.85 },
    { week: "W4", faithfulness: 0.91, recall: 0.87 },
  ],
};

export const ticketVolumeTrend = [
  { day: "Mon", opened: 18, resolved: 14 },
  { day: "Tue", opened: 22, resolved: 19 },
  { day: "Wed", opened: 15, resolved: 21 },
  { day: "Thu", opened: 26, resolved: 17 },
  { day: "Fri", opened: 20, resolved: 24 },
  { day: "Sat", opened: 4, resolved: 6 },
  { day: "Sun", opened: 3, resolved: 4 },
];

export const categoryBreakdown = [
  { name: "Network & VPN", value: 30 },
  { name: "Access & Permissions", value: 24 },
  { name: "Hardware", value: 20 },
  { name: "Software Access", value: 16 },
  { name: "Infrastructure", value: 10 },
];

export function statusLabel(status: TicketStatus) {
  const map: Record<TicketStatus, string> = {
    open: "Open",
    in_progress: "In progress",
    waiting: "Waiting on you",
    resolved: "Resolved",
    closed: "Closed",
  };
  return map[status];
}

export function statusVariant(status: TicketStatus) {
  const map: Record<TicketStatus, "warning" | "info" | "waiting" | "success" | "secondary"> = {
    open: "warning",
    in_progress: "info",
    waiting: "waiting",
    resolved: "success",
    closed: "secondary",
  };
  return map[status];
}

export function priorityVariant(priority: TicketPriority) {
  const map: Record<TicketPriority, "secondary" | "warning" | "critical"> = {
    low: "secondary",
    medium: "secondary",
    high: "warning",
    critical: "critical",
  };
  return map[priority];
}

export function requestStatusLabel(status: RequestStatus) {
  const map: Record<RequestStatus, string> = {
    proposed: "Proposed",
    confirmed: "Confirmed",
    pending_approval: "Pending approval",
    approved: "Approved",
    executed: "Completed",
    rejected: "Rejected",
    failed: "Failed",
    rolled_back: "Rolled back",
  };
  return map[status];
}

export function requestStatusVariant(status: RequestStatus) {
  const map: Record<RequestStatus, "warning" | "info" | "success" | "critical" | "secondary"> = {
    proposed: "secondary",
    confirmed: "info",
    pending_approval: "warning",
    approved: "info",
    executed: "success",
    rejected: "critical",
    failed: "critical",
    rolled_back: "secondary",
  };
  return map[status];
}
