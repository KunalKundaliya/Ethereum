export const modules = [
  { title: "Overview", href: "/", group: "Workspace", icon: "◈" },
  { title: "Blockchain explorer", href: "/explorer", group: "Workspace", icon: "⌕" },
  { title: "Wallet analytics", href: "/wallet", group: "Workspace", icon: "◉" },
  { title: "Contract analyzer", href: "/contracts", group: "Workspace", icon: "⌘" },
  { title: "AI research", href: "/research", group: "Intelligence", icon: "✳" },
  { title: "Agent control", href: "/agents", group: "Intelligence", icon: "⎔" },
  { title: "Fraud detection", href: "/fraud", group: "Intelligence", icon: "⌁" },
  { title: "ML laboratory", href: "/ml-lab", group: "Intelligence", icon: "⌬" },
  { title: "Knowledge base", href: "/knowledge", group: "Intelligence", icon: "▤" },
  { title: "Developer portal", href: "/developers", group: "Platform", icon: "⌗" },
  { title: "Notifications", href: "/notifications", group: "Platform", icon: "♧" },
  { title: "Reports", href: "/reports", group: "Platform", icon: "▧" },
  { title: "Settings", href: "/settings", group: "Platform", icon: "⚙" },
  { title: "Administration", href: "/admin", group: "Platform", icon: "♙" },
] as const;

export const moduleDetails: Record<string, { title: string; description: string; status: string }> = {
  research: {
    title: "AI research assistant",
    description: "Future workspace for cited questions over indexed Ethereum documentation.",
    status: "Requires a configured AI and retrieval service",
  },
  agents: {
    title: "Agent control center",
    description: "Future workspace for reviewable, approval-gated specialized agent workflows.",
    status: "Agent workflows are not implemented",
  },
  fraud: {
    title: "Fraud detection",
    description: "Reserved for explainable, model-backed transaction risk investigation.",
    status: "No trained model or transaction-indexing service is connected",
  },
  "ml-lab": {
    title: "ML laboratory",
    description: "Reserved for reproducible model experiments against versioned datasets.",
    status: "No datasets or model-serving service are connected",
  },
  knowledge: {
    title: "Knowledge base",
    description: "Reserved for document ingestion, embeddings, and semantic retrieval.",
    status: "Document storage and vector search are not configured",
  },
  developers: {
    title: "Developer portal",
    description: "Manage credentials, review API usage, and browse API contracts.",
    status: "User authentication and persistent API-key storage are not configured",
  },
  notifications: {
    title: "Notifications",
    description: "Reserved for investigation and network alert delivery.",
    status: "No notification event stream is connected",
  },
  reports: {
    title: "Reports",
    description: "Export live Ethereum network snapshots as CSV.",
    status: "Available: live snapshot export",
  },
  settings: {
    title: "Settings",
    description: "Reserved for persistent profile, security, and workspace preferences.",
    status: "Authentication and profile storage are not configured",
  },
  admin: {
    title: "Administration",
    description: "Reserved for user, permissions, audit, and service monitoring workflows.",
    status: "RBAC and persistent audit storage are not configured",
  },
};
