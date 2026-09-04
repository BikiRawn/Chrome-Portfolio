import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types/content";

type BadgeTone = "neutral" | "accent" | "outline";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-2.5 py-0.5 text-xs font-medium",
        tone === "neutral" && "bg-surface-3 text-fg-muted",
        tone === "accent" && "bg-accent/15 text-accent",
        tone === "outline" && "border border-border-subtle text-fg-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: "Live",
  "in-progress": "In progress",
  archived: "Archived",
  concept: "Concept",
};

const STATUS_DOT: Record<ProjectStatus, string> = {
  live: "bg-emerald-400",
  "in-progress": "bg-amber-400",
  archived: "bg-fg-faint",
  concept: "bg-accent",
};

/** Status pill with a coloured dot — used on project cards. */
export function StatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <Badge tone="outline">
      <span className={cn("h-1.5 w-1.5 rounded-full", STATUS_DOT[status])} aria-hidden />
      {STATUS_LABEL[status]}
    </Badge>
  );
}
