import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

interface ProjectCardProps {
  project: Project;
  /** "carousel" is a fixed-width slide; "grid" fills its cell. */
  layout?: "carousel" | "grid";
}

export function ProjectCard({ project, layout = "grid" }: ProjectCardProps) {
  return (
    <Card
      as="article"
      interactive
      className={cn(
        "flex h-full flex-col overflow-hidden",
        layout === "carousel" && "w-64 shrink-0 snap-start sm:w-72",
      )}
    >
      <Link href={`/projects/${project.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[16/10] bg-surface-2">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(max-width: 640px) 80vw, 320px"
            className="object-cover"
          />
          {project.featured ? (
            <span className="absolute left-2 top-2">
              <Badge tone="accent">Featured</Badge>
            </span>
          ) : null}
        </div>

        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-fg">{project.name}</h3>
            <span className="shrink-0 font-mono text-xs text-fg-faint">{project.year}</span>
          </div>
          <p className="line-clamp-2 text-xs leading-relaxed text-fg-muted">
            {project.summary}
          </p>
          <div className="mt-auto flex items-center justify-between gap-2 pt-2">
            <StatusBadge status={project.status} />
            <span className="truncate font-mono text-[11px] text-fg-faint">
              {project.technologies.slice(0, 3).join(" · ")}
            </span>
          </div>
        </div>
      </Link>
    </Card>
  );
}
