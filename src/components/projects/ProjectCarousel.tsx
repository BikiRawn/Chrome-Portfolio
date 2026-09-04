import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { ScrollRow } from "@/components/ui/ScrollRow";
import { ProjectCard } from "./ProjectCard";
import type { Project } from "@/types/content";

/** The "Movies row" analogue: a horizontal strip of featured projects. */
export function ProjectCarousel({ projects }: { projects: Project[] }) {
  return (
    <Section
      id="projects"
      kicker="Selected work"
      title="Projects"
      description="Products and infrastructure built end to end."
      action={
        <Link href="/projects" className="text-sm text-accent hover:underline">
          All projects →
        </Link>
      }
    >
      <ScrollRow ariaLabel="Featured projects">
        {projects.map((project) => (
          <li key={project.id} className="flex">
            <ProjectCard project={project} layout="carousel" />
          </li>
        ))}
      </ScrollRow>
    </Section>
  );
}
