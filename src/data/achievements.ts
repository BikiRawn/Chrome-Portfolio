import type { Achievement } from "@/types/content";

/** Placeholder milestones — keep these truthful as real ones land. */
export const achievements: Achievement[] = [
  {
    id: "a-mono-founded",
    title: "Founded mono",
    description:
      "Started mono as a technology venture and shipped its first public site and internal experiment platform.",
    date: "2025-01-15",
    type: "milestone",
  },
  {
    id: "a-atlas-launch",
    title: "Launched Atlas Analytics",
    description:
      "Took a real-time analytics product from architecture to production, sustaining sub-2s dashboards on tens of millions of events.",
    date: "2025-04-01",
    type: "launch",
  },
  {
    id: "a-oss",
    title: "Open-source contributions",
    description:
      "Contributed fixes and improvements to libraries in the TypeScript and Next.js ecosystem.",
    date: "2024-09-01",
    type: "open-source",
    href: "https://github.com",
  },
  {
    id: "a-scholar",
    title: "Shipped a production RAG assistant",
    description:
      "Built and released Scholar Assistant, a retrieval-augmented assistant with source citations and answer guardrails.",
    date: "2024-07-01",
    type: "launch",
  },
];
