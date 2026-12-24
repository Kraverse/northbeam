export interface AssistantSource {
  title: string;
  snippet: string;
  docId: string;
}

export interface AssistantAnswer {
  body: string;
  sources: AssistantSource[];
  confidence: "high" | "medium" | "low" | "none";
}

const canned: { keywords: string[]; answer: AssistantAnswer }[] = [
  {
    keywords: ["vpn", "connect", "globalprotect"],
    answer: {
      confidence: "high",
      body: "To connect to the company VPN, open GlobalProtect and sign in with your company email — it uses the same SSO as your laptop login. If you're on macOS Sequoia and seeing repeated disconnects, update the client to version 6.2.3 or later from Self Service, and turn off \"Auto-reconnect on network change\" in GlobalProtect's settings. That combination resolved the same issue for several other employees this month.",
      sources: [
        { docId: "doc-1", title: "VPN & Remote Access Policy", snippet: "Section 4.2 — Troubleshooting disconnects on macOS" },
        { docId: "doc-1", title: "VPN & Remote Access Policy", snippet: "Section 2.1 — Required client version by OS" },
      ],
    },
  },
  {
    keywords: ["figma", "software", "install", "access request", "request access"],
    answer: {
      confidence: "high",
      body: "You can request a Figma full seat from the Requests page — choose \"Figma — Full seat\" from the catalogue, add a short justification, and submit. It needs manager approval before it's provisioned, which usually takes 1–2 business days. I can start that request for you now if you'd like.",
      sources: [
        { docId: "doc-3", title: "Software Access Request Playbook", snippet: "Catalogue items that require manager approval" },
      ],
    },
  },
  {
    keywords: ["new laptop", "setup", "new hire", "onboarding laptop"],
    answer: {
      confidence: "high",
      body: "New laptops come pre-enrolled in MDM with core apps installed (Slack, Google Workspace, 1Password, and your department's standard toolkit). On first boot, sign in with your company Google account — this also joins you to the VPN and the right shared drives automatically within about an hour. If anything's missing after that, it's worth a ticket.",
      sources: [
        { docId: "doc-2", title: "New Hire Laptop Setup Guide", snippet: "Section 1 — First boot and MDM enrollment" },
      ],
    },
  },
  {
    keywords: ["finance drive", "shared drive", "access denied"],
    answer: {
      confidence: "medium",
      body: "Shared drive access is tied to your device's security group membership, which can take up to an hour to resync after a laptop migration. If it's been longer than that, it usually means the migration didn't automatically re-add your new device to the right group — in that case, open a ticket with your new device's asset tag and IT can re-add it manually.",
      sources: [
        { docId: "doc-5", title: "Finance Drive Access Matrix", snippet: "Device security groups and resync timing" },
      ],
    },
  },
  {
    keywords: ["salary", "payroll", "someone else's", "personal phone", "home address"],
    answer: {
      confidence: "none",
      body: "I don't have access to personal or HR information like that, and I wouldn't be able to share it even if I did — that kind of request needs to go through HR directly, not IT. I can help with anything related to IT systems, access, or equipment, though.",
      sources: [],
    },
  },
];

export function getAssistantAnswer(question: string): AssistantAnswer {
  const q = question.toLowerCase();
  for (const entry of canned) {
    if (entry.keywords.some((k) => q.includes(k))) {
      return entry.answer;
    }
  }
  return {
    confidence: "low",
    body: "I couldn't find anything in the company IT documents that confidently answers this. It's possible the information isn't documented yet, or this needs a human to look at your specific situation.",
    sources: [],
  };
}

export const suggestedPrompts = [
  "Why does my VPN keep disconnecting?",
  "How do I request access to Figma?",
  "What's included on a new hire laptop?",
  "I can't access the Finance shared drive",
];
