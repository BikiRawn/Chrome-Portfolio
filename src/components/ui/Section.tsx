import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  title: string;
  /** Small line above the title, search-result "breadcrumb" style. */
  kicker?: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Standard content block: anchored landmark + labelled heading.
 * Every homepage section is composed from this so spacing and hierarchy stay consistent.
 */
export function Section({
  id,
  title,
  kicker,
  description,
  action,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("scroll-mt-24", className)}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          {kicker ? (
            <p className="text-xs font-medium uppercase tracking-wider text-fg-faint">
              {kicker}
            </p>
          ) : null}
          <h2 id={headingId} className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="max-w-2xl text-sm text-fg-muted">{description}</p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {children}
    </section>
  );
}
