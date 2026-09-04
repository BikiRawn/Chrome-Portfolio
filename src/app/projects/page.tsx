import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/layout/PageIntro";
import { ProjectExplorer } from "@/components/projects/ProjectExplorer";
import { getProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: `Projects by ${SITE.name} — products, infrastructure, and AI systems built end to end.`,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <Container className="py-8 sm:py-12">
      <PageIntro
        crumbs={[{ label: SITE.name, href: "/" }, { label: "Projects" }]}
        title="Projects"
        description="Selected work across product, infrastructure, and AI. Filter by area."
      />
      <div className="mt-8">
        <ProjectExplorer projects={getProjects()} />
      </div>
    </Container>
  );
}
