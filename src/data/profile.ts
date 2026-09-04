import type { AboutContent, Profile } from "@/types/content";

export const profile: Profile = {
  name: "Ethan Carter",
  title: "Software Engineer",
  tagline: "Software engineer building complete systems — frontend, backend, data, cloud, and AI.",
  identityStatement:
    "Ethan Carter is a software engineer based in Austin, Texas who designs and builds end-to-end software systems: web applications, APIs, data layers, infrastructure, and AI-assisted features. He is also the founder of Northstar Labs, a technology venture in early development.",
  location: "Austin, Texas, USA",
  availability: "Open to select engagements",
  avatar: {
    src: "/images/profile/avatar.svg",
    alt: "Portrait of Ethan Carter",
    width: 480,
    height: 480,
  },
  gallery: [
    {
      src: "/images/profile/gallery-1.svg",
      alt: "Architecture diagram of a distributed web system",
      width: 720,
      height: 540,
      caption: "System design",
    },
    {
      src: "/images/profile/gallery-2.svg",
      alt: "Terminal and editor during a build session",
      width: 720,
      height: 540,
      caption: "Build session",
    },
    {
      src: "/images/profile/gallery-3.svg",
      alt: "Northstar Labs venture concept board",
      width: 720,
      height: 540,
      caption: "Northstar Labs",
    },
  ],
  quickFacts: [
    { label: "Role", value: "Software Engineer" },
    { label: "Focus", value: "Full-stack systems, cloud, AI integration" },
    { label: "Based in", value: "Austin, Texas" },
    { label: "Venture", value: "Northstar Labs (in development)", href: "/mono" },
    { label: "Availability", value: "Open to select engagements", href: "/contact" },
    { label: "Résumé", value: "Download PDF", href: "/resume" },
  ],
};

export const about: AboutContent = {
  paragraphs: [
    "I build software systems rather than isolated screens. My work spans the full stack: designing data models and APIs, implementing frontends that stay fast under real traffic, and standing up the cloud infrastructure that ties it together.",
    "I care about architecture that a second engineer can read quickly — clear boundaries, typed contracts, and code that maps directly to the problem it solves. I treat performance, accessibility, and observability as part of the definition of done, not follow-up work.",
    "Alongside client and product work, I am building Northstar Labs, a technology venture where I explore product ideas, AI-driven tooling, and services. It is early, and I describe it as what it is today rather than what it might become.",
  ],
  focusAreas: [
    "Full-stack web applications",
    "API & backend design",
    "Databases & data modelling",
    "Cloud & infrastructure",
    "AI integration",
    "Software architecture",
  ],
};
