/**
 * Content domain model.
 *
 * The site is modelled as a small knowledge graph of entities about one person.
 * Every `data/*.ts` module returns values that satisfy these types, and every
 * component receives them as props — no content lives inside components.
 */

export type IsoDate = string; // e.g. "2024-03-01"

export interface QuickFact {
  label: string;
  value: string;
  href?: string;
}

export interface MediaItem {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface Profile {
  name: string;
  title: string;
  /** One-line search-result style summary. */
  tagline: string;
  /** A short paragraph shown in the knowledge panel. */
  identityStatement: string;
  location: string;
  availability: string;
  avatar: MediaItem;
  gallery: MediaItem[];
  quickFacts: QuickFact[];
}

export interface AboutContent {
  /** Rendered as paragraphs, in order. */
  paragraphs: string[];
  /** Short "focus area" chips. */
  focusAreas: string[];
}

export type ProjectStatus = "live" | "in-progress" | "archived" | "concept";

export interface ProjectLink {
  label: string;
  href: string;
  kind: "demo" | "repo" | "case-study" | "article";
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  /** Short one-liner for cards. */
  summary: string;
  /** Full description for detail pages, as paragraphs. */
  description: string[];
  role: string;
  year: number;
  category: string;
  technologies: string[];
  status: ProjectStatus;
  links: ProjectLink[];
  cover: MediaItem;
  featured: boolean;
  /** Only include when genuinely measurable. */
  outcomes?: string[];
}

export interface Experience {
  id: string;
  org: string;
  orgUrl?: string;
  role: string;
  employmentType: "full-time" | "part-time" | "contract" | "freelance" | "founder";
  start: IsoDate;
  /** `null` means "present". */
  end: IsoDate | null;
  location: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export type SkillLevel = "core" | "working" | "familiar";

export interface Skill {
  name: string;
  level: SkillLevel;
  note?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: Skill[];
}

export type AchievementType =
  | "launch"
  | "certification"
  | "award"
  | "milestone"
  | "publication"
  | "open-source";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  date: IsoDate;
  type: AchievementType;
  issuer?: string;
  href?: string;
}

export type SocialPlatform =
  | "github"
  | "linkedin"
  | "upwork"
  | "email"
  | "resume"
  | "website"
  | "x";

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  handle?: string;
  url: string;
}

export interface FaqItem {
  id: string;
  question: string;
  /** Answer paragraphs. */
  answer: string[];
}

export interface ExploreItem {
  id: string;
  label: string;
  description: string;
  href: string;
  kind: "internal" | "external";
}

export interface Venture {
  name: string;
  status: string;
  mission: string;
  /** Loosely typed on purpose — mono will evolve. */
  focusAreas: { title: string; description: string }[];
  notes: string[];
}
