"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { ProjectGrid } from "./ProjectGrid";
import type { Project } from "@/types/content";

/** Client-side filter over the full project list on /projects. */
export function ProjectExplorer({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    [projects],
  );
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="space-y-6">
      <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            role="tab"
            aria-selected={active === category}
            onClick={() => setActive(category)}
            className={cn(
              "rounded-pill border px-3 py-1 text-sm transition-colors",
              active === category
                ? "border-accent bg-accent/15 text-accent"
                : "border-border-subtle text-fg-muted hover:border-border-strong hover:text-fg",
            )}
          >
            {category}
          </button>
        ))}
      </div>
      <ProjectGrid projects={filtered} />
    </div>
  );
}
