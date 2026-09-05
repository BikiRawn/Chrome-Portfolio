/**
 * All demo portfolio content for the fictional software engineer used to
 * populate the Google-result-style page. One consolidated file on purpose —
 * UI components stay content-free and read from here, so swapping in a real
 * person later is a data change, not a component rewrite.
 */

// ---------------------------------------------------------------------------
// Identity
// ---------------------------------------------------------------------------

export const profile = {
  name: "Ethan Carter",
  title: "Software Engineer & Product Builder",
  location: "United States, Austin, Texas",
  experienceYears: "7+ years",
};

/** Same location, split for the footer's "country | ● place" row. */
export const footerLocation = { country: "United States", place: "Austin, Texas" };

// ---------------------------------------------------------------------------
// Profile gallery (left, dominant panel)
// ---------------------------------------------------------------------------

export const gallery = {
  main: { src: "/images/profile/EC_Pic.png", alt: "Portrait of Ethan Carter", label: "Featured project" },
  top: { src: "/images/profile/EC_Pic2.png", alt: "Nova AI product screenshot" },
  bottom: { src: "/images/profile/EC_Pic1.png", alt: "CloudForge product screenshot" },
};

// ---------------------------------------------------------------------------
// Featured project card (middle panel)
// ---------------------------------------------------------------------------

export const featuredProject = {
  source: "GitHub",
  author: profile.name,
  thumbnail: "/images/profile/GitHub-img.png",
  title: "Atlas Analytics: Building a scalable analytics platform",
  description:
    "built a real-time analytics platform designed for high-volume event processing, dashboards, and automated reporting.",
  date: "2 months ago",
};

// ---------------------------------------------------------------------------
// Right-column fact cards
// ---------------------------------------------------------------------------

export const experienceFact = {
  title: "Experience",
  value: profile.experienceYears,
  sub: "Software engineering",
};

export const focusAreas = ["Full-stack", "Cloud", "AI / ML"];

export const venture = {
  label: "Currently building",
  name: "Northstar Labs",
  description: "Independent technology venture — building developer-focused software products.",
  date: "Active",
  image: "/images/projects/northstarlabs_portrait.jpg",
};

// ---------------------------------------------------------------------------
// Project showcase row (was "Movies")
// ---------------------------------------------------------------------------

export interface Project {
  id: string;
  title: string;
  year: number;
  poster: string;
}

export const projects: Project[] = [
  { id: "atlas-analytics", title: "Atlas Analytics", year: 2025, poster: "/images/showcase/Atlas_Analytics.png" },
  { id: "nova-ai", title: "Nova AI", year: 2025, poster: "/images/showcase/nova_ai.png" },
  { id: "cloudforge", title: "CloudForge", year: 2024, poster: "/images/showcase/cloudst.png" },
  { id: "signal-workspace", title: "Signal Workspace", year: 2024, poster: "/images/showcase/Signal_Workspace.png" },
  { id: "routeflow", title: "RouteFlow", year: 2023, poster: "/images/showcase/RouteFlow.png" },
  { id: "sentinel-monitor", title: "Sentinel Monitor", year: 2023, poster: "/images/showcase/Sentinel_Monitor.png" },
];

/**
 * Fuller project detail — not rendered by the compact showcase cards today,
 * kept here so a future case-study view has real content to read from.
 */
export const projectDetails: Record<string, { description: string; stack: string[] }> = {
  "atlas-analytics": {
    description:
      "Real-time analytics platform for monitoring product usage, business metrics, and operational events.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
  },
  "nova-ai": {
    description:
      "AI-powered research assistant that summarizes documents, extracts insights, and provides contextual answers.",
    stack: ["Next.js", "Python", "AI APIs", "PostgreSQL"],
  },
  cloudforge: {
    description:
      "Developer platform for deploying and monitoring cloud services with simplified infrastructure workflows.",
    stack: ["TypeScript", "AWS", "Docker", "Node.js"],
  },
  "signal-workspace": {
    description: "Collaborative workspace for managing projects, documents, and internal team workflows.",
    stack: ["React", "Node.js", "PostgreSQL"],
  },
  routeflow: {
    description: "API workflow platform for connecting services and automating repetitive backend processes.",
    stack: ["Node.js", "TypeScript", "REST APIs"],
  },
  "sentinel-monitor": {
    description: "Application monitoring and alerting platform for production systems.",
    stack: ["Next.js", "Node.js", "AWS"],
  },
};

// ---------------------------------------------------------------------------
// About + facts table
// ---------------------------------------------------------------------------

export const aboutParagraphs = [
  "Ethan Carter is a software engineer and product builder based in Austin, Texas. He builds full-stack applications, cloud systems, developer tools, and AI-powered products.",
  "His work focuses on turning complex technical problems into reliable, maintainable software that can scale from early prototypes to production systems.",
  "He enjoys working across the stack, from frontend architecture and backend APIs to databases, infrastructure, and intelligent automation.",
];

export const aboutSource = { label: "GitHub", href: "https://github.com/ethancarter" };

export interface KnowledgeFact {
  label: string;
  value: string;
}

export const knowledgeFacts: KnowledgeFact[] = [
  { label: "Location", value: profile.location },
  { label: "Experience", value: profile.experienceYears },
  { label: "Specialization", value: "Full-stack software engineering" },
  { label: "Focus", value: "Web platforms, cloud systems, AI" },
  { label: "Current venture", value: venture.name },
  { label: "Availability", value: "Open to selected projects" },
];

// ---------------------------------------------------------------------------
// Common questions (was "People also ask")
// ---------------------------------------------------------------------------

export interface QuestionItem {
  id: string;
  question: string;
  answer: string;
}

export const questions: QuestionItem[] = [
  {
    id: "who",
    question: "Who is Ethan Carter?",
    answer:
      "Ethan Carter is a software engineer and product builder based in Austin, Texas, with 7+ years of experience across full-stack, cloud, and AI-powered systems.",
  },
  {
    id: "what-build",
    question: "What does Ethan Carter build?",
    answer:
      "Full-stack web applications, cloud infrastructure, developer tools, and AI-powered products — from Atlas Analytics' real-time dashboards to Nova AI's document intelligence.",
  },
  {
    id: "technologies",
    question: "What technologies does Ethan Carter use?",
    answer:
      "Primarily React, Next.js, TypeScript, and Tailwind CSS on the frontend; Node.js, Python, and REST APIs on the backend; PostgreSQL for data; and AWS with Docker and CI/CD for infrastructure.",
  },
  {
    id: "northstar-labs",
    question: "What is Northstar Labs?",
    answer:
      "Northstar Labs is Ethan's independent technology venture, focused on building developer-facing software products and tools.",
  },
  {
    id: "projects",
    question: "What projects has Ethan Carter worked on?",
    answer:
      "Recent work includes Atlas Analytics, Nova AI, CloudForge, Signal Workspace, RouteFlow, and Sentinel Monitor - spanning analytics, AI tooling, cloud platforms, and monitoring systems.",
  },
  {
    id: "work-together",
    question: "How can you work with Ethan?",
    answer: "He's open to selected projects — the fastest way to reach him is through GitHub or LinkedIn.",
  },
];

// ---------------------------------------------------------------------------
// Organic search results (professional profiles)
// ---------------------------------------------------------------------------

export interface SearchResultItem {
  id: string;
  source: string;
  url: string;
  title: string;
  description: string;
  image?: string;
  verified?: boolean;
  /** Longer text revealed by "Read more" — required when `expandable` is true. */
  expandedDescription?: string;
  expandable?: boolean;
}

export const searchResults: SearchResultItem[] = [
  {
    id: "github",
    source: "GitHub",
    url: "github.com › ethancarter",
    title: "Ethan Carter",
    description:
      "Software engineer building open-source tools, scalable web applications, and developer infrastructure...",
    expandedDescription:
      "Software engineer building open-source tools, scalable web applications, and developer infrastructure. Maintains several TypeScript and Next.js libraries, and contributes fixes and features to open-source projects in the React ecosystem.",
    image: "/images/results/GitHub_lg.png",
    verified: true,
    expandable: true,
  },
  {
    id: "linkedin",
    source: "LinkedIn",
    url: "linkedin.com › in › ethancarter",
    title: "Ethan Carter",
    description: "Software Engineer & Product Builder · Austin, Texas",
    image: "/images/results/linkedinLogo.png",
    verified: true,
  },
  {
    id: "northstar-labs",
    source: "Northstar Labs",
    url: "northstarlabs.dev",
    title: "Northstar Labs",
    description:
      "Independent software studio focused on developer tools, cloud systems, and AI-powered products.",
    image: "/images/results/northstar-landscape.png",
    verified: true,
  },
  {
    id: "devto",
    source: "Dev.to",
    url: "dev.to › ethancarter",
    title: "Ethan Carter",
    description: "Writing about software architecture, TypeScript, React, cloud engineering, and AI.",
    image: "/images/results/dev-to.png",
    verified: true,
  },
];

// ---------------------------------------------------------------------------
// Related profiles (was "People also search for")
// ---------------------------------------------------------------------------

export interface RelatedProfile {
  id: string;
  name: string;
  role: string;
  image: string;
}

export const relatedProfiles: RelatedProfile[] = [
  { id: "alex-morgan", name: "Alex Morgan", role: "Software Engineer", image: "/images/people/alex-morgan.svg" },
  { id: "jordan-lee", name: "Jordan Lee", role: "AI Engineer", image: "/images/people/jordan-lee.svg" },
  { id: "maya-thompson", name: "Maya Thompson", role: "Product Engineer", image: "/images/people/maya-thompson.svg" },
  { id: "daniel-brooks", name: "Daniel Brooks", role: "Cloud Engineer", image: "/images/people/daniel-brooks.svg" },
];

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export const footerLinks = [
  { label: "GitHub", href: "https://github.com/ethancarter" },
  { label: "LinkedIn", href: "https://linkedin.com/in/ethancarter" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
