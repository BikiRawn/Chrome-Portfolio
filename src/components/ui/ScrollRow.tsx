"use client";

import { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Horizontal scroll-snap row with edge fades and (desktop) arrow controls.
 * Used for the projects carousel; degrades to plain swipe on touch.
 */
export function ScrollRow({
  children,
  ariaLabel,
  className,
}: {
  children: ReactNode;
  ariaLabel: string;
  className?: string;
}) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateEdges = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4);
  }, []);

  const scrollByPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className={cn("group relative", className)}>
      <ul
        ref={trackRef}
        onScroll={updateEdges}
        aria-label={ariaLabel}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:scroll-pl-0"
      >
        {children}
      </ul>

      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-bg to-transparent transition-opacity sm:-ml-0",
          atStart && "opacity-0",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-bg to-transparent transition-opacity",
          atEnd && "opacity-0",
        )}
      />

      <button
        type="button"
        onClick={() => scrollByPage(-1)}
        disabled={atStart}
        aria-label="Scroll left"
        className="absolute left-1 top-1/2 hidden -translate-y-1/2 rounded-pill border border-border-strong bg-surface-2/90 p-1.5 text-fg opacity-0 transition-opacity hover:bg-surface-3 disabled:hidden group-hover:opacity-100 lg:block"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        onClick={() => scrollByPage(1)}
        disabled={atEnd}
        aria-label="Scroll right"
        className="absolute right-1 top-1/2 hidden -translate-y-1/2 rounded-pill border border-border-strong bg-surface-2/90 p-1.5 text-fg opacity-0 transition-opacity hover:bg-surface-3 disabled:hidden group-hover:opacity-100 lg:block"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
