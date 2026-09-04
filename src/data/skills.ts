import type { SkillGroup } from "@/types/content";

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    skills: [
      { name: "TypeScript", level: "core" },
      { name: "JavaScript", level: "core" },
      { name: "Python", level: "working" },
      { name: "SQL", level: "working" },
      { name: "Go", level: "familiar" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "Next.js", level: "core" },
      { name: "React", level: "core" },
      { name: "Tailwind CSS", level: "core" },
      { name: "Accessibility (WCAG)", level: "working" },
      { name: "Web performance", level: "working" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "Node.js", level: "core" },
      { name: "REST & RPC API design", level: "core" },
      { name: "Authentication & authorization", level: "working" },
      { name: "Background jobs & queues", level: "working" },
      { name: "Event-driven systems", level: "familiar" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    skills: [
      { name: "PostgreSQL", level: "core" },
      { name: "Redis", level: "working" },
      { name: "Data modelling", level: "working" },
      { name: "MongoDB", level: "familiar" },
      { name: "ClickHouse", level: "familiar" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Infrastructure",
    skills: [
      { name: "AWS", level: "working" },
      { name: "Docker", level: "working" },
      { name: "CI/CD pipelines", level: "working" },
      { name: "Vercel", level: "core" },
      { name: "Observability & logging", level: "working" },
    ],
  },
  {
    id: "ai",
    label: "AI",
    skills: [
      { name: "LLM API integration", level: "working" },
      { name: "Retrieval-augmented generation", level: "working" },
      { name: "Embeddings & vector search", level: "working" },
      { name: "Prompt & evaluation design", level: "familiar" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Git", level: "core" },
      { name: "Linux", level: "working" },
      { name: "Testing (unit / e2e)", level: "working" },
      { name: "Figma", level: "familiar" },
    ],
  },
];
