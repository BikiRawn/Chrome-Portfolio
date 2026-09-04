import type { ExploreItem, Venture } from "@/types/content";

export const explore: ExploreItem[] = [
  {
    id: "x-projects",
    label: "Projects",
    description: "Selected work, from products to infrastructure",
    href: "/projects",
    kind: "internal",
  },
  {
    id: "x-venture",
    label: "Northstar Labs",
    description: "The technology venture and its current focus",
    href: "/mono",
    kind: "internal",
  },
  {
    id: "x-resume",
    label: "Résumé",
    description: "One-page summary and PDF download",
    href: "/resume",
    kind: "internal",
  },
  {
    id: "x-github",
    label: "GitHub",
    description: "Source code and open-source contributions",
    href: "https://github.com/ethancarter",
    kind: "external",
  },
  {
    id: "x-linkedin",
    label: "LinkedIn",
    description: "Professional history and updates",
    href: "https://www.linkedin.com/in/ethancarter",
    kind: "external",
  },
  {
    id: "x-contact",
    label: "Contact",
    description: "Start a conversation about a project",
    href: "/contact",
    kind: "internal",
  },
];

export const venture: Venture = {
  name: "Northstar Labs",
  status: "In early development",
  mission:
    "Northstar Labs is a technology venture for building useful products and tools. It is small and early; this page reflects where it is today.",
  focusAreas: [
    {
      title: "Product exploration",
      description:
        "Prototyping ideas quickly, keeping the ones that solve a real problem, and dropping the rest.",
    },
    {
      title: "AI-driven tooling",
      description:
        "Applying LLMs and retrieval to workflows where they measurably save time or reduce errors.",
    },
    {
      title: "Engineering services",
      description:
        "Design and delivery of web platforms and backend systems for other teams.",
    },
  ],
  notes: [
    "Northstar Labs is not incorporated as a large company and makes no revenue or scale claims.",
    "The name, scope, and structure may change as the work matures.",
  ],
};
