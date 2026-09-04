import type { Project } from "@/types/content";

/**
 * Placeholder project content — replace copy, links, and covers with real work.
 * Adding a project is just adding an entry here; no component changes needed.
 */
export const projects: Project[] = [
  {
    id: "p-atlas",
    slug: "atlas-analytics",
    name: "Atlas Analytics",
    summary: "Real-time product analytics dashboard with a streaming ingestion pipeline.",
    description: [
      "Atlas is a self-serve analytics product that ingests event streams and renders live dashboards without page reloads.",
      "I designed the ingestion pipeline, the query API, and the frontend charting layer, with a focus on keeping p95 dashboard load under two seconds at scale.",
    ],
    role: "Full-stack engineer",
    year: 2025,
    category: "Product",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "ClickHouse", "AWS"],
    status: "live",
    links: [
      { label: "Case study", href: "/projects/atlas-analytics", kind: "case-study" },
      { label: "Live demo", href: "https://example.com", kind: "demo" },
    ],
    cover: {
      src: "/images/projects/atlas-analytics.svg",
      alt: "Atlas Analytics dashboard interface",
      width: 640,
      height: 400,
    },
    featured: true,
    outcomes: [
      "Sub-2s p95 dashboard render on 50M+ events",
      "Ingestion pipeline sustained 4k events/sec in load tests",
    ],
  },
  {
    id: "p-relay",
    slug: "relay-api-gateway",
    name: "Relay API Gateway",
    summary: "A typed API gateway with auth, rate limiting, and per-tenant routing.",
    description: [
      "Relay sits in front of a set of internal services and handles authentication, quota enforcement, request shaping, and observability.",
      "It exposes a typed configuration format so new routes and policies are added declaratively and validated at deploy time.",
    ],
    role: "Backend engineer",
    year: 2024,
    category: "Infrastructure",
    technologies: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "OpenTelemetry"],
    status: "in-progress",
    links: [{ label: "Repository", href: "https://github.com", kind: "repo" }],
    cover: {
      src: "/images/projects/relay-api-gateway.svg",
      alt: "Relay API Gateway request flow diagram",
      width: 640,
      height: 400,
    },
    featured: true,
  },
  {
    id: "p-scholar",
    slug: "scholar-assistant",
    name: "Scholar Assistant",
    summary: "Retrieval-augmented study assistant that answers from a private document set.",
    description: [
      "Scholar lets a user upload documents and ask questions that are answered with citations back to the source passages.",
      "I built the chunking and embedding pipeline, the retrieval layer, and a streaming chat UI, with guardrails to reduce unsupported answers.",
    ],
    role: "Full-stack engineer",
    year: 2024,
    category: "AI",
    technologies: ["Next.js", "TypeScript", "Python", "pgvector", "OpenAI API"],
    status: "live",
    links: [
      { label: "Case study", href: "/projects/scholar-assistant", kind: "case-study" },
      { label: "Article", href: "https://example.com", kind: "article" },
    ],
    cover: {
      src: "/images/projects/scholar-assistant.svg",
      alt: "Scholar Assistant chat interface with citations",
      width: 640,
      height: 400,
    },
    featured: true,
  },
  {
    id: "p-ledger",
    slug: "ledger-billing",
    name: "Ledger Billing",
    summary: "Usage-based billing engine with idempotent event processing.",
    description: [
      "Ledger converts raw usage events into invoices, handling proration, credits, and retries without double-charging.",
      "The core is an idempotent event processor backed by an append-only store, which makes reconciliation and audits straightforward.",
    ],
    role: "Backend engineer",
    year: 2023,
    category: "Product",
    technologies: ["Node.js", "TypeScript", "PostgreSQL", "Kafka"],
    status: "archived",
    links: [{ label: "Repository", href: "https://github.com", kind: "repo" }],
    cover: {
      src: "/images/projects/ledger-billing.svg",
      alt: "Ledger Billing event processing diagram",
      width: 640,
      height: 400,
    },
    featured: false,
  },
  {
    id: "p-mono-labs",
    slug: "mono-labs",
    name: "mono Labs",
    summary: "An internal playground for mono product and tooling experiments.",
    description: [
      "mono Labs is where early ideas for the venture get prototyped and either promoted or dropped.",
      "It is intentionally lightweight: a shared component library, a few running prototypes, and notes on what each experiment taught.",
    ],
    role: "Founder / engineer",
    year: 2025,
    category: "Venture",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    status: "concept",
    links: [{ label: "About mono", href: "/mono", kind: "case-study" }],
    cover: {
      src: "/images/projects/mono-labs.svg",
      alt: "mono Labs experiment board",
      width: 640,
      height: 400,
    },
    featured: false,
  },
];
