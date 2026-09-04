import { ProjectTileCarousel } from "./ProjectTileCarousel";
import { projects } from "@/data/portfolio";

/** "Projects" heading + horizontal showcase row (left column of the result body). */
export function ProjectShowcaseSection() {
  return (
    <section aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="text-[20px] font-normal text-[#e8eaed]">
        Projects
      </h2>
      <div className="mt-3">
        <ProjectTileCarousel projects={projects} />
      </div>
    </section>
  );
}
