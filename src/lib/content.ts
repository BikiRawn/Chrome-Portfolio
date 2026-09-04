/**
 * Content access layer.
 *
 * Components import from here, never directly from `data/*`. If content later
 * moves to MDX, a CMS, or a database, these functions become the only place
 * that changes (they can become async without touching callers that already
 * `await` them — currently they are sync).
 */
import { about, profile } from "@/data/profile";
import { achievements } from "@/data/achievements";
import { experience } from "@/data/experience";
import { explore, venture } from "@/data/explore";
import { faq } from "@/data/faq";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { social } from "@/data/social";
import type { Project } from "@/types/content";

export function getProfile() {
  return profile;
}

export function getAbout() {
  return about;
}

export function getProjects(): Project[] {
  return [...projects].sort((a, b) => b.year - a.year);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getExperience() {
  return [...experience].sort(
    (a, b) => new Date(b.start).getTime() - new Date(a.start).getTime(),
  );
}

export function getSkillGroups() {
  return skillGroups;
}

export function getAchievements() {
  return [...achievements].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getSocialLinks() {
  return social;
}

export function getFaq() {
  return faq;
}

export function getExploreItems() {
  return explore;
}

export function getVenture() {
  return venture;
}
