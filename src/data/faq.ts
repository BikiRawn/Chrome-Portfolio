import type { FaqItem } from "@/types/content";

/** Demo portfolio content in Q&A form — powers the "People also ask" section and FAQ JSON-LD. */
export const faq: FaqItem[] = [
  {
    id: "faq-who",
    question: "Who is Ethan Carter?",
    answer: [
      "Ethan Carter is a software engineer based in Austin, Texas, who builds complete software systems across frontend, backend, data, cloud, and AI.",
      "He is also the founder of mono, a technology venture currently in early development.",
    ],
  },
  {
    id: "faq-build",
    question: "What does Ethan Carter build?",
    answer: [
      "Web applications and the systems behind them: APIs, databases, background processing, cloud infrastructure, and AI-assisted features.",
      "Recent work includes a real-time analytics product, a typed API gateway, and a retrieval-augmented study assistant.",
    ],
  },
  {
    id: "faq-tech",
    question: "What technologies does Ethan use?",
    answer: [
      "Primary stack: TypeScript, Next.js, React, Node.js, and PostgreSQL, deployed on AWS and Vercel.",
      "He also works with Python, Redis, Docker, vector databases, and LLM APIs depending on the problem.",
    ],
  },
  {
    id: "faq-mono",
    question: "What is mono?",
    answer: [
      "mono is a technology venture founded by Ethan Carter. It is early-stage and used today to explore product ideas, AI-driven tooling, and services.",
      "The direction may change significantly over time, so it is described by what it is now rather than by long-term claims.",
    ],
  },
  {
    id: "faq-specialize",
    question: "What kind of software does Ethan specialize in?",
    answer: [
      "Systems that need to stay correct and fast as they grow: clear data models, typed API contracts, sensible infrastructure, and frontends that hold up under real traffic.",
      "He treats performance, accessibility, and observability as part of shipping, not as later work.",
    ],
  },
  {
    id: "faq-work-together",
    question: "How can you work with Ethan?",
    answer: [
      "He is open to select engagements. The fastest path is email or the contact page, with a short description of the problem and timeline.",
    ],
  },
];
