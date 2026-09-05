import Image from "next/image";
import type { Project } from "@/data/portfolio";

/** Single project entry: portrait poster, title, year. */
export function ProjectTile({ project }: { project: Project }) {
  return (
    <figure className="w-[100px] shrink-0 snap-start sm:w-[108px]">
      <div className="group relative aspect-[2/3] overflow-hidden rounded-lg bg-[#303134]">
        <Image
          src={project.poster}
          alt={`${project.title} preview`}
          fill
          sizes="108px"
          className="object-cover transition-transform duration-300 ease-out group-hover:scale-110 cursor-pointer"
        />
      </div>
      <figcaption className="mt-2">
        <p className="text-[12px] leading-tight text-[#e8eaed]">{project.title}</p>
        <p className="text-[11px] text-[#9aa0a6]">{project.year}</p>
      </figcaption>
    </figure>
  );
}
