import type { Experience } from "@/types/content";

/** Fictional demo experience history. */
export const experience: Experience[] = [
  {
    id: "e-mono",
    org: "mono",
    role: "Founder & Software Engineer",
    employmentType: "founder",
    start: "2025-01-01",
    end: null,
    location: "Austin, TX (Remote)",
    summary:
      "Building a technology venture from the ground up — product exploration, engineering, and the systems behind it.",
    responsibilities: [
      "Define product direction and validate ideas through small prototypes",
      "Design and build the web platform, APIs, and infrastructure",
      "Set up deployment, monitoring, and development workflow",
    ],
    achievements: [
      "Shipped the first public-facing site and internal experiment platform",
      "Established a reusable component and design-token system",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "AWS", "Vercel"],
  },
  {
    id: "e-northloop",
    org: "Northloop Systems",
    orgUrl: "https://example.com",
    role: "Senior Software Engineer",
    employmentType: "full-time",
    start: "2022-03-01",
    end: "2024-12-31",
    location: "Austin, TX",
    summary:
      "Led backend and platform work for a B2B analytics product, from data pipelines to the customer-facing API.",
    responsibilities: [
      "Owned the ingestion pipeline and query API powering customer dashboards",
      "Mentored three engineers and set code-review and testing standards",
      "Drove a migration to typed API contracts and CI performance budgets",
    ],
    achievements: [
      "Cut p95 dashboard latency by 60% through query and caching redesign",
      "Reduced on-call incidents by half after adding structured tracing",
    ],
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "Redis", "ClickHouse", "AWS"],
  },
  {
    id: "e-brightsound",
    org: "Brightsound Media",
    role: "Full-Stack Engineer",
    employmentType: "full-time",
    start: "2020-06-01",
    end: "2022-02-28",
    location: "Denver, CO",
    summary:
      "Built subscriber-facing web apps and internal tools for a digital media company.",
    responsibilities: [
      "Shipped features across a Next.js frontend and a Node.js API",
      "Implemented the billing and entitlements service",
      "Improved Core Web Vitals across the main marketing and app surfaces",
    ],
    achievements: [
      "Launched a usage-based billing flow handling thousands of monthly invoices",
    ],
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "Stripe"],
  },
  {
    id: "e-early",
    org: "Freelance",
    role: "Web Developer",
    employmentType: "freelance",
    start: "2018-09-01",
    end: "2020-05-31",
    location: "Remote",
    summary:
      "Built websites and small applications for local businesses and startups while deepening backend fundamentals.",
    responsibilities: [
      "Delivered responsive marketing sites and internal tools",
      "Learned and applied database and API fundamentals on real projects",
    ],
    achievements: ["Moved from static sites to full-stack applications"],
    technologies: ["JavaScript", "React", "Node.js", "MongoDB"],
  },
];
