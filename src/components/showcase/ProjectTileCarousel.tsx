"use client";

import { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectTile } from "./ProjectTile";
import type { Project } from "@/data/portfolio";

/**
 * Horizontal project row with subtle circular "previous"/"next" controls,
 * mirroring the partially-visible arrow in the reference. Both ends are
 * tracked so each arrow only shows while there's actually more to scroll to.
 */
export function ProjectTileCarousel({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const onScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  const prev = () => {
    trackRef.current?.scrollBy({ left: -260, behavior: "smooth" });
  };

  const next = () => {
    trackRef.current?.scrollBy({ left: 260, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar flex snap-x gap-4 overflow-x-auto pb-1"
      >
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectTile project={project} />
          </li>
        ))}
      </ul>

      {!atStart ? (
        <button
          type="button"
          onClick={prev}
          aria-label="Show previous"
          className="absolute -left-3 top-[64px] hidden h-8 w-8 place-items-center rounded-full border border-[#3c4043] bg-[#303134] text-[#e8eaed] shadow-sm hover:bg-[#3c4043] sm:grid"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
      ) : null}

      {!atEnd ? (
        <button
          type="button"
          onClick={next}
          aria-label="Show more"
          className="absolute -right-3 top-[64px] hidden h-8 w-8 place-items-center rounded-full border border-[#3c4043] bg-[#303134] text-[#e8eaed] shadow-sm hover:bg-[#3c4043] sm:grid"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}
